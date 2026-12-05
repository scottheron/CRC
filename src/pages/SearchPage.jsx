import { useSearchParams } from 'react-router-dom'
import { searchSite } from '../lib/search'
import PageLayout from '../components/layout/PageLayout'
import Entry from '../components/content/Entry'
import PostList from '../components/posts/PostList'

export default function SearchPage() {
  const query = useSearchParams()[0].get('q') ?? ''
  const results = searchSite(query).map((result) => ({ ...result, excerpt: result.snippet }))
  return (
    <PageLayout>
      <Entry title={`Search results for "${query}"`}>
        {results.length === 0 && <p>No pages or posts matched your search. Try different words.</p>}
      </Entry>
      <PostList posts={results} />
    </PageLayout>
  )
}
