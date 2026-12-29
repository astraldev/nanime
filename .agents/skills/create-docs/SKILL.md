---
name: create-docs
description: Project specs for writing and editing nanime Docus documentation pages and live demos.
---

`docs/` is an existing Docus site (`pnpm dev` on port 3001). Follow your writing skill for general prose, plus these project specs:

- `references/prose-style.md` — `nanime` naming, punctuation, and snippet rules.
- `references/composable-page-spec.md` — `docs/content/2.composables/`.
- `references/component-page-spec.md` — `docs/content/3.components/`.
- `references/demo-spec.md` — `docs/app/components/content/examples/`.

## Project MDC rules

- Use the `u-` prefix on Nuxt UI blocks (`::u-page-grid`, `:::u-page-card`, `::u-button`).
- Add `{target="_blank"}` to external links.
- Use action-verb `##` headings (noun titles belong in frontmatter).
- Never put `|` inside a Markdown table cell (Nuxt Studio strips `\|` and splits the cell).
