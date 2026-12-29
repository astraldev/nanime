# Review

For each part the diff touches, read the writer's file and the one of the same name in this folder. You may change a file to try something. Put it back after.

## What to do

1. **Start the program the way the user will, on the version they have.** If you cannot, write `not checked`.
2. **Run `node <this skill>/scripts/check.mjs` from the project.** It compares with the main branch, or with a commit you give it. Each line it lists may be fine, so judge every one.
3. **Compare the diff with the plan the writer gave.** What changed, and did anyone ask for that? Without a plan, work out from the diff which file holds each value.
4. **Look for work done twice.** Does the change build something that another part already does for the other cases? Which lists of cases did it make longer?
5. **Take each new file, and think of two unrelated changes that would both edit it.** If you find two, it holds two jobs.
6. **Follow each failure from where it starts to what the person sees.** An outage that ends as an empty list is the kind this finds.
7. **Break the lines that matter most, one at a time.** Does a test fail?
8. **List what is here that nobody asked for.**

## What counts

A finding is a real problem in correctness, runtime cost, types, duplication, scope, or a broken rule. Not findings:

- config nitpicks, wide auto-formatting, and anything lint, types or tests already catch
- fixes that cost more than they give
- features in use, intended behaviour, and code the user changed on purpose
- "another library does it differently": argue from this repo's constraints
- problems older than the branch

Keep a project's workaround in that project. Do not make it a universal rule.

## Auditing code that is already there

An audit has no diff and no plan. Problems count however old they are, and the script has nothing to compare, so skip it. Start from what the code promises: read each public comment and doc page, and look for a case where the code does something else. Then compare siblings, since a case one of them handles is often missing in another.

## The report

You report, and the session that gave the task fixes. If you are reviewing your own code, fix what you confirm.

- **Blocks the change:** it loses data, breaks what worked, shows something untrue, opens a security hole, or puts a value or rule in two places.
- **Should be fixed:** it will cost someone later, such as a test that cannot fail or a name that lies.
- **Small:** everything else. Leave out what nobody would act on.

For each finding, give the file and line, what is wrong, what it costs, and whether you ran it or only read it. Accept the change when nothing blocks it. End with one line for what ran and one for what was not checked. Do not list the checks that passed.

**A finding is a claim until checked.** Check it against the source, the types and the callers, or run the code. One that says callers break names those callers. Never change a rule to excuse the code.

## Reading the diff

**Whoever wrote the code reads what they meant, not what is there.** So read changed files and their callers in full, and walk the feature from the first interaction to the last. Ask whether each handler can fire twice or overlap. Compare moved code with the base branch before calling it new.

A fresh reviewer is worth it for a large feature, a port, a subtle bug, concurrency, caching, or anything that feels overbuilt. Give them the intent and the limits, not a list of suspects.
