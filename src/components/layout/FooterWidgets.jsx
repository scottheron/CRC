import { Link } from 'react-router-dom'
import CompanyAddress from '../contact/CompanyAddress'
import { contact } from '../../data/contact'
import { nav } from '../../data/nav'
import styles from './FooterWidgets.module.css'

/** The dark band above the copyright line: company details, quick links and support. */
export default function FooterWidgets({ isHome }) {
  return (
    <aside className={`${styles.band} ${isHome ? styles.home : ''}`}>
      <div className={`container ${styles.wrapper}`}>
        <section className={styles.widget} data-testid="footer-company">
          <CompanyAddress headingClassName={`${styles.title} ${styles.brand}`} />
        </section>
        <nav className={styles.widget} aria-label="Footer">
          <h3 className={styles.title}>Explore</h3>
          <ul className={styles.links}>
            {nav.map((item) => (
              <li key={item.path}>
                <Link to={item.path}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <section className={styles.widget}>
          <h3 className={styles.title}>Get support</h3>
          <p>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
          <a className={styles.remote} href={contact.remoteAccessUrl} target="_blank" rel="noopener noreferrer">
            Start a remote session
          </a>
        </section>
      </div>
    </aside>
  )
}
