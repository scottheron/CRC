import PageLayout from '../components/layout/PageLayout'
import Entry from '../components/content/Entry'
import RichText from '../components/content/RichText'

/** Any page whose body is a markdown file in src/content/pages. */
export default function ContentPage({ page, children }) {
  return (
    <PageLayout>
      <Entry title={page.title}>
        <RichText html={page.html} />
        {children}
      </Entry>
    </PageLayout>
  )
}
