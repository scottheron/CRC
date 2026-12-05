import { Link } from 'react-router-dom'
import { recentPosts } from '../../data/posts'
import styles from './Sidebar.module.css'

/** Right-hand column on inner pages: the five newest posts. */
export default function Sidebar() {
  return (
    <aside className={styles.sidebar} data-testid="sidebar">
      <section className={styles.widget}>
        <h3 className={styles.title}>News</h3>
        <ul className={styles.list}>
          {recentPosts(5).map((post) => (
            <li key={post.path}>
              <Link to={post.path}>{post.title}</Link>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  )
}
