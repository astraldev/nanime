import { nextTick, onMounted, shallowRef, toValue, watch, type MaybeRef, type MaybeRefOrGetter } from 'vue'
import { createLayout, type AutoLayout, type LayoutAnimationParams } from 'animejs/layout'
import type { DOMTargetSelector } from 'animejs'
import type { AnimeLayoutParams } from '../public/types'
import { normalizeLayoutTarget } from '../utils/targets'
import { createBufferedProxy, type BufferedProxyReturns } from '../utils/proxy'
import { deepEqualWithSkip } from '../utils/deep-equal'
import { snapshotParameters } from '../utils/snapshot-parameters'
import { markLayoutAnimations } from '../utils/layout-animations'
import { useReducedMotion, type IsReducedMotion } from '../utils/reduced-motion'
import { SHARED_ANIME_JS_CALLBACKS } from '../utils/instance/shared-callbacks'
import { tryOnScopeDispose, useMounted } from '../utils/vue-helpers'

const callbacks = [...SHARED_ANIME_JS_CALLBACKS]

/** What `useAnimeLayout()` returns: the AnimeJS layout, with `patch()` added. */
export type NanimeLayout = AutoLayout & {
  /**
   * Records the current layout, runs `callback`, waits for Vue to update the
   * DOM, then animates to the new layout. Resolves when the animation
   * finishes or a later `record()` or `patch()` interrupts it. A call made while another is still waiting for the DOM
   * update runs its callback and joins that animation, and its `params` are merged over the first call's.
   */
  patch: (callback: () => unknown, params?: LayoutAnimationParams) => Promise<void>
}

const interrupted = new WeakMap<AutoLayout, () => void>()

function animateUntilSettled(layout: AutoLayout | null, params?: LayoutAnimationParams) {
  return new Promise<void>((resolve) => {
    if (!layout) return resolve()
    interrupted.set(layout, resolve)
    const timeline = layout.animate(params)
    if (timeline.cancelled) return resolve()
    void timeline.then(() => resolve())
  })
}

function createNanimeLayout(base: AutoLayout, isReduced: IsReducedMotion, patch: NanimeLayout['patch']): NanimeLayout {
  const layout = markLayoutAnimations(base, { isReduced })
  const record = layout.record.bind(layout)
  layout.record = () => {
    record()
    interrupted.get(layout)?.()
    interrupted.delete(layout)
    return layout
  }
  return Object.assign(layout, { patch })
}

/**
 * Animates position and size changes of the children of `target` with an
 * Anime.js `createLayout()`, created when the component mounts and reverted
 * when the scope is disposed.
 *
 * When `target` or `parameters` change, the layout is rebuilt. `record()`
 * called before mount runs once the layout exists. `patch()` called before
 * mount runs `callback` and waits for `nextTick()` without animating.
 */
export function useAnimeLayout(
  target: MaybeRef<Parameters<typeof normalizeLayoutTarget>[0]>,
  parameters?: MaybeRefOrGetter<AnimeLayoutParams>,
): BufferedProxyReturns<NanimeLayout> {
  const mounted = useMounted()
  const { isReduced } = useReducedMotion()
  const layout = shallowRef<NanimeLayout | null>(null)

  let pending: Promise<void> | null = null
  let pendingParams: LayoutAnimationParams | undefined

  const patch: NanimeLayout['patch'] = async (callback, animationParams) => {
    if (!layout.value) {
      await callback()
      await nextTick()
      return
    }
    if (pending) {
      const joined = pending
      if (animationParams) pendingParams = { ...pendingParams, ...animationParams }
      await callback()
      return joined
    }
    pendingParams = animationParams
    layout.value.record()
    const updated = (async () => {
      await callback()
      await nextTick()
    })()
    pending = updated.then(
      async () => {
        pending = null
        await animateUntilSettled(layout.value, pendingParams)
      },
      (error: unknown) => {
        pending = null
        throw error
      },
    )
    return pending
  }

  const { proxy, flushBuffer } = createBufferedProxy<NanimeLayout>(layout, {
    chainableMethods: new Set(['record']),
    ownMethods: { patch },
  })

  const resolveRoot = () => normalizeLayoutTarget(toValue(target))
  const resolveParameters = (): AnimeLayoutParams => toValue(parameters) || {}

  const attach = (base: AutoLayout) => {
    layout.value = createNanimeLayout(base, isReduced, patch)
    flushBuffer()
  }

  const rebuildLayout = (root: DOMTargetSelector, params: AnimeLayoutParams) => {
    layout.value?.revert()
    layout.value = null
    attach(createLayout(root, { ...params }))
  }

  let previous: { root: DOMTargetSelector, snapshot: Record<string, unknown> } | null = null

  const sync = () => {
    const root = resolveRoot()
    if (!mounted.value || !root) return
    const params = resolveParameters()
    const snapshot = snapshotParameters(params)
    if (
      previous
      && previous.root === root
      && deepEqualWithSkip(previous.snapshot, snapshot, callbacks)
    ) return

    previous = { root, snapshot }
    rebuildLayout(root, params)
  }

  watch([resolveRoot, () => snapshotParameters(resolveParameters())], sync)
  onMounted(sync)

  tryOnScopeDispose(() => {
    layout.value?.revert()
    layout.value = null
  })

  return proxy
}
