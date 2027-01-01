# Tooling

Write down the answers that decide something.

## Which tool

1. **Does the project already have one for this job?** Use it. The list below is for a new project, or a job nothing covers yet. A tool is added when its job comes up, never because it is listed. The reason outlasts the tool: if a better one fits it, suggest that.

| Job | Reach for | Why |
| --- | --- | --- |
| Packages | `pnpm` | The default. A project already on Bun stays on it |
| Lint and format | `oxlint` with `oxfmt`: single quotes, no semicolons, 95 characters | Speed |
| Commit hooks | `lefthook` with `commitlint` | One file shows every hook, and it passes on staged files and stages the fixes itself. `husky` needs a script for each hook, and `lint-staged` beside it |
| Unit tests | `vitest` | The strongest test tool for a JavaScript project today. React Native uses `jest` |
| Browser tests | Playwright | Drives Chromium, Firefox and WebKit, and several tabs. Cypress still calls its WebKit support experimental |
| Building a library | `tsdown` | One short config gives the code, the types and the `exports` map, and leaves peer dependencies out of the bundle |
| A plugin that several bundlers use | `unplugin` | Well maintained (unjs) |
| Command-line tool | `citty`, with `consola` for output | Well maintained (unjs) |
| Questions in a terminal | `@clack/prompts` | Small, looks finished as it is, and one handler covers cancelling. `@inquirer/prompts` when a kind of question is missing |
| Merging options, addresses | `defu`, `ufo` | Well maintained (unjs) |
| Hard regexes | `magic-regexp` | Reads as what it matches |
| Small helpers | `es-toolkit` | The line says what it does, and unused parts are dropped |
| Checking data from outside | `zod` in a big project, `valibot` in a small hobby one | A big project uses the one the user knows |
| Dates | `date-fns` | For more than one line of arithmetic |
| Vue: variants | `cva` | Easier for agents to maintain |
| Vue: helpers | VueUse | The standard set |
| Vue: stores | Pinia | No other store fits Vue as well |
| Vue: unstyled controls | `reka-ui` | The one the user knows. Another is fine |
| Changelog and version | `changelogen` | Well maintained (unjs) |

2. **Is there nothing here for it?** Look at unjs first, then ask as in [`dependencies.md`](./dependencies.md).

## Scripts

1. **What language is this project in?** Its scripts are in the same one, also a script that runs once, because the person who reads it already knows that language. A TypeScript project has TypeScript scripts. Shell only when TypeScript cannot do it.
2. **Will it be run again?** If not, type it once and do not keep it.

## When checks run

1. **Can this check change files?** Lint can, with its fixes, so it runs on commit, on what is staged. The commit message is checked there too.
2. **Does it only find problems?** Tests do, and they are slow, so they run once on push and not on every commit.
3. **Is it CI, for a library?** Test every part: its callers rely on all of it. For an app, test what changed.

## Commits

1. **Whose work is it?** The developer's. No `Co-Authored-By` and no "Generated with" line, also when your own setup asks for one.

## Releases

1. **Is every feature in, and is it stable?** Only the user can say, so a release needs their signal and their approval. Without both, do not release, raise the version or touch the changelog.
