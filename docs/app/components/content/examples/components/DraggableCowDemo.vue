<script setup lang="ts">
import ExampleWrapper from '~/components/shared/ExampleWrapper.vue'
import Cow from '../shared/Cow.vue'
import Daisy from '../shared/Daisy.vue'

const daisyOffset = ref({ x: 0, y: 0 })
</script>

<template>
  <ExampleWrapper :resizable="false">
    <div class="relative size-48">
      <Cow :look-at="daisyOffset" />
      <AnimeDraggableContainer class="absolute top-32 left-23">
        <AnimeDraggable
          class="size-14"
          :options="{
            containerFriction: 0,
            onUpdate: ({ x, y }) => (daisyOffset = { x, y }),
          }"
        >
          <Daisy />
        </AnimeDraggable>
      </AnimeDraggableContainer>
    </div>
  </ExampleWrapper>
</template>
