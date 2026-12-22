<script setup lang="ts">
import ExampleWrapper from '~/components/shared/ExampleWrapper.vue'

const windows = [
  { title: 'Notes', text: 'Buy milk', position: 'left-4 top-4' },
  { title: 'Music', text: 'Paused', position: 'left-28 top-16' },
  { title: 'Clock', text: '09:41', position: 'left-52 top-28' },
]
</script>

<template>
  <ExampleWrapper :resizable="false">
    <AnimeDraggableContainer
      v-slot="{ activeValue }"
      class="relative h-64 w-full max-w-md rounded-lg bg-primary/10"
    >
      <p class="absolute bottom-3 left-4 text-sm">
        Dragging: {{ activeValue ?? 'none' }}
      </p>
      <AnimeDraggable
        v-for="{ title, text, position } in windows"
        :key="title"
        :value="title"
        class="absolute w-36 overflow-hidden rounded-lg bg-primary text-sm text-inverted shadow-lg"
        :class="position"
      >
        <AnimeDraggableHandle class="bg-inverted/20 px-3 py-1.5 font-semibold">
          {{ title }}
        </AnimeDraggableHandle>
        <p class="px-3 py-4">
          {{ text }}
        </p>
      </AnimeDraggable>
    </AnimeDraggableContainer>
  </ExampleWrapper>
</template>
