import PageLayout from '../components/layout/PageLayout'
import Entry from '../components/content/Entry'
import ServicesGrid from '../components/services/ServicesGrid'

export default function ServicesPage() {
  return (
    <PageLayout>
      <Entry title="Products & Services">
        <ServicesGrid />
      </Entry>
    </PageLayout>
  )
}
