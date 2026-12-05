import { useParams } from 'react-router-dom'
import { archives } from '../data/posts'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import PageLayout from '../components/layout/PageLayout'
import PostList from '../components/posts/PostList'
import Pagination from '../components/posts/Pagination'
import NotFoundPage from './NotFoundPage'

/** Category and author archives, e.g. /category/crc-it-posts and /author/crcwebperson/page/2. */
export default function ArchivePage({ type }) {
  const { slug, page: pageParam = '1' } = useParams()
  const archive = archives[type]
  const subject = archive.find(slug)
  const all = subject ? archive.posts(slug) : []
  const page = Number(pageParam)
  const pageCount = Math.ceil(all.length / archive.pageSize)
  useDocumentTitle(subject?.name)

  if (!subject || !Number.isInteger(page) || page < 1 || page > pageCount) return <NotFoundPage />

  const visible = all.slice((page - 1) * archive.pageSize, page * archive.pageSize)
  return (
    <PageLayout>
      <h1 className="visually-hidden" data-testid="page-title">{subject.name}</h1>
      <PostList posts={visible} />
      <Pagination basePath={archive.basePath(slug)} page={page} pageCount={pageCount} />
    </PageLayout>
  )
}
