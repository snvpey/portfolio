import { useEffect } from 'react'
import { Link } from 'react-router'
import { Download } from '../components/Icons'
import { EMAIL, type Entry } from '../content'
import { useContent } from '../store'
import { LANGS, useLang, useT } from '../i18n'

// CV generated from the site data, laid out like the PDF template (sidebar + main). Printed to PDF by the browser.
export default function Cv() {
  const { education, experience, languages, passions, projects, skillGroups, socials, tools } = useContent()
  const t = useT()
  const lang = useLang()
  const c = t.cv

  useEffect(() => {
    document.title = `CV · Alexis Hummel · ${lang.toUpperCase()}`
  }, [lang])

  const skills = skillGroups.flatMap((g) => g.items).filter((s, i, a) => a.findIndex((x) => x.name === s.name) === i)

  return (
    <div className="cvpage">
      <div className="cvbar label">
        <Link to={`/${lang}`}>{c.back}</Link>
        <span className="cvbar__langs">
          {LANGS.map((l) => (
            <Link key={l} to={`/${l}/cv`} aria-current={l === lang}>
              {l.toUpperCase()}
            </Link>
          ))}
        </span>
        <button className="btn btn--primary label" onClick={() => window.print()}>
          {c.download} <Download />
        </button>
        <span className="cvbar__hint">{c.hint}</span>
      </div>

      <article className="cv" lang={lang}>
        <aside className="cv__side">
          <div className="cv__mono">AH</div>
          <h2>{c.info}</h2>
          <p>{EMAIL}</p>
          <p>{t.meta.baseV}</p>
          {socials.map((s) => (
            <p key={s.name}>
              {s.name} : {s.url.replace(/^https:\/\/(www\.)?/, '')}
            </p>
          ))}

          <h2>{c.skills}</h2>
          <ul className="cv__skills">
            {skills.map((s) => (
              <li key={s.name}>
                <span>{s.name}</span>
                <span className="cv__dots" aria-label={`${s.level}/5`}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <i key={n} data-on={n <= s.level} />
                  ))}
                </span>
              </li>
            ))}
          </ul>
          <h2>{c.tools}</h2>
          <p>{tools.join(' · ')}</p>

          <h2>{c.languages}</h2>
          {languages.map((l) => (
            <p key={l.code}>
              <b>{l.name[lang]}</b>
              <br />
              {l.level[lang]}
            </p>
          ))}
        </aside>

        <main className="cv__main">
          <header className="cv__head">
            <h1>
              Alexis <b>HUMMEL</b>
            </h1>
            <p>{t.meta.roleV}</p>
          </header>

          <Section title={c.experience} items={experience} />
          <Section title={c.education} items={education} />

          <h2>{c.projects}</h2>
          {projects
            .filter((p) => p.chapters.length)
            .slice(0, 4)
            .map((p) => (
              <div key={p.slug} className="cv__item">
                <h3>
                  {p.name} <span>· {t.projectsPage.kinds[p.kind]}</span>
                </h3>
                <p>{p.desc[lang]}</p>
                {p.stack.length > 0 && <p className="cv__muted">{p.stack.join(' · ')}</p>}
              </div>
            ))}

          <h2>{c.interests}</h2>
          {passions.map((p) => (
            <p key={p.title.en} className="cv__line">
              <b>{p.title[lang]} :</b> {p.body[lang]}
            </p>
          ))}
        </main>
      </article>
    </div>
  )
}

function Section({ title, items }: { title: string; items: Entry[] }) {
  const lang = useLang()
  return (
    <>
      <h2>{title}</h2>
      {items.map((e, i) => (
        <div key={i} className="cv__item">
          <h3>
            {e.title[lang]} <span>· {e.place}</span>
          </h3>
          <p className="cv__muted">{e.when[lang]}</p>
          {e.body && <p>{e.body[lang]}</p>}
        </div>
      ))}
    </>
  )
}
