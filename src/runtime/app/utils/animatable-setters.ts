import { engine } from 'animejs/engine'
import type { AnimatablePropertySetter } from 'animejs'

type SetterArguments = Parameters<AnimatablePropertySetter>

export const isAnimatableProperty = (key: string) => !Object.hasOwn(engine.defaults, key)

export function bufferAnimatableSetters<T extends object>(live: object, options: () => object) {
  const pending = new Map<string, SetterArguments>()

  const isSetter = (key: string) => Object.hasOwn(options(), key) && isAnimatableProperty(key)

  const proxy: T = new Proxy(Object.create(live), {
    get(_, key) {
      const value = Reflect.get(live, key)
      if (value !== undefined || typeof key !== 'string' || !isSetter(key)) return value

      return (...args: Partial<SetterArguments>) => {
        const current = Reflect.get(live, key)
        if (typeof current === 'function') return current(...args)
        const [to, duration, ease] = args
        if (to === undefined) return undefined
        const previous = pending.get(key)
        pending.set(key, [to, duration ?? previous?.[1], ease ?? previous?.[2]])
        return proxy
      }
    },
    set: (_, key, value) => Reflect.set(live, key, value),
    deleteProperty: (_, key) => Reflect.deleteProperty(live, key),
    has: (_, key) => Reflect.has(live, key),
    ownKeys: () => Reflect.ownKeys(live),
    getOwnPropertyDescriptor: (_, key) => Reflect.getOwnPropertyDescriptor(live, key),
  })

  function flushSetters() {
    for (const [key, args] of pending) {
      const setter = Reflect.get(live, key)
      if (typeof setter !== 'function') continue
      pending.delete(key)
      setter(...args)
    }
  }

  return { proxy, flushSetters }
}
