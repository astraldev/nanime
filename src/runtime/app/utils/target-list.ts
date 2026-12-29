import { isReactive, isReadonly, isRef, shallowReactive, toRaw, watch, type Ref } from 'vue'

const isPlainRef = (value: unknown): value is Ref<unknown> =>
  isRef(value) && !isReadonly(value) && !('effect' in value)

export function trackTargetList(target: unknown) {
  const raw = toRaw(target)
  if (!isPlainRef(raw)) return

  watch(() => raw.value, (value) => {
    if (Array.isArray(value) && !isReactive(value)) raw.value = shallowReactive(value)
  }, { immediate: true, flush: 'sync' })
}
