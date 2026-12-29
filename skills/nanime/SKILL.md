---
name: nanime
description: |
  Build animations in a Nuxt app with nanime, the Nuxt module wrapping Anime.js v5.
  Use when animating elements, text, SVG or scroll in Nuxt, or when redrawing a canvas or WebGL
  shader on a loop (instead of requestAnimationFrame or VueUse's useRafFn): useAnimate, useWaapiAnimate,
  useAnimatable, useAnimeTimeline, useAnimeTimer, useDraggable, useSplitText, useScrambleText,
  useAnimeScroll, useAnimeLayout, <AnimeTransition>, <AnimeTransitionGroup>,
  <AnimeLayoutGroup>, <AnimeDraggable>, transition styles, component defaults, provideAnimeDefaults,
  the #nanime/* aliases, the experimental useWaapiTimeline from
  #nanime/experimental, and nanime/vue for a Vue app without Nuxt. Also use when an effect seems to need raw animejs, GSAP or CSS
  transition classes. Most mistakes here do not throw; they animate the wrong thing.
---

# nanime

The composables own an Anime.js instance, rebuild it when reactive inputs
change, and revert it on unmount. They wait for mount, so they are SSR-safe.
Composables and components are auto-imported and auto-registered.

Don't drop to `onMounted` with raw `animejs` imports, and don't reach for GSAP
or transition CSS. The effect almost always has a nanime path.

## Pick the tool

| Building | Use | Details |
|---|---|---|
| Animating elements, refs, arrays, plain objects | `useAnimate` (`useWaapiAnimate` for the Web Animations API) | [use-animate.md](references/composables/use-animate.md) |
| Values set imperatively at speed (cursor follow, live counter) | `useAnimatable` | |
| Callbacks on a loop or delay, no targets: canvas redraws, WebGL shader loops, capped frame rates | `useAnimeTimer` | [use-anime-timer.md](references/composables/use-anime-timer.md) |
| Sequencing | `useAnimeTimeline` | [use-anime-timeline.md](references/composables/use-anime-timeline.md) |
| Native WAAPI clock, state toggles, callbacks | `useWaapiTimeline` (experimental, `#nanime/experimental`) | [use-waapi-timeline.md](references/composables/use-waapi-timeline.md) |
| SVG draw, morph and motion path | `#nanime/proxies/svg` inside `useAnimate` or `useAnimeTimeline` | [use-anime-timeline.md](references/composables/use-anime-timeline.md) |
| Scroll-driven animation, or a reveal that plays once on scroll | `useAnimeScroll` | [use-anime-scroll.md](references/composables/use-anime-scroll.md) |
| Text split into lines, words, chars | `useSplitText` | [use-split-text.md](references/composables/use-split-text.md) |
| Scrambling or revealing text | `useScrambleText` | [use-scramble-text.md](references/composables/use-scramble-text.md) |
| Dragging with snap, bounds, axis locks | `<AnimeDraggable>` for `v-for` items, `useDraggable` for one element | [draggable.md](references/components/draggable.md), [use-draggable.md](references/composables/use-draggable.md) |
| `v-if` / `v-show` / keyed enter and leave, crossfades | `<AnimeTransition>` | [transition.md](references/components/transition.md), [transition-styles.md](references/components/transition-styles.md) |
| `v-for` add, remove, reorder, stagger | `<AnimeTransitionGroup>` | [transition-group.md](references/components/transition-group.md) |
| Mounted elements changing position or size (FLIP) | `<AnimeLayoutGroup>`, or `useAnimeLayout` to `await` it | [layout-group.md](references/components/layout-group.md), [use-anime-layout.md](references/composables/use-anime-layout.md) |
| App-wide defaults, presets, `provideAnimeDefaults` | `app.config.ts` | [defaults.md](references/guides/defaults.md) |
| Reduced motion | `nanime.reducedMotion` | [accessibility.md](references/guides/accessibility.md) |
| Fewer renders and smoother animation on a busy page | | [performance.md](references/guides/performance.md) |
| Testing an animation without a browser | | [verifying.md](references/guides/verifying.md) |
| Removed or deprecated Anime.js bindings (string easings, `createSpring`, v3 keyframes) | | [removed-and-deprecated.md](references/guides/removed-and-deprecated.md) |

`useWaapiAnimate` and `useAnimatable` have no page of their own here. Read
their docs pages: https://nanimejs.netlify.app/composables/use-waapi-animate
and https://nanimejs.netlify.app/composables/use-animatable.

A `useAnimatable` setter retargets from the current value and restarts the
tween from its first frame, so speed does not carry over between calls. For
a value retargeted continuously (pointer follow, scroll, audio level), use
an ease that starts fast (`'out(3)'`) and set the lag with the duration. An
ease that starts slow, such as a `spring` or `'inOut'`, restarts slow on
every call and stutters. Keep springs for one-off moves.

For a layout scene with hundreds of elements, the walk itself becomes the
cost. [patch-animejs-tracked-layout](../patch-animejs-tracked-layout/SKILL.md)
patches the installed Anime.js to measure only the named targets.

For an Anime.js parameter, return shape or util, read
https://animejs.com/documentation. nanime passes those through unchanged.
For nanime's own API, read https://nanimejs.netlify.app/llms-full.txt or query
the docs MCP server at https://nanimejs.netlify.app/mcp.

## Aliases

Not auto-imported. Import helpers from these, never from `animejs` directly.

| Alias | Holds |
|---|---|
| `#nanime/types` | Anime.js types (`AnimationParams`, `JSAnimation`, …), `AnimeTransitionStyle`, `AnimationPreset` and `NanimeConfig` |
| `#nanime/utils` | Anime.js utils (`stagger`, `random`, `set`, …), `animate` and `createTimer` for handler code, and `defineAnimationPreset` |
| `#nanime/easings` | `spring`, `cubicBezier`, `steps`, … |
| `#nanime/proxies/svg` | `createMotionPath`, `createDrawable`, `morphTo` |
| `#nanime/proxies/text` | `scrambleText`, for use inside animation parameters |
| `#nanime/proxies` | Both of the above |
| `#nanime/composables` | Every composable, for `composables: false` in `nuxt.config.ts` |
| `#nanime/experimental` | `useWaapiTimeline`, `createWaapiTimeline` and their types. Not auto-imported. |

When another auto-import also uses a nanime composable name, such as
VueUse's `useDraggable`, the build warns and names which one the app gets.
Set `nanime: { aliases: true }` in `nuxt.config.ts` to rename nanime's
(`useAnimeDraggable`). Docs:
https://nanimejs.netlify.app/guides/configuration#fix-auto-import-name-clashes

## Vue without Nuxt

Import everything from `nanime/vue`: composables, components, types,
easings, proxies and utilities. Nothing is auto-imported and the
`#nanime/*` aliases do not exist, so register the components yourself. Call
`configureNanime(app, config)` before the app mounts. `config` has the shape
of the `nanime` key in `app.config.ts`. Docs:
https://nanimejs.netlify.app/guides/vue

## Rules that apply everywhere

Each of these fails without an error.

### Call composables only in `setup`

```ts
function onClick() {
  useAnimate(box, { x: 100 })   // leaks: no effect scope, never reverted
}
```

From a handler or per-frame callback, use `animate` from `#nanime/utils` and
own the handle:

```ts
import { animate } from '#nanime/utils'
import type { JSAnimation } from '#nanime/types'

const pulse = shallowRef<JSAnimation | null>(null)
onScopeDispose(() => pulse.value?.revert())

function highlight(el: HTMLElement) {
  pulse.value?.revert()
  pulse.value = animate(el, { scale: [1, 1.1, 1], duration: 400 })
}
```

When `animate` moves `scrollTop`, stop it with `cancel()`. `revert()` puts
back the position from before the animation, so the page jumps.

To run code after an animation ends, `await` it. Don't wrap `onComplete` in
a `Promise`:

```ts
async function dismiss(el: HTMLElement) {
  pulse.value?.revert()
  pulse.value = animate(el, { opacity: 0, duration: 200 })
  await pulse.value
  el.hidden = true
}
```

If the animation is reverted or cancelled first, the promise never settles
and the code after the `await` never runs. Put cleanup in `onScopeDispose`.

Code of your own that reads an element must also wait for mount.

### Remove the `transform` an entrance leaves behind

A finished animation keeps its last values as inline styles. After `y: [14, 0]`
the element still has `transform: translateY(0px)`, and a `position: fixed`
child, such as a dialog, is then placed against that element instead of the
screen. Revert an entrance that ends on the element's normal look:

```ts
const page = useTemplateRef('page')

useAnimate(page, {
  opacity: [0, 1],
  y: [14, 0],
  onComplete: self => self.revert(),
})
```

### Keep content visible without JavaScript

A composable applies its start values when the component mounts. Until then the
server-rendered element shows its final look, so an element that fades in on
load flashes first. Hide it in CSS, but only when scripts can run:

```css
/* wrong: .title { opacity: 0 } hides the title for good without JavaScript */
@media (scripting: enabled) {
  .title { opacity: 0 }
}
```

Don't revert the entrance of an element you hide this way. `revert()` removes
the inline `opacity: 1`, and the CSS hides the element again.

### Pass composable returns straight in

nanime unwraps a composable's return value to its Anime.js instance, in
parameters and in a timeline's `sync()`. A scroll observer is the usual case:
see [use-anime-scroll.md](references/composables/use-anime-scroll.md).

### Live values do not tick in a template

`{{ animation.progress }}` never updates; the return value tracks the
instance, not the numbers inside it. Copy the value out from a callback:

```ts
const progress = ref(0)
useAnimate(box, { x: 400, onUpdate: self => progress.value = self.progress })
```

### Rebuilds restart the animation

When a reactive target or parameter changes, the composable reverts the old
instance and builds a new one, from the start, unless `rebuild` says
otherwise (`'keepTime'`, `'keepValue'`, which cancels the old instance
instead of reverting it). See
[use-animate.md](references/composables/use-animate.md).

### Give list and layout groups `deps`

Without `deps`, `<AnimeTransitionGroup>` and `<AnimeLayoutGroup>` measure
every element inside them on each re-render. Pass `deps` by default and list
every value whose change moves or resizes items: `:deps="[]"` for list
changes only, `:deps="[view]"` when `view` also resizes items. See
[transition-group.md](references/components/transition-group.md) and
[layout-group.md](references/components/layout-group.md).

### Text a composable rewrites must not re-render

`useScrambleText` and `useSplitText` write into the element, so render the
first value once with `v-once` and hand changes to the composable. See
[use-scramble-text.md](references/composables/use-scramble-text.md) and
[use-split-text.md](references/composables/use-split-text.md).

### Animations and timelines autoplay by default

Anime.js timers default to `autoplay: true`, so a `useAnimate` or
`useAnimeTimeline` built without `autoplay: false` plays once on mount and
finishes before you look. For a demo the user triggers, pass
`autoplay: false` and call `play()` from a control.
