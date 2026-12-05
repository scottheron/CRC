# CRC Technologies website (React)

A React rebuild of [crctechs.com](https://www.crctechs.com), the CRC Technologies site that used to run
on WordPress with Elegant Themes' "Nova" theme. It keeps the original look (logo, menu, slider,
home tabs, gray Nova background and Colaborate fonts) and has the alignment and phone-layout
fixes from the static copy on `main` built in.

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev       # dev server at http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the build at http://localhost:8812
npm run lint      # ESLint
```

The site is a single-page app, so the host has to send `index.html` for every route
(`vite preview` already does). On Netlify that is a `/* /index.html 200` rewrite; on
Vercel or Cloudflare Pages it's the SPA fallback setting.

## Project structure

```
src/
  main.jsx              entry point: router + global styles
  App.jsx               every route, and the redirects from old WordPress URLs
  components/
    layout/             Layout (the shell used by every route), Header, Nav, MobileNav,
                        PageLayout (content + News sidebar), Sidebar, FooterWidgets, Footer
    home/               Slider, HomeTabs
    team/               TeamGrid, TeamCard
    contact/            ContactBlock, MapEmbed, CompanyAddress
    posts/              PostList, PostMeta, Pagination
    content/            Entry (page title + body), RichText (renders markdown HTML), ReadMore
    services/           ServicesGrid
    associates/         AssociatesTable
    search/             SearchBox
  pages/                one component per page type: HomePage, ContentPage, TeamPage, BioPage,
                        ServicesPage, ContactPage, PostPage, ArchivePage, SearchPage, NotFoundPage
  data/                 site data shared across components (see below)
  content/              long text as markdown: pages/, bios/, posts/, services/, home/
  lib/                  markdown loading (frontmatter + marked) and the client-side search
  hooks/                useDocumentTitle
  styles/               global.css (reset, typography, .container, breakpoints) and fonts.css
  assets/               logo, theme background images and fonts (bundled by Vite)
public/images/          team photos, slider images and images used inside page content
```

Each component has its own CSS module next to it (`Header.jsx` + `Header.module.css`).
Breakpoints match the original theme: desktop 961px and up, tablet 768-960px,
small 480-767px (mobile menu, no sidebar) and phone 479px and below.

### Shared data

| File | Used by |
| --- | --- |
| `data/contact.js` | Home "Contact Us" tab, Contact Us page and the footer block |
| `data/team.js` | Home "Your Own IT Department" tab and the Team page; `bioSlug` links each card to its bio |
| `data/posts.js` | News sidebar, post pages, category/author archives and search (reads `content/posts/*.md`) |
| `data/pages.js` | Generic pages, bios, services and home tab text (reads `content/**/*.md`) |
| `data/nav.js` | Desktop and mobile menus |
| `data/slides.js`, `data/homeTabs.js` | Home page slider and tabs |
| `data/associates.js` | Associates and Partners table |
| `data/redirects.js` | Old WordPress URLs that moved |

### Editing content

- **A page:** edit its file in `src/content/pages/`. The frontmatter `path` is its URL; adding a new
  file adds a new route automatically.
- **A blog post:** add `src/content/posts/<slug>.md` with `title`, `date` (YYYY-MM-DD), `author` and
  `categories`. It's served at `/YYYY/MM/DD/<slug>` and shows up in the sidebar and archives.
- **A team member:** add them to `src/data/team.js` and their photo to `public/images/team/`. For a bio
  page, set `bioSlug` and add `src/content/bios/<bioSlug>.md`.
- **Contact details:** change `src/data/contact.js` once; all three places update.

## URLs

Pages keep their WordPress paths (`/who-is-crc/team-crc`, `/services`, `/2017/10/18/crc-security`, ...).
These moved, and the old URLs redirect:

- `/contact-us/page2-2/` -> `/managed-services`
- `/contact-us/page3-2/` -> `/backup-solutions`
- `/bio-matthew-t/` -> `/who-is-crc/team-crc/bio-matthew-t`

## Differences from the WordPress site

- **Search** runs in the browser over page and post text (`/search?q=...`). Like the static copy, the
  box is hidden on tablets and phones.
- **No forms post anywhere.** The site has no contact form; contact is by `mailto:` and phone links.
  Blog comments (closed on the old site) and the "0 comments" links are gone.
- The footer credit is a copyright line instead of "Designed by Elegant Themes | Powered by WordPress".
- WordPress scripts, emoji/embed scripts, IE fallbacks and jQuery are gone; the slider and tabs are React.
