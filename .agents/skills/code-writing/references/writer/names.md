# Names

Code reads like a story. Read the line aloud at the place it is used: if you have to open the definition to follow it, the name is wrong.

Write down the answers that decide something.

## Any name

1. **What does the story say here?** `if (isArticleInAnotherLanguage)` tells it. `if (isOther)` does not. A longer name that is clear beats a short one that needs the file around it.
2. **Would the name still be right if a second feature used this?** Never name a general thing after the first code that called it.
3. **Is there already a word for this in the project?** Use that word, spelled the same, everywhere.

## Yes or no

1. **Which verb makes the sentence true?** Any that reads well with what surrounds it: something `is`, `has`, `can`, `needs`, `shows` or `takes`. `if (needsApproval)`, `if (hasSubscription)`.

## Functions

1. **What does it do to get its answer?** The first word says so:

| Word | Promise |
| --- | --- |
| `find` | Looks through things. There may be none. |
| `get` | Gives what is there, at no cost. |
| `read` | Takes a value out of something else: storage, an address, an element. |
| `load`, `fetch` | Goes somewhere for it. It takes time and can fail. |
| `require` | Gives it, or throws. |
| `resolve` | Several sources could decide. This settles which. |
| `normalize` | Many shapes in, one shape out. |
| `parse` | Text or unknown data in, checked data out. |
| `format` | Data in, text for a person or a key out. |
| `to` | The same thing in another form. |
| `create` | A new one each time. |
| `pick`, `open`, `show`, `save` | What the person did, or what the screen now does. |

2. **Does the body keep that promise?** A `get` that calls the network is a `fetch`.

## Files

1. **Does the name say the file's job without opening it?** `reduced-motion.ts` does. `values.ts`, `helpers.ts` and `motion.ts` do not. A composable's file is named after it, `useDraggable.ts`. Other `.ts` files are kebab-case.

## Options and props

1. **Does it read clearly where it is passed?** `retryAfterMs` and `closeOnSelect` say what they do. `time` and `close` send the reader to the definition.
2. **Does one name control two things?** Then the name says both, or there are two: `openDelay` and `closeDelay`, not a `delay` that also slows closing.

## Constants

1. **Do several files need it?** It goes in the project's config.
2. **Does only this file need it?** One object named for what it sets, `uploadConfig` or `searchConfig`, near the top. Upper case only where the project already uses it.
3. **Is it used once, and clear where it is?** Leave it there.
