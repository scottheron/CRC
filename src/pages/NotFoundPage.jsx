import { Link } from 'react-router-dom'
import PageLayout from '../components/layout/PageLayout'
import Entry from '../components/content/Entry'

export default function NotFoundPage() {
  return (
    <PageLayout>
      <Entry title="Page not found">
        <p>
          Sorry, that page doesn&rsquo;t exist. Try the menu above, or go back to the <Link to="/">home page</Link>.
        </p>
      </Entry>
    </PageLayout>
  )
}
