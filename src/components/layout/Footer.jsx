import { site } from '../../data/site'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <p className={styles.copyright}>{site.footerCredit}</p>
      </div>
    </footer>
  )
}
