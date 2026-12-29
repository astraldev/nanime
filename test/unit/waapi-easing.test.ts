import { describe, expect, it, vi } from 'vitest'
import { resolveEase } from '../../src/runtime/app/experimental/waapi-timeline/easing'

describe('resolveEase', () => {
  it('passes CSS easings through', () => {
    for (const ease of [
      'linear',
      'ease',
      'ease-in',
      'ease-out',
      'ease-in-out',
      'step-start',
      'step-end',
      'linear(0, 0.4, 1)',
      'steps(4, end)',
      'cubic-bezier(0.4, 0, 0.2, 1)',
    ]) {
      expect(resolveEase(ease).easing).toBe(ease)
    }
  })

  it('warns and falls back for non-CSS names', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    for (const ease of ['outQuad', 'ease-in-quad', 'ease-out-cubic', 'linear-fast', 'cubic-bezier', 'steps']) {
      expect(resolveEase(ease).easing).toBe('linear')
    }
    expect(warn).toHaveBeenCalledTimes(6)
    warn.mockRestore()
  })
})
