<script setup lang="ts">
defineProps<{
  title: string
  text: string
}>()
</script>

<template>
  <li class="my-0! flex items-center gap-4 rounded-[12px] border border-default bg-elevated p-3! text-sm">
    <span class="grid size-10 shrink-0 place-items-center rounded-[6px] bg-primary/15 text-primary">
      <slot name="icon" />
    </span>
    <span class="flex-1">
      <span class="block font-semibold text-highlighted">{{ title }}</span>
      <span class="block text-muted">{{ text }}</span>
    </span>
    <slot />
  </li>
</template>
