import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import styles from './PostMeta.module.css'

/** "Posted by <author> on <date> in <categories>" */
export default function PostMeta({ post }) {
  return (
    <div className={styles.info}>
      <p className={styles.meta}>
        Posted by <Link to={`/author/${post.author.slug}`}>{post.author.name}</Link> on {post.displayDate} in{' '}
        {post.categories.map((category, i) => (
          <Fragment key={category.slug}>
            {i > 0 && ', '}
            <Link to={`/category/${category.slug}`}>{category.name}</Link>
          </Fragment>
        ))}
      </p>
    </div>
  )
}
