# Dependency Rules

pnpm 12, strict layout: no `shamefully-hoist`, no `.npmrc`. All pnpm settings live in `pnpm-workspace.yaml`.

- **Declare what you import**: every bare import in `docs/` (Vue, TS, and CSS `@import`) must be a direct dependency in `docs/package.json`, even when docus already brings it in. Match the version docus uses so pnpm keeps one copy.
- **Hoisting**: never turn `shamefully-hoist` back on. It put an h3 v2 prerelease (from a docs dependency) at the root; `@nuxt/test-utils` reads the root h3 version to pick its fetch implementation, took the v2 path, and failed on `import('h3-next/generic')`. No h3 override or `h3-next` alias is needed with a strict layout.
- **Workspace file**: `pnpm-workspace.yaml` holds `catalogs`, `allowBuilds` and, when nothing else works, `overrides`. Don't add `publicHoistPattern` or `peerDependencyRules`.
- **`optimizeDeps` packages**: when a Nuxt module adds a package to `vite.optimizeDeps.include` that `docs/` can't resolve (warning `NUXT_B7002`), declare it in `docs/package.json`.
- **Peer warnings**: fix by version first. If no upstream release fixes it, override that one peer (`parent>peer`), with a comment naming the upstream.
- **Module builder**: `@nuxt/module-builder` is pinned to an exact 2.0 alpha. Before bumping it, build with both versions and compare `dist/`. It needs Node 22.18+, 24.11+ or 26+, so CI can't use an odd Node version.
- **Overrides**: only for a live `pnpm audit` advisory, with the GHSA id in a comment, or a peer range with no upstream fix. Drop it once upstream catches up.
- **Build scripts**: new native deps go in `allowBuilds`; pnpm 12 fails the install on unapproved ones.
- **Release age**: pnpm 12 rejects versions published in the last 24h. If an install flags one, wait or pick the previous version; don't relax the policy.

## Symptoms of an undeclared docs dependency

- Dev server responds 500 with `IPC connection closed`; the real error is above it in the log.
- `Unable to resolve @import "tailwindcss"` or `ENOENT ... open 'tailwindcss'`.
- `NUXT_B7002 ... could not be resolved`.

## Local pnpm

`packageManager` pins pnpm 12. An older global pnpm (10.x) can't switch to it: pnpm 10 installs the new version without running scripts, and pnpm 12 needs its install script to put its native binary in place, so the switch fails with `ENOEXEC`. Update the global pnpm (`pnpm self-update`) instead. CI uses `pnpm/action-setup`, since corepack can't run pnpm 12 either.
