<script setup lang="ts">
const props = defineProps<{
  label?: string
  title?: string
  why?: string
  to?: string
  linkLabel?: string
}>()
</script>

<template>
  <section class="relative z-1 border-t border-default">
    <div class="mx-auto w-full max-w-(--ui-container) px-4 sm:px-6 lg:px-8">
      <div class="border-x border-default">
        <header
          v-if="props.label || props.title || props.why"
          class="px-6 pt-16 pb-12 lg:px-8 lg:pt-24 lg:pb-14"
        >
          <p
            v-if="props.label"
            class="text-sm font-medium text-primary"
          >
            {{ props.label }}
          </p>
          <h2
            v-if="props.title"
            class="mt-3 text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.2] font-[650] tracking-[-0.02em] text-highlighted"
          >
            {{ props.title }}
          </h2>
          <p
            v-if="props.why"
            class="mt-4 max-w-[62ch] text-base/[1.7] text-muted"
          >
            {{ props.why }}
          </p>
        </header>
        <slot />
        <NuxtLink
          v-if="props.to && props.linkLabel"
          :to="props.to"
          class="flex items-center gap-2 border-t border-default px-6 py-6 text-sm font-semibold text-highlighted transition-colors hover:text-primary lg:px-8"
        >
          <span>{{ props.linkLabel }}</span>
          <UIcon name="i-hugeicons-arrow-right-02" />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
