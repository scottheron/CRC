import { Link } from 'react-router-dom'
import styles from './Pagination.module.css'

const pagePath = (basePath, page) => (page <= 1 ? basePath : `${basePath}/page/${page}`)

/** WordPress-style "« Older Entries / Newer Entries »" links. */
export default function Pagination({ basePath, page, pageCount }) {
  if (pageCount <= 1) return null
  return (
    <nav className={styles.pagination} aria-label="Pagination">
      <div>{page < pageCount && <Link to={pagePath(basePath, page + 1)}>&laquo; Older Entries</Link>}</div>
      <div>{page > 1 && <Link to={pagePath(basePath, page - 1)}>Newer Entries &raquo;</Link>}</div>
    </nav>
  )
}
