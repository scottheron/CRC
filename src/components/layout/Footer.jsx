import { site } from '../../data/site'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer} data-testid="site-footer">
      <div className="container">
        <p className={styles.copyright} data-testid="footer-credit">{site.footerCredit}</p>
        <p className={styles.tagline}>Managed IT &amp; security for Puget Sound businesses since 1998</p>
      </div>
    </footer>
  )
}
