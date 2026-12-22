---
title: nanime
description: 'Anime.js v5 for Nuxt: SSR-safe, auto-imported composables and transitions for animation, scroll, drag and text'
seo:
  title: Anime.js Composables for Nuxt and Vue 3
---

::home-grid-glow
::

::home-hero
---
eyebrow: AnimeJS v5 for Nuxt and Vue
install: pnpx nuxt module add nanime
pitch: Use AnimeJS functions and utilities directly in component setup without using onMounted and other lifecycle hooks.
title: Anime.js composables for Nuxt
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

::home-section{label="Animate with ease" title="Simple, declarative animation definitions" why="Pass a template ref and your parameters. When a ref in them changes, the animation rebuilds"}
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
why: Each one starts when the component mounts and cleans up when it unmounts
link-label: All 11 composables
to: /composables/introduction
---
  :::home-cards
    ::::home-card{name="useAnimate" to="/composables/use-animate"}
    Animate elements using refs, CSS targets with dynamic properties and keyframes
    ::::

    ::::home-card{name="useAnimatable" to="/composables/use-animatable"}
    Smoothly follow a changing value, like a cursor or a meter
    ::::

    ::::home-card{name="useAnimeTimeline" to="/composables/use-anime-timeline"}
    Sequence several animations on one timeline
    ::::

    ::::home-card{name="useSplitText" to="/composables/use-split-text"}
    Split text into characters, words or lines, then animate each piece
    ::::

    ::::home-card{name="useDraggable" to="/composables/use-draggable"}
    Make elements draggable, with snapping, release physics and bounds
    ::::

    ::::home-card{name="useAnimeScroll" to="/composables/use-anime-scroll"}
    Drive an animation from scroll progress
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
