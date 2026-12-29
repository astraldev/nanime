import { tryOnScopeDispose, useMounted, warnOutsideComponent } from '../utils/vue-helpers'
import { computed, nextTick, shallowRef, toValue, unref, watch, type MaybeRef, type MaybeRefOrGetter } from 'vue'
import { hasTargets, normalizeAnimeTarget, normalizeDraggableContainer, normalizeLayoutTarget, sameTargets, type DraggableTypes } from '../utils/targets'
import { trackTargetList } from '../utils/target-list'
import { deepEqualWithSkip } from '../utils/deep-equal'
import type { Draggable, DraggableAxisParam, DraggableParams } from 'animejs'
import { createDraggable } from 'animejs/draggable'
import { createBufferedProxy, type BufferedProxyReturns } from '../utils/proxy'
import { normalizeReffable, type MakeRefable } from '../utils/instance/make-reffable'
import type { Prettify } from '../utils/instance/prettify'
import { useComposableDefaults } from '../utils/component-defaults'

const REFFABLE_PROPS = [
  'containerPadding',
  'containerFriction',
  'releaseContainerFriction',
  'dragSpeed',
  'dragThreshold',
  'scrollSpeed',
  'scrollThreshold',
  'minVelocity',
  'maxVelocity',
  'velocityMultiplier',
  'snap',
  'cursor',
] as const

const CALLBACK_PROPS = [
  'onGrab', 'onDrag', 'onRelease', 'onUpdate',
  'onSettle', 'onSnap', 'onResize', 'onAfterResize',
] as const

type RefableProps = typeof REFFABLE_PROPS[number]
type CallbackProps = typeof CALLBACK_PROPS[number]
type RebuildProps
  = | 'x' | 'y' | 'modifier'
    | 'releaseEase' | 'releaseMass' | 'releaseStiffness' | 'releaseDamping'

const CHAINABLE_METHODS = new Set([
  'disable', 'enable', 'reset', 'revert', 'stop',
  'setX', 'setY', 'scrollInView', 'animateInView',
])

const sameSources = (next: readonly unknown[], prev: readonly unknown[]) =>
  next.every((entry, index) => sameTargets(entry, prev[index]))

const toRebuildKey = (value: unknown): unknown => {
  if (typeof value === 'function') return 'function'
  if (typeof value !== 'object' || value === null) return value
  return ['mapTo', 'composition', 'modifier', 'mass', 'stiffness', 'damping']
    .map(key => toRebuildKey(Reflect.get(value, key)))
}

type BaseOptions = MakeRefable<Omit<DraggableParams, 'trigger' | 'container' | 'x' | 'y'> & {
  trigger?: DraggableTypes['trigger']
  container?: DraggableTypes['container']
  x?: boolean | Prettify<MakeRefable<DraggableAxisParam, 'snap', Draggable>>
  y?: boolean | Prettify<MakeRefable<DraggableAxisParam, 'snap', Draggable>>
}, RefableProps, Draggable>

/** The options of `useDraggable()`: AnimeJS draggable params, where most values can also be refs. */
export type DraggableOptions = Omit<BaseOptions, RebuildProps> & {
  [Name in RebuildProps]?: MaybeRef<BaseOptions[Name]>
}

/**
 * Makes `target` draggable with an Anime.js `createDraggable()` when the
 * component mounts and reverts it when the scope is disposed.
 *
 * When `options`, a ref in it, or `container` changes, the draggable keeps its
 * position. An axis lock, the release physics, or adding or removing a
 * `modifier` or `container` rebuilds it, which ends a drag. The other options
 * update it in place. When `target` or `trigger` points to a
 * new element, it is rebuilt from its starting position.
 * Methods called before mount run once the draggable exists.
 */
export function useDraggable(
  target: DraggableTypes['target'],
  options?: MaybeRefOrGetter<DraggableOptions>,
): BufferedProxyReturns<Draggable> {
  warnOutsideComponent('useDraggable')
  const mounted = useMounted()
  const resolveDefaults = useComposableDefaults('draggable')
  const dragController = shallowRef<Draggable | null>(null)

  const { proxy, flushBuffer } = createBufferedProxy<Draggable>(dragController, {
    chainableMethods: CHAINABLE_METHODS,
  })

  let enabled = true
  let latestContainer: ReturnType<typeof normalizeDraggableContainer> = null
  const readContainer = (self: Draggable) => {
    const current = latestContainer
    return typeof current === 'function' ? current(self) : current ?? document.body
  }

  const readOption = <Name extends RefableProps | RebuildProps | CallbackProps>(name: Name) =>
    toValue(options)?.[name] ?? resolveDefaults()?.[name]

  const readRebuildOptions = () => ({
    x: unref(readOption('x')),
    y: unref(readOption('y')),
    modifier: unref(readOption('modifier')),
    releaseEase: unref(readOption('releaseEase')),
    releaseMass: unref(readOption('releaseMass')),
    releaseStiffness: unref(readOption('releaseStiffness')),
    releaseDamping: unref(readOption('releaseDamping')),
  })

  const readAxisParams = (name: 'x' | 'y') => {
    const axis = unref(readOption(name))
    return typeof axis === 'object' ? axis : undefined
  }

  trackTargetList(target)
  watch(
    [
      mounted,
      () => normalizeAnimeTarget(target),
      () => normalizeLayoutTarget(toValue(options)?.trigger),
      () => normalizeDraggableContainer(toValue(options)?.container),
      () => Object.values(readRebuildOptions()).map(toRebuildKey),
    ],
    ([isMounted, targets, trigger, container, rebuildKey], previous) => {
      if (!isMounted) return
      latestContainer = container
      const hasSameElements = previous && sameSources([targets, trigger], previous.slice(1))
      const canUpdateInPlace = hasSameElements
        && Boolean(container) === Boolean(previous[3])
        && deepEqualWithSkip(previous[4], rebuildKey)
      if (dragController.value && canUpdateInPlace) {
        if (!sameTargets(container, previous[3])) dragController.value.refresh()
        return
      }
      if (dragController.value) enabled = dragController.value.enabled
      if (dragController.value?.grabbed) dragController.value.onRelease(dragController.value)
      const position = hasSameElements && dragController.value
        ? { x: dragController.value.x, y: dragController.value.y }
        : null
      dragController.value?.revert()
      dragController.value = null
      if (!hasTargets(targets)) return

      const current = readRebuildOptions()
      const { releaseEase } = current
      const resolveAxis = (name: 'x' | 'y') => {
        const axis = current[name]
        if (typeof axis !== 'object') return axis
        return {
          ...axis,
          modifier: axis.modifier && ((value: number) =>
            readAxisParams(name)?.modifier?.(value) ?? value),
          snap: (d: Draggable) =>
            normalizeReffable(readAxisParams(name)?.snap ?? readOption('snap'), d),
        }
      }

      const dragEngine = createDraggable(targets, {
        ...current,
        modifier: current.modifier && (value => unref(readOption('modifier'))?.(value) ?? value),
        releaseEase: typeof releaseEase !== 'function'
          ? releaseEase
          : (time) => {
              const latest = unref(readOption('releaseEase'))
              return typeof latest === 'function' ? latest(time) : releaseEase(time)
            },
        trigger: trigger || undefined,
        container: container ? readContainer : undefined,
        ...(() => {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const acc: any = {}
          REFFABLE_PROPS.forEach((key) => {
            acc[key] = (d: Draggable) => normalizeReffable(readOption(key), d)
          })
          CALLBACK_PROPS.forEach((key) => {
            acc[key] = (d: Draggable) => readOption(key)?.call(d, d)
          })
          return acc
        })(),
        x: resolveAxis('x'),
        y: resolveAxis('y'),
      })

      if (position) {
        dragEngine.manual = true
        dragEngine.animate[dragEngine.xProp]?.(position.x, 0)
        dragEngine.animate[dragEngine.yProp]?.(position.y, 0)
        dragEngine.refresh()
        dragEngine.manual = false
      }
      if (!enabled) dragEngine.disable()
      dragController.value = dragEngine
      flushBuffer()
    }, {
      flush: 'post',
    })

  const liveValue = (read: () => DraggableOptions[RefableProps]) => computed((previous: unknown) => {
    const next: unknown = dragController.value ? normalizeReffable(read(), dragController.value) : undefined
    return deepEqualWithSkip([next], [previous]) ? previous : next
  })

  watch(
    [
      ...REFFABLE_PROPS.map(key => liveValue(() => readOption(key))),
      liveValue(() => readAxisParams('x')?.snap),
      liveValue(() => readAxisParams('y')?.snap),
    ],
    () => nextTick(() => dragController.value?.refresh()),
    { flush: 'post' },
  )

  tryOnScopeDispose(() => {
    dragController.value?.revert()
  })

  return proxy
}
