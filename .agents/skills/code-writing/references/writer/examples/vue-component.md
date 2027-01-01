# Vue component

Copy the shape, not the packages. Use what the project already has, and never install one because it appears here.

```vue
<!-- components/practice/PauseDialog.vue -->
<script setup lang="ts">
export interface PauseDialogProps {
  /** Title of the paused text. */
  textTitle: string
}

const isOpen = defineModel<boolean>('open', { required: true })

const emit = defineEmits<{
  restarted: []
}>()

defineProps<PauseDialogProps>()
</script>

<template>
  <UiDialog v-model:open="isOpen" title="Paused" :description="textTitle">
    <!-- ... -->
    <UiButton data-action="start-over" @click="emit('restarted')">Start over</UiButton>
  </UiDialog>
</template>
```

- **Imports:** packages, then stores and composables. This project imports Vue's functions by hand. Follow yours: a new Nuxt app lets Nuxt import them. In Nuxt, project components are not imported: it registers them, with the folder in the tag (`ui/Dialog.vue` is `<UiDialog>`).
- **Two-way or event:** `defineModel` for a value both sides change, a past-tense event for something that happened. No callback props.
- **Built from the project's controls,** so it needs almost no classes.
- **Tests:** each control has a `data-action`, or the project's own hook.

A base control that others wrap:

```ts
defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<DialogProps>(), { contentClass: '' })

const panelClass = computed(() => cn('fixed inset-0 m-auto panel', props.contentClass))
```

```vue
<DialogTrigger v-if="$slots.trigger" as-child><slot name="trigger" /></DialogTrigger>
<DialogContent v-bind="$attrs" :class="panelClass" />
<UiButton variant="icon" aria-label="Close" />
```

- **Attributes:** `$attrs` go on the real element, not the wrapper.
- **Classes:** fixed ones stay in the template. Conditional or merged ones are a computed.
- **Slots:** guard an optional one that has a wrapper.
- **Accessibility:** an icon button has an `aria-label`.
