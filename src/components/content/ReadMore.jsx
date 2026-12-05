import { Link } from 'react-router-dom'
import styles from './ReadMore.module.css'

/** The theme's gray pill "read more" button. */
export default function ReadMore({ to, align = 'left' }) {
  return (
    <Link to={to} className={`${styles.button} ${align === 'right' ? styles.right : ''}`}>
      <span>read more</span>
    </Link>
  )
}
