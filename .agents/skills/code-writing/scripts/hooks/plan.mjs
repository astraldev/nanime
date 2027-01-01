#!/usr/bin/env node
// Holds back code edits until a plan document covers them: a short one for a small edit, or a full
// design plan for anything else. It asks for decisions and evidence, never for the agent's reasoning:
// Claude's safeguards stop a session over that.
import { existsSync, mkdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { basename, dirname, join, relative, resolve } from "node:path"
import { isFromDeveloper } from "./messages.mjs"
import { describeNotes, openNotes } from "./notes.mjs"
import { git, isRepository } from "./repository.mjs"
import { compareSnapshots, takeSnapshot } from "./snapshot.mjs"

const smallEdit = { places: 2, lines: 30 }

const input = JSON.parse(readFileSync(0, "utf8"))
const project = process.env.CLAUDE_PROJECT_DIR ?? input.cwd
const folder = join(realpathSync(tmpdir()), "code-writing-plan", input.session_id)
const notesFolder = join(folder, input.agent_id ?? "main")
const baseFile = join(folder, "base.json")
const introducedFile = join(folder, "introduced")

function readBase() {
  return JSON.parse(readFileSync(baseFile, "utf8"))
}

function writeBase(snapshot, messageAt) {
  writeFileSync(baseFile, JSON.stringify({ ...snapshot, messageAt }))
}

function reply(eventFields, otherFields = {}) {
  const hookSpecificOutput = { hookEventName: input.hook_event_name, ...eventFields }
  console.log(JSON.stringify({ hookSpecificOutput, ...otherFields }))
}

function greet() {
  // A plan stays current when a subagent reports back.
  if (existsSync(baseFile) && !isFromDeveloper(input.prompt)) return

  const notes = openNotes(notesFolder, Date.now())
  const isFirst = !existsSync(introducedFile)
  const reminder = `Read the code-writing skill before you plan or write a spec, if you have not yet. If this message leads to a code change, write or update its plan document first (${notes.small.path} for a small edit, or ${notes.plan.path}). Edits to code are held back until it covers them.`

  mkdirSync(notesFolder, { recursive: true, mode: 0o700 })
  writeFileSync(introducedFile, "")
  writeBase(takeSnapshot(project, folder), Date.now())
  reply({ additionalContext: isFirst ? `${reminder}\n\n${describeNotes(notes, smallEdit)}` : reminder })
}

/** Why these changes may not go ahead, or nothing when they may. */
function findObjection(changes) {
  if (!changes.files.length) return

  const base = readBase()
  const notes = openNotes(notesFolder, base.messageAt)
  const isSmall =
    changes.placeCount <= smallEdit.places && changes.lineCount <= smallEdit.lines && !changes.hasNewFile
  const usable = [notes.plan, ...(isSmall ? [notes.small] : [])].filter(note => !note.findAbsence())
  const faults = usable.map(note => note.findFaults(changes.files))
  if (faults.some(list => !list.length)) return

  const size = `Since the latest message this makes ${changes.placeCount} changed places and ${changes.lineCount} lines${changes.hasNewFile ? ", with a new file" : ""}.${isSmall ? "" : " That is not a small edit."}`
  const wanted = isSmall ? notes.small : notes.plan
  if (!usable.length) {
    return `code-writing: ${size} ${wanted.path}: ${wanted.findAbsence()}.\n\n${describeNotes(notes, smallEdit)}`
  }

  // Asked once. Blocking again would only teach the agent to pad the document.
  const askedFile = join(notesFolder, "asked")
  const isAsked = existsSync(askedFile) && readFileSync(askedFile, "utf8") === String(base.messageAt)
  if (isAsked) return void warn(`the plan went ahead with gaps: ${faults[0].join("; ")}.`)
  writeFileSync(askedFile, String(base.messageAt))
  return `code-writing: ${size} ${usable[0].path} has gaps: ${faults[0].join("; ")}. Add only what is missing. If a gap shows that the design should change, change it. You are asked this once.`
}

/** Shown to the developer and not to the agent. */
function warn(message) {
  console.log(JSON.stringify({ systemMessage: `code-writing: ${message}` }))
}

function applyEdit({ file_path: file, content, old_string: before, new_string: after, replace_all: isEverywhere }) {
  if (content !== undefined) return content
  const current = existsSync(file) ? readFileSync(file, "utf8") : ""
  if (before === "") return after
  // A function keeps `$` in the new text from being read as a pattern.
  return isEverywhere ? current.replaceAll(before, () => after) : current.replace(before, () => after)
}

function pathInProject(file) {
  const parent = dirname(resolve(input.cwd, file))
  let known = parent
  while (!existsSync(known)) known = dirname(known)
  const real = join(realpathSync(known), relative(known, parent), basename(file))
  const path = relative(git(project, ["rev-parse", "--show-toplevel"]), real)
  return path.startsWith("..") ? undefined : path
}

function checkEdit() {
  const file = input.tool_input.file_path
  const { small, plan } = openNotes(notesFolder, 0)
  if ([small.path, plan.path].includes(file)) {
    return reply({ permissionDecision: "allow", permissionDecisionReason: "a plan document" })
  }

  const path = pathInProject(file)
  if (!path) return

  const proposed = { path, content: applyEdit(input.tool_input) }
  const before = takeSnapshot(project, folder)
  const after = takeSnapshot(project, folder, proposed)
  // A file that is not code, or an edit that changes nothing, needs no notes.
  if (!compareSnapshots(before, after, { project, folder }).files.length) return

  const objection = findObjection(compareSnapshots(readBase(), after, { project, folder }))
  if (objection) reply({ permissionDecision: "deny", permissionDecisionReason: objection })
}

const commandFile = join(folder, `command-${input.tool_use_id}.json`)

function rememberBeforeCommand() {
  writeFileSync(commandFile, JSON.stringify(takeSnapshot(project, folder)))
}

function checkCommand() {
  if (!existsSync(commandFile)) return
  const before = JSON.parse(readFileSync(commandFile, "utf8"))
  rmSync(commandFile)

  const now = takeSnapshot(project, folder)
  // A pull or a new branch is not the agent's writing. Counting starts again from there.
  if (before.head !== now.head) return writeBase(now, readBase().messageAt)

  const { files } = compareSnapshots(before, now, { project, folder })
  if (!files.length) return

  const objection = findObjection(compareSnapshots(readBase(), now, { project, folder }))
  if (!objection) return
  const reason = `${objection}\n\nCode changed while that command ran: ${files.join(", ")}. If the command changed it, undo only those changes, write the notes, and make the edit again. If it did not, someone else is working here: leave their changes alone.`
  if (input.hook_event_name === "PostToolUse") reply({}, { decision: "block", reason })
  else reply({ additionalContext: reason })
}

function run() {
  // After a compaction the agent no longer has the instructions, so they are given again.
  if (input.hook_event_name === "SessionStart") return rmSync(introducedFile, { force: true })
  if (input.hook_event_name === "UserPromptSubmit") return greet()
  if (!existsSync(baseFile)) return
  if (input.tool_name !== "Bash") return checkEdit()
  if (input.hook_event_name === "PreToolUse") return rememberBeforeCommand()
  return checkCommand()
}

if (isRepository(project)) {
  try {
    run()
  } catch (error) {
    // A fault in this hook must not stop the work, but the developer has to know that it did not run.
    warn(`the plan was not checked. ${error.message}`)
  }
}
