# Composable

Copy the shape, not the packages. Use what the project already has, and never install one because it appears here.

```ts
// composables/corpus/useStory.ts
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'

import type { CorpusLevel, Story } from '#shared/types/corpus'
import { useCorpusLevel } from '~/composables/corpus/useCorpusLevel'

interface StoryOptions extends CorpusLevel {
  /** Story to open. @default the first story of the level */
  storyId?: string
}

/** Load the stories of one level and open one of them. */
export function useStory(options: MaybeRefOrGetter<StoryOptions>) {
  const { stories, error: listError } = useCorpusLevel(options)
  const details = computed(() => {
    const { storyId } = toValue(options)
    return storyId ? stories.value.find((item) => item.id === storyId) : stories.value[0]
  })
  // ...
  return { stories, details, story, hasFailed }
}
```

- **Imports:** packages, blank line, then the project's own by alias. Types on their own `import type` line. Never `../`, and no `index.ts`. This project imports Vue's functions by hand. Follow yours: a new Nuxt app lets Nuxt import them.
- **Input:** a ref or getter, read with `toValue()` inside the computed. Read once at the top, it freezes.
- **Reuse:** build on the composable that already loads, caches and reports errors.
- **Return:** a plain object. Steps in between stay inside.

An action that can be started twice, or left halfway:

```ts
let controller = new AbortController()

async function run(copy: (link: DeviceLink, signal: AbortSignal) => Promise<void>) {
  cancel()
  controller = new AbortController()
  const { signal } = controller
  try {
    await copy(await loadLink(), signal)
    return true
  } catch (error) {
    if (signal.aborted) {
      return false
    }
    // ... set the error text
  }
}

onScopeDispose(cancel)
```

- **Second call:** it cancels the first, and a cancelled one reports nothing.
- **Cleanup:** what it starts, it stops in `onScopeDispose`. DOM events use the project's listener helper, such as VueUse's, if it has one.
- **Server:** no `window` or `document` in the body, only in actions, listeners and `onMounted`.
