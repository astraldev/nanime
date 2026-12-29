# Tests

A test costs run time and upkeep forever. It pays only by failing when something a person or caller cares about breaks.

Write down the answers that decide something.

## When to write them

1. **Is this a new feature?** Build its base first, then write tests for what is expected of it, in the same change. Do not leave them for after the review.
2. **Is this a bug?** The test comes first. Write one that fails because of the bug, which proves the bug exists, then write the fix. A trivial fix whose bug could not come back unnoticed needs none.
3. **Does the project already work another way?** Follow it.

## Fixed control points

A test holds on to a few named points in the interface, and nothing else. The markup around them can be rewritten without touching a test.

1. **If someone rebuilds this markup tomorrow, how many tests change?** The answer is none. If it is not, the test knows too much about the structure.
2. **What are the control points here?** What a person presses or types in, and what they read: `data-action="pause"`, `data-view="timer"`, or the tags the project already uses. Never a tag, a class, a position, a look or the wording.
3. **Is there one helper that knows how to find them?** Tests say `app.action('pause')` and `app.view('timer')`. How that finds an element is written once.

## What to test

1. **What should a person be able to rely on here?** On a website, test that in a real browser, through the control points. The name says it: "closing the page keeps the draft".
2. **Is there logic that a browser test cannot check well?** Test that directly, such as the edge cases of a calculation. Never test one behaviour in both places.
3. **What does a library's caller do, and what will they get wrong?** Test both through the public API: the normal use, and what each mistake does in development and in production.
4. **Is it trivial?** `1 + 1` needs no test. Neither do getters, constants, or what the platform and libraries already promise.

## What to fake

1. **Is it outside the app?** The network, the clock, and what the environment lacks may be faked. Our own stores, composables and routes stay real.

## When to run them

The full suite costs compute, and that run is wasted if the code is about to change. The tests for this change are few, so they run while you work.

1. **Which tests did I write or change?** Run those, and fix what fails before you hand back. A bug's test also runs once before the fix, to see it fail.
2. **Has the user reviewed the change, and is every agreed task finished?** Then run the full suite once. If you cannot tell whether more changes are coming, ask.
3. **Is the user still to review?** Do not run the full suite. Hand back, and say which tests ran and that the full suite has not.
4. **Is this project small enough to typecheck in a few seconds?** Then run the typecheck with your tests. In a large project, do not run it: it checks every file to cover a few changed ones, and costs far more than it finds. Say in the hand-back that it has not run.

## How it reads

1. **Does it read from top to bottom, like the code?** The name says what happens, in one sentence. Then: set up, act, check.

## When one fails

1. **Is the test badly written?** Then fix the test: it checks wording, timing or how the code is built. If it checks what the code owes, the code is wrong.
