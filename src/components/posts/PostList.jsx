import { Link } from 'react-router-dom'
import PostMeta from './PostMeta'
import ReadMore from '../content/ReadMore'
import styles from './PostList.module.css'

/** Archive listing: title, meta, excerpt and read more for each post. */
export default function PostList({ posts }) {
  return posts.map((post) => (
    <article key={post.path} className={styles.entry}>
      <h2 className={styles.title}>
        <Link to={post.path}>{post.title}</Link>
      </h2>
      {post.author && <PostMeta post={post} />}
      <p>{post.excerpt}</p>
      <ReadMore to={post.path} align="right" />
    </article>
  ))
}
