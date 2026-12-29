import { nextTick, shallowRef } from 'vue'
import { describe, expect, it, vi } from 'vitest'
import { createBufferedProxy } from '../../src/runtime/app/utils/proxy/create-buffered-proxy'

describe('createBufferedProxy methods', () => {
  it('calls custom methods before the instance ref is populated', async () => {
    const instance = shallowRef<{ record: () => void } | null>(null)
    const patch = vi.fn(async (callback: () => void) => {
      callback()
      await nextTick()
    })

    const { proxy } = createBufferedProxy(instance, {
      chainableMethods: new Set(['record']),
      ownMethods: { patch },
    })

    let ran = false
    const customMethod = Reflect.get(proxy, 'patch')
    expect(typeof customMethod).toBe('function')
    await customMethod(() => {
      ran = true
    })

    expect(patch).toHaveBeenCalledTimes(1)
    expect(ran).toBe(true)
  })
})
