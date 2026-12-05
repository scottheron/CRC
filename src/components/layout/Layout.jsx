import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import FooterWidgets from './FooterWidgets'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'
import styles from './Layout.module.css'

/** The one page shell every route renders inside: header, page body, footer. */
export default function Layout() {
  const isHome = useLocation().pathname === '/'
  return (
    <div className={styles.page}>
      <ScrollToTop />
      <Header isHome={isHome} />
      <Outlet />
      <FooterWidgets isHome={isHome} />
      <Footer />
    </div>
  )
}
