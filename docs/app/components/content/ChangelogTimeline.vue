<template>
  <div
    class="changelog-timeline
      [&>h2]:mt-16 [&>h2]:mb-1 [&>h2]:border-t [&>h2]:border-accented [&>h2]:pt-12 [&>h2]:text-2xl [&>h2]:font-semibold [&>h2]:tracking-tight
      [&>h2:first-child]:mt-0 [&>h2:first-child]:border-t-0 [&>h2:first-child]:pt-0 [&>h2+p]:my-0"
  >
    <slot />
  </div>
</template>

<style scoped>
.changelog-timeline :deep(ul) {
  margin-block: 0.75rem;
}

.changelog-timeline :deep(li ul) {
  margin-block: 0;
}

.changelog-timeline :deep(ul > li) {
  margin-block: 0.5rem;
  line-height: 1.75rem;
}

.changelog-timeline :deep(li code) {
  padding-block: 0;
}
</style>
