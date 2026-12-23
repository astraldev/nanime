---
title: nanime
description: 'Anime.js v5 composables and components for Nuxt and Vue 3: SSR-safe animations, WAAPI, timelines, layout, scroll, drag and text'
seo:
  title: Anime.js Composables for Nuxt and Vue 3
  description: 'Anime.js v5 and v4 composables and components for Nuxt and standalone Vue 3 apps. SSR-safe, auto-imported in Nuxt, zero VueUse dependency, with WAAPI, timelines, layout, scroll, drag and transitions.'
---

::home-grid-glow
::

::home-hero
---
eyebrow: AnimeJS v5 for Nuxt and Vue 3
install: pnpx nuxt module add nanime
pitch: Use AnimeJS composables and components directly in setup() across Nuxt and standalone Vue 3 apps, without onMounted boilerplate.
title: Anime.js composables for Nuxt and Vue
agent-prompt: |
  Set up nanime in this Nuxt project.
  1. Install the module: pnpx nuxt module add nanime
  2. Install its agent skill: npx skills add astraldev/nanime --skill nanime
  3. Read the docs index: https://nanimejs.netlify.app/llms.txt
---
  :::u-button{size="lg" to="/getting-started/installation"}
  Get started
  :::
::

::home-section
---
label: AI agents
title: Set up your coding agent
why: The skill teaches it the nanime API, and the MCP server lets it search these docs
link-label: Use with AI agents
to: /getting-started/installation#use-with-ai-agents
---
  :::home-cards{pair}
    ::::home-card{name="Agent skill" to="/getting-started/installation#use-with-ai-agents"}
    Teaches your coding agent the composables and transition components. Install:
    
    ```
    npx skills add astraldev/nanime --skill nanime
    ```
    ::::
  
    ::::home-card{name="Docs MCP server" to="/getting-started/installation#use-with-ai-agents"}
    Lets your agent search these docs on its own. Connect:
    
    ```
    claude mcp add --transport http nanime https://nanimejs.netlify.app/mcp
    ```
    ::::
  :::
::

::home-section{label="Animate with ease" title="Simple, declarative animation definitions" why="Pass a template ref and your parameters. When a ref changes, the animation rebuilds, or keeps its playhead with keepTime and keepValue"}
  :::home-animate-demo
  ```ts
  useWaapiAnimate(icons, () => ({
    rotate: [0, -20, 16, -10, 0, 0, 0, 0, 0],
    delay: stagger(gap.value),
    duration: 2000,
    loop: true,
  }))
  ```
  :::
::

::home-section{label="Transitions" title="Animate elements as they enter, leave and move" why="Name a built-in style, or pass your own AnimeJS parameters"}
  :::home-transition-demo
  ```vue
  <template>
    <AnimeTransitionGroup tag="ul">
      <li v-for="feature in features" :key="feature.title">
        {{ feature.title }}
      </li>
    </AnimeTransitionGroup>
  </template>
  ```
  :::
::

::home-section
---
label: Composables
title: A composable for each AnimeJS API
why: Each one starts when the component mounts, cleans up on unmount and forwards AnimeJS playback controls
link-label: All composables and lifecycle rules
to: /composables/introduction
---
  :::home-cards
    ::::home-card{name="useAnimate" to="/composables/use-animate"}
    Animate elements using refs, CSS targets, SVG attributes and keyframes
    ::::

    ::::home-card{name="useWaapiAnimate" to="/composables/use-waapi-animate"}
    Run transform and opacity animations off the main thread with the Web Animations API
    ::::

    ::::home-card{name="useAnimatable" to="/composables/use-animatable"}
    Smoothly follow a changing value, like a cursor or a meter
    ::::

    ::::home-card{name="useAnimeTimeline" to="/composables/use-anime-timeline"}
    Sequence several animations on one shared timeline
    ::::

    ::::home-card{name="useWaapiTimeline" to="/composables/use-waapi-timeline"}
    Experimental sequenced CSS tweens on the browser's native WAAPI clock
    ::::

    ::::home-card{name="useAnimeTimer" to="/composables/use-anime-timer"}
    Run callbacks on a loop or delay with playback controls
    ::::

    ::::home-card{name="useSplitText" to="/composables/use-split-text"}
    Split text into characters, words or lines, then animate each piece
    ::::

    ::::home-card{name="useScrambleText" to="/composables/use-scramble-text"}
    Scramble and reveal reactive strings when their value changes
    ::::

    ::::home-card{name="useDraggable" to="/composables/use-draggable"}
    Make elements draggable, with snapping, release physics and bounds
    ::::

    ::::home-card{name="useAnimeScroll" to="/composables/use-anime-scroll"}
    Drive an animation from scroll progress
    ::::

    ::::home-card{name="useAnimeLayout" to="/composables/use-anime-layout"}
    Animate reorders, resizes and grid changes with FLIP layout transitions
    ::::

    ::::home-card{name="Utilities & SVG proxies" to="/composables/utilities"}
    Easings, stagger, snap, SVG morphTo, createDrawable and createMotionPath
    ::::
  :::
::

::home-section
---
label: Components
title: Components for v-if, v-for and dragging
why: Wrap your markup to animate elements that enter, leave, move or resize, or to make them draggable
link-label: All components
to: /components/transition
---
  :::home-cards{pair}
    ::::home-card{name="<AnimeTransition />" to="/components/transition"}
    Animate elements entering and leaving with `v-if` and `v-show`
    ::::

    ::::home-card{name="<AnimeTransitionGroup />" to="/components/transition-group"}
    Animate list items entering, leaving and moving in a `v-for`
    ::::

    ::::home-card{name="<AnimeLayoutGroup />" to="/components/layout-group"}
    A component form of `useAnimeLayout` that animates its children's layout changes
    ::::

    ::::home-card{name="<AnimeDraggable />" to="/components/draggable"}
    Make each item in a `v-for` draggable, with an optional handle and container
    ::::
  :::
::

::home-section
---
label: Guides
title: Vue 3 support, presets and package comparisons
why: Use nanime outside Nuxt, configure app-wide motion or compare it with other AnimeJS packages
link-label: Configuration guide
to: /guides/configuration
---
  :::home-cards{pair}
    ::::home-card{name="Vue without Nuxt" to="/guides/vue"}
    Import composables, components and `configureNanime()` from `nanime/vue` in any Vue 3 app
    ::::

    ::::home-card{name="Defaults & presets" to="/guides/presets"}
    Set motion presets, app-wide defaults and scoped overrides with `provideAnimeDefaults()`
    ::::

    ::::home-card{name="nanime vs vue-animejs" to="/comparisons/vs-vue-packages"}
    Compare `nanime` with `@juleshry/vue-animejs` and `v-anime` across features and setup
    ::::

    ::::home-card{name="nanime vs nuxt-anime" to="/comparisons/vs-nuxt-modules"}
    Compare `nanime` with `@hypernym/nuxt-anime` and plain AnimeJS in Nuxt
    ::::
  :::
::
