import { createAnimatable } from 'animejs/animatable'
import { tryOnScopeDispose, useMounted, toReactive } from '../utils/vue-helpers'
import { onMounted, shallowRef, toValue, watch, type MaybeRefOrGetter, nextTick } from 'vue'
import { hasTargets, normalizeAnimeTarget, sameTargets } from '../utils/targets'
import { trackTargetList } from '../utils/target-list'
import type { AnimatableObject, AnimatableParams, AnimatablePropertyGetter, AnimatablePropertySetter, TargetsParam } from 'animejs'
import { AnimationComponentFlags, getAnimationComponentFlag } from '../utils/instance/instance-management'
import { bufferAnimatableSetters, isAnimatableProperty } from '../utils/animatable-setters'
import { markNanimeInstance } from '../utils/proxy'
import { useReducedMotion } from '../utils/reduced-motion'

type AnimatableSetting
  = | 'id' | 'keyframes' | 'playbackEase' | 'playbackRate' | 'frameRate' | 'loop' | 'reversed' | 'alternate'
    | 'autoplay' | 'muted' | 'persist' | 'duration' | 'delay' | 'loopDelay' | 'ease' | 'composition' | 'modifier' | 'unit'
    | `on${string}`

/** What `useAnimatable()` returns: the AnimeJS animatable, with a setter for each property in `options`. */
export type NanimeAnimatable<Params> = AnimatableObject & {
  [Key in Exclude<keyof Params, AnimatableSetting>]: AnimatablePropertyGetter
    & ((...args: Parameters<AnimatablePropertySetter>) => NanimeAnimatable<Params>)
}

function zeroPropertyDurations(params: AnimatableParams): AnimatableParams {
  const reduced: AnimatableParams = { ...params }
  for (const [key, duration] of Object.entries(reduced)) {
    if (typeof duration === 'number' && isAnimatableProperty(key)) {
      Reflect.set(reduced, key, 0)
    }
  }
  return reduced
}

/**
 * Creates an Anime.js `createAnimatable()` for `target` when the component
 * mounts and reverts it when the scope is disposed.
 *
 * When `target` points to a new element, the animatable is rebuilt and the
 * old element goes back to its original styles.
 *
 * While there is no element, the last call to each setter is kept and runs
 * once the animatable exists. Reading a value then returns `undefined`.
 */
export function useAnimatable<Params extends AnimatableParams = AnimatableParams>(
  target: Parameters<typeof normalizeAnimeTarget>[0],
  options?: MaybeRefOrGetter<Params>,
): NanimeAnimatable<Params> {
  const flag = getAnimationComponentFlag()

  const animatable = shallowRef(createAnimatable({}, {}))
  const mounted = useMounted()
  const { isReduced, withReducedMotion } = useReducedMotion()

  const resolveOptions = () => {
    const params = toValue(options) || {}
    return isReduced()
      ? zeroPropertyDurations(withReducedMotion(params))
      : params
  }

  const resolveTargets = () => normalizeAnimeTarget(target)

  const { proxy, flushSetters } = bufferAnimatableSetters<NanimeAnimatable<Params>>(
    toReactive(animatable),
    () => toValue(options) || {},
  )

  if (flag === AnimationComponentFlags.Watchable) {
    let previous: TargetsParam | null = null

    const sync = () => {
      if (!mounted.value) return
      const targets = resolveTargets()
      if (previous !== null && sameTargets(previous, targets)) return
      previous = targets
      animatable.value.revert()
      animatable.value = hasTargets(targets)
        ? createAnimatable(targets, resolveOptions())
        : createAnimatable({}, {})
      flushSetters()
    }

    trackTargetList(target)
    watch(resolveTargets, sync)
    onMounted(sync)

    tryOnScopeDispose(() => {
      animatable.value.revert()
    })
  }
  else {
    nextTick(() => {
      const targets = resolveTargets()
      if (!hasTargets(targets)) return
      animatable.value = createAnimatable(targets, resolveOptions())
      flushSetters()
    })
  }

  markNanimeInstance(proxy, animatable)
  return proxy
}
