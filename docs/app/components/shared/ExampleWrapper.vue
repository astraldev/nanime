<script setup lang="ts">
import type { Ref } from 'vue'

export type ExampleAction = {
  label: string
  run: () => void
  active?: boolean
  runAfterMs?: number
}

export type ExampleSlider = {
  value: number
  min?: number
  max?: number
  step?: number
  onInput: (value: number) => void
}

export type ExampleTimer = {
  readonly currentTime: number
  readonly isRunning: Readonly<Ref<boolean>>
}

const props = withDefaults(defineProps<{
  actions?: ExampleAction[]
  slider?: ExampleSlider
  timer?: ExampleTimer
  status?: string
  scrambleStatus?: boolean
  resizable?: boolean
}>(), { resizable: true })

const statusEl = useTemplateRef('statusEl')

const runsItself = computed(() => props.actions?.some(action => action.runAfterMs))
const runningAction = ref<ExampleAction>()
const statusText = computed(() => runsItself.value ? runningAction.value?.label : props.status)
let nextRun: ReturnType<typeof setTimeout> | undefined

function runInTurn(index: number) {
  const action = props.actions?.[index]
  if (!props.actions || !action) return
  if (!document.hidden) {
    runningAction.value = action
    action.run()
  }
  const nextIndex = (index + 1) % props.actions.length
  const waitMs = props.actions[nextIndex]?.runAfterMs
  if (waitMs) nextRun = setTimeout(() => runInTurn(nextIndex), waitMs)
}

onMounted(() => {
  if (runsItself.value) runInTurn(0)
})
onBeforeUnmount(() => clearTimeout(nextRun))

if (props.scrambleStatus || runsItself.value) {
  useScrambleText(statusEl, {}, () => ({
    text: statusText.value ?? '',
    duration: 500,
    ease: 'outQuad',
  }))
}

const elapsed = ref(0)
let frame = 0

function readTimer() {
  if (!props.timer) return
  elapsed.value = props.timer.currentTime
  frame = props.timer.isRunning.value ? requestAnimationFrame(readTimer) : 0
}

watch(() => props.timer?.isRunning.value, () => {
  cancelAnimationFrame(frame)
  readTimer()
})

onBeforeUnmount(() => cancelAnimationFrame(frame))

function onSliderInput(event: Event, slider: ExampleSlider) {
  if (!(event.target instanceof HTMLInputElement)) return
  slider.onInput(Number.parseFloat(event.target.value))
}
</script>

<template>
  <div
    class="example-wrapper relative p-4 rounded-lg flex flex-col gap-4 border border-primary/20 bg-primary/5 backdrop-blur"
    :class="{ 'is-resizable': resizable }"
  >
    <span
      v-if="timer"
      class="absolute top-3 right-4 w-20 text-right font-mono text-xs tabular-nums text-primary/70"
    >
      {{ Math.round(elapsed) }}ms
    </span>

    <slot />

    <div
      v-if="actions?.length || slider || statusText"
      class="flex flex-wrap gap-3 items-center justify-between text-xs"
    >
      <div
        v-if="actions?.length && !runsItself"
        class="flex flex-wrap gap-2"
      >
        <button
          v-for="action in actions"
          :key="action.label"
          class="demo-button"
          :class="{ 'demo-button-active': action.active }"
          @click="action.run"
        >
          {{ action.label }}
        </button>
      </div>

      <span
        v-if="statusText"
        ref="statusEl"
        class="font-mono text-primary/70"
      >
        {{ statusText }}
      </span>

      <input
        v-if="slider"
        type="range"
        :min="slider.min ?? 0"
        :max="slider.max ?? 1"
        :step="slider.step ?? 0.001"
        :value="slider.value"
        class="basis-full accent-primary cursor-pointer h-1.5 bg-primary/20 rounded-lg appearance-none"
        @input="onSliderInput($event, slider)"
      >
    </div>
  </div>
</template>

<style>
@reference "~/assets/css/main.css";

.example-wrapper.is-resizable {
  resize: horizontal;
  overflow: auto;
  width: 100%;
  min-width: 16rem;
  max-width: 100%;
}

.simple-box {
  @apply rounded-md h-8 bg-primary grid place-items-center font-semibold backdrop-blur-md;
}

.demo-button {
  @apply px-2.5 py-1 rounded border font-semibold cursor-pointer;
  @apply bg-primary/5 text-primary border-primary/20 hover:bg-primary/10;
  transition: background-color 150ms ease;
}

.demo-button-active {
  @apply bg-primary text-black border-primary hover:bg-primary;
}

.spot {
  @apply py-1 w-12 px-1.5 z-10 grid place-items-center;
  @apply border border-dashed border-primary/35 rounded font-bold font-mono;

  background-image: repeating-linear-gradient(
    45deg,
    color-mix(in hsl, var(--color-primary), transparent 80%) 0,
    color-mix(in hsl, var(--color-primary), transparent 80%) 1px,
    transparent 1px,
    transparent 6px
  );
}
</style>
