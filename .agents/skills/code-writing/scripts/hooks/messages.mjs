// Tells the developer's messages from the ones Claude Code sends itself.

const AUTOMATIC = /^\s*(Another Claude session sent a message:\s*)?<(task-notification|agent-message)\b/

/** A subagent that reports back also arrives as a prompt, but it asks for nothing new. */
export function isFromDeveloper(prompt) {
  return !AUTOMATIC.test(prompt)
}
