import CompanyAddress from '../contact/CompanyAddress'
import styles from './FooterWidgets.module.css'

/** The gray band above the footer with the company phone and address block. */
export default function FooterWidgets({ isHome }) {
  return (
    <aside className={`${styles.band} ${isHome ? styles.home : ''}`}>
      <div className={`container ${styles.wrapper}`}>
        <section className={styles.widget} data-testid="footer-company">
          <CompanyAddress headingClassName={styles.title} />
        </section>
      </div>
    </aside>
  )
}
