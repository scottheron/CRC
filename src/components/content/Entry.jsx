import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import styles from './Entry.module.css'

/** A page or post body with its big title; also sets the browser tab title. */
export default function Entry({ title, meta, children }) {
  useDocumentTitle(title)
  return (
    <article className={styles.entry}>
      <h1 className={styles.title} data-testid="page-title">{title}</h1>
      {meta}
      {children}
    </article>
  )
}
