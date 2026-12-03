import { Link } from 'react-router'
import { motion } from 'motion/react'
import PageHead from '../components/PageHead'
import { ArrowRight, ArrowUpRight } from '../components/Icons'
import { useContent } from '../store'
import { useLang, useT } from '../i18n'

const ease = [0.16, 1, 0.3, 1] as const
const rise = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }

export default function Engagements() {
  const { causes, passions } = useContent()
  const t = useT()
  const lang = useLang()
  const e = t.engagementsPage

  return (
    <main className="page">
      <PageHead title={t.nav.engagements} intro={e.intro} />

      <section className="block" aria-labelledby="causes">
        <h2 id="causes" className="block__title">
          {e.causes}
        </h2>
        {causes.map((c) => (
          <motion.article key={c.name} className="cause" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={rise}>
            <h3 className="cause__name">{c.name}</h3>
            <p className="cause__body">{c.body[lang]}</p>
            <a className="btn btn--primary label" href={c.url} target="_blank" rel="noreferrer">
              {e.support} <ArrowUpRight />
            </a>
          </motion.article>
        ))}
      </section>

      <section className="block" aria-labelledby="passions">
        <h2 id="passions" className="block__title">
          {e.passions}
        </h2>
        <motion.ul className="passions" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} transition={{ staggerChildren: 0.08 }}>
          {passions.map((p) => (
            <motion.li key={p.title.en} variants={rise}>
              <h3>{p.title[lang]}</h3>
              <p>{p.body[lang]}</p>
            </motion.li>
          ))}
        </motion.ul>
        <div className="hero__ctas" style={{ marginTop: 40 }}>
          <a className="btn label" href="https://substack.com/@snvpey" target="_blank" rel="noreferrer">
            Substack <ArrowUpRight />
          </a>
          <Link className="link-arrow label" to={`/${lang}/perso`}>
            {e.read} <ArrowRight />
          </Link>
        </div>
      </section>
    </main>
  )
}
