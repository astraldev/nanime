# Utility

Copy the shape, not the packages. Use what the project already has, and never install one because it appears here.

```ts
// server/utils/dictionary/spelling.ts
/** In NFC, only the stress of a Russian word is a separate mark. `é` is one letter. */
const STRESS_MARK = /\u0301/gu

/**
 * Write a word the way dictionaries title it: straight apostrophes, and no Arabic
 * vowel marks or Russian stress marks.
 */
export function normalizeSpelling(word: string): string {
  return word
    .normalize('NFC')
    .replaceAll('\u2019', "'")
    // ...
    .replace(STRESS_MARK, '')
}
```

```ts
// shared/utils/diacritics.ts
interface CharMatchOptions {
  /** Typed character. */
  typed: string
  /** Character in the word. */
  expected: string
  /** Require exact accents. @default false */
  strictAccents?: boolean
}

/** Compare a typed character with the expected one, ignoring case. */
export function doesCharMatch(options: CharMatchOptions): boolean {
  const { typed, expected, strictAccents = false } = options
  // ...
}
```

- **File:** the narrowest folder that every caller can reach (`shared/`, `server/`, `app/`), named for the subject, not `helpers.ts`.
- **Imports:** no Vue, store or component.
- **First look:** the platform (`Intl.Collator`, `normalize`), then what the project already has installed.
- **Arguments:** two plain ones at most. More, or a flag, take an options interface, with defaults where it is destructured.
- **Constants:** patterns sit at the top, so they are made once. Only a reason that does not show gets a comment.
- **Pure:** a new value out, nothing passed in changed, and the return type written out.
- **Name:** a verb for work, a question for a boolean.
