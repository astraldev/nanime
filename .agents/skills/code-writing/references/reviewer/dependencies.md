# Dependencies: for the reviewer

A finding says which reason below the code goes against, and what it will cost. Read the file of the same name in `writer/` too, where there is one.

**A package is code you ship and cannot fix.** It earns its place when the problem is harder than the package is heavy. Every import is declared, since an update can drop one that came along with another package, and whatever nothing imports is removed.

**Every visitor pays for the first chunk, whether or not they use it.** Heavy packages, formatters and third-party tags load where they are needed. What is the same for everyone is built ahead.

**An install should give every machine the same tree.** Versions are shared, declared and never forced past an error or a warning, which hides the real conflict.

## Facts

- Never `npm`. Use the project's package manager, else `pnpm`.
- A published library keeps the host framework in `peerDependencies`, and is checked by installing the packed package under strict `pnpm`.
- Set `sideEffects`, so unused parts can be dropped.
