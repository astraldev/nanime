import { computed, isReactive, readonly, ref, shallowRef, toRef } from 'vue'
import { describe, expect, it, vi } from 'vitest'
import { trackTargetList } from '../../src/runtime/app/utils/target-list'

describe('trackTargetList', () => {
  it('wraps arrays in writable refs and readonly wrappers over writable refs', () => {
    const writable = ref<number[]>([1, 2])
    trackTargetList(writable)
    expect(isReactive(writable.value)).toBe(true)

    const underlying = shallowRef<number[]>([3, 4])
    const templateRefLike = readonly(underlying)
    trackTargetList(templateRefLike)
    expect(isReactive(underlying.value)).toBe(true)
  })

  it('skips computed refs without warning', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const source = ref([1, 2])
    const derived = computed(() => [...source.value])

    expect(() => trackTargetList(derived)).not.toThrow()
    expect(warn).not.toHaveBeenCalled()
    warn.mockRestore()
  })

  it('skips getter refs created with toRef', () => {
    const items = [1, 2]
    const getterRef = toRef(() => items)

    expect(() => trackTargetList(getterRef)).not.toThrow()
  })

  it('skips writable computed refs without invoking their setter', () => {
    const setter = vi.fn()
    const source = ref([1, 2])
    const writableComputed = computed({
      get: () => [...source.value],
      set: setter,
    })

    expect(() => trackTargetList(writableComputed)).not.toThrow()
    expect(setter).not.toHaveBeenCalled()
  })
})
