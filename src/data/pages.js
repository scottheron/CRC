import { loadCollection } from '../lib/markdown'

// Generic content pages (src/content/pages/*.md). Each file's frontmatter has
// a title and the route path it is served at.
export const pages = loadCollection(
  import.meta.glob('../content/pages/*.md', { query: '?raw', import: 'default', eager: true }),
)

export const getPage = (id) => pages.find((page) => page.id === id)

// Team bios (src/content/bios/<bioSlug>.md), served at /who-is-crc/team-crc/<bioSlug>.
export const bios = loadCollection(
  import.meta.glob('../content/bios/*.md', { query: '?raw', import: 'default', eager: true }),
)

export const getBio = (slug) => bios.find((bio) => bio.id === slug)

// Products & Services sections (src/content/services/NN-name.md), in file-name order.
export const services = loadCollection(
  import.meta.glob('../content/services/*.md', { query: '?raw', import: 'default', eager: true }),
).sort((a, b) => a.id.localeCompare(b.id))

// Long-form panels for the home page tabs.
const homeContent = loadCollection(
  import.meta.glob('../content/home/*.md', { query: '?raw', import: 'default', eager: true }),
)
export const getHomeContent = (id) => homeContent.find((item) => item.id === id)
