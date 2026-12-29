#!/usr/bin/env node
// Lists lines a change added that may break a code-writing rule.
// Usage, from the project: node check.mjs [base commit or branch]
import { execFileSync } from "node:child_process"
import { existsSync, readFileSync } from "node:fs"

const CODE_FILE = /\.(ts|tsx|js|jsx|mjs|cjs|mts|vue|astro|svelte|css|scss)$/
const BARREL_FILE = /(^|\/)index\.(ts|js|mts)$/
const CONFIG_FILE = /\.config\.[^/]+$/
const EXPORTED_VALUE = /^export (default|const|let|function|async function|class)/gm
const ALLOWED_AS = /\bas const\b|import .* as |\* as |export \{[^}]* as /

const COMMENT = /(^|[^:])\/\/|\/\*|<!--/
const COMMENT_LINE = /^\s*(\/\/|\/\*|\*|<!--)/
const NEW_NAME =
  /^\s*(?:export .*?(?:function|const|let|interface|type|class) |(?:async )?function )(\w+)/

// The name of a function that promises only to look, however the function is written.
const LOOKING_NAME = "(?<name>(?:find|get|read|is|has)[A-Z]\\w*)"
const LOOKING_FUNCTIONS = [
  new RegExp(`^(?<indent>\\s*)(?:export )?(?:default )?(?:async )?function ${LOOKING_NAME}\\b`),
  new RegExp(`^(?<indent>\\s*)(?:export )?const ${LOOKING_NAME} = (?:async )?(?:\\(|\\w+ =>)`),
  new RegExp(`^(?<indent>\\s*)(?:async )?${LOOKING_NAME}\\((?!.*=>\\s*\\{$).*\\{$`),
]
const CHANGING_CALL =
  /([\w$]+)(?:[?!]?\.[\w$]+)*?[?!]?\.(?:set|add|delete|clear|push|pop|shift|unshift|splice|revert|remove|setItem|removeItem|setAttribute|removeAttribute)\(/
const ASSIGNMENT = /^\s*([\w$]+)(?:\.[\w$]+|\[[^\]]*\])*(?:\+\+|--|\s*(?:[-+*/]|\?\?|\|\||&&)?=(?![=>]))/

// Text and comments are not code, and the word "as" in them is not a cast.
const TEXT = /(['"`]).*?\1|\/\/.*|^\s*(?:\/?\*|<!--).*/g

const LINE_CHECKS = [
  { name: "any", pattern: /[:<,|(]\s*any\b|\bas any\b|\bany\[\]/ },
  { name: "casts", pattern: /\bas [A-Za-z{([]/, allowed: ALLOWED_AS, ignored: TEXT },
  {
    name: "suppressions",
    pattern: /@ts-(ignore|expect-error|nocheck)|eslint-(disable|enable)/,
  },
  {
    name: "destructured parameters",
    pattern: /(function\s*\w*\s*|=\s*(async\s*)?)\(\s*\{[^)]*\}[^)]*\)\s*(=>|\{)/,
  },
  { name: "forwarding arrows", pattern: /\.(catch|then)\(\w+ => \w+\(\w+\)\)/ },
  {
    name: "failures turned into an empty answer",
    pattern: /\.catch\(\s*(?:async )?\(?\w*\)?\s*=>\s*(?:\[\]|\(?\{\s*\}\)?|null|undefined|false|""|'')\s*\)/,
  },
  { name: "String.raw", pattern: /String\.raw/ },
  { name: "debug output", pattern: /console\.(log|debug|info|trace|dir)\(|debugger\b/ },
  { name: "nested ternaries", pattern: /\?[^;?]*\?|\?[^;]*:[^;]*\?/, ignored: /\?\.|\?\?|(['"`]).*?\1/g },
  { name: "raw colours outside tokens", pattern: /#[0-9a-fA-F]{3,8}\b/ },
  { name: "!important", pattern: /!important/ },
  { name: "arbitrary sizes", pattern: /\b[a-z-]+-\[[0-9.]+(px|rem)\]/ },
  { name: "fixed line heights", pattern: /line-height:\s*[0-9.]+(px|rem|em)/ },
  { name: "unitless 0 in calc", pattern: /calc\(.*[-+] 0\s*\)|calc\(\s*0\s*[-+]/ },
  {
    name: "layout reads (before writes, not per frame)",
    pattern: /scrollWidth|getComputedStyle|getBoundingClientRect/,
  },
  { name: "clickable divs", pattern: /<(div|span)[^>]*(@click|v-on:click|onClick)/ },
  { name: "mocks (edges only)", pattern: /vi\.mock|jest\.mock/ },
  { name: "text selectors (browser tests)", pattern: /getByText|hasText/ },
]

function git(...args) {
  return execFileSync("git", args, {
    encoding: "utf8",
    maxBuffer: 256 * 1024 * 1024,
    stdio: ["ignore", "pipe", "pipe"],
  })
}

function listFiles(...args) {
  return git(...args, "-z").split("\0").filter(Boolean)
}

function findBase(requested) {
  if (requested) return git("merge-base", "HEAD", requested).trim()

  for (const branch of ["origin/HEAD", "origin/main"]) {
    try {
      return git("merge-base", "HEAD", branch).trim()
    } catch {
      continue
    }
  }

  try {
    return git("rev-parse", "--verify", "HEAD").trim()
  } catch {
    // A repo with no commits yet: compare with nothing, so every file counts as new.
    return git("hash-object", "-t", "tree", "/dev/null").trim()
  }
}

function addedToTracked(base, file) {
  const diff = git("diff", "--no-ext-diff", "--no-color", "-U0", base, "--", file)
  const lines = []
  let number = 0

  for (const line of diff.split("\n")) {
    const hunk = line.match(/^@@ -\S+ \+(\d+)/)
    if (hunk) {
      number = Number(hunk[1])
    } else if (number && line.startsWith("+")) {
      lines.push({ file, number, text: line.slice(1) })
      number += 1
    }
  }

  return lines
}

function readLines(file) {
  return readFileSync(file, "utf8").replace(/\n$/, "").split("\n")
}

function allLines(file) {
  return readLines(file).map((text, index) => ({ file, number: index + 1, text }))
}

function matches(check, text) {
  if (check.allowed?.test(text)) return false
  return check.pattern.test(check.ignored ? text.replace(check.ignored, "") : text)
}

function format(line) {
  return `${line.file}:${line.number}: ${line.text.trim()}`
}

function formatWithCode(line) {
  if (!COMMENT_LINE.test(line.text)) return format(line)

  const below = readLines(line.file).slice(line.number)
  const code = below.find(text => text.trim() && !COMMENT_LINE.test(text))
  return `${format(line)}\n    above: ${code?.trim() ?? "nothing"}`
}

function findDetachedComments(file) {
  const lines = allLines(file)
  return lines.filter(({ text }, index) => {
    const next = lines[index + 1]?.text.trim() ?? ""
    return /^\s*\/\//.test(text) && (next === "" || next.startsWith("/*"))
  })
}

function readBody(lines, start, indent) {
  if (!/[({]$/.test(lines[start].text)) return [lines[start]]

  const length = lines.slice(start).findIndex(({ text }) => {
    return text.startsWith(`${indent}}`) && /^\s*\}[;,)]*$/.test(text)
  })
  return length === -1 ? [lines[start]] : lines.slice(start, start + length)
}

function findChange(body) {
  const code = body.map(line => line.text).join("\n")
  return body.find(({ text }) => {
    if (COMMENT_LINE.test(text)) return false
    const owner = (text.match(CHANGING_CALL) ?? text.match(ASSIGNMENT))?.[1]
    // Filling a list the function made itself changes nothing outside it.
    return owner && !new RegExp(`(?:const|let) (?:\\{[^}]*)?\\b${owner}\\b`).test(code)
  })
}

function findBrokenPromises(file) {
  const lines = allLines(file)
  return lines.flatMap(({ text }, index) => {
    const found = LOOKING_FUNCTIONS.map(pattern => text.match(pattern)).find(Boolean)
    if (!found) return []

    const { indent, name } = found.groups
    const body = readBody(lines, index, indent)
    const change = findChange(body)
    const isNew = body.some(line => addedPlaces.has(`${file}:${line.number}`))
    return change && isNew ? [`${name} (${file}:${index + 1})\n    changes: ${change.text.trim()}`] : []
  })
}

process.chdir(git("rev-parse", "--show-toplevel").trim())

const base = findBase(process.argv[2])
const changed = listFiles("diff", "--name-only", "--diff-filter=d", base)
const created = listFiles("diff", "--name-only", "--diff-filter=A", base)
const untracked = listFiles("ls-files", "--others", "--exclude-standard")
const codeFiles = [...changed, ...untracked].filter(file => {
  return CODE_FILE.test(file) && existsSync(file)
})
const added = codeFiles.flatMap(file => {
  return untracked.includes(file) ? allLines(file) : addedToTracked(base, file)
})

const addedPlaces = new Set(added.map(line => `${line.file}:${line.number}`))

const results = LINE_CHECKS.map(check => {
  const hits = added.filter(line => matches(check, line.text)).map(format)
  return { name: check.name, hits }
})

results.push({
  name: "comments (skip URLs): true of the code below, and not said by it",
  hits: added.filter(line => COMMENT.test(line.text)).map(formatWithCode),
})

results.push({
  name: "comments cut off from their code (whole changed files)",
  hits: codeFiles.flatMap(findDetachedComments).map(format),
})

const newNames = added.flatMap(({ file, text }) => {
  const name = text.match(NEW_NAME)?.[1]
  return name ? [`${name} (${file})`] : []
})
results.push({
  name: "names: clear where they are called, without the definition",
  hits: [...new Set(newNames)],
})

results.push({
  name: "find, get, read, is or has that also changes something: rename it or split it",
  hits: codeFiles.flatMap(findBrokenPromises),
})

results.push({
  name: "new barrel files",
  hits: [...created, ...untracked].filter(file => BARREL_FILE.test(file)),
})

const crowdedFiles = codeFiles.flatMap(file => {
  const count = readFileSync(file, "utf8").match(EXPORTED_VALUE)?.length ?? 0
  return count > 2 ? [`${file}: ${count}`] : []
})
results.push({ name: "more than two exports", hits: crowdedFiles })

const configShell = added.filter(line => {
  return CONFIG_FILE.test(line.file) && /execSync|spawnSync|child_process/.test(line.text)
})
results.push({ name: "shell in config", hits: configShell.map(format) })

for (const result of results.filter(entry => entry.hits.length)) {
  console.log(`## ${result.name}\n${result.hits.join("\n")}\n`)
}

const clean = results.filter(entry => !entry.hits.length).map(entry => entry.name)
console.log(`No hits: ${clean.join(", ") || "none"}`)
console.log(`Checked ${added.length} added lines in ${codeFiles.length} code files`)
console.log(`Compared with ${base.slice(0, 9)}`)
console.log(git("diff", "--shortstat", base).trim())
console.log(git("diff", "--no-ext-diff", "--no-color", base, "--", "*package.json").trim())
