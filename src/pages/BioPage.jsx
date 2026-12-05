import { useParams } from 'react-router-dom'
import { getBio } from '../data/pages'
import PageLayout from '../components/layout/PageLayout'
import Entry from '../components/content/Entry'
import RichText from '../components/content/RichText'
import NotFoundPage from './NotFoundPage'

export default function BioPage() {
  const bio = getBio(useParams().slug)
  if (!bio) return <NotFoundPage />
  return (
    <PageLayout>
      <Entry title={bio.title}>
        <RichText html={bio.html} />
      </Entry>
    </PageLayout>
  )
}
