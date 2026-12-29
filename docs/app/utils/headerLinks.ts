export const headerLinks = [
  { label: 'Guide', sections: ['/getting-started', '/guides'], to: '/getting-started/introduction' },
  { label: 'Composables', sections: ['/composables'], to: '/composables/introduction' },
  { label: 'Components', sections: ['/components'], to: '/components/transition' },
  { label: 'Updates', sections: ['/changes'], to: '/changes/changelog' },
]

export const inSection = (path: string, sections: string[]) => sections.some(section => path === section || path.startsWith(`${section}/`))
