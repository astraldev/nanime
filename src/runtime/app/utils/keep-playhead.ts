import type { Tickable } from 'animejs'

function readElapsedProgress(instance: Tickable) {
  const { iterationProgress, currentIteration, reversed, _alternate: alternate } = instance
  const isMirrored = alternate && currentIteration % 2 === 1 ? !reversed : reversed
  return isMirrored ? 1 - iterationProgress : iterationProgress
}

export function rebuildAtPlayhead<Instance extends Tickable>(
  previous: Instance | null,
  build: () => Instance,
  { keeps }: { keeps: 'progress' | 'time' } = { keeps: 'progress' },
) {
  if (!previous) return build()

  const { currentIteration, iterationDuration, completed } = previous
  const progress = readElapsedProgress(previous)
  previous.revert()

  const next = build()
  const isSameTime = keeps === 'time' && !completed && next.iterationDuration > 0
  const nextProgress = isSameTime
    ? Math.min(1, progress * iterationDuration / next.iterationDuration)
    : progress
  next.currentIteration = currentIteration
  next.iterationProgress = nextProgress
  next.resetTime()
  return next
}

export function keepPlayhead<Args extends unknown[], Instance extends Tickable>(
  build: (...args: Args) => Instance,
) {
  let current: Instance | null = null
  return (...args: Args) => {
    current = rebuildAtPlayhead(current, () => build(...args))
    return current
  }
}
