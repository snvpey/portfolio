import { useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import PageHead from '../components/PageHead'
import { ArrowRight, ArrowUpRight } from '../components/Icons'
import { excerpt, forLang, useFeed, type Post, type Tag } from '../feed'
import { useContent } from '../store'
import type { JournalItem, JournalKind } from '../content'
import { useLang, useT } from '../i18n'

const KINDS: JournalKind[] = ['film', 'serie', 'livre', 'theatre', 'event']
type Filter = 'all' | JournalKind | Tag
type Entry = { type: 'post'; p: Post } | { type: 'journal'; j: JournalItem; i: number }
const spring = { type: 'spring', visualDuration: 0.45, bounce: 0.12 } as const

export default function Perso() {
  const t = useT()
  const lang = useLang()
  const pp = t.persoPage
  const { posts, error } = useFeed()
  const { journal, settings } = useContent()
  const SHOW_POLITICS = settings.showPolitics
  const [filter, setFilter] = useState<Filter>('all')
  const life = journal.filter((j) => SHOW_POLITICS || !j.politique)
  const articles = (posts ? forLang(posts, lang) : []).filter((p) => SHOW_POLITICS || p.tag !== 'politique')
  const filters: Filter[] = ['all', ...KINDS.filter((k) => life.some((j) => j.kind === k)), ...(error || articles.some((p) => p.tag !== 'politique') ? (['pensees'] as const) : []), ...(SHOW_POLITICS ? (['politique'] as const) : [])]
  const label = (f: Filter) => (f === 'all' ? pp.tags.all : f in pp.journalFilters ? pp.journalFilters[f as JournalKind] : pp.tags[f as Tag])
  const keep = (e: Entry) => {
    if (filter === 'all') return true
    if (e.type === 'journal') return e.j.kind === filter || (filter === 'politique' && !!e.j.politique)
    return filter === 'pensees' ? e.p.tag !== 'politique' : e.p.tag === filter
  }
  // Life feed first (newest additions on top), then the articles.
  const entries: Entry[] = [...life.map((j, i) => ({ type: 'journal' as const, j, i })), ...articles.map((p) => ({ type: 'post' as const, p }))]
  const visible = entries.filter(keep)
  const loading = !posts && !error && visible.length === 0

  return (
    <main className="page">
      <PageHead title={t.nav.perso} intro={pp.intro} />

      <div className="tabs label" role="tablist" aria-label={t.nav.perso}>
        {filters.map((f) => (
          <button key={f} role="tab" aria-selected={filter === f} className="tabs__tab" onClick={() => setFilter(f)}>
            {filter === f && <motion.span layoutId="feed-pill" className="tabs__pill" transition={spring} />}
            <span className="tabs__label">{label(f)}</span>
          </button>
        ))}
      </div>

      {error && !posts && (filter === 'pensees' || filter === 'politique') && (
        <p className="page__note">
          {pp.error}{' '}
          <a href="https://substack.com/@snvpey" target="_blank" rel="noreferrer">
            Substack
          </a>
        </p>
      )}
      {loading && (
        <div className="masonry" aria-busy="true">
          {[320, 220, 280, 200, 260, 240].map((h, i) => (
            <div key={i} className="skeleton" style={{ height: h }} />
          ))}
        </div>
      )}
      {!loading && visible.length === 0 && <p className="page__note">{pp.empty}</p>}
      {visible.length > 0 && (
        <motion.div className="masonry" layout>
          <AnimatePresence mode="popLayout">
            {visible.map((e, n) =>
              e.type === 'journal' ? <JournalCard key={`j-${e.i}-${e.j.title}`} j={e.j} i={n} /> : <Card key={e.p.id} p={e.p} i={n} />,
            )}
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

const enter = (i: number) => ({
  initial: { opacity: 0, y: 24, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, delay: Math.min(i, 6) * 0.06, ease: [0.16, 1, 0.3, 1] as const } },
  exit: { opacity: 0, scale: 0.96, transition: { duration: 0.2 } },
})

// Poster, cover or event photo; falls back to a typographic cover if missing or blocked.
function Cover({ j }: { j: JournalItem }) {
  const [broken, setBroken] = useState(false)
  if (j.image && !broken) return <img src={j.image} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setBroken(true)} />
  return (
    <span className="jcover__type" aria-hidden="true">
      <span className="jcover__by">{j.by}</span>
      <span className="jcover__title">{j.title}</span>
    </span>
  )
}

function JournalCard({ j, i }: { j: JournalItem; i: number }) {
  const t = useT()
  const lang = useLang()
  const pp = t.persoPage
  const tall = j.kind === 'film' || j.kind === 'serie' || j.kind === 'livre'
  return (
    <motion.article layout className={`jcard jcard--${j.kind}${tall ? ' jcard--tall' : ''}`} {...enter(i)}>
      <div className="jcover">
        <Cover j={j} />
        <span className="jcard__badge label">{pp.journal[j.kind]}</span>
      </div>
      <div className="jcard__body">
        <p className="jcard__meta label">
          {j.politique && <span className="post__tag">{pp.tags.politique}</span>}
          <span>{j.by}</span>
          {j.when && <span>{j.when}</span>}
        </p>
        <h2 className="jcard__title">{j.title}</h2>
        <p className="jcard__note">{j.note[lang]}</p>
        {j.link && (
          <a className="link-arrow label jcard__link" href={j.link} target="_blank" rel="noreferrer">
            {pp.see} <ArrowUpRight />
          </a>
        )}
      </div>
    </motion.article>
  )
}
