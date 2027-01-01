---
name: Create Playground Pages
description: Guide for creating local, uncommitted test pages in docs/app/pages/playground/.
---

Follow `code-writing` for code quality.

## Paths and dev workflow

- Put local, uncommitted pages in `docs/app/pages/playground/<name>.vue` (served at `/playground/<name>` by `pnpm dev` on port 3001). Delete them or move them to `../nanime-tests` when done.
- Add `useSeoMeta({ title: '<Name> playground', robots: 'noindex, nofollow' })`.
- `docs/` loads `dist/`: run `pnpm prepack` after editing `src/`, then reload. If a Tailwind class is missing, touch `docs/app/assets/css/main.css` to trigger a rescan.
- After `pnpm dev:prepare`, restart the dev server and wait for HTTP 200 before navigating. Never kill an already-running dev server.

## Shared comparison helpers (`docs/app/components/playground/`)

- `PlaygroundCompare`: renders its slot once per column inside `PlaygroundDefaultsScope` (shared state across columns).
- `PlaygroundTuning`: column values next to `v-model` sliders.
- `PlaygroundChoice`: `v-model` button group.
- Types (`CompareColumn`, `TuningSlider`): `docs/app/utils/playground.ts`.
- Pass explicit values for the "old default" column (not `{}`).

## AnimeJS playground quirks

- Pass `autoplay: false` when a user button should drive playback.
- Create `onScroll()` observers once, never inside a getter.
- If the preview pane reports `document.visibilityState === 'hidden'`, `requestAnimationFrame` pauses. Drive the engine manually when measuring per frame:

```js
window.requestAnimationFrame = cb => setTimeout(() => cb(performance.now()), 16)
const engine = window.AnimeJS[0].engine
engine.pauseOnDocumentHidden = false
engine.useDefaultMainLoop = false
if (engine.paused) engine.resume()
const tick = async (frames, sample) => {
  const out = []
  for (let i = 0; i < frames; i++) {
    await new Promise(r => setTimeout(r, 16))
    engine.update()
    out.push(sample(i))
  }
  return out
}
```

- Docs styles reach playground pages; prefix custom `@layer` names and scope resets with `:where(.root, .root *)`.
- Verify with numbers (rects, inline styles, live animations via `engine._head`/`_next`), plus `pnpm lint` and `pnpm test:types`.
