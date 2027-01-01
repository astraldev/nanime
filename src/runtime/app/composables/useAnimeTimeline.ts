import { tryOnScopeDispose, useMounted } from '../utils/vue-helpers'
import { getCurrentScope, shallowReactive, shallowRef, toValue, watch, nextTick, type MaybeRefOrGetter } from 'vue'
import type { TimelineParams } from 'animejs'
import { createTimeline, type Timeline } from 'animejs/timeline'
import { rebuildAtPlayhead } from '../utils/keep-playhead'
import type { NanimeInstanceOptions } from '../public/types'
import { normalizeAnimeTarget, sameTargets } from '../utils/targets'
import { trackTargetList } from '../utils/target-list'
import { createBufferedProxy, hasNanimeProxy, resolveNanimeInstance, unwrapNanimeProxies, type BufferedProxyReturns } from '../utils/proxy'
import { AnimationComponentFlags, getAnimationComponentFlag } from '../utils/instance/instance-management'
import { resolveRebuild } from '../utils/global-options'
import { deepEqualWithSkip } from '../utils/deep-equal'
import { snapshotParameters } from '../utils/snapshot-parameters'
import { SHARED_ANIME_JS_CALLBACKS } from '../utils/instance/shared-callbacks'
import { useReducedMotion } from '../utils/reduced-motion'

const CONTENT_METHODS = new Set([
  'add', 'set', 'remove', 'call', 'label', 'sync', 'stretch',
])

const CONTROL_METHODS = new Set([
  'refresh', 'revert',
  'play', 'pause', 'resume', 'restart', 'reset',
  'reverse', 'alternate', 'seek', 'cancel',
  'complete', 'init', 'resetTime',
])

const CHAINABLE_METHODS = new Set([...CONTENT_METHODS, ...CONTROL_METHODS])
const TARGET_METHODS = new Set(['set', 'remove'])

const callbacks = [...SHARED_ANIME_JS_CALLBACKS]

type TimelineTarget = Parameters<typeof normalizeAnimeTarget>[0]

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/**
 * Creates an Anime.js `createTimeline()` when the component mounts and
 * reverts it when the scope is disposed.
 *
 * `add()`, `set()` and `remove()` take template refs, component refs and
 * getters as targets, as well as selectors. When `parameters` or a target ref
 * passed to `add()` or `set()` changes, the timeline is rebuilt, and `rebuild: 'keepTime'` keeps its playhead. Methods
 * called before mount run once the timeline exists.
 */
export function useAnimeTimeline(
  parameters?: MaybeRefOrGetter<TimelineParams>,
  options?: NanimeInstanceOptions,
): BufferedProxyReturns<Timeline> {
  const flag = getAnimationComponentFlag()
  const keepsTime = resolveRebuild(options?.rebuild) === 'keepTime'
  const mounted = useMounted()
  const timeline = shallowRef<Timeline | null>(null)

  const { isReduced, withReducedMotion } = useReducedMotion()
  const synced = shallowReactive(new Set<unknown>())
  const trackedTargets = shallowReactive(new Set<TimelineTarget>())

  const scope = getCurrentScope()

  const rebuildOnTargetChange = (source: TimelineTarget) => {
    if (!scope?.active || trackedTargets.has(source)) return
    trackedTargets.add(source)
    scope.run(() => trackTargetList(source))
  }

  const { proxy, flushBuffer } = createBufferedProxy<Timeline>(timeline, {
    chainableMethods: CHAINABLE_METHODS,
    replayMethods: CONTENT_METHODS,
    transformArgs: (method, args) => {
      if (method === 'add' && args.length >= 2 && isPlainObject(args[1])) {
        rebuildOnTargetChange(args[0])
        return [normalizeAnimeTarget(args[0]), withReducedMotion(args[1]), ...args.slice(2)]
      }
      if (TARGET_METHODS.has(method)) {
        if (method === 'set') rebuildOnTargetChange(args[0])
        return [normalizeAnimeTarget(args[0]), ...args.slice(1)]
      }
      if (method === 'sync' && args.length >= 1) {
        synced.add(args[0])
        return [resolveNanimeInstance(args[0]), ...args.slice(1)]
      }
      return args
    },
  })

  const resolveParameters = () => unwrapNanimeProxies(toValue(parameters) || {})

  const withReducedTimelineMotion = (params: TimelineParams): TimelineParams => {
    if (!isReduced()) return params
    return { ...params, delay: 0, loopDelay: 0, loop: 0, defaults: withReducedMotion(params.defaults ?? {}) }
  }

  const buildTimeline = (params: TimelineParams) => {
    const next = createTimeline(withReducedTimelineMotion(params))
    timeline.value = next
    flushBuffer()
    return next
  }

  const rebuildTimeline = (params: TimelineParams, keeps: 'progress' | 'time' = 'progress') => {
    if (hasNanimeProxy(toValue(parameters) || {})) {
      timeline.value?.cancel()
      buildTimeline(params)
      return
    }
    if (!keepsTime) {
      timeline.value?.revert()
      buildTimeline(params)
      return
    }
    const wasPaused = timeline.value?.paused
    const next = rebuildAtPlayhead(timeline.value, () => buildTimeline(params), { keeps })
    if (wasPaused === false) next.resume()
    else if (wasPaused) next.pause()
  }

  if (flag === AnimationComponentFlags.Watchable) {
    let previous: Record<string, unknown> | null = null

    watch(
      [mounted, () => snapshotParameters(resolveParameters())],
      ([isMounted, snapshot]) => {
        if (!isMounted) return
        if (previous && deepEqualWithSkip(previous, snapshot, callbacks)) return
        previous = snapshot
        rebuildTimeline(resolveParameters())
      },
      { immediate: true },
    )

    watch(
      () => [...synced].map(source => resolveNanimeInstance<unknown>(source)),
      (instances, previousInstances) => {
        if (!timeline.value || !previousInstances.some((instance, index) => instances[index] !== instance)) return
        rebuildTimeline(resolveParameters())
      },
    )

    watch(
      () => [...trackedTargets].map(source => normalizeAnimeTarget(source)),
      (nextTargets, previousTargets) => {
        if (!timeline.value || !previousTargets.some((prev, index) => !sameTargets(nextTargets[index], prev))) return
        rebuildTimeline(resolveParameters(), 'time')
      },
    )
  }
  else {
    nextTick(() => rebuildTimeline(resolveParameters()))
  }

  tryOnScopeDispose(() => {
    timeline.value?.revert()
  })

  return proxy
}
