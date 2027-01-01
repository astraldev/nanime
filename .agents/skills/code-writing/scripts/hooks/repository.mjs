// Runs git in a project.
import { execFileSync } from "node:child_process"

export function git(project, args, options = {}) {
  return execFileSync("git", args, {
    cwd: project,
    encoding: "utf8",
    maxBuffer: 256 * 1024 * 1024,
    stdio: ["pipe", "pipe", "pipe"],
    ...options,
    env: { ...process.env, ...options.env },
  }).trim()
}

export function isRepository(project) {
  try {
    return git(project, ["rev-parse", "--is-inside-work-tree"]) === "true"
  } catch {
    return false
  }
}
