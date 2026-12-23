<script setup lang="ts">
const SIZE = 560
const FOLLOW = { duration: 500, ease: 'out(3)' }

const spot = useTemplateRef<HTMLElement>('spot')
const grid = useTemplateRef<HTMLElement>('grid')
const visible = ref(false)

const spotPosition = useAnimatable(spot, { x: FOLLOW, y: FOLLOW })
const gridPosition = useAnimatable(grid, { x: FOLLOW, y: FOLLOW })

function onMove({ clientX, clientY, pointerType }: PointerEvent) {
  if (pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const x = clientX - SIZE / 2
  const y = clientY - SIZE / 2
  const duration = visible.value ? undefined : 0
  spotPosition.x?.(x, duration)
  spotPosition.y?.(y, duration)
  gridPosition.x?.(-x, duration)
  gridPosition.y?.(-y, duration)
  visible.value = true
}

function onLeave() {
  visible.value = false
}

onMounted(() => {
  window.addEventListener('pointermove', onMove, { passive: true })
  document.documentElement.addEventListener('pointerleave', onLeave)
})

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onMove)
  document.documentElement.removeEventListener('pointerleave', onLeave)
})
</script>

<template>
  <div
    aria-hidden="true"
    class="pointer-events-none fixed inset-0 z-0 overflow-hidden text-primary transition-opacity duration-500"
    :class="visible ? 'opacity-100' : 'opacity-0'"
  >
    <div
      ref="spot"
      class="grid-glow-spot absolute top-0 left-0 overflow-hidden"
      :style="{ width: `${SIZE}px`, height: `${SIZE}px` }"
    >
      <div
        ref="grid"
        class="grid-glow-lines absolute top-0 left-0 h-screen w-screen"
      />
    </div>
  </div>
</template>

<style scoped>
.grid-glow-spot {
  mask-image: radial-gradient(closest-side, black, transparent);
}

.grid-glow-lines {
  background-image:
    linear-gradient(to right, color-mix(in oklab, currentColor 3%, transparent) 1px, transparent 1px),
    linear-gradient(to bottom, color-mix(in oklab, currentColor 3%, transparent) 1px, transparent 1px);
  background-size: 40px 40px;
}
</style>
