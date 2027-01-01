export type ChangelogType = 'added' | 'fixed' | 'breaking' | 'performance' | 'packaging' | 'docs'

interface ChangelogTypeMeta {
  label: string
  color: string
}

export const CHANGELOG_TYPES: Record<ChangelogType, ChangelogTypeMeta> = {
  breaking: { label: 'Breaking changes', color: 'var(--hex-red-1)' },
  added: { label: 'Added', color: 'var(--hex-green-1)' },
  fixed: { label: 'Fixed', color: 'var(--hex-yellow-1)' },
  performance: { label: 'Performance', color: 'var(--hex-sega-1)' },
  packaging: { label: 'Packaging', color: 'var(--hex-gray-1)' },
  docs: { label: 'Documentation', color: 'var(--hex-purple-1)' },
}

const API_PAGES: Record<string, string> = {
  AnimeTransition: '/components/transition',
  AnimeTransitionGroup: '/components/transition-group',
  AnimeLayoutGroup: '/components/layout-group',
  provideAnimeDefaults: '/guides/defaults#scope-defaults-to-part-of-the-app',
}

export function apiPage(name: string) {
  return API_PAGES[name] ?? `/composables/${name.replace(/[A-Z]/g, char => `-${char.toLowerCase()}`)}`
}
