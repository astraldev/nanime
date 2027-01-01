<script setup lang="ts">
import type { AnimationParams } from '#nanime/types'
import ExampleWrapper, { type ExampleAction } from '~/components/shared/ExampleWrapper.vue'

const keepValueBox = useTemplateRef('keepValueBox')
const blendBox = useTemplateRef('blendBox')
const isSpinning = ref(false)

const params = (): AnimationParams => (isSpinning.value
  ? { rotate: [0, 360], duration: 1000 }
  : {
      x: ['0cqw', '85cqw'],
      duration: 3500,
      ease: 'linear',
    })

useAnimate(keepValueBox, params, { rebuild: 'keepValue' })
useAnimate(
  blendBox,
  () => ({ ...params(), composition: 'blend' }),
  { rebuild: 'keepValue' },
)

const actions: ExampleAction[] = [
  { label: 'Slide', run: () => (isSpinning.value = false), runAfterMs: 2500 },
  { label: 'Spin', run: () => (isSpinning.value = true), runAfterMs: 1500 },
]
</script>

<template>
  <ExampleWrapper :actions="actions">
    <div
      class="grid gap-6 font-mono text-xs sm:grid-cols-2"
    >
      <div class="flex flex-col gap-3">
        <span>'keepValue'</span>
        <div class="@container rounded-lg bg-primary/10">
          <div
            ref="keepValueBox"
            class="aspect-square w-[15cqw] rounded-lg bg-primary"
          />
        </div>
      </div>
      <div class="flex flex-col gap-3">
        <span>'keepValue' + 'blend'</span>
        <div class="@container rounded-lg bg-primary/10">
          <div
            ref="blendBox"
            class="aspect-square w-[15cqw] rounded-lg bg-primary"
          />
        </div>
      </div>
    </div>
  </ExampleWrapper>
</template>
