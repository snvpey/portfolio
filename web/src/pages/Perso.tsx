import { useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import PageHead from '../components/PageHead'
import { ArrowRight, ArrowUpRight } from '../components/Icons'
import { excerpt, forLang, useFeed, type Post, type Tag } from '../feed'
import { useContent } from '../store'
import { useLang, useT } from '../i18n'

type Filter = Tag | 'all'
const spring = { type: 'spring', visualDuration: 0.45, bounce: 0.12 } as const

export default function Perso() {
  const t = useT()
  const lang = useLang()
  const pp = t.persoPage
  const { posts, error } = useFeed()
  const SHOW_POLITICS = useContent().settings.showPolitics
  const [filter, setFilter] = useState<Filter>('all')
  const filters: Filter[] = ['all', 'culture', 'pensees', ...(SHOW_POLITICS ? (['politique'] as const) : [])]
  const visible = posts && forLang(posts, lang).filter((p) => (SHOW_POLITICS || p.tag !== 'politique') && (filter === 'all' || p.tag === filter))

  return (
    <main className="page">
      <PageHead title={t.nav.perso} intro={pp.intro} />

      <div className="tabs label" role="tablist" aria-label={t.nav.perso}>
        {filters.map((f) => (
          <button key={f} role="tab" aria-selected={filter === f} className="tabs__tab" onClick={() => setFilter(f)}>
            {filter === f && <motion.span layoutId="feed-pill" className="tabs__pill" transition={spring} />}
            <span className="tabs__label">{pp.tags[f]}</span>
          </button>
        ))}
      </div>

      {error && !posts && (
        <p className="page__note">
          {pp.error}{' '}
          <a href="https://substack.com/@snvpey" target="_blank" rel="noreferrer">
            Substack
          </a>
        </p>
      )}
      {!posts && !error && (
        <div className="masonry" aria-busy="true">
          {[320, 220, 280, 200, 260, 240].map((h, i) => (
            <div key={i} className="skeleton" style={{ height: h }} />
          ))}
        </div>
      )}
      {visible && visible.length === 0 && <p className="page__note">{pp.empty}</p>}
      {visible && (
        <motion.div className="masonry" layout>
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <Card key={p.id} p={p} i={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </main>
  )
}

function Card({ p, i }: { p: Post; i: number }) {
  const t = useT()
  const lang = useLang()
  const pp = t.persoPage
  const { text, cut } = excerpt(p)
  const date = new Date(p.date).toLocaleDateString(lang, { day: 'numeric', month: 'short', year: 'numeric' })
  const to = `/${lang}/perso/${p.id}`

  return (
    <motion.article
      layout
      className={`post post--${p.kind}${p.image ? ' post--img' : ''}`}
      initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, delay: Math.min(i, 6) * 0.06, ease: [0.16, 1, 0.3, 1] } }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
    >
      {p.image && (
        <Link to={to} className="post__img" tabIndex={-1} aria-hidden="true">
          <img src={p.image} alt="" loading="lazy" />
        </Link>
      )}
      <p className="post__meta label">
        <span className="post__tag">{pp.tags[p.tag]}</span>
        <span>{pp.kinds[p.kind]}</span>
        <time dateTime={p.date}>{date}</time>
      </p>
      {p.title && (
        <h2 className="post__title">
          <Link to={to}>{p.title}</Link>
        </h2>
      )}
      <p className="post__text">{text}</p>
      <div className="post__foot label">
        {cut && (
          <Link to={to} className="link-arrow">
            {pp.more} <ArrowRight />
          </Link>
        )}
        {p.link && (
          <a href={p.link} target="_blank" rel="noreferrer" className="link-arrow">
            Substack <ArrowUpRight />
          </a>
        )}
      </div>
    </motion.article>
  )
}
