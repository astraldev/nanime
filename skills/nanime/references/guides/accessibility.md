# Accessibility: reduced motion

Docs: https://nanimejs.netlify.app/guides/accessibility

`nanime.reducedMotion` in `nuxt.config.ts` takes `'never'` (default),
`'system'` (follows `prefers-reduced-motion`) or `'always'`. When motion is
reduced, animations from the composables, transitions and groups jump to
their end state. `useDraggable` and `useAnimeScroll` are not affected. To
let visitors choose, call `updateAppConfig({ nanime: { reducedMotion } })`.
Don't add your own `prefers-reduced-motion` checks to animations that
already follow the setting.

These ignore `nanime.reducedMotion`, so check for reduced motion yourself
before running them:

- `animate` and `createTimer` from `#nanime/utils`, because they are the
  plain Anime.js functions.
- `useAnimeTimer`, because it has no end state to jump to and keeps calling
  its callbacks. [use-anime-timer.md](../composables/use-anime-timer.md) has
  a sample with the check.
