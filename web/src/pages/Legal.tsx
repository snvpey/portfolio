import PageHead from '../components/PageHead'
import { useT } from '../i18n'

export default function Legal() {
  const t = useT()
  return (
    <main className="page">
      <PageHead title={t.legal.title} />
      <div className="legal">
        {t.legal.sections.map(([h, body]) => (
          <section key={h}>
            <h2 className="label">{h}</h2>
            <p>{body}</p>
          </section>
        ))}
      </div>
    </main>
  )
}
