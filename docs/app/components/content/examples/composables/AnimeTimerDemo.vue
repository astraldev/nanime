<script setup lang="ts">
import ExampleWrapper, { type ExampleAction } from '~/components/shared/ExampleWrapper.vue'

const seconds = ref(0)
const loops = ref(0)
const duration = ref(5000)

const timer = useAnimeTimer(() => ({
  duration: duration.value,
  loop: true,
  onUpdate: (self) => {
    seconds.value = Math.floor(self.iterationCurrentTime / 1000)
    loops.value = self.currentIteration
  },
}))

function setDuration(value: number) {
  duration.value = value
  seconds.value = 0
  loops.value = 0
}

const actions = computed<ExampleAction[]>(() => [
  { label: 'Pause', run: () => timer.pause() },
  { label: 'Resume', run: () => timer.resume() },
  { label: '5s loop', run: () => setDuration(5000), active: duration.value === 5000 },
  { label: '10s loop', run: () => setDuration(10000), active: duration.value === 10000 },
])
</script>

<template>
  <ExampleWrapper :actions="actions">
    <div class="flex flex-col items-center gap-1">
      <div class="grid size-16 place-items-center rounded-lg bg-primary text-lg font-medium text-inverted">
        {{ seconds }}s
      </div>
      <div class="text-xs text-muted">
        loop {{ loops }}
      </div>
    </div>
  </ExampleWrapper>
</template>
