# Writing code: for the reviewer

A finding says which reason below the code goes against, and what it will cost. Read the file of the same name in `writer/` too, where there is one.

**Most wrong code comes from a guess that looked right.** A property that does not exist, an option the library ignores in silence, a helper that was already there. Check each against the installed source, the types and every caller, the forgotten ones too: admin screens, validators, seeds.

**The diff is what the user has to read and trust.** Each unrequested line hides the real change, and may undo something they chose. Look for what nobody asked for: timeouts, retries, caches, flags, options nothing reads. Look for what should be gone: dead branches, logs, stubs, sample data. A rewrite must still do everything the old code did. Unreleased code needs no shim, and a published API breaks only in a major version.

**A copy drifts, and an abstraction hides.** A second version of something misses the cases the first already handles. A wrapper that only forwards, a constant used once or a generator harder to read than its output costs more than it saves.

**The reader goes top to bottom once, without holding state or jumping.** So conditions have names, guards return early, nothing is nested or chained for its own sake, and one statement sits on a line. A number says where it came from.

**A type is a promise the compiler checks for every caller.** A cast, `any`, shim or suppression keeps the look of the promise and removes the check. In code that ships, a cast needs a reason beside it. Misuse should not compile. Nothing is written that inference already gives.

**A loud failure is found on the first run. A quiet fallback ships, looks fine, and is debugged by someone else.** An invented default, an empty list in place of an error, or a `catch` that drops the cause are all quiet. Whoever can react catches it, once. In a module it must reach the developer and never the visitor. Anything from outside is parsed before it is used and has an upper limit, and a batch is checked before anything is written.

**A comment is checked by nothing, so it goes stale and then misleads.** It earns its place by saying what the code cannot. Check that each one is true.

**A fix for an unproven cause hides the bug for every other caller.** Reproduce it, suspect the call site before the library, and never order async work with a timeout.

**Code that should work and code seen working are different claims.** A 200 or a screenshot proves neither. A large project is not typechecked as a whole, so read the types of the changed code instead. A claim about speed or size needs numbers, and an optimisation without them goes.

**People mistype, and people are in the middle of something.** Accept the near miss and say what was assumed. Never reload the app under them.

## Facts

- At most two exported values in a file, types aside. At most three parameters, maths aside, with settings last in `options`.
- One-line guards stay on one line. Other bodies have braces. Lines end within 95 characters. No nested ternaries, no `forEach`, no destructuring in parameters.
- Security checks use an allowlist, since a blocklist lets the unknown through.
- `finally` is not followed by `catch`. Log or rethrow, never both.
- No personal emails, local paths or session notes in a public repo.
