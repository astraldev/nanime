<script setup lang="ts">
import ExampleWrapper from '~/components/shared/ExampleWrapper.vue'
</script>

<template>
  <ExampleWrapper :resizable="false">
    <AnimeDraggableContainer class="track relative h-10 w-66 text-primary/40">
      <AnimeDraggable
        class="h-10 w-6 rounded-lg bg-primary"
        :options="{ x: { snap: 24 }, y: false }"
      />
    </AnimeDraggableContainer>
  </ExampleWrapper>
</template>

<style scoped>
.track {
  background: linear-gradient(to right, currentColor 1px, transparent 1px) 12px 0 / 24px 100%;
}
</style>
