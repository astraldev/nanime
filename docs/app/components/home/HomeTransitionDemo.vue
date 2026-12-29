<template>
  <div class="grid grid-cols-1 divide-default border-t border-default max-md:divide-y md:grid-cols-2 md:divide-x">
    <HomeCodeCard
      file="app.vue"
      href="https://github.com/astraldev/nanime/blob/main/docs/app/components/home/HomeTransitionPreview.vue"
    >
      <slot />
    </HomeCodeCard>
    <HomeTransitionPreview />
  </div>
</template>
