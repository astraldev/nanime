// Which question files a change calls for. The table in SKILL.md says the same in words.
import { existsSync, readFileSync } from "node:fs"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

export const skillDir = resolve(dirname(fileURLToPath(import.meta.url)), "../..")

const ALWAYS = ["code.md", "architecture.md", "names.md"]
const BY_PATH = [
  { pattern: /\.(vue|tsx|jsx|svelte|astro)$/, guide: "components.md" },
  { pattern: /\.vue$/, guide: "stacks/vue.md" },
  { pattern: /\.(css|scss)$/, guide: "styles.md" },
  { pattern: /\.(test|spec)\.\w+$/, guide: "tests.md" },
  { pattern: /(^|\/)(stores|composables|hooks)\/|(^|\/)use[A-Z]\w*\.\w+$/, guide: "state.md" },
  { pattern: /(^|\/)server\//, guide: "stacks/server.md" },
  { pattern: /\.py$/, guide: "stacks/python.md" },
]

/** The writer's questions and the reviewer's reasons for these files, as one text. */
export function readGuides(files) {
  const matched = BY_PATH.filter(({ pattern }) => files.some(file => pattern.test(file)))
  const names = [...ALWAYS, ...matched.map(({ guide }) => guide)]

  return names
    .flatMap(name => ["writer", "reviewer"].map(role => join(skillDir, "references", role, name)))
    .filter(path => existsSync(path))
    .map(path => readFileSync(path, "utf8"))
    .join("\n\n")
}
