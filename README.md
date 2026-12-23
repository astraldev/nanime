# nanime

[![npm version][npm-version-src]][npm-version-href]
[![npm downloads][npm-downloads-src]][npm-downloads-href]
[![License][license-src]][license-href]
[![Nuxt][nuxt-src]][nuxt-href]
[![release nanime][release-src]][release-href]

`nanime` brings [Anime.js](https://animejs.com/) v4 and v5 to **Nuxt** and **Vue 3** through SSR-safe composables and components, with no `@vueuse/core` dependency. Call composables in `setup()` without `onMounted` boilerplate: they wait for mount, skip server rendering, revert on unmount, and forward the full Anime.js instance API (`play()`, `pause()`, `restart()`, `reverse()`, `seek()`).

- **Nuxt module and standalone Vue 3**: auto-imported in Nuxt 3.13.5+ / Nuxt 4, or import directly from [`nanime/vue`](https://nanimejs.netlify.app/guides/vue) in any Vue 3.5+ app without Nuxt.
- **Dedicated composables for every Anime.js API**: JS animation, native WAAPI (`useWaapiAnimate`, experimental `useWaapiTimeline`), timelines, timers, animatables, layout (FLIP), scroll, drag, split text, and scramble text.
- **Reactive rebuilds with continuity**: pass a `ref` or getter and rebuild on change, with [`rebuild: 'keepTime'` or `'keepValue'`](https://nanimejs.netlify.app/composables/composable-lifecycle) to keep the playhead or current values instead of restarting from scratch.
- **Declarative components**: `<AnimeTransition>`, `<AnimeTransitionGroup>`, `<AnimeLayoutGroup>`, and `<AnimeDraggable>` with built-in transition styles.
- **App-wide configuration**: [defaults](https://nanimejs.netlify.app/guides/defaults), scoped [`provideAnimeDefaults()`](https://nanimejs.netlify.app/guides/defaults#scope-defaults-to-part-of-the-app), [motion presets](https://nanimejs.netlify.app/guides/presets), and [`prefers-reduced-motion`](https://nanimejs.netlify.app/guides/accessibility) support.

## <a name="getting-started">🚀 Getting Started</a>

### Nuxt 3 / Nuxt 4

```bash
npx nuxt module add nanime
```

Composables and components are auto-imported:

```vue
<script setup lang="ts">
const box = useTemplateRef('box')
const anim = useAnimate(box, { x: 200, loop: true, alternate: true })
</script>

<template>
  <div ref="box" @click="anim.paused ? anim.play() : anim.pause()" />
</template>
```

### Vue 3 without Nuxt

Install `nanime` and import composables, components, utilities, and `configureNanime()` from `nanime/vue`:

```bash
npm install nanime
```

```vue
<script setup lang="ts">
import { useTemplateRef } from 'vue'
import { useAnimate } from 'nanime/vue'

const box = useTemplateRef('box')
useAnimate(box, { x: 200, loop: true, alternate: true })
</script>

<template>
  <div ref="box" />
</template>
```

See the [Vue without Nuxt guide](https://nanimejs.netlify.app/guides/vue) for Vite `optimizeDeps`, component registration, and `configureNanime()`.

## <a name="api">📦 Composables, Components & Utilities</a>

### Composables

- [`useAnimate`](https://nanimejs.netlify.app/composables/use-animate): animate CSS properties, transforms, SVG attributes, and JS objects (`animate()`)
- [`useWaapiAnimate`](https://nanimejs.netlify.app/composables/use-waapi-animate): off-main-thread Web Animations API animations (`waapi.animate()`)
- [`useAnimeTimeline`](https://nanimejs.netlify.app/composables/use-anime-timeline): sequence multiple animations on a shared timeline (`createTimeline()`)
- [`useWaapiTimeline`](https://nanimejs.netlify.app/composables/use-waapi-timeline): experimental sequenced CSS tweens on the native WAAPI clock (`#nanime/experimental`)
- [`useAnimeTimer`](https://nanimejs.netlify.app/composables/use-anime-timer): loop and delay callbacks with playback controls (`createTimer()`)
- [`useAnimatable`](https://nanimejs.netlify.app/composables/use-animatable): tween rapidly changing values such as cursor or drag coordinates (`createAnimatable()`)
- [`useAnimeLayout`](https://nanimejs.netlify.app/composables/use-anime-layout): FLIP animations for layout, size, and grid changes (`createLayout()`)
- [`useAnimeScroll`](https://nanimejs.netlify.app/composables/use-anime-scroll): scroll-linked and scroll-triggered animations (`onScroll()`)
- [`useDraggable`](https://nanimejs.netlify.app/composables/use-draggable): draggable elements with snapping, bounds, axis locks, and momentum (`createDraggable()`)
- [`useSplitText`](https://nanimejs.netlify.app/composables/use-split-text): split text into lines, words, and characters (`splitText()`)
- [`useScrambleText`](https://nanimejs.netlify.app/composables/use-scramble-text): scramble and reveal reactive strings (`scrambleText()`)

### Components

- [`<AnimeTransition>`](https://nanimejs.netlify.app/components/transition): enter/leave animations for `v-if`, `v-show`, and keyed swaps
- [`<AnimeTransitionGroup>`](https://nanimejs.netlify.app/components/transition-group): enter, leave, and move animations for `v-for` lists
- [`<AnimeLayoutGroup>`](https://nanimejs.netlify.app/components/layout-group): declarative FLIP layout animations for child elements
- [`<AnimeDraggable>`](https://nanimejs.netlify.app/components/draggable): draggable elements and `v-for` items with optional handle and bounds container
- [Built-in transition styles](https://nanimejs.netlify.app/components/transition-styles): `fade`, `slide-up`, `slide-down`, `slide-left`, `slide-right`, `scale`, and `swap`

### Utilities, Easings & SVG / Text Proxies

Available via `#nanime/*` in Nuxt or from `nanime/vue` in plain Vue apps ([Utilities docs](https://nanimejs.netlify.app/composables/utilities)):

- `#nanime/utils`: `stagger`, `snap`, `round`, `clamp`, `set`, and other Anime.js utilities
- `#nanime/easings`: Anime.js easing helpers and springs
- `#nanime/proxies/svg`: `morphTo`, `createDrawable`, and `createMotionPath` for SVG morphing, line drawing, and motion paths
- `#nanime/proxies/text`: `scrambleText` parameter proxy

## <a name="documentation">📖 Documentation</a>

- [Full documentation](https://nanimejs.netlify.app): interactive live demos on every composable and component page
- [Vue without Nuxt (`nanime/vue`)](https://nanimejs.netlify.app/guides/vue)
- [Composable lifecycle & `rebuild` modes](https://nanimejs.netlify.app/composables/composable-lifecycle)
- [Configuration](https://nanimejs.netlify.app/guides/configuration), [Defaults](https://nanimejs.netlify.app/guides/defaults), [Presets](https://nanimejs.netlify.app/guides/presets), [Performance](https://nanimejs.netlify.app/guides/performance), and [Accessibility](https://nanimejs.netlify.app/guides/accessibility)
- [nanime vs `@juleshry/vue-animejs` and `v-anime`](https://nanimejs.netlify.app/comparisons/vs-vue-packages)
- [nanime vs `@hypernym/nuxt-anime`](https://nanimejs.netlify.app/comparisons/vs-nuxt-modules)
- [Changelog](https://nanimejs.netlify.app/changes/changelog)

## <a name="ai-agents">🤖 AI Agents</a>

Give your coding agent the `nanime` skill so it uses the composables directly instead of plain Anime.js inside `onMounted`:

```bash
npx skills add astraldev/nanime --skill nanime
```

The docs site also exposes an [MCP server](https://nanimejs.netlify.app/getting-started/installation#use-with-ai-agents) (`https://nanimejs.netlify.app/mcp`), [`llms.txt`](https://nanimejs.netlify.app/llms.txt), and [`llms-full.txt`](https://nanimejs.netlify.app/llms-full.txt).

## <a name="versioning">🏷️ Versioning</a>

`nanime` hasn't hit 1.0 yet, so a minor release (0.4 → 0.5) can have breaking changes. Patch releases (0.5.0 → 0.5.1) won't.

The default `^` range in `package.json` only picks up patches, so you move to a new minor when you decide to. The [changelog](https://nanimejs.netlify.app/changes/changelog) lists what changed in each release.

## <a name="local-development">🏠 Local Development</a>

Clone the repo, then:

```bash
pnpm install
pnpm dev      # docs and playground on :3001
pnpm test
```

## <a name="license">⚖️ License</a>

[MIT](https://github.com/astraldev/nanime/blob/main/LICENSE) &copy; 2026 Ekure Edem

<!-- Badges -->
[npm-version-src]: https://img.shields.io/npm/v/nanime/latest.svg?style=flat&colorA=020420&colorB=00DC82
[npm-version-href]: https://npmjs.com/package/nanime

[npm-downloads-src]: https://img.shields.io/npm/dm/nanime.svg?style=flat&colorA=020420&colorB=00DC82
[npm-downloads-href]: https://npm.chart.dev/nanime

[license-src]: https://img.shields.io/npm/l/nanime.svg?style=flat&colorA=020420&colorB=00DC82
[license-href]: https://github.com/astraldev/nanime/blob/main/LICENSE

[nuxt-src]: https://img.shields.io/badge/Nuxt-020420?logo=nuxt
[nuxt-href]: https://nuxt.com

[release-src]: https://github.com/astraldev/nanime/actions/workflows/npm-publish.yml/badge.svg
[release-href]: https://github.com/astraldev/nanime/actions/workflows/npm-publish.yml
