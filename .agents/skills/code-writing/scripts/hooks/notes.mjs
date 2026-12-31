// The plan documents that come before a code change, and what they have to hold.
import { existsSync, readFileSync, statSync } from "node:fs"
import { basename, join } from "node:path"
import { skillDir } from "./guides.mjs"
import { listGuides, readCoreQuestions } from "./questions.mjs"

const SMALL_QUESTIONS = [
  "Which places will change, and what changes in each?",
  "Which words of the request ask for each change?",
  "What else uses this code, and why does none of it have to change?",
]

// Always read, whatever the change is. The agent chooses the others.
const FIXED_GUIDE = "code.md"

function findContentWords(text) {
  return new Set(text.toLowerCase().match(/[a-z]{4,}/g) ?? [])
}

/** How much of a heading's wording comes from this question, from 0 to 1. */
function compareWording(heading, question) {
  const words = [...findContentWords(heading)]
  const asked = findContentWords(question)
  return words.filter(word => asked.has(word)).length / (words.length || 1)
}

// A heading may shorten a question or give its number. Matching word for word made agents pad the plan.
function findUnanswered(questions, text) {
  const headings = text.split(/^#+ /m).slice(1).map(part => part.split("\n")[0])
  const answered = headings.map(heading => {
    const number = Number(heading.match(/^\d+/)?.[0])
    if (questions[number - 1]) return questions[number - 1]

    const closest = questions.toSorted((a, b) => compareWording(heading, b) - compareWording(heading, a))[0]
    return compareWording(heading, closest) >= 0.5 ? closest : undefined
  })
  return questions.filter(question => !answered.includes(question)).map(question => `no answer to "${question}"`)
}

function findSmallFaults(text) {
  return findUnanswered(SMALL_QUESTIONS, text)
}

function findPlanFaults(text) {
  const chosen = listGuides().filter(guide => guide !== FIXED_GUIDE && text.includes(guide))
  return [
    ...findUnanswered(readCoreQuestions(), text),
    ...(text.includes(FIXED_GUIDE) && chosen.length ? [] : ["it does not name the question files you read"]),
  ]
}

function openNote(path, since, findTextFaults) {
  return {
    path,
    /** Why there is nothing to go by yet, if so. */
    findAbsence() {
      if (!existsSync(path)) return "it is not written yet"
      if (statSync(path).mtimeMs >= since) return undefined
      return "it is from before the latest message. Add what that message changes, or that it changes nothing and why"
    },
    /** What a written document lacks before it covers a change to these files. */
    findFaults(files) {
      const text = readFileSync(path, "utf8")
      const unnamed = files.filter(file => !text.includes(basename(file)))
      return [...findTextFaults(text), ...unnamed.map(file => `it does not say why ${file} changes`)]
    },
  }
}

/** The two documents of one agent. `since` is when the latest message arrived. */
export function openNotes(folder, since) {
  const small = openNote(join(folder, "small.md"), since, findSmallFaults)
  const plan = openNote(join(folder, "plan.md"), since, findPlanFaults)
  return { small, plan }
}

/** How to write them. `limits` is what still counts as a small edit. */
export function describeNotes({ small, plan }, limits) {
  return `**Read the skill first.** Before you plan anything, whether a spec, a design or a change to code, read ${join(skillDir, "SKILL.md")}. For a new project, feature or refactor, also read ${join(skillDir, "references/writer/architecture.md")}. A spec settles the architecture, so check it against their questions before you show it.

Code changes here start from a short plan document. It states decisions and facts about the code, a sentence or two for each point.

**Small edit** (at most ${limits.places} places and ${limits.lines} lines, no new file): ${small.path}
${SMALL_QUESTIONS.map(question => `## ${question}`).join("\n")}

**Any other change:** ${plan.path}
1. Read ${join(skillDir, "references/writer", FIXED_GUIDE)}.
2. From the table in SKILL.md, choose and read the files this change needs, and only those. Name the ones you read.
3. Give each question under "Compare two plans" a heading and an answer. Your own short wording is fine.
4. Add at most three other questions, and only those that changed the plan.

Say what changes in each code file. In the chat, tell the developer only the decisions that concern them.`
}
