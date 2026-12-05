import { NavLink, useLocation } from 'react-router-dom'
import { nav } from '../../data/nav'
import { isNavItemActive } from './navUtils'
import styles from './Nav.module.css'

/** Desktop menu with hover/focus dropdowns. */
export default function Nav() {
  const { pathname } = useLocation()
  return (
    <nav className={styles.nav} aria-label="Main" data-testid="main-nav">
      <ul className={styles.menu}>
        {nav.map((item) => (
          <li key={item.path} className={styles.item}>
            <NavLink
              to={item.path}
              className={isNavItemActive(item, pathname) ? `${styles.link} ${styles.current}` : styles.link}
              data-testid="nav-item"
            >
              {item.label}
            </NavLink>
            {item.children && (
              <ul className={styles.dropdown}>
                {item.children.map((child) => (
                  <li key={child.path}>
                    <NavLink to={child.path}>{child.label}</NavLink>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
