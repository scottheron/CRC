import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { nav } from '../../data/nav'
import { isNavItemActive } from './navUtils'
import styles from './Nav.module.css'

/** Desktop menu with hover/keyboard dropdowns that close on mouseleave or option click. */
export default function Nav() {
  const { pathname } = useLocation()
  const [openPath, setOpenPath] = useState(null)

  useEffect(() => {
    setOpenPath(null)
  }, [pathname])

  const closeAndBlur = (e) => {
    setOpenPath(null)
    if (e?.currentTarget?.blur) e.currentTarget.blur()
  }

  return (
    <nav className={styles.nav} aria-label="Main" data-testid="main-nav">
      <ul className={styles.menu}>
        {nav.map((item) => {
          const hasChildren = Boolean(item.children?.length)
          const isOpen = hasChildren && openPath === item.path
          return (
            <li
              key={item.path}
              className={`${styles.item} ${isOpen ? styles.open : ''}`}
              onMouseEnter={() => hasChildren && setOpenPath(item.path)}
              onMouseLeave={(e) => {
                if (openPath === item.path) setOpenPath(null)
                const active = document.activeElement
                if (active && e.currentTarget.contains(active) && active.blur) {
                  active.blur()
                }
              }}
              onFocus={(e) => {
                if (hasChildren && e.target.matches(':focus-visible')) {
                  setOpenPath(item.path)
                }
              }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  setOpenPath((prev) => (prev === item.path ? null : prev))
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setOpenPath(null)
                  if (document.activeElement?.blur) document.activeElement.blur()
                }
              }}
            >
              <NavLink
                to={item.path}
                className={isNavItemActive(item, pathname) ? `${styles.link} ${styles.current}` : styles.link}
                data-testid="nav-item"
                onClick={closeAndBlur}
              >
                {item.label}
              </NavLink>
              {hasChildren && (
                <ul className={styles.dropdown}>
                  {item.children.map((child) => (
                    <li key={child.path}>
                      <NavLink to={child.path} onClick={closeAndBlur}>
                        {child.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
