<script setup lang="ts">
const github = 'https://github.com/astraldev/nanime'

const groups = [
  {
    label: 'Docs',
    links: [
      { label: 'Installation', to: '/getting-started/installation' },
      { label: 'Composables', to: '/composables/introduction' },
      { label: 'Components', to: '/components/transition' },
      { label: 'Utilities & SVG', to: '/composables/utilities' },
      { label: 'Changelog', to: '/changes/changelog' },
    ],
  },
  {
    label: 'Guides',
    links: [
      { label: 'Vue without Nuxt', to: '/guides/vue' },
      { label: 'Defaults & presets', to: '/guides/presets' },
      { label: 'Accessibility', to: '/guides/accessibility' },
      { label: 'vs vue-animejs', to: '/comparisons/vs-vue-packages' },
      { label: 'vs nuxt-anime', to: '/comparisons/vs-nuxt-modules' },
    ],
  },
  {
    label: 'Project',
    links: [
      { label: 'GitHub', to: github },
      { label: 'npm', to: 'https://www.npmjs.com/package/nanime' },
      { label: 'Report an issue', to: `${github}/issues` },
      { label: 'llms.txt', to: '/llms.txt', external: true },
      { label: 'AnimeJS', to: 'https://animejs.com' },
    ],
  },
]
</script>

<template>
  <footer class="relative z-1 border-t border-default">
    <div class="mx-auto w-full max-w-(--ui-container) px-4 sm:px-6 lg:px-8">
      <div class="overflow-hidden border-x border-default">
        <div class="grid grid-cols-2 gap-x-6 gap-y-10 px-6 py-14 md:grid-cols-5 lg:px-8 lg:py-20">
          <div class="col-span-2 flex flex-col items-start gap-3 text-sm text-muted">
            <p>AnimeJS composables and components for Nuxt and Vue.</p>
            <p>MIT License, © {{ new Date().getFullYear() }}</p>
            <p>
              Made with ❤️ by <a
                href="https://github.com/astraldev"
                target="_blank"
              >@astraldev</a>
            </p>
            <p>
              Icons by <a
                href="https://www.figma.com/community/file/1166831539721848736"
                target="_blank"
              >Solar</a> and <a
                href="https://hugeicons.com"
                target="_blank"
              >Hugeicons</a>
            </p>
            <UColorModeButton class="-ms-1.5" />
          </div>
          <nav
            v-for="group in groups"
            :key="group.label"
            :aria-label="group.label"
          >
            <p class="text-sm font-medium text-highlighted">
              {{ group.label }}
            </p>
            <ul class="mt-4 flex flex-col gap-2.5 text-sm">
              <li
                v-for="link in group.links"
                :key="link.label"
              >
                <NuxtLink
                  :to="link.to"
                  :external="link.external"
                  class="text-muted transition-colors hover:text-primary"
                >
                  {{ link.label }}
                </NuxtLink>
              </li>
            </ul>
          </nav>
        </div>
        <AppFooterWordmark v-if="$route.path === '/'" />
      </div>
    </div>
  </footer>
</template>
