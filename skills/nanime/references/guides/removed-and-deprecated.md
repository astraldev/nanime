# Removed and deprecated Anime.js bindings

Check this before writing nanime code from memory, from v3 examples or from
another library. Everything here still builds. Some of it only logs a warning
and animates wrongly, so a clean build proves nothing.

Written against Anime.js 4.5. In v5 the `steps()`, `linear()`, `irregular()`
and `cubicBezier()` strings work again, but a project can still be on 4.5. When you suspect a binding, grep
`node_modules/animejs/dist/modules/` for `deprecated` and `has been removed`.

| Don't write | Write | What happens otherwise |
|---|---|---|
| `ease: 'cubicBezier(.5, 1, .89, 1)'` | `import { cubicBezier } from '#nanime/easings'`, then `ease: cubicBezier(.5, 1, .89, 1)` | Removed. Warns and runs linear. |
| `ease: 'steps(4)'`, `'irregular(…)'`, `'linear(…)'` | `import { steps, irregular, linear } from '#nanime/easings'`, then `ease: steps(4)` | Same: removed string syntax, runs linear. |
| `createSpring()` | `import { spring } from '#nanime/easings'` | Deprecated. Warns. |
| `text.split()` | `useSplitText`, or `import { splitText } from 'animejs/text'` | Deprecated. |
| `{ value: 80 }` keyframes, `offset` in params | `{ to: 80 }`, and the position as the third argument of `add()` | Ignored with no error. |

Import the easing functions from `#nanime/easings`, never from `animejs`.

`useWaapiAnimate` and `useWaapiTimeline` are the exception for easing: they
take CSS strings (`'cubic-bezier(…)'`, `'steps(…)'`, `'linear(…)'`).

When you find another one, add a row here, not a paragraph in a composable's
reference.
