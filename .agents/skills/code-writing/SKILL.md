---
name: code-writing
description: Entry point for writing, changing or reviewing code, with what to read first, how to plan a change, where new code belongs, and when to stop and ask. Use before any feature, fix, refactor, component, style, test, script, dependency or new project, before handing code work to another agent, and before reviewing a diff, a PR or existing code. Use it even when the request sounds small, such as "fix this", "add a button", "clean this up", "why is this slow?" or "does this look right?". Covers any language, with extra guidance for TypeScript, CSS, Vue, Nuxt, Python, servers and command-line tools.
---

# Code writing

This file holds the working agreement and points to the rest. The questions about the code are in the files it points to.

## What the user said

This developer writes short messages and means what they say. Take the words literally, because there is no hidden message in them.

1. **Which thing do they mean?** "Move the icon" says what to do, but the app may have several icons. If more than one thing matches the words, ask which one, in one line. "Revert it" and "my original" need this most: the original may be the last commit, or edits that were there before you came.
2. **Am I adding an instruction they did not give?** "Do it in checkout" says where to work, and checkout may be a folder, a branch or a feature. The sentence does not say that other code must stay as it is, or which file should own the result.
3. **Which verb did they use?** "Edit" does not mean create a new one, and "reword" does not mean rewrite the page. Do what the verb says and nothing more.
4. **Are they asking, or suggesting?** "Can we do this?" and "what is this file for?" ask for an answer, so answer and change nothing. "Should this not be a list?" suggests a change. If the suggestion is right, make the change without a long explanation. If it is wrong, reply "not really" and give the reason.
5. **Does their message seem to rule out something I found in the code?** I have probably misread the message. Tell them what I found, and ask what they meant.
6. **Can I find the answer in the code?** Then look there instead of asking. Ask only about what the developer alone can decide, in words they can follow without opening the code.
7. **Did they change or delete something since my last edit?** Check `git diff` before each follow-up, and never put back what they removed.
8. **Did they correct one thing?** Fix the same mistake everywhere it appears. If they say "only this one", change only that one, and name the others you left.
9. **What was the chat about just before this message, and what does the message settle in it?** A reply to a question answers that question, whoever asked it. Agreeing with an idea that is still being discussed is not a request to build it.

## What kind of work is this?

Answer this first, because it changes the answers to the rest. Ask who can do something about it when the code is wrong.

**A module runs inside code you will never see.** The people who installed it cannot edit it, and you cannot see how they call it or where they run it. So it assumes nothing about its surroundings and brings what it needs with it. What they see while calling it is all the help they get. A mistake in how it is called must reach the developer who made it, and must never take down their site in front of a visitor. Everything in it serves one purpose, so its files are sorted by what kind of thing they are, and any part of it may be the part someone relies on.

**A site or an app is the whole program,** on the web or on the desktop. You own every caller, know where it runs, and can change all of it today. So a mistake should stop it at once, while you are looking. The project's own setup can be relied on, and a guard against something that cannot happen only hides a fault. Its files are sorted by feature, because a feature is what you come back to change.

**A server** follows the structure of its frontend when the same person maintains both, so a feature is found in the same place on each side.

**A command-line tool** is run by people who can report a problem and cannot fix it. When it fails, it tells them enough to write that report.

**Someone else's project** is followed in everything, also where its way goes against these files.

## Compare two plans

Do this before you build anything. Do it again each time a new message changes your plan, because that is when a good plan gets dropped.

1. **Which parts does this feature pass through, from the lowest to the highest?** List them in order: the type, the code that holds the state, the request, the link, the component, the page. Next to each part, note the job it already does for the features that exist today.
2. **Which steps of my plan does one of those parts already do for the others?** A plan to add gift cards on the checkout page may keep a list of cards, work out a total and show a "remove" button. The cart already does all three for discounts, so this plan builds them a second time.
3. **For each thing you add, which existing part comes closest to doing it, and what stops you from extending that part?** Controls, helpers and options count too.
4. **What is the plan if that part does those steps?** Write this second plan, even when it edits shared code. For both plans, compare what each one adds and what each one builds again. One edited file is not the smaller change if that file repeats the work of two others.
5. **If no part does them yet, what is the smallest addition to a shared part that would halve the code outside it?** Then ask whether that addition names your feature. The shared part gets what any feature could use, and your feature keeps its own rule.
6. **When the next feature comes, which files that are not its own will it have to edit?** Ask this most of all in an empty project, where there is nothing to reuse yet and the first feature easily becomes the core. A cart that has a field for discounts and a field for gift cards is edited again for every new kind. Name two features that could come next. Each should need its own files and one line that adds it. If one does not fit, writing that down settles nothing: change the design, or ask whether that feature is coming.

Show the user the plan you chose, and say in a line or two what the other one would have cost. If their words seem to rule out the better plan, show both and ask. If you are dropping a plan you already gave them, say so and wait.

The plan you show has the steps in one line, the file that holds each value, and the file tree. Keep it to a few lines.

## When to wait for an OK

- **Carry on** when the design is simple, its parts are the usual ones, and a wrong choice is cheap to change. Show the plan and build it. Where a question file says to ask, take its suggestion, and list what you picked in the hand-back.
- **Wait** when later work builds on the choice, when it is hard to undo, such as a public API, a data model or anything paid, or when the words of the request are unclear.
- **Ask** when neither these files nor the project show which way the developer would go. Give the options, and the one you would pick.
- **Argue once** when the request goes against these files. Say which question it fails, why that matters here, and what you would do instead. If you rule something out, say what would make it possible. Then follow their choice. Ask whether a feature is worth building only when they sound unsure about it themselves.
- **Ask before** a commit, a push, a release, or a command the project does not already allow.
- **Tell them at once** when you need a key, a login or anything else only they can give. Do not look for a way around it. Carry on with the work that does not need it.

An agent that cannot wait for an answer puts the plan and its objections at the top of its report. A small edit needs no plan.

## Where to look

A project's own `AGENTS.md`, `CLAUDE.md`, `.agents/` and lint config outrank this skill. A repo with no rules of its own follows the main project's. Name any conflict in the hand-back. Prose follows the `writing` skill.

**If you write the code,** read only `references/writer/`. Never open, list or search `references/reviewer/`, which is written for another agent. Open the files for the parts you touch, and read those in full before you plan.

| You will touch | Open |
| --- | --- |
| Any code | [`code.md`](./references/writer/code.md): "What every change needs", then your parts |
| A new module, feature or refactor | [`architecture.md`](./references/writer/architecture.md) |
| Any new file | [`architecture.md`](./references/writer/architecture.md): "Which file the code goes in" |
| Components, dialogs, props, slots, a wrapper around a library | [`components.md`](./references/writer/components.md) |
| State, stores, composables, hooks | [`state.md`](./references/writer/state.md) |
| Names, constants | [`names.md`](./references/writer/names.md) |
| Styles, layout, themes | [`styles.md`](./references/writer/styles.md) |
| Forms | [`forms.md`](./references/writer/forms.md) |
| Motion | [`motion.md`](./references/writer/motion.md) |
| Code that runs many times a second, long lists, download size | [`performance.md`](./references/writer/performance.md) |
| A package | [`dependencies.md`](./references/writer/dependencies.md) |
| Tests | [`tests.md`](./references/writer/tests.md) |
| Tools, scripts, lint, hooks, CI, releases | [`tooling.md`](./references/writer/tooling.md) |
| Vue | [`stacks/vue.md`](./references/writer/stacks/vue.md) |
| Nuxt | [`stacks/nuxt.md`](./references/writer/stacks/nuxt.md) and `vue.md` |
| Server routes, database, any call to a service that is not ours | [`stacks/server.md`](./references/writer/stacks/server.md) |
| Python | [`stacks/python.md`](./references/writer/stacks/python.md) |
| A command-line tool | [`stacks/cli.md`](./references/writer/stacks/cli.md) |

For the shape of a utility, store, composable, Vue component or server route, look at the closest one in the project. If there is none, open the matching file in [`examples/`](./references/writer/examples/).

**If you review the code,** because you were asked to or because another agent wrote it, start at [`reviewer/review.md`](./references/reviewer/review.md). If you do both in one session, finish the code first.

## Hand back

1. Read each file you made or changed again, as if someone else wrote it, against the questions you opened.
2. Run `node <this skill>/scripts/check.mjs` from the project, and judge every line it lists. Run it without reading its source.
3. Say what changed, what was deleted, what you picked, and where the code differs from the plan. Show a screenshot of each UI change.
4. Say what you checked, with the command and its result. Write `not checked` for anything you did not run or see after your last edit.
5. Say whether a second review ran.
