<script setup lang="ts">
import { stagger } from '#nanime/utils'
import playful from 'nanime/presets/playful'

provideAnimeDefaults({ preset: playful })

const windows = [
  { title: 'Notes', position: 'left-[7%] top-[calc(50%-195px)]' },
  { title: 'Music', position: 'left-[37%] top-[calc(50%-59px)]' },
  { title: 'Clock', position: 'left-[16%] top-[calc(50%+92px)]' },
  { title: 'Source', position: 'left-[min(61%,calc(100%-224px))] top-[calc(50%+58px)]' },
]

const bars = useTemplateRef<HTMLElement[]>('bars')

useAnimate(bars, {
  scaleY: [0.3, 1],
  delay: stagger(140),
  duration: 600,
  alternate: true,
  loop: true,
  ease: 'inOutSine',
})
</script>

<template>
  <AnimeDraggableContainer class="relative size-full min-h-96">
    <AnimeDraggable
      v-for="{ title, position } in windows"
      :key="title"
      :value="title"
      class="absolute w-52 overflow-hidden rounded-lg border border-default bg-elevated text-sm shadow-xl data-dragging:border-primary"
      :class="position"
    >
      <AnimeDraggableHandle class="flex items-center justify-between border-b border-default px-3 py-2 font-medium text-highlighted">
        {{ title }}
        <UIcon
          name="i-hugeicons-grip-horizontal"
          class="text-muted"
        />
      </AnimeDraggableHandle>
      <div
        class="flex items-center px-3 text-muted"
        :class="title === 'Source' ? 'py-2.5' : 'h-16'"
      >
        <span v-if="title === 'Notes'">Drag me by the title bar</span>
        <div
          v-else-if="title === 'Music'"
          class="flex h-7 items-end gap-1"
        >
          <span
            v-for="bar in 12"
            :key="bar"
            ref="bars"
            class="h-full w-1.5 origin-bottom rounded-full bg-primary"
          />
        </div>
        <NuxtLink
          v-else-if="title === 'Source'"
          to="https://github.com/astraldev/nanime/blob/main/docs/app/components/home/HomeHeroWindows.vue"
          target="_blank"
          class="flex items-center gap-2 text-highlighted transition-colors hover:text-primary"
        >
          <UIcon
            name="i-simple-icons-github"
            class="size-4"
          />
          View on GitHub
        </NuxtLink>
        <span
          v-else
          class="font-mono text-2xl text-highlighted"
        >09:41</span>
      </div>
    </AnimeDraggable>
  </AnimeDraggableContainer>
</template>
