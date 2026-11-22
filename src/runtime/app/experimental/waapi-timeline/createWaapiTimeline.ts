import { buildTimeline, type TimelineAnimationEase } from './build'
import { layoutTimeline, type RegisteredEntry, type ResolvedCallback, type TimelineLayout } from './layout'
import { fail, warnEmptyAutoplay } from './report'
import type { WaapiTimeline, WaapiTimelineCallbackFn, WaapiTimelineDirection, WaapiTimelineOptions, WaapiTimelineTarget } from './types'

type Status = 'idle' | 'running' | 'paused' | 'finished'

type Direction = 1 | -1

function resolveElements(target: WaapiTimelineTarget): Element[] {
  // a function target runs at build time, after the DOM exists
  const resolved = typeof target === 'function' ? target() : target
  if (resolved === null || resolved === undefined || resolved === '') return []

  if (typeof resolved === 'string') return Array.from(document.querySelectorAll(resolved))
  if (resolved instanceof Element) return [resolved]

  return Array.from(new Set(Array.from(resolved)))
}

function directionName(direction: Direction): WaapiTimelineDirection {
  return direction === 1 ? 'forward' : 'backward'
}

function toHandler(fn: WaapiTimelineCallbackFn): ((direction: WaapiTimelineDirection) => void) | null {
  if (typeof fn === 'function') return fn
  if (typeof fn !== 'object' || fn === null) return null

  return (direction) => {
    if (direction === 'forward') fn.forward?.()
    else fn.backward?.()
  }
}

/**
 * Creates a native Web Animations timeline.
 *
 * Register points and tweens with `point()` and `tween()`, then call
 * `play()`, `reverse()` or `seek()`. The browser owns the clock; no
 * JavaScript runs per frame.
 *
 * This factory has no framework lifecycle. Call `cancel()` when you are done.
 */
export function createWaapiTimeline(options: WaapiTimelineOptions = {}): WaapiTimeline {
  const reduce = options.isReducedMotion ?? (() => false)
  const defaults = {
    duration: options.defaults?.duration ?? 300,
    ease: options.defaults?.ease ?? 'linear',
  }
  const fill = options.fill ?? 'auto'
  const entries: RegisteredEntry[] = []

  // the active build; cancel() clears these so the next play rebuilds
  let layoutCache: TimelineLayout | null = null

  let animations: Animation[] = []
  let eases: TimelineAnimationEase[] = []
  let clock: Animation | null = null
  let length = 0
  let callbacks: ResolvedCallback[] = []
  let cursor = 0
  let frame = 0
  let built = false
  let frozen = false
  let autoplayPending = Boolean(options.autoplay)

  let status: Status = 'idle'
  let direction: Direction = 1

  function layout(): TimelineLayout {
    if (!layoutCache) layoutCache = layoutTimeline(entries, defaults)
    return layoutCache
  }

  function record(entry: RegisteredEntry): void {
    entries.push(entry)
    layoutCache = null

    // validate at the call site, not later inside the mount hook
    try {
      layout()
    }
    catch (error) {
      entries.pop()
      layoutCache = null
      fail(error instanceof Error ? error : new Error(String(error)))
    }
  }

  function canRegister(method: string): boolean {
    if (!frozen) return true
    fail(new Error(`createWaapiTimeline: ${method}() was called after the first play(). Register tweens, points and callbacks before playing.`))
    return false
  }

  function setStatus(next: Status): void {
    if (status === next) return
    status = next
    options.onRunningChange?.(next === 'running')
  }

  function build(): void {
    autoplayPending = false
    if (built) return
    if (typeof document === 'undefined' || typeof Animation === 'undefined' || typeof KeyframeEffect === 'undefined') return

    const current = layout()

    // targets resolve once, here, so buildTimeline only sees elements
    const result = buildTimeline({
      length: current.length,
      tweens: current.tweens.map(tween => ({
        elements: resolveElements(tween.target),
        tracks: tween.tracks,
        start: tween.start,
        duration: tween.duration,
        ease: tween.ease,
        reverseEase: tween.reverseEase,
      })),
    }, fill)

    length = result.length
    animations = result.animations
    eases = result.eases
    clock = result.clock
    callbacks = current.callbacks

    // the clock is the only animation that reports when the whole timeline ends
    clock.onfinish = () => {
      if (status !== 'running') return

      // a finish queued before a direction flip belongs to the old end
      const end = direction === 1 ? length : 0
      if (Math.abs(playhead() - end) > 1) return

      // flush callbacks before the final status, in case rAF stopped early
      fireBetween(cursor, end, direction)
      cursor = end
      stopLoop()
      setStatus('finished')
      releaseAtRest()
      if (direction === 1) options.onComplete?.()
    }

    // registrations freeze on the first build; cancel() keeps them
    built = true
    frozen = true
  }

  function applyRate(): void {
    for (const animation of animations) animation.playbackRate = direction
    if (clock) clock.playbackRate = direction
  }

  function releaseAtRest(): void {
    const at = options.releaseAt
    if (!at || status === 'running') return

    const time = playhead()
    const atStart = time <= 0 && (at === 'start' || at === 'both')
    const atEnd = time >= length && (at === 'end' || at === 'both')
    if (!atStart && !atEnd) return

    // the clock stays, so the playhead keeps its position
    for (const animation of animations) animation.cancel()
  }

  function pauseAll(): void {
    for (const animation of animations) animation.pause()
    clock?.pause()
  }

  function seekAll(time: number): void {
    for (const animation of animations) animation.currentTime = time
    if (clock) clock.currentTime = time
  }

  function playhead(): number {
    const time = clock?.currentTime
    return typeof time === 'number' ? time : 0
  }

  function fireBetween(from: number, to: number, next: Direction): void {
    if (!callbacks.length || from === to) return

    const crossed = callbacks.filter(callback => next === 1
      ? callback.time > from && callback.time <= to
      : callback.time < from && callback.time >= to)
    if (!crossed.length) return

    crossed.sort((a, b) => (a.time - b.time) * next)
    for (const callback of crossed) callback.fn(directionName(next))
  }

  function fireAll(next: Direction): void {
    if (!callbacks.length) return

    const all = [...callbacks].sort((a, b) => (a.time - b.time) * next)
    for (const callback of all) callback.fn(directionName(next))
  }

  function tick(): void {
    frame = 0
    const time = playhead()
    const previous = cursor
    cursor = time

    fireBetween(previous, time, direction)

    // a callback may have paused, seeked or restarted the timeline
    if (status === 'running' && !frame) frame = requestAnimationFrame(tick)
  }

  function startLoop(): void {
    if (frame || !callbacks.length || typeof requestAnimationFrame === 'undefined') return
    frame = requestAnimationFrame(tick)
  }

  function stopLoop(): void {
    if (!frame) return
    if (typeof cancelAnimationFrame !== 'undefined') cancelAnimationFrame(frame)
    frame = 0
  }

  function pauseAction(): void {
    const time = playhead()

    // flush up to the pause point; rAF may not tick again
    fireBetween(cursor, time, direction)
    cursor = time
    stopLoop()
    pauseAll()
    setStatus('paused')
  }

  function applyEasing(next: Direction): void {
    for (const entry of eases) {
      entry.animation.effect?.updateTiming({ easing: next === 1 ? entry.forward : entry.reverse })
    }
  }

  function applyDirectionEase(next: Direction): void {
    const held = eases.flatMap(({ animation, forward, reverse }) => {
      const effect = animation.effect
      const time = animation.currentTime
      if (!effect || forward === reverse || typeof time !== 'number') return []

      const { delay = 0, duration, progress } = effect.getComputedTiming()
      if (typeof duration !== 'number' || typeof progress !== 'number') return []

      return time >= delay && time <= delay + duration ? [{ animation, delay, duration, progress }] : []
    })

    applyEasing(next)

    for (const { animation, delay, duration, progress } of held) {
      let low = 0
      let high = 1
      for (let step = 0; step < 20; step++) {
        const mid = (low + high) / 2
        animation.currentTime = delay + mid * duration
        if ((animation.effect?.getComputedTiming().progress ?? 0) < progress) low = mid
        else high = mid
      }
      animation.currentTime = delay + high * duration
    }
  }

  function start(): void {
    if (!clock) {
      setStatus('finished')
      if (direction === 1) options.onComplete?.()
      return
    }

    // rate first, then play: a flip while running must not seek
    applyRate()

    for (const animation of animations) animation.play()
    clock.play()

    setStatus('running')
    startLoop()
  }

  function jump(next: Direction): void {
    build()
    if (!clock) {
      setStatus('finished')
      if (next === 1) options.onComplete?.()
      return
    }

    // reduced motion: move to the destination without playing
    stopLoop()
    direction = next
    applyEasing(next)
    seekAll(next === 1 ? length : 0)
    pauseAll()
    cursor = next === 1 ? length : 0
    fireAll(next)

    setStatus('finished')
    releaseAtRest()
    if (next === 1) options.onComplete?.()
  }

  function startIn(next: Direction): void {
    if (reduce()) {
      jump(next)
      return
    }

    build()

    // a running timeline flips in place; the clock does not move, tweens keep their value
    if (status === 'running') {
      if (direction !== next) {
        applyDirectionEase(next)
        direction = next
        applyRate()
      }
      return
    }

    // idle or finished: start from the end the new direction begins at
    if (status === 'idle' || status === 'finished') {
      seekAll(next === 1 ? 0 : length)
      // mirror the forward boundary: 0 runs on play, length runs on reverse
      cursor = next === 1 ? -1 : length + 1
      applyEasing(next)
    }
    else if (direction !== next) {
      applyDirectionEase(next)
    }

    direction = next
    start()
  }

  function restartAction(): void {
    if (reduce()) {
      jump(1)
      return
    }
    build()

    // reset before playing, so restart does not depend on the current clock
    stopLoop()
    pauseAll()
    seekAll(0)
    applyEasing(1)
    direction = 1
    cursor = -1

    start()
  }

  function seekAction(time: number): void {
    build()
    const target = Math.min(length, Math.max(0, Number.isFinite(time) ? time : 0))
    const wasRunning = status === 'running'

    // pause first: seeking a running animation can make it jump
    stopLoop()
    pauseAll()
    seekAll(target)
    cursor = target

    // resume only inside the timeline; the ends are settled states
    if (wasRunning && target > 0 && target < length) start()
    else setStatus(target >= length ? 'finished' : 'paused')
    releaseAtRest()
  }

  function cancelAction(): void {
    autoplayPending = false
    // drop the finish handler before canceling so a stale finish is ignored
    if (clock) {
      clock.onfinish = null
      clock.cancel()
    }

    for (const animation of animations) animation.cancel()

    stopLoop()
    callbacks = []
    cursor = 0
    clock = null
    animations = []
    eases = []
    length = 0
    built = false
    direction = 1

    setStatus('idle')
  }

  const timeline: WaapiTimeline = {
    get isRunning() {
      return status === 'running'
    },
    get duration() {
      // the layout is known before the first build
      return built ? length : layout().length
    },
    get currentTime() {
      return playhead()
    },
    get progress() {
      const total = built ? length : layout().length
      if (!total) return 0
      return Math.min(1, Math.max(0, playhead() / total))
    },
    get paused() {
      return status === 'paused'
    },
    get completed() {
      return status === 'finished'
    },

    point(name, at) {
      if (!canRegister('point')) return timeline
      if (!name) {
        fail(new Error('createWaapiTimeline: point() needs a name.'))
        return timeline
      }

      record({ kind: 'point', name, at })
      return timeline
    },
    tween(target, params) {
      if (!canRegister('tween')) return timeline

      record({ kind: 'tween', target, params })
      return timeline
    },
    callback(input, at) {
      if (!canRegister('callback')) return timeline
      const wrapped = typeof input !== 'object' || input === null || !('fn' in input)
      const handler = toHandler(wrapped ? input : input.fn)
      if (!handler) {
        fail(new Error('createWaapiTimeline: callback() needs a function or a { forward, backward } object.'))
        return timeline
      }

      record({ kind: 'callback', fn: handler, at: wrapped ? at : input.at })
      return timeline
    },

    play() {
      startIn(1)
      return timeline
    },
    reverse() {
      startIn(-1)
      return timeline
    },
    resume() {
      if (status === 'paused') start()
      return timeline
    },
    pause() {
      if (status !== 'running') return timeline
      pauseAction()
      return timeline
    },

    restart() {
      restartAction()
      return timeline
    },
    alternate() {
      // a fresh timeline opens, it does not close
      if (status === 'idle') {
        startIn(1)
        return timeline
      }

      // the finish event can still be queued; settle the boundary first
      const time = playhead()
      if (status === 'running' && (time >= length || time <= 0)) {
        setStatus('finished')
        if (direction === 1 && time >= length) options.onComplete?.()
      }

      if (direction === 1) startIn(-1)
      else startIn(1)
      return timeline
    },
    seek(time) {
      seekAction(time)
      return timeline
    },
    cancel() {
      cancelAction()
      return timeline
    },
  }

  if (options.autoplay) {
    // wait a microtask so tweens chained after the factory call register first
    queueMicrotask(() => {
      if (!autoplayPending) return
      autoplayPending = false

      if (!entries.some(entry => entry.kind === 'tween')) {
        warnEmptyAutoplay('createWaapiTimeline')
        return
      }
      startIn(1)
    })
  }

  return timeline
}
