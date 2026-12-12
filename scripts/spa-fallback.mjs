// GitHub Pages SPA support, run after `vite build`:
//  - dist/404.html = dist/index.html, so any unknown URL still boots the app
//  - dist/<route>/index.html copies for every known route, so deep links and
//    refreshes get a real 200 response instead of the 404 fallback.
import fs from 'node:fs'
import path from 'node:path'

const dist = path.resolve(process.argv[2] || 'dist')
const indexHtml = fs.readFileSync(path.join(dist, 'index.html'))
fs.writeFileSync(path.join(dist, '404.html'), indexHtml)

const read = (p) => fs.readFileSync(p, 'utf8')
const routes = new Set(['/services', '/contact-us', '/search', '/who-is-crc/team-crc', '/category/crc-it-posts'])

for (const m of read('src/data/nav.js').matchAll(/"path":\s*"([^"]+)"/g)) routes.add(m[1])

const frontmatter = (file) => read(file).match(/^---\n([\s\S]*?)\n---/)?.[1] ?? ''
const list = (dir) => fs.readdirSync(dir).filter((f) => f.endsWith('.md'))

for (const f of list('src/content/pages')) {
  const p = frontmatter('src/content/pages/' + f).match(/^path:\s*"([^"]+)"/m)
  if (p) routes.add(p[1])
}
for (const f of list('src/content/bios')) routes.add('/who-is-crc/team-crc/' + f.replace(/\.md$/, ''))
for (const f of list('src/content/posts')) {
  const d = frontmatter('src/content/posts/' + f).match(/^date:\s*"(\d{4})-(\d{2})-(\d{2})"/m)
  if (d) routes.add(`/${d[1]}/${d[2]}/${d[3]}/${f.replace(/\.md$/, '')}`)
}
for (const m of read('src/data/posts.js').matchAll(/slug:\s*'([^']+)'/g)) {
  routes.add('/category/' + m[1])
  routes.add('/author/' + m[1])
}

let count = 0
for (const route of routes) {
  if (route === '/') continue
  const dir = path.join(dist, route)
  if (fs.existsSync(path.join(dir, 'index.html'))) continue
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), indexHtml)
  count++
}
console.log(`spa-fallback: wrote 404.html and ${count} route index.html files`)
