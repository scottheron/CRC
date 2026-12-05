import { Link } from 'react-router-dom'
import logo from '../../assets/crc-logo.png'
import Nav from './Nav'
import MobileNav from './MobileNav'
import SearchBox from '../search/SearchBox'
import styles from './Header.module.css'

export default function Header({ isHome }) {
  return (
    <header className={`${styles.header} ${isHome ? styles.home : ''}`} data-testid="site-header">
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logoLink} data-testid="site-logo">
          <img src={logo} alt="CRC Technologies" className={styles.logo} width="166" height="100" />
        </Link>
        <MobileNav />
        <Nav />
        <SearchBox />
      </div>
    </header>
  )
}
