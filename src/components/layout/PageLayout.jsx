import Sidebar from './Sidebar'
import styles from './PageLayout.module.css'

/** Inner-page body: the content column plus the News sidebar. */
export default function PageLayout({ children }) {
  return (
    <main className={styles.main}>
      <div className={`container ${styles.columns}`}>
        <div className={styles.content}>{children}</div>
        <Sidebar />
      </div>
    </main>
  )
}
