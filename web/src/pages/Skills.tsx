import { motion } from 'motion/react'
import PageHead from '../components/PageHead'
import { ArrowUpRight } from '../components/Icons'
import type { Entry } from '../content'
import { useContent } from '../store'
import { useLang, useT } from '../i18n'

const ease = [0.16, 1, 0.3, 1] as const

export default function Skills() {
  const { companies, education, experience, skillGroups, tools } = useContent()
  const t = useT()
  const lang = useLang()

  return (
    <main className="page">
      <PageHead title={t.nav.skills} intro={t.skillsPage.intro} />

      <section className="block" aria-labelledby="stack">
        <h2 id="stack" className="block__title">
          {t.skillsPage.stack}
        </h2>
        <div className="skills">
          {skillGroups.map((g) => (
            <div key={g.title.en} className="skills__group">
              <h3 className="label skills__head">{g.title[lang]}</h3>
              <ul>
                {g.items.map((s, i) => (
                  <li key={s.name} className="skill">
                    <span className="skill__name">{s.name}</span>
                    <span className="skill__level label">
                      {s.level} <span className="sr-only">{t.skillsPage.level}</span>
                      <span aria-hidden="true">/5</span>
                    </span>
                    {/* motion.dev "base progress" pattern, filled when scrolled into view */}
                    <span className="skill__track" aria-hidden="true">
                      <motion.span
                        className="skill__fill"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: s.level / 5 }}
                        viewport={{ once: true, amount: 0.8 }}
                        transition={{ duration: 1.1, delay: i * 0.05, ease }}
                      />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="skills__group">
            <h3 className="label skills__head">{t.skillsPage.tools}</h3>
            <ul className="chips">
              {tools.map((x) => (
                <li key={x} className="chip label">
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Timeline id="experience" title={t.skillsPage.experience} items={experience} />
      <Timeline id="education" title={t.skillsPage.education} items={education} />

      {companies.length > 0 && (
        <section className="block" aria-labelledby="companies">
          <h2 id="companies" className="block__title">
            {t.skillsPage.companies}
          </h2>
          <div className="companies">
            {companies.map((c, i) => (
              <motion.a
                key={c.name}
                className="company"
                href={c.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, delay: i * 0.08, ease }}
              >
                <span className="company__name">
                  {c.name} <ArrowUpRight />
                </span>
                <span className="company__body">{c.body[lang]}</span>
              </motion.a>
            ))}
          </div>
        </section>
      )}
    </main>
  )
}

function Timeline({ id, title, items }: { id: string; title: string; items: Entry[] }) {
  const lang = useLang()
  return (
    <section className="block" aria-labelledby={id}>
      <h2 id={id} className="block__title">
        {title}
      </h2>
      <ol className="timeline">
        {items.map((e, i) => (
          <motion.li
            key={i}
            className="timeline__item"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease }}
          >
            <span className="timeline__when label">{e.when[lang]}</span>
            <div>
              <h3 className="timeline__title">{e.title[lang]}</h3>
              <p className="timeline__place label">{e.place}</p>
              {e.body && <p className="timeline__body">{e.body[lang]}</p>}
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}
