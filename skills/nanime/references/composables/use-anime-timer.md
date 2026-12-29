# `useAnimeTimer`

Docs: https://nanimejs.netlify.app/composables/use-anime-timer

Wraps Anime.js `createTimer()` and reverts the timer on unmount. Options:
https://animejs.com/documentation/timer

## Redraw a canvas or shader on a loop

Use `useAnimeTimer` in place of `requestAnimationFrame` or VueUse's
`useRafFn`. Without `frameRate`, `draw` runs on every screen refresh. With
`frameRate: 12` it runs 12 times a second, which is enough for a slow
background. Pause the timer while the canvas is off screen or the visitor
asks for reduced motion. The two checks come from `@vueuse/core`, which
nanime does not install:

```vue
<script setup lang="ts">
import { useElementVisibility, usePreferredReducedMotion } from '@vueuse/core'

const canvas = useTemplateRef('canvas')

function draw(time: number) {
  const context = canvas.value?.getContext('2d')
  if (!context) return
  const { width, height } = context.canvas
  context.clearRect(0, 0, width, height)
  context.fillRect((time / 20) % width, height / 2, 8, 8)
}

const timer = useAnimeTimer({
  autoplay: false,
  frameRate: 12,
  onUpdate: self => draw(self.currentTime),
})

const visible = useElementVisibility(canvas)
const motion = usePreferredReducedMotion()
const running = computed(() => visible.value && motion.value !== 'reduce')

onMounted(() => draw(0))
watch(running, on => on ? timer.resume() : timer.pause())
</script>

<template>
  <canvas ref="canvas" />
</template>
```

- For a WebGL shader, replace the body of `draw`: set the time uniform, then
  draw. The rest of the sample stays the same.
- Keep `autoplay: false`. Without it, the timer starts on mount even when
  the canvas is off screen, because the watcher runs only when `running`
  changes.
- Keep `draw(0)` on mount. With reduced motion the timer never starts, and
  the canvas would stay blank.
- `nanime.reducedMotion` does not pause this timer, so the sample reads the
  system setting. If the app lets visitors choose with `updateAppConfig()`,
  also require `useAppConfig().nanime?.reducedMotion !== 'always'` in
  `running`.
