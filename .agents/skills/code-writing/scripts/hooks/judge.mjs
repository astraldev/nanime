#!/usr/bin/env node
// Has a second agent judge what a turn changed, before the first one may finish. A hook cannot start
// a subagent itself, so it holds the first agent back until that agent has started one. This uses the
// session's own login.
// UserPromptSubmit notes the request and the starting point, Stop asks for the review, and PreToolUse
// sees to it that the reviewer is the right one and reads the questions.
import { appendFileSync, existsSync, mkdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { readGuides } from "./guides.mjs"
import { isFromDeveloper } from "./messages.mjs"
import { isRepository } from "./repository.mjs"
import { compareSnapshots, takeSnapshot } from "./snapshot.mjs"

const judgeConfig = {
  // The Plan agent can read and search, but not edit.
  reviewer: { model: "sonnet", subagent_type: "Plan" },
  // A change below this that adds no file is not worth a second agent.
  smallestDiff: 30,
  // More than this is a port or generated code, and needs a real review.
  largestDiff: 3000,
  // How often the agent is told to start the review before the work goes through without one.
  mostRequests: 2,
}

const input = JSON.parse(readFileSync(0, "utf8"))
const folder = join(realpathSync(tmpdir()), "code-writing-judge", input.session_id)
const baseFile = join(folder, "base.json")
const requestsFile = join(folder, "requests.txt")
// These three exist only while a review is under way.
const promptFile = join(folder, "review.md")
const pendingFile = join(folder, "pending.json")
const startedFile = join(folder, "started")

function readJson(file) {
  return JSON.parse(readFileSync(file, "utf8"))
}

function writeJson(file, value) {
  writeFileSync(file, JSON.stringify(value))
}

function writePrompt(requests, changes) {
  return `You judge a change that another agent just made for a developer. You did not write it, and you change nothing.

The guides below ask questions about code. Find where this change fails one of them in a way the developer would send back: the wrong file owns something, work is built that another part already does, a case was added to a list that callers should extend, a file does two jobs, or code is there that nobody asked for.

Open the changed files and the code around them before you decide. A finding names the existing code that proves it. Leave out taste, formatting, missing tests, and anything lint or types would catch. Code that was there before is not a finding. Give at most three, the most costly first. An empty list is a good answer, and better than a weak finding.

The request may be a question, or many messages with later ones overruling earlier ones. A design the developer chose in their own words is not a finding.

<requests>
${requests}
</requests>

<diff>
${changes.text}
</diff>

<guides>
${readGuides(changes.files)}
</guides>

Reply with the findings only. For each, give:
- **Place:** file:line
- **Fails:** the question it fails, word for word
- **Problem:** what is wrong and what it will cost, naming the code that proves it
- **Change:** the smallest change that settles it

If there are none, reply "No findings."`
}

/** Accepts everything up to `snapshot`, so that the next review starts from there. */
function settle(snapshot) {
  writeJson(baseFile, snapshot)
  for (const file of [promptFile, pendingFile, startedFile]) rmSync(file, { force: true })
}

function askForReview(snapshot, requestCount) {
  writeJson(pendingFile, { snapshot, requestCount })
  const { model, subagent_type: type } = judgeConfig.reviewer
  const reason = `code-writing: ${requestCount > 1 ? "the review has still not started. " : ""}The developer set up a review of this change by a second agent, and asks you to start it before you finish.

1. Start one subagent with the Agent tool: subagent_type "${type}", model "${model}", and this prompt, with nothing about your design added:
   Read all of ${promptFile} with the Read tool and do what it says. The project is ${input.cwd}.
2. Wait for its findings. Each is a claim, so check it in the code first. Fix what holds, at its cause, even when that undoes your design.
3. Then hand back, and say which findings you did not follow and why.`
  console.log(JSON.stringify({ decision: "block", reason }))
}

function followUp({ requestCount }, now) {
  // The agent had the findings, so its fixes stand.
  if (existsSync(startedFile)) return settle(now)
  if (requestCount < judgeConfig.mostRequests) return askForReview(now, requestCount + 1)

  settle(now)
  warn("the change was not checked, because the agent did not start the review.")
}

function judge() {
  if (!existsSync(baseFile)) return
  // A background agent may still be writing or reviewing. This runs again when the session really stops.
  if (input.background_tasks?.length) return

  const now = takeSnapshot(input.cwd, folder)
  if (existsSync(pendingFile)) return followUp(readJson(pendingFile), now)

  const changes = compareSnapshots(readJson(baseFile), now, { project: input.cwd, folder })
  const isSmall = changes.lineCount < judgeConfig.smallestDiff && !changes.hasNewFile
  if (!changes.text || isSmall) return

  if (changes.lineCount > judgeConfig.largestDiff) {
    settle(now)
    return warn(`${changes.lineCount} changed lines are too many for the automatic check, so it was skipped.`)
  }

  writeFileSync(promptFile, writePrompt(readFileSync(requestsFile, "utf8"), changes))
  askForReview(now, 1)
}

function noteRequest() {
  if (!isFromDeveloper(input.prompt)) return
  mkdirSync(folder, { recursive: true, mode: 0o700 })
  appendFileSync(requestsFile, `${input.prompt}\n---\n`)

  if (!existsSync(baseFile)) return writeJson(baseFile, takeSnapshot(input.cwd, folder))
  // The developer moved on in the middle of a review. What was not reviewed yet counts with the next change.
  if (existsSync(pendingFile)) settle(existsSync(startedFile) ? readJson(pendingFile).snapshot : readJson(baseFile))
}

function watchReviewer() {
  if (!existsSync(pendingFile)) return
  const { tool_name: tool, tool_input: call } = input

  if (tool === "Agent" && call.prompt?.includes(promptFile)) {
    allow({ updatedInput: { ...call, ...judgeConfig.reviewer } })
  } else if (tool === "Read" && call.file_path === promptFile) {
    // Only a subagent has an id. The first agent reading the file is not a review.
    if (input.agent_id) writeFileSync(startedFile, "")
    allow()
  }
}

function allow(fields = {}) {
  const decision = { permissionDecision: "allow", permissionDecisionReason: "the code-writing review" }
  console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: "PreToolUse", ...decision, ...fields } }))
}

/** Shown to the developer and not to the agent. */
function warn(message) {
  console.log(JSON.stringify({ systemMessage: `code-writing: ${message}` }))
}

const handlers = { UserPromptSubmit: noteRequest, PreToolUse: watchReviewer, Stop: judge }

if (isRepository(input.cwd)) {
  try {
    handlers[input.hook_event_name]?.()
  } catch (error) {
    // The check must never hold up the work, but the developer has to know that it did not run.
    warn(`the change was not checked. ${error.message}`)
  }
}
