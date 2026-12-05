import PageLayout from '../components/layout/PageLayout'
import Entry from '../components/content/Entry'
import ContactBlock from '../components/contact/ContactBlock'

export default function ContactPage() {
  return (
    <PageLayout>
      <Entry title="Contact Us">
        <ContactBlock />
      </Entry>
    </PageLayout>
  )
}
