<script setup lang="ts">
const pointer = shallowRef<{ x: number, y: number }>()

function onMove(event: PointerEvent) {
  if (!(event.currentTarget instanceof HTMLElement)) return
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const { left, top } = event.currentTarget.getBoundingClientRect()
  pointer.value = { x: event.clientX - left, y: event.clientY - top }
}
</script>

<template>
  <div
    aria-hidden="true"
    class="relative flex h-[0.86em] items-end justify-center overflow-hidden border-t border-default text-[min(27vw,22rem)] leading-none font-bold tracking-tight select-none"
    @pointermove="onMove"
    @pointerleave="pointer = undefined"
  >
    <AppFooterLetter
      v-for="(letter, index) in 'nanime'"
      :key="index"
      :letter="letter"
      :pointer="pointer"
    />
  </div>
</template>
