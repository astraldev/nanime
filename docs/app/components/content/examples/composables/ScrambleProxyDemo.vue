<script setup lang="ts">
import { scrambleText } from '#nanime/proxies/text'
import ExampleWrapper, { type ExampleAction } from '~/components/shared/ExampleWrapper.vue'

const title = useTemplateRef('title')

const animation = useAnimate(title, {
  innerHTML: scrambleText({ text: 'nanime' }),
  duration: 1200,
})

const actions: ExampleAction[] = [
  { label: 'Replay', run: () => animation.restart() },
]
</script>

<template>
  <ExampleWrapper :actions="actions">
    <p
      ref="title"
      class="font-mono text-lg"
    >
      nuxt
    </p>
  </ExampleWrapper>
</template>
