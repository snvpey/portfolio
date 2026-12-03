import PageHead from '../components/PageHead'
import { useT, type Page } from '../i18n'

export default function Placeholder({ page }: { page: Page }) {
  const t = useT()
  return (
    <main className="page">
      <PageHead title={t.nav[page]} intro={t.soon} />
    </main>
  )
}
