---
name: create-composable
description: Workflow and nanime helpers for creating SSR-safe, memory-safe composables wrapping AnimeJS utilities.
---

Follow `code-writing` for code quality, TypeScript, reactivity, and tests. This file lists only `nanime`-specific wiring and helpers.

## Files and wiring

1. Create `src/runtime/app/composables/use<Name>.ts` exporting `function use<Name>(...)`. Auto-imported via `addImportsDir` in `src/module.ts`.
2. Re-export it from `src/runtime/app/public/composables.ts` so `#nanime/composables` exposes it.
3. Import AnimeJS runtime values from subpath entries only (`animejs/animation`, `animejs/utils`, etc.), never the top-level `'animejs'` barrel. Type-only imports from `'animejs'` are fine.
4. Add any new `animejs/*` subpath to `ANIMEJS_ENTRIES` in `src/module.ts`.
5. Put public types in `src/runtime/app/public/types/` (JSDoc on every exported type and option, with `@default` where applicable). Put parameter proxies under `src/runtime/app/public/proxies/` with matching `#nanime/proxies/*` aliases in `src/module.ts`.
6. Check `node_modules/animejs/dist/modules/<module>/` for the supported range (`^4.5.0 || ^5.0.0`); dynamically import APIs added later with a no-op fallback.

## Helpers to reuse

- Lifecycle & reactivity (`../utils/vue-helpers`): `useMounted`, `tryOnScopeDispose`, `toReactive`, `warnOutsideComponent` (no runtime `@vueuse/core` dependency).
- Targets (`../utils/targets`, `../utils/target-list`): `normalize*Target`, `hasTargets`, `sameTargets`, `trackTargetList`.
- Dual-mode flag (`../utils/instance/instance-management`): `AnimationComponentFlags`, `getAnimationComponentFlag`.
- Return value (`../utils/proxy`): `createBufferedProxy` (for chainable/buffered APIs), or `toReactive(shallowRef)` + `markNanimeInstance(result, ref)` so `sync()`/`link()` unwrap it.
- Shared behaviour: `useReducedMotion` (`../utils/reduced-motion`), `useComposableDefaults` / `omitUndefined` (`../utils/component-defaults`), `MakeRefable` / `normalizeReffable` (`../utils/instance/make-reffable`).
- Cleanup: revert previous instances before replacing them, and revert in `tryOnScopeDispose`.

## Deliverables

- Docs page in `docs/content/2.composables/` (follow `create-docs/references/composable-page-spec.md`).
- Live demo in `docs/app/components/content/examples/composables/` (follow `create-docs/references/demo-spec.md`).
- Card link in `docs/content/2.composables/0.introduction.md`.
- Unit tests in `test/unit/`, or regression tests in `../nanime-tests` (never committed here).
- Verify with `pnpm lint`, `pnpm test:types`, and `pnpm test`.
