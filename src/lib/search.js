import { htmlToText } from './markdown'
import { bios, pages } from '../data/pages'
import { posts } from '../data/posts'
import { team } from '../data/team'

// Everything the header search can find, as { title, path, text }.
const index = [
  ...pages.map((page) => ({ title: page.title, path: page.path, text: htmlToText(page.html) })),
  ...bios.map((bio) => ({
    title: bio.title,
    path: `/who-is-crc/team-crc/${bio.id}`,
    text: htmlToText(bio.html),
  })),
  {
    title: 'Your IT Department',
    path: '/who-is-crc/team-crc',
    text: team.map((member) => `${member.name} ${member.title}`).join(' '),
  },
  ...posts.map((post) => ({ title: post.title, path: post.path, text: htmlToText(post.html) })),
]

/** Pages and posts containing every word of the query, title matches first. */
export function searchSite(query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!words.length) return []
  return index
    .map((entry) => {
      const title = entry.title.toLowerCase()
      const haystack = `${title} ${entry.text.toLowerCase()}`
      if (!words.every((word) => haystack.includes(word))) return null
      const score = words.filter((word) => title.includes(word)).length
      const at = entry.text.toLowerCase().indexOf(words[0])
      const start = Math.max(0, at - 80)
      const snippet = (start > 0 ? '...' : '') + entry.text.slice(start, start + 240) + '...'
      return { ...entry, score, snippet }
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
}
