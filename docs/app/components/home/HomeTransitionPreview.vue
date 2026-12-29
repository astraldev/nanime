<script setup lang="ts">
import playful from 'nanime/presets/playful'

provideAnimeDefaults({ preset: playful })

const allFeatures = [
  { icon: 'i-hugeicons-text-font', title: 'Text', text: 'Split it or scramble it' },
  { icon: 'i-hugeicons-drag-03', title: 'Drag', text: 'Snap, bounds and release' },
  { icon: 'i-hugeicons-mouse-scroll-01', title: 'Scroll', text: 'Animate with the page' },
  { icon: 'i-hugeicons-dashboard-square-02', title: 'Layout', text: 'Move to a new position' },
]

const features = ref(allFeatures.slice(1))

function add() {
  const next = allFeatures.find(({ title }) => !features.value.some(feature => feature.title === title))
  if (next) features.value.unshift(next)
}

function remove(title: string) {
  features.value = features.value.filter(feature => feature.title !== title)
}
</script>

<template>
  <div class="flex min-h-100 sm:min-h-64 flex-col gap-8 px-6 py-8 lg:px-8 lg:py-10">
    <div class="text-xs">
      <button
        type="button"
        class="demo-button disabled:cursor-default disabled:opacity-40"
        :disabled="features.length === allFeatures.length"
        @click="add"
      >
        Add a feature
      </button>
    </div>
    <AnimeTransitionGroup
      tag="ul"
      class="relative my-0! grid list-none gap-3 ps-0! sm:grid-cols-2"
    >
      <HomeToast
        v-for="{ icon, title, text } in features"
        :key="title"
        :title="title"
        :text="text"
      >
        <template #icon>
          <UIcon
            :name="icon"
            class="size-5"
          />
        </template>
        <button
          type="button"
          class="grid size-7 cursor-pointer place-items-center rounded text-muted hover:text-primary"
          :aria-label="`Remove ${title}`"
          @click="remove(title)"
        >
          <UIcon name="i-hugeicons-cancel-01" />
        </button>
      </HomeToast>
    </AnimeTransitionGroup>
  </div>
</template>
