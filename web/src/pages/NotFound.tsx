import { Link } from 'react-router'
import PageHead from '../components/PageHead'
import { ArrowRight } from '../components/Icons'
import { useLang, useT } from '../i18n'

export default function NotFound() {
  const t = useT()
  const lang = useLang()
  return (
    <main className="page page--center">
      <p className="label notfound__code">404</p>
      <PageHead title={t.notFound.title} intro={t.notFound.body} />
      <Link to={`/${lang}`} className="btn btn--primary label" style={{ marginTop: 32 }}>
        {t.notFound.back} <ArrowRight />
      </Link>
    </main>
  )
}
