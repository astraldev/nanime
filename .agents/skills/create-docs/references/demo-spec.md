# Demo Component Spec

Applies to `docs/app/components/content/examples/`.

`useCodeBlockPreview` strips `<ExampleWrapper>`, its import, top-level `const actions`, and any top-level `function <name>Action` helper. Keep everything else minimal and copy-pasteable.

- **Controls:** put every button/picker through `ExampleWrapper`'s `actions` prop (`{ label, run, active?, runAfterMs? }`), sliders through `slider`, current choice through `status`. Never hand-write `<button class="demo-button">` or `<select>`. With `runAfterMs` on the actions, the demo runs them in turn by itself, and shows the current label instead of buttons.
- **Handlers:** a one-line handler goes inline in `actions`. Longer logic goes in a named function (`add`, `shuffle`, `toggle`).
- **Every action acts immediately:** picking a style or mode should replay the animation (e.g. bump `:key`).
- **Helpers:** import randomness/helpers (`random`, `randomPick`, `shuffle`, `stagger`) from `#nanime/utils`, `#nanime/easings`, or `#nanime/proxies` — no `Math.random()` sorts or lodash.
- **Visuals:** compact `size-10`/`size-12` boxes with `rounded-lg bg-primary` (theme tokens only, no hex or arbitrary colours), centred with `flex items-center justify-center` or `grid place-items-center`. Use global classes (`simple-box`, `spot`) in templates rather than `@apply`, and add `@reference "~/assets/css/main.css"` at the top of `<style scoped>` when using Tailwind utilities.
- **Code:** strict TypeScript (no `any`, no `as`), no comments, rely on auto-imports except `#nanime/*` and `ExampleAction`.
