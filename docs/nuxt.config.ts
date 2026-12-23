const staticDocRule = {
  prerender: true,
  headers: {
    'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
  },
}

const immutableAssetRule = {
  headers: {
    'Cache-Control': 'public, max-age=31536000, immutable',
  },
}

export default defineNuxtConfig({
  extends: ['docus'],
  modules: ['nanime'],
  components: {
    global: true,
    dirs: ['~/components'],
  },
  app: {
    head: {
      meta: [
        {
          name: 'google-site-verification',
          content: 'k2rdqKBTN2zz6nvGRTA4DbeY0SUcq6lkEemQ_597FZs',
        },
        { name: 'theme-color', content: '#252423' },
      ],
      script: [
        {
          tagPosition: 'head',
          innerHTML: '(function(){var c=[\'red\',\'corail\',\'orange\',\'yellow\',\'citrus\',\'lime\',\'green\',\'turquoise\',\'cyan\',\'sky\',\'sega\',\'king\',\'indigo\',\'lavender\',\'purple\',\'magenta\',\'pink\'];document.documentElement.style.setProperty(\'--color-primary\',\'var(--hex-\'+c[Math.floor(Math.random()*c.length)]+\'-1)\')})()',
        },
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
    },
  },
  css: ['~/assets/css/main.css'],
  site: {
    name: 'nanime',
    url: 'https://nanimejs.netlify.app',
    description: 'Anime.js v5 composables and components for Nuxt and Vue 3: SSR-safe animations, WAAPI, timelines, layout, scroll, drag and text',
  },
  mdc: {
    highlight: {
      noApiRoute: false,
    },
  },
  routeRules: {
    '/_nuxt/**': immutableAssetRule,
    '/_og/**': immutableAssetRule,
    '/media/**': immutableAssetRule,
    '/': staticDocRule,
    '/getting-started/**': staticDocRule,
    '/composables/**': staticDocRule,
    '/components/**': staticDocRule,
    '/guides/**': staticDocRule,
    '/comparisons/**': staticDocRule,
    '/changes/**': staticDocRule,
    '/showcase/**': staticDocRule,
    '/raw/**': staticDocRule,
    '/llms.txt': staticDocRule,
    '/llms-full.txt': staticDocRule,
    '/sitemap.xml': staticDocRule,
    '/robots.txt': staticDocRule,
    '/composables': { redirect: { to: '/composables/introduction', statusCode: 301 } },
    '/getting-started': { redirect: { to: '/getting-started/introduction', statusCode: 301 } },
    '/guides': { redirect: { to: '/guides/configuration', statusCode: 301 } },
    '/getting-started/configuration': { redirect: { to: '/guides/configuration', statusCode: 301 } },
    '/getting-started/presets': { redirect: { to: '/guides/presets', statusCode: 301 } },
    '/getting-started/performance': { redirect: { to: '/guides/performance', statusCode: 301 } },
    '/getting-started/accessibility': { redirect: { to: '/guides/accessibility', statusCode: 301 } },
    '/getting-started/vue': { redirect: { to: '/guides/vue', statusCode: 301 } },
    '/misc': { redirect: { to: '/composables/utilities', statusCode: 301 } },
    '/misc/introduction': { redirect: { to: '/composables/utilities', statusCode: 301 } },
    '/misc/easings': { redirect: { to: '/composables/utilities', statusCode: 301 } },
    '/misc/utils': { redirect: { to: '/composables/utilities', statusCode: 301 } },
    '/misc/proxies': { redirect: { to: '/composables/utilities#proxies', statusCode: 301 } },
    '/components': { redirect: { to: '/components/transition', statusCode: 301 } },
    '/components/transitions': { redirect: { to: '/components/transition', statusCode: 301 } },
    '/examples': { redirect: { to: '/composables/introduction', statusCode: 301 } },
    '/examples/**': { redirect: { to: '/composables/introduction', statusCode: 301 } },
    '/changes': { redirect: { to: '/changes/changelog', statusCode: 301 } },
    '/comparisons': { redirect: { to: '/comparisons/vs-nuxt-modules', statusCode: 301 } },
    '/getting-started/vs-nuxt-modules': { redirect: { to: '/comparisons/vs-nuxt-modules', statusCode: 301 } },
    '/getting-started/vs-vue-packages': { redirect: { to: '/comparisons/vs-vue-packages', statusCode: 301 } },
  },
  sourcemap: {
    server: false,
    client: false,
  },
  devServer: {
    port: 3001,
  },
  nitro: {
    prerender: {
      routes: ['/', '/404.html', '/sitemap.xml', '/robots.txt'],
      crawlLinks: true,
      failOnError: false,
    },
  },
  vite: {
    optimizeDeps: {
      include: [
        '@vue/devtools-core',
        '@vue/devtools-kit',
        'remark-emoji',
        'remark-mdc',
      ],
    },
  },
  hooks: {
    'build:manifest': (manifest) => {
      for (const chunk of Object.values(manifest)) chunk.prefetch = false
    },
  },
  fonts: {
    defaults: {
      subsets: ['latin'],
      weights: [400, 500, 600, 700],
      styles: ['normal'],
    },
    families: [
      {
        name: 'Geom',
        weights: ['400 700'],
        styles: ['normal', 'italic'],
        subsets: ['latin'],
        preload: true,
      },
      {
        name: 'Fira Code',
        weights: ['400 700'],
        styles: ['normal'],
        subsets: ['latin'],
      },
    ],
  },
  icon: {
    customCollections: [{ prefix: 'nanime', dir: './app/assets/icons' }],
    clientBundle: {
      scan: true,
      icons: [
        'simple-icons:npm',
        'vscode-icons:file-type-npm',
        'vscode-icons:file-type-pnpm',
        'vscode-icons:file-type-yarn',
        'vscode-icons:file-type-bun',
        'vscode-icons:file-type-typescript',
        'vscode-icons:file-type-vue',
        'vscode-icons:file-type-js',
        'vscode-icons:file-type-css',
        'vscode-icons:file-type-node',
        'vscode-icons:file-type-nuxt',
      ],
    },
  },
  llms: {
    domain: 'https://nanimejs.netlify.app',
    title: 'nanime',
    description: 'Anime.js v5 and v4 composables and components for Nuxt and standalone Vue 3 (nanime/vue). SSR-safe, auto-imported in Nuxt, zero @vueuse/core dependency, with WAAPI, timelines, timers, layout (FLIP), scroll, drag, split/scramble text, SVG proxies, transitions, presets, rebuild keepTime/keepValue, and reduced motion.',
  },
  robots: {
    disallow: ['/playground', '/playground/'],
  },
  sitemap: {
    autoLastmod: true,
    defaults: { changefreq: 'weekly', priority: 0.7 },
  },
})
