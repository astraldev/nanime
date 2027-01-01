# Vue: for the reviewer

A finding says which reason below the code goes against, and what it will cost. Read the file of the same name in `writer/` too, where there is one.

**Reactivity should follow only what the screen needs.** What the template never reads is a plain variable, and nothing reactive runs on every frame. An outside instance goes in `shallowRef`, since making it deeply reactive changes it.

**A composable that is broken is fixed, not avoided.** A raw call beside it is a second path.

**What Vue cannot see, it cannot clean up.** Listeners and timers made by hand need an end. VueUse already has one.

## Facts

- `watchEffect` loops on parameters that hold callbacks.
- In a library, guard `inject()` with `hasInjectionContext()`.
- Sanitise what goes into `v-html`, and do not loosen it for one use.
- Translation keys are whole literals, never built from a variable, or tools cannot find them.
- An optional slot with a wrapper is guarded by `$slots`.
