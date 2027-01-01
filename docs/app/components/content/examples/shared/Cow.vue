<script setup lang="ts">
const props = defineProps<{
  /** Point to look at, in pixels from the cow's mouth. The cow moos when the point is over 1px away. */
  lookAt: { x: number, y: number }
}>()

const maxPupilShift = 6

const distance = computed(() => Math.hypot(props.lookAt.x, props.lookAt.y))
const isMooing = computed(() => distance.value > 1)

const gaze = computed(() => {
  const shift = isMooing.value ? Math.min(maxPupilShift, distance.value / 8) / distance.value : 0
  return { x: props.lookAt.x * shift, y: props.lookAt.y * shift }
})
</script>

<template>
  <svg
    viewBox="0 0 200 200"
    role="img"
    aria-label="Cow"
    class="overflow-visible"
  >
    <g
      class="head"
      :style="{ transform: `rotate(${gaze.x}deg)` }"
    >
      <path
        d="M62 46 Q46 34 52 14 Q66 22 78 38 Z M138 46 Q154 34 148 14 Q134 22 122 38 Z"
        class="fill-amber-200"
      />
      <path
        d="M52 62 Q20 46 8 66 Q22 88 54 80 Z M148 62 Q180 46 192 66 Q178 88 146 80 Z"
        class="fill-neutral-700"
      />
      <path
        d="M100 32 C140 32 154 58 150 92 L142 150 H58 L50 92 C46 58 60 32 100 32 Z"
        class="fill-white stroke-neutral-300"
      />
      <path
        d="M104 32 C140 32 154 58 150 92 L148 106 C122 108 108 84 112 58 Z"
        class="fill-neutral-700"
      />
      <ellipse
        cx="100"
        cy="148"
        rx="52"
        ry="34"
        class="fill-pink-300"
      />
      <path
        d="M78 134 v8 M122 134 v8"
        stroke-width="7"
        stroke-linecap="round"
        class="stroke-pink-500"
      />
      <ellipse
        cx="100"
        cy="160"
        rx="12"
        :ry="isMooing ? 10 : 2"
        class="mouth fill-pink-800"
      />
      <g
        v-for="eye in [74, 126]"
        :key="eye"
      >
        <circle
          :cx="eye"
          cy="88"
          r="13"
          class="fill-white stroke-neutral-300"
        />
        <circle
          :cx="eye"
          cy="88"
          r="6"
          class="pupil fill-neutral-900"
          :style="{ transform: `translate(${gaze.x}px, ${gaze.y}px)` }"
        />
      </g>
    </g>
    <text
      v-if="isMooing"
      x="176"
      y="24"
      class="fill-current font-semibold"
    >Moo!</text>
  </svg>
</template>

<style scoped>
.head {
  transform-origin: 50% 90%;
  transition: transform 200ms ease-out;
}

.pupil {
  transition: transform 100ms ease-out;
}

.mouth {
  transition: ry 150ms ease-out;
}
</style>
