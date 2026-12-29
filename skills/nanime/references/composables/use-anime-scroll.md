# `useAnimeScroll`

Docs: https://nanimejs.netlify.app/composables/use-anime-scroll

## Pass the ref itself, in a plain object

```ts
// wrong: useAnimeScroll({ target: section.value })
// wrong: useAnimeScroll(() => ({ target: section.value }))
useAnimeScroll({ target: section })
```

A template ref is `null` during setup, so with `section.value` Anime.js falls
back to watching `document.body`. nanime unwraps `target` and `container`
after mount, and builds the observer again when either ref points at another
element.

Unlike the other composables, `useAnimeScroll` does not take a getter or a
`ref` for the whole object. For parameters that change, pass a `ref` as
`enter`, `leave`, `repeat` or `axis`, or make the object `reactive()`.

## On Anime.js 4.5, a still page never goes idle

If a page with `useAnimeScroll` uses CPU when nobody scrolls, read the
version in `node_modules/animejs/package.json`. Upgrade 4.5 to 5.1. With
4.5, Anime.js requests about 60 animation frames a second until the observer is reverted.
Calling `onScroll()` directly does the same, so it is not a workaround.
Anime.js 5.1 stops requesting frames 500ms after the last scroll.

## One observer drives one animation

Pass the returned observer straight in as `autoplay`. nanime unwraps it to
the Anime.js instance:

```ts
const scroll = useAnimeScroll({ target: section, sync: true })
useAnimate(box, { x: 400, autoplay: scroll })
```

Handing one observer to a second animation steals it from the first, which
freezes. Call `useAnimeScroll` once per animation. Observers with the same
params stay in step.

Do not call AnimeJS `onScroll()` inside a parameters getter either. A
getter is read several times per rebuild, and each read builds a new
observer. Create the observer once, outside the getter, or use
`useAnimeScroll`. A scroll-driven timeline is in
[use-anime-timeline.md](use-anime-timeline.md).
