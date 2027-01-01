# Component Doc Page Spec

Applies to `docs/content/3.components/`. Aim for 60–100 lines. Link `/guides/defaults` and `/guides/configuration` instead of re-explaining defaults.

## Section order

1. Frontmatter (`title`, `description`, `navigation.icon`, `seo.title`, `seo.description`).
2. Intro: max 2 sentences.
3. One verb-headed `##` task section with one demo.
4. `## API`: one `::field-group` with one `::field` per prop (type verbatim from source, rules inside the field, `Defaults to ...` last). Never use a table or subheadings.
5. Further `##` sections (max one demo each; extra snippets in `::collapsible`). Mention in one sentence that underlying Vue events pass through.
6. `## See also` (max 3 links, always last).

No Events, Slots, Caveats, or Type reference sections.

## Demos

Follow `demo-spec.md`. Use `code: false` when the demo source is mostly button wiring (such as a style picker), and skip duplicating it as a static snippet:

```md
::render-code-block-preview
---
code: false
src: examples/components/TransitionStylesDemo.vue
---
::
```
