<script setup lang="ts">
import ExampleWrapper, { type ExampleAction } from '~/components/shared/ExampleWrapper.vue'

const restartBoxes = useTemplateRef('restartBoxes')
const keepTimeBoxes = useTemplateRef('keepTimeBoxes')
const count = ref(3)

const params = {
  y: 24,
  duration: 1200,
  ease: 'inOutQuad',
  alternate: true,
  loop: true,
}

useAnimate(restartBoxes, params)
useAnimate(keepTimeBoxes, params, { rebuild: 'keepTime' })

const actions: ExampleAction[] = [
  { label: 'Add item', run: () => (count.value = Math.min(5, count.value + 1)) },
  { label: 'Remove item', run: () => (count.value = Math.max(1, count.value - 1)) },
]
</script>

<template>
  <ExampleWrapper :actions="actions">
    <div class="grid gap-6 font-mono text-xs sm:grid-cols-2">
      <div class="flex flex-col gap-3">
        <span>'restart'</span>
        <div class="flex h-16 gap-2">
          <div
            v-for="item in count"
            :key="item"
            ref="restartBoxes"
            class="size-10 rounded-lg bg-primary"
          />
        </div>
      </div>
      <div class="flex flex-col gap-3">
        <span>'keepTime'</span>
        <div class="flex h-16 gap-2">
          <div
            v-for="item in count"
            :key="item"
            ref="keepTimeBoxes"
            class="size-10 rounded-lg bg-primary"
          />
        </div>
      </div>
    </div>
  </ExampleWrapper>
</template>
