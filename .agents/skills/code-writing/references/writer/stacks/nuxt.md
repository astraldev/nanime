# Nuxt

Write down the answers that decide something. [`vue.md`](./vue.md) applies too.

## When a page is built

1. **Has the user said?** They pick this for each project. If they have not, ask, and suggest building every page ahead of time: it costs the least to serve.
2. **Does the data change between visits?** If it hardly does, build ahead. Name what changes when you suggest anything else.

## Data

1. **Which page needs this data?** Fetch it there, with `useFetch` or `useAsyncData` in the page. Fetches inside nested components wait for each other, and the page is slower for it.
2. **Does it have to pass through a store, or take several steps?** Then a composable does it. See [`state.md`](../state.md).
3. **Should the page wait for it, or open first and show that it is loading?** That is the user's decision. Ask.

## Imports

1. **Is this an app?** Let Nuxt import Vue's functions, composables and components, unless the project already writes them by hand.
2. **Is this a module others install?** Import everything explicitly: auto-import does not reach inside `node_modules`.

## Running in the browser

1. **What kind of project is this?** In a server-rendered app, `useMounted()` around code that already works on the server hides the real fault. A module that cannot know where it runs, and an app that lives in the browser, do need it.

## A module others install

1. **Who sets this, and when?** An option the browser needs goes into public `runtimeConfig` in `setup`, so it never holds a secret. One that only changes the build stays in the module. If the app may change it while running, `app.config` overrides it. One plugin merges the two and provides the result.
2. **Who else has to find this injection key?** If a plugin provides it and components in another bundle read it, use `Symbol.for('module-name')`. If only your own components use it, use a plain `Symbol`.
