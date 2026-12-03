import { Link } from 'react-router'
import { motion } from 'motion/react'
import BackgroundPaths from '../components/BackgroundPaths'
import ParticleOrb from '../components/ParticleOrb'
import Typewriter from '../components/Typewriter'
import { ArrowRight, Download } from '../components/Icons'
import { projects } from '../content'
import { useLang, useT } from '../i18n'

const MotionLink = motion.create(Link)

const reveal = {
  hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
}

// Abstract orbit drawing per project card, no fake screenshots.
const Orbit = ({ seed }: { seed: number }) => (
  <svg className="project__visual" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
    <circle cx="140" cy="60" r={18 + seed * 6} />
    <ellipse cx="140" cy="60" rx={70 + seed * 10} ry={22 + seed * 4} transform={`rotate(${-20 + seed * 15} 140 60)`} />
    <ellipse cx="140" cy="60" rx={110 + seed * 8} ry={36 + seed * 5} transform={`rotate(${-12 + seed * 9} 140 60)`} />
  </svg>
)

export default function Home() {
  const t = useT()
  const lang = useLang()
  const [big, ...side] = projects.filter((p) => p.featured)

  return (
    <main>
      <section className="hero">
        <BackgroundPaths className="hero__paths" />
        <motion.div className="hero__orb" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}>
          <ParticleOrb />
        </motion.div>
        <div className="hero__content">
          <h1 className="hero__title">
            <Typewriter key={lang} text={t.tagline} />
          </h1>
          <motion.p className="hero__lede" initial="hidden" animate="show" variants={reveal} transition={{ delay: 0.6 }}>
            {t.lede}
          </motion.p>
          <motion.div className="hero__ctas" initial="hidden" animate="show" variants={reveal}>
            <Link to={`/${lang}/contact`} className="btn btn--primary label">
              {t.ctaContact} <ArrowRight />
            </Link>
            {/* shortcut: CV generator not built yet (PORT-31..33), button points to the skills page */}
            <Link to={`/${lang}/skills`} className="btn label">
              {t.ctaCv} <Download />
            </Link>
          </motion.div>
          <motion.dl className="hero__meta label" initial="hidden" animate="show" variants={reveal}>
            <div>
              <dt>{t.meta.role}</dt>
              <dd>{t.meta.roleV}</dd>
            </div>
            <div>
              <dt>{t.meta.base}</dt>
              <dd>{t.meta.baseV}</dd>
            </div>
            <div>
              <dt>{t.meta.langs}</dt>
              <dd>{t.meta.langsV}</dd>
            </div>
          </motion.dl>
        </div>
      </section>

      <section className="section" aria-labelledby="featured">
        <div className="section__head">
          <h2 id="featured" className="section__title">
            {t.featured}
          </h2>
          <Link to={`/${lang}/projects`} className="link-arrow label">
            {t.allProjects} <ArrowRight />
          </Link>
        </div>
        <motion.div className="featured" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} transition={{ staggerChildren: 0.12 }}>
          <MotionLink to={`/${lang}/projects?p=${big.slug}`} className="project project--big" variants={reveal}>
            <Orbit seed={2} />
            <h3 className="project__name">{big.name}</h3>
            <p className="project__desc">{big.desc[lang]}</p>
            <p className="stack label">
              {big.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </p>
          </MotionLink>
          <div className="featured__side">
            {side.map((p, i) => (
              <MotionLink key={p.slug} to={`/${lang}/projects?p=${p.slug}`} className="project" variants={reveal}>
                <Orbit seed={i} />
                <h3 className="project__name">
                  {p.name}
                </h3>
                <p className="project__desc">{p.desc[lang]}</p>
                <p className="stack label">
                  {p.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </p>
              </MotionLink>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="section" aria-labelledby="overview" style={{ paddingTop: 0 }}>
        <div className="section__head">
          <h2 id="overview" className="section__title">
            {t.overview}
          </h2>
        </div>
        <motion.div className="overview" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} transition={{ staggerChildren: 0.08 }}>
          {(['skills', 'languages', 'perso', 'engagements'] as const).map((k) => (
            <motion.div key={k} variants={reveal} style={{ display: 'contents' }}>
              <Link to={`/${lang}/${k}`}>
                <h3>{t.nav[k]}</h3>
                <p>{t.overviewItems[k]}</p>
                <ArrowRight />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </main>
  )
}
