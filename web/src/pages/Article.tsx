import { Link, useParams } from 'react-router'
import { motion, useScroll } from 'motion/react'
import NotFound from './NotFound'
import { ArrowRight, ArrowUpRight } from '../components/Icons'
import { readingMinutes, useFeed } from '../feed'
import { useContent } from '../store'
import { useLang, useT } from '../i18n'

const ease = [0.16, 1, 0.3, 1] as const

export default function Article() {
  const t = useT()
  const lang = useLang()
  const pp = t.persoPage
  const { id } = useParams()
  const { posts, error } = useFeed()
  const { showPolitics } = useContent().settings
  const { scrollYProgress } = useScroll()

  if (!posts) return <main className="page">{error && <p className="page__note">{pp.error}</p>}</main>
  const p = posts.find((x) => x.id === id)
  if (!p || (p.tag === 'politique' && !showPolitics)) return <NotFound />
  const others = posts.filter((x) => x.group === p.group && x.id !== p.id)
  const date = new Date(p.date).toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <main className="page article" lang={p.lang}>
      {/* motion.dev scroll progress */}
      <motion.div className="readbar" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
      <Link to={`/${lang}/perso`} className="link-arrow label article__back">
        <span style={{ display: 'inline-flex', rotate: '180deg' }}>
          <ArrowRight />
        </span>
        {pp.back}
      </Link>
      <motion.header initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease }}>
        <p className="post__meta label">
          <span className="post__tag">{pp.tags[p.tag]}</span>
          <time dateTime={p.date}>{date}</time>
          <span>
            {readingMinutes(p)} {pp.min}
          </span>
          {p.original && <span>{pp.original}</span>}
        </p>
        {p.title && <h1 className="article__title">{p.title}</h1>}
        {p.subtitle && <p className="article__sub">{p.subtitle}</p>}
        {others.length > 0 && (
          <p className="article__langs label">
            {pp.also}{' '}
            {others.map((o) => (
              <Link key={o.id} to={`/${lang}/perso/${o.id}`} lang={o.lang}>
                {o.lang.toUpperCase()}
              </Link>
            ))}
          </p>
        )}
      </motion.header>
      {p.image && (
        <motion.img className="article__img" src={p.image} alt="" initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease }} />
      )}
      <div className="article__body">
        {p.paragraphs.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
      {p.link && (
        <a className="btn label" href={p.link} target="_blank" rel="noreferrer">
          {pp.onSubstack} <ArrowUpRight />
        </a>
      )}
    </main>
  )
}
