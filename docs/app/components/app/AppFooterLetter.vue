<script setup lang="ts">
const props = defineProps<{
  letter: string
  pointer?: { x: number, y: number }
}>()

const PULL = 0.24
const RESTING_OFFSET = 0.2

const el = useTemplateRef<HTMLElement>('el')
const closeness = ref(0)

const animatable = useAnimatable(el, {
  x: { duration: 700, ease: 'out(4)' },
  y: { duration: 700, ease: 'out(4)' },
})

watch(() => props.pointer, (pointer) => {
  if (!el.value) return
  if (!pointer) {
    closeness.value = 0
    animatable.x?.(0)
    animatable.y?.(0)
    return
  }

  const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = el.value
  const dx = pointer.x - (offsetLeft + offsetWidth / 2)
  const dy = pointer.y - (offsetTop + offsetHeight * (0.5 + RESTING_OFFSET))

  closeness.value = 1 / (1 + (dx * dx + dy * dy) / (offsetHeight * offsetHeight))
  animatable.x?.(dx * PULL * closeness.value)
  animatable.y?.(dy * PULL * closeness.value)
})
</script>

<template>
  <span
    ref="el"
    class="inline-block transition-colors duration-300"
    :style="{
      translate: `0 ${RESTING_OFFSET}em`,
      color: `color-mix(in oklab, var(--ui-primary) ${Math.round(closeness ** 2 * 100)}%, var(--ui-bg-elevated))`,
    }"
  >{{ letter }}</span>
</template>
