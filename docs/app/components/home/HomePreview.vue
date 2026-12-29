<script setup lang="ts">
import { stagger } from '#nanime/utils'

const features = [
  { icon: 'i-solar-import-linear', title: 'Auto-imported', text: 'Use it without an import' },
  { icon: 'i-hugeicons-server-stack-01', title: 'SSR-safe', text: 'Waits for the DOM' },
  { icon: 'i-solar-refresh-linear', title: 'Reactive', text: 'Rebuilds when a ref changes' },
  { icon: 'i-hugeicons-clean', title: 'Cleans up', text: 'Reverts on unmount' },
]

const modes = [
  { label: 'One by one', gap: 150 },
  { label: 'All at once', gap: 0 },
]

const icons = useTemplateRef('icons')
const gap = ref(150)

useWaapiAnimate(icons, () => ({
  rotate: [0, -20, 16, -10, 0, 0, 0, 0, 0],
  delay: stagger(gap.value),
  duration: 2000,
  loop: true,
}))
</script>

<template>
  <div class="flex flex-col gap-8 px-6 py-8 lg:px-8 lg:py-10">
    <div class="flex flex-wrap items-center gap-2 text-xs">
      <button
        v-for="mode in modes"
        :key="mode.label"
        type="button"
        class="demo-button"
        :class="{ 'demo-button-active': gap === mode.gap }"
        :aria-pressed="gap === mode.gap"
        @click="gap = mode.gap"
      >
        {{ mode.label }}
      </button>
    </div>
    <ul class="my-0! grid list-none gap-3 ps-0! sm:grid-cols-2">
      <HomeToast
        v-for="{ icon, title, text } in features"
        :key="title"
        :title="title"
        :text="text"
      >
        <template #icon>
          <span
            ref="icons"
            class="grid origin-top"
          >
            <UIcon
              :name="icon"
              class="size-5"
            />
          </span>
        </template>
      </HomeToast>
    </ul>
  </div>
</template>
