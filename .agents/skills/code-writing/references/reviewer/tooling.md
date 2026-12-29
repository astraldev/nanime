# Tooling: for the reviewer

A finding says which reason below the code goes against, and what it will cost. Read the file of the same name in `writer/` too, where there is one.

**Custom build code breaks on the next upgrade, and only its author can fix it.** Use the standard bundler, its official hooks, or a fix upstream before a patch. Nothing is kept by hand that can be derived from the source.

**What runs locally and in CI should be the same command, so a red build can be reproduced.** Scripts have the same names in every package.

**A lint rule should catch real mistakes without a human.** If people work round it, it is the wrong rule. An exception in the code hides the next mistake.

## Facts

- No shell or git command inside a config file: the build fails where the tool is missing.
- Hooks that run before install cannot use dev dependencies.
- The changelog and version come from the release script, never by hand.
