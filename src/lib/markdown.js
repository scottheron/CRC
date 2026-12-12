import { marked } from 'marked'
import { withBaseHtml } from './url'

marked.setOptions({ gfm: true, breaks: false })

/** Split a markdown file into its frontmatter (simple `key: value` lines, JSON values allowed) and body. */
export function parseFrontmatter(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?/)
  if (!match) return { data: {}, body: raw }
  const data = {}
  for (const line of match[1].split('\n')) {
    const i = line.indexOf(':')
    if (i < 1) continue
    const key = line.slice(0, i).trim()
    const value = line.slice(i + 1).trim()
    try {
      data[key] = JSON.parse(value)
    } catch {
      data[key] = value
    }
  }
  return { data, body: raw.slice(match[0].length) }
}

export const renderMarkdown = (body) => marked.parse(body)

/** Plain-text version of rendered HTML, for excerpts and search. */
export function htmlToText(html) {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#39;|&rsquo;|&lsquo;/g, "'")
    .replace(/&quot;|&ldquo;|&rdquo;/g, '"')
    .replace(/&[a-z]+;|&#\d+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** WordPress-style excerpt: the first ~`limit` characters, cut on a word boundary. */
export function excerpt(text, limit = 600) {
  if (text.length <= limit) return text
  return text.slice(0, text.lastIndexOf(' ', limit)) + '...'
}

/** Load a folder of markdown files (from import.meta.glob with `?raw`) into objects keyed by file name. */
export function loadCollection(modules) {
  return Object.entries(modules).map(([file, raw]) => {
    const { data, body } = parseFrontmatter(raw)
    const id = file.split('/').pop().replace(/\.md$/, '')
    return { id, ...data, html: withBaseHtml(renderMarkdown(body)) }
  })
}
