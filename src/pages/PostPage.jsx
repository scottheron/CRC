import { useParams } from 'react-router-dom'
import { getPost } from '../data/posts'
import PageLayout from '../components/layout/PageLayout'
import Entry from '../components/content/Entry'
import RichText from '../components/content/RichText'
import PostMeta from '../components/posts/PostMeta'
import NotFoundPage from './NotFoundPage'

export default function PostPage() {
  const post = getPost(useParams())
  if (!post) return <NotFoundPage />
  return (
    <PageLayout>
      <Entry title={post.title} meta={<PostMeta post={post} />}>
        <RichText html={post.html} />
      </Entry>
    </PageLayout>
  )
}
