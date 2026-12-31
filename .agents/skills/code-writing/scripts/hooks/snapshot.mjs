// Records what a project looks like, and what changed since. It reads files and not tool calls, so
// an edit made by a shell script counts like any other.
import { copyFileSync, existsSync, mkdirSync, rmSync } from "node:fs"
import { join, resolve } from "node:path"
import { git } from "./repository.mjs"

const CODE_FILES = ["vue", "ts", "tsx", "js", "jsx", "mjs", "cjs", "mts", "py", "css", "scss", "astro", "svelte"]

// Changes this close together are one place to a reader.
const LINES_BETWEEN_PLACES = 3

// Snapshots go to our own folder. The project's .git is only read.
function privateStore(project, folder) {
  const objects = join(folder, "objects")
  mkdirSync(objects, { recursive: true, mode: 0o700 })
  return {
    GIT_OBJECT_DIRECTORY: objects,
    GIT_ALTERNATE_OBJECT_DIRECTORIES: resolve(project, git(project, ["rev-parse", "--git-path", "objects"])),
    // Several hooks can run at once, and each needs an index of its own.
    GIT_INDEX_FILE: join(folder, `index-${process.pid}`),
  }
}

function readHead(project) {
  try {
    return git(project, ["rev-parse", "--verify", "--quiet", "HEAD"])
  } catch {
    return null
  }
}

/**
 * The commit and the files as they are now, untracked ones included. With `proposed`, a `path` from
 * the top of the repository and its `content`, as they would be after that edit.
 */
export function takeSnapshot(project, folder, proposed) {
  const env = privateStore(project, folder)
  const index = resolve(project, git(project, ["rev-parse", "--git-path", "index"]))
  // Starting from the real index saves reading every unchanged file.
  if (existsSync(index)) copyFileSync(index, env.GIT_INDEX_FILE)

  try {
    const root = git(project, ["rev-parse", "--show-toplevel"])
    git(root, ["add", "-A"], { env })
    if (proposed) {
      const blob = git(root, ["hash-object", "-w", "--stdin"], { env, input: proposed.content })
      git(root, ["update-index", "--add", "--cacheinfo", `100644,${blob},${proposed.path}`], { env })
    }
    return { head: readHead(project), tree: git(root, ["write-tree"], { env }) }
  } finally {
    rmSync(env.GIT_INDEX_FILE, { force: true })
  }
}

/** What changed in code between two snapshots. After a pull or a new branch, only uncommitted work counts. */
export function compareSnapshots(before, after, { project, folder }) {
  const env = privateStore(project, folder)
  const start = before.head === after.head ? before.tree : after.head
  const paths = CODE_FILES.map(extension => `:(top,glob)**/*.${extension}`)
  const diff = (...options) => git(project, ["diff", "--no-ext-diff", "--no-color", ...options, start, after.tree, "--", ...paths], { env })

  const lines = diff("--numstat").split("\n").filter(Boolean).map(line => line.split("\t"))
  const places = diff("-U0", `--inter-hunk-context=${LINES_BETWEEN_PLACES}`).match(/^@@ /gm)
  return {
    text: diff(),
    files: lines.map(([, , file]) => file),
    lineCount: lines.reduce((sum, [added, removed]) => sum + (Number(added) || 0) + (Number(removed) || 0), 0),
    placeCount: places?.length ?? 0,
    hasNewFile: diff("--name-only", "--diff-filter=A") !== "",
  }
}
