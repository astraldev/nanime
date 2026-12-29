# Performance

Docs: https://nanimejs.netlify.app/guides/performance

## Write the value the template shows

A clock that shows seconds needs one update a second. Round the time inside
the callback, because Vue skips a render when a ref gets the value it
already holds:

```ts
const seconds = ref(0)

const timer = useAnimeTimer({
  // wrong: seconds.value = self.currentTime renders the component on every frame
  onUpdate: self => seconds.value = Math.floor(self.currentTime / 1000),
})
```

`seconds` is rounded, so read `timer.currentTime` when you need the exact
time, such as when saving it.

## Animate `transform` as one string in WAAPI

Use `useWaapiAnimate` for `opacity` and `transform` animations that play
while the page is busy, such as a page entrance during hydration. The browser
can run them off the main thread, so they stay smooth. Write the movement as
a `transform` string:

```ts
const page = useTemplateRef('page')

useWaapiAnimate(page, {
  opacity: [0, 1],
  // wrong: y: [14, 0]
  transform: ['translateY(14px)', 'none'],
  duration: 300,
})
```

`y`, `scale` and the other short names also play, but Anime.js animates them
through CSS variables such as `--translateY`. The browser updates those on
the main thread, so they stutter when the page is busy.

## Skip elements that are not displayed

An animation on an element hidden with `display: none`, such as a decoration
that a breakpoint hides, still runs on every frame. Check the element in the
handler before animating it:

```ts
import { animate } from '#nanime/utils'

function wiggle(el: HTMLElement) {
  if (!el.checkVisibility()) return
  animate(el, { rotate: [0, 14, -10, 0], duration: 700 })
}
```
