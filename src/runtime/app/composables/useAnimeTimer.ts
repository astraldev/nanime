import { onMounted, shallowRef, toValue, watch, nextTick, type MaybeRefOrGetter } from 'vue'
import type { TimerParams } from 'animejs'
import { createTimer, type Timer } from 'animejs/timer'
import { tryOnScopeDispose, useMounted, toReactive } from '../utils/vue-helpers'
import { snapshotParameters } from '../utils/snapshot-parameters'
import { deepEqualWithSkip } from '../utils/deep-equal'
import { AnimationComponentFlags, getAnimationComponentFlag } from '../utils/instance/instance-management'
import { markNanimeInstance, unwrapNanimeProxies } from '../utils/proxy'
import { omitUndefined } from '../utils/component-defaults'
import { SHARED_ANIME_JS_CALLBACKS } from '../utils/instance/shared-callbacks'

const callbacks = [...SHARED_ANIME_JS_CALLBACKS]

/**
 * Creates an AnimeJS `createTimer()` when the component mounts and reverts it
 * when the scope is disposed.
 *
 * When `parameters` change, the timer is rebuilt. Callbacks are not compared,
 * so changing only a callback keeps the running timer and its old callback.
 */
export function useAnimeTimer(parameters?: MaybeRefOrGetter<TimerParams>): Timer {
  const flag = getAnimationComponentFlag()
  const mounted = useMounted()
  const timer = shallowRef(createTimer({ autoplay: false }))

  const resolveParameters = (): TimerParams => omitUndefined(toValue(parameters) ?? {})
  const create = () => {
    timer.value.revert()
    timer.value = createTimer(unwrapNanimeProxies(resolveParameters()))
  }

  if (flag === AnimationComponentFlags.Watchable) {
    let previous: Record<string, unknown> | null = null

    const sync = () => {
      if (!mounted.value) return
      const snapshot = snapshotParameters(resolveParameters())
      if (previous && deepEqualWithSkip(previous, snapshot, callbacks)) return

      previous = snapshot
      create()
    }

    watch(() => snapshotParameters(resolveParameters()), sync)
    onMounted(sync)

    tryOnScopeDispose(() => timer.value.revert())
  }
  else {
    nextTick(create)
  }

  const result = toReactive(timer)
  markNanimeInstance(result, timer)
  return result
}
