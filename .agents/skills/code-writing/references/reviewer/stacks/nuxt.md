# Nuxt: for the reviewer

A finding says which reason below the code goes against, and what it will cost. Read the file of the same name in `writer/` too, where there is one.

**The server and the browser must draw the same page.** `<ClientOnly>`, a value read in `onMounted` and a random number each move the difference somewhere else. State the server needs is in a cookie. State that exists only in the browser, such as items saved in local storage, starts from a default, and is the one fair use of `<ClientOnly>`.

**One server answers many people.** Anything at module level is shared between them. Secrets stay in private `runtimeConfig`, and nothing about one person goes in a shared key or cache.

**Requests stacked by component depth run one after another.** Independent ones start together in the page.

## Facts

- A fetch handler returns `null`, not `undefined`, which makes the browser fetch again.
- Call `useNuxtApp()` before any `await`, and never at module level.
- Every endpoint has a handler, even one that only passes on, or its type loses fields.
- An external API is cached, or every reload spends its rate limit.
- Typecheck with `nuxt typecheck`: plain `tsc` misses generated types.
