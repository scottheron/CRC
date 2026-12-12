import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { nav } from '../../data/nav'
import styles from './MobileNav.module.css'

/** The menu button and drop-down drawer shown on small screens. */
export default function MobileNav() {
  const { pathname } = useLocation()
  const [openPath, setOpenPath] = useState(null)
  const toggleRef = useRef(null)
  // the menu closes by itself on navigation because it is tied to the path it was opened on
  const open = openPath === pathname

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenPath(null)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <div className={styles.wrapper}>
      <button
        ref={toggleRef}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-label="navigation menu"
        data-testid="mobile-menu-toggle"
        onClick={() => setOpenPath(open ? null : pathname)}
      >
        <span className={styles.bars} aria-hidden="true">
          <span />
        </span>
        Menu
      </button>
      {open && (
        <ul className={styles.menu}>
          {nav.map((item) => (
            <li key={item.path}>
              <NavLink to={item.path} end>
                {item.label}
              </NavLink>
              {item.children && (
                <ul>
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
      )}
    </div>
  )
}
