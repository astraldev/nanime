# Composable Doc Page Spec

Applies to `docs/content/2.composables/`. Document only the `nanime` layer (accepted refs/getters/template refs, build/rebuild/revert triggers, proxy changes, `nanime` gotchas); link AnimeJS docs for upstream options and methods.

## Section order

1. Frontmatter: `title` (exact camelCase export), `description` (one verb-first line ending with a period, naming the AnimeJS fn), `navigation.icon` (`i-hugeicons-*` or `i-solar-*-linear`, chosen for what the page does).
2. Badge row (omit if neither applies):
   ```md
   ::nuxt-link{to="/composables/composable-lifecycle#instant-play"}
   :badge{icon="hugeicons:flash" label="Instant play" size="md" variant="soft"}
   ::
   ::nuxt-link{to="/composables/composable-lifecycle#buffered"}
   :badge{icon="hugeicons:hourglass" label="Buffered" size="md" variant="soft"}
   ::
   ```
3. Opener (max 2 sentences, no heading): sentence 1 wraps `[animeFn()](url){target="_blank"}` (the page's only AnimeJS link); sentence 2 states rebuild and revert triggers.
4. One to three verb-headed `##` task sections, each with one `:render-code-block-preview{src="examples/composables/<Name>Demo.vue"}` (per `demo-spec.md`) and at most one sentence for behaviour the demo cannot show.
5. `## API`:
   - One `ts` signature block (unfolded).
   - One top-level `::field` per argument (never nest `::field`). Copy types verbatim from source. Put `required` only on non-optional args. Put `nanime` additions in a `::::note` inside the field; end descriptions with `Defaults to ...`.
   - Returns sentence naming the proxy kind (`reactive` proxy over a `shallowRef` for `toReactive`, or buffered proxy for `createBufferedProxy`), linking AnimeJS docs, plus a `Member | Type | Notes` table only for members `nanime` changes or owns.
   - Optional single `::collapsible{name="Types"}` listing only exported `nanime` aliases used in the signature.
6. `## Avoid common mistakes` (optional): only `nanime`-specific gotchas not already on `10.composable-lifecycle.md` (`#do-not-destructure-the-returned-instance`, `#properties-do-not-update-templates`, `#read-properties-after-mount`, `#plain-object-targets-must-be-reactive`). One `###` per idea, wrong/right code block, one paragraph (symptom, cause, fix). No `::tip` or `::note` here.
7. `## See also` (always last, max 3 links, no AnimeJS links).

## Callouts and invariants

- Callout ladder: `::tip` (optional), `::note` (side info), `::warning` (silent failure), `::caution` (leak/loss). Max 1 per section, 1–2 sentences, no code block.
- Put `{lang="ts-type"}` on every inline type in prose; mention a type name in prose at most once per page.
- Never put `|` inside a table cell (write unions with `or`).
- Link caveats inline on the phrase they explain, not as trailing "See ..." tails.
