import { useT, type Page } from '../i18n'

export default function Placeholder({ page }: { page: Page }) {
  const t = useT()
  return (
    <main className="page">
      <h1 className="page__title">{t.nav[page]}</h1>
      <p className="page__note">{t.soon}</p>
    </main>
  )
}
