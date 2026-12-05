import { excerpt, htmlToText, loadCollection } from '../lib/markdown'

// Blog posts (src/content/posts/<slug>.md). They keep their WordPress URLs:
// /YYYY/MM/DD/<slug>. This list drives the News sidebar, the archives and post pages.

export const categories = [
  { slug: 'crc-it-posts', name: 'CRC IT Posts' },
  { slug: 'news', name: 'News' },
  { slug: 'uncategorized', name: 'Uncategorized' },
]

export const authors = [{ slug: 'crcwebperson', name: 'CRC Web Person' }]

const categoryByName = Object.fromEntries(categories.map((c) => [c.name, c]))
const authorByName = Object.fromEntries(authors.map((a) => [a.name, a]))

export const posts = loadCollection(
  import.meta.glob('../content/posts/*.md', { query: '?raw', import: 'default', eager: true }),
)
  .map((post) => {
    const [year, month, day] = post.date.split('-')
    return {
      ...post,
      slug: post.id,
      path: `/${year}/${month}/${day}/${post.id}`,
      displayDate: new Date(`${post.date}T12:00:00`).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      categories: post.categories.map((name) => categoryByName[name]),
      author: authorByName[post.author],
      excerpt: excerpt(htmlToText(post.html)),
    }
  })
  // newest first; posts published the same day keep the order WordPress listed them in
  .sort((a, b) => b.date.localeCompare(a.date) || a.order - b.order)

export const recentPosts = (count = 5) => posts.slice(0, count)

export const getPost = ({ year, month, day, slug }) =>
  posts.find((post) => post.path === `/${year}/${month}/${day}/${slug}`)

// Archive listings, with the same page sizes the WordPress site used.
export const archives = {
  category: {
    pageSize: 6,
    find: (slug) => categories.find((c) => c.slug === slug),
    posts: (slug) => posts.filter((p) => p.categories.some((c) => c.slug === slug)),
    basePath: (slug) => `/category/${slug}`,
  },
  author: {
    pageSize: 5,
    find: (slug) => authors.find((a) => a.slug === slug),
    posts: (slug) => posts.filter((p) => p.author.slug === slug),
    basePath: (slug) => `/author/${slug}`,
  },
}
