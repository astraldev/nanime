<script setup lang="ts">
import { CHANGELOG_TYPES, type ChangelogType } from '~/utils/changelog'

const props = defineProps<{
  type: ChangelogType
}>()

const meta = computed(() => CHANGELOG_TYPES[props.type])
</script>

<template>
  <section
    class="changelog-group mt-8"
    :style="{ '--change-color': meta.color }"
  >
    <h3 class="flex items-center gap-2 font-semibold text-highlighted">
      <span class="size-2.5 rounded-xs bg-(--change-color)" />
      {{ meta.label }}
    </h3>
    <slot />
  </section>
</template>

<style scoped>
.changelog-group :deep(li)::marker {
  color: var(--change-color);
}
</style>
