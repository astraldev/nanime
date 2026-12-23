<script setup lang="ts">
const route = useRoute()
</script>

<template>
  <nav
    aria-label="Main"
    class="flex h-(--ui-header-height) items-stretch gap-7"
  >
    <NuxtLink
      v-for="link of headerLinks"
      :key="link.to"
      :to="link.to"
      class="relative flex items-center text-sm font-medium transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-primary after:transition-transform after:duration-300 motion-reduce:after:transition-none"
      :class="inSection(route.path, link.sections) ? 'text-highlighted after:scale-x-100' : 'text-muted hover:text-highlighted after:scale-x-0'"
    >
      {{ link.label }}
    </NuxtLink>
  </nav>
</template>
