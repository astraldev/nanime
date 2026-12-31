// The skill's own questions, read from its files so that each is written once.
import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { skillDir } from "./guides.mjs"

const WRITER_DIR = join(skillDir, "references/writer")

/** The questions every full plan answers. */
export function readCoreQuestions() {
  const skill = readFileSync(join(skillDir, "SKILL.md"), "utf8")
  const section = skill.split(/^(?=## )/m).find(text => text.startsWith("## Compare two plans\n"))
  if (!section) throw new Error('SKILL.md has no section "Compare two plans"')
  return [...section.matchAll(/\*\*([^*]+\?)\*\*/g)].map(match => match[1])
}

/** The question files a writer can choose from. */
export function listGuides() {
  return readdirSync(WRITER_DIR, { recursive: true }).filter(file => {
    return file.endsWith(".md") && !file.startsWith("examples")
  })
}
