import Slider from '../components/home/Slider'
import HomeTabs from '../components/home/HomeTabs'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function HomePage() {
  useDocumentTitle(null)
  return (
    <main>
      <Slider />
      <HomeTabs />
    </main>
  )
}
