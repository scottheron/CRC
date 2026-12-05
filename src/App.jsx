import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import ContentPage from './pages/ContentPage'
import TeamPage from './pages/TeamPage'
import BioPage from './pages/BioPage'
import ServicesPage from './pages/ServicesPage'
import ContactPage from './pages/ContactPage'
import PostPage from './pages/PostPage'
import ArchivePage from './pages/ArchivePage'
import SearchPage from './pages/SearchPage'
import NotFoundPage from './pages/NotFoundPage'
import AssociatesTable from './components/associates/AssociatesTable'
import { pages } from './data/pages'
import { redirects } from './data/redirects'

// Content pages that need extra components under their markdown body.
const extras = {
  associates: <AssociatesTable />,
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />

        {pages.map((page) => (
          <Route key={page.id} path={page.path} element={<ContentPage page={page}>{extras[page.id]}</ContentPage>} />
        ))}
        <Route path="/who-is-crc/team-crc" element={<TeamPage />} />
        <Route path="/who-is-crc/team-crc/:slug" element={<BioPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/contact-us" element={<ContactPage />} />

        <Route path="/:year/:month/:day/:slug" element={<PostPage />} />
        <Route path="/category/:slug" element={<ArchivePage type="category" />} />
        <Route path="/category/:slug/page/:page" element={<ArchivePage type="category" />} />
        <Route path="/author/:slug" element={<ArchivePage type="author" />} />
        <Route path="/author/:slug/page/:page" element={<ArchivePage type="author" />} />
        <Route path="/search" element={<SearchPage />} />

        {redirects.map(({ from, to }) => (
          <Route key={from} path={from} element={<Navigate to={to} replace />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

