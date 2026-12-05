import PageLayout from '../components/layout/PageLayout'
import Entry from '../components/content/Entry'
import TeamGrid from '../components/team/TeamGrid'

export default function TeamPage() {
  return (
    <PageLayout>
      <Entry title="Your IT Department">
        <TeamGrid linkToBios />
      </Entry>
    </PageLayout>
  )
}
