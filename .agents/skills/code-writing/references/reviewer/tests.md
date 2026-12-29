# Tests: for the reviewer

A finding says which reason below the code goes against, and what it will cost. Read the file of the same name in `writer/` too, where there is one.

**A mock tests your idea of the code. The real thing tests the code.** Only the edges are faked. A stand-in for our own store or route passes while the real one is broken, and invented data drifts from what the code meets.

**A test that cannot fail is worse than none.** Break the line it covers and see. A visual check right after new baselines can only pass, and a test of the library tests nothing of ours.

**A failing test is read by someone who does not know the code.** Its name should say what broke, one behaviour each.

**A flaky test is telling you something.** Find out why before raising a limit.

## Facts

- When a simulated DOM is enough, use `jsdom`.
- The tests for this change exist and passed after the last edit. The full suite waits until the user has reviewed.
- A library runs every test in CI, and an app runs what changed, with everything for a file that maps to nothing.
