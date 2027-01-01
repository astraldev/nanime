# Store

Copy the shape, not the packages. Use what the project already has, and never install one because it appears here.

```ts
// stores/dialogs.ts
/** The dialog that is open. `UiDialog` reports to it, so a new dialog needs nothing more. */
export const useDialogsStore = defineStore('dialogs', () => {
  const openId = shallowRef<string | null>(null)
  const isAnyOpen = computed(() => openId.value !== null)

  /** Ask to open a dialog. Returns `false` while another one is open. */
  function request(id: string): boolean {
    openId.value ??= id
    return openId.value === id
  }

  function release(id: string) {
    if (openId.value === id) {
      openId.value = null
    }
  }

  return { isAnyOpen, request, release }
})
```

```ts
// components/ui/Dialog.vue
const dialogs = useDialogsStore()
onUnmounted(() => dialogs.release(id))
```

- **A store at all?** It holds a group of data that separate areas need. See [`state.md`](../state.md).
- **Imports:** packages, then the project's own by alias. This project imports Vue's functions by hand. Follow yours: a new Nuxt app lets Nuxt import them.
- **Who writes:** callers use actions named for what they mean. `openId` is not returned, so nobody else sets it.
- **Wrong moment:** an action called too early, twice or by the wrong owner does no harm.
- **Letting go:** what a component takes, it gives back in `onUnmounted`.
- **Reading state:** `storeToRefs` to destructure it. Plain destructuring loses updates.

Saved in the browser:

```ts
const items = useLocalStorage<MissedWord[]>('waiting-words', [])
return { items: skipHydrate(items), add }
```

- **Saved state on a server-rendered page:** with Pinia it needs `skipHydrate`. Without it, the server's empty value replaces the saved one.
