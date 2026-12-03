import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { ArrowUpRight, Close, Plus } from '../components/Icons'
import PageHead from '../components/PageHead'
import AppIcon from '../components/AppIcon'
import type { Project } from '../content'
import { useContent } from '../store'
import { useLang, useT } from '../i18n'

const FILTERS = ['all', 'perso', 'uni', 'client'] as const
type Filter = (typeof FILTERS)[number]
const spring = { type: 'spring', visualDuration: 0.45, bounce: 0.12 } as const

export default function Projects() {
  const { projects } = useContent()
  const t = useT()
  const lang = useLang()
  const [params, setParams] = useSearchParams()
  const [filter, setFilter] = useState<Filter>('all')
  const openSlug = params.get('p')
  const open = projects.find((p) => p.slug === openSlug)
  const list = projects.filter((p) => filter === 'all' || p.kind === filter)
  const select = (slug: string | null) => setParams(slug ? { p: slug } : {}, { preventScrollReset: true })

  return (
    <main className="page">
      <PageHead title={t.nav.projects} intro={t.projectsPage.intro} />

      {/* motion.dev "base tabs" pattern */}
      <div className="tabs label" role="tablist" aria-label={t.nav.projects}>
        {FILTERS.map((f) => (
          <button key={f} role="tab" aria-selected={filter === f} className="tabs__tab" onClick={() => setFilter(f)}>
            {filter === f && <motion.span layoutId="tab-pill" className="tabs__pill" transition={spring} />}
            <span className="tabs__label">{t.projectsPage.filters[f]}</span>
          </button>
        ))}
      </div>

      <LayoutGroup>
        <motion.ul layout className="apps">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.94, filter: 'blur(6px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.94, filter: 'blur(6px)' }}
                transition={spring}
              >
                <motion.button layoutId={`card-${p.slug}`} className="app" onClick={() => select(p.slug)} transition={spring}>
                  <motion.span layoutId={`icon-${p.slug}`} transition={spring}>
                    <AppIcon p={p} />
                  </motion.span>
                  <span className="app__text">
                    <motion.span layoutId={`name-${p.slug}`} className="app__name" transition={spring}>
                      {p.name}
                    </motion.span>
                    <span className="app__kind label">{t.projectsPage.kinds[p.kind]}</span>
                    <span className="app__desc">{p.desc[lang]}</span>
                  </span>
                  <span className="app__get label">{p.url || p.live ? <Plus /> : t.projectsPage.soon}</span>
                </motion.button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        {list.length === 0 && <p className="page__note">{t.projectsPage.empty}</p>}

        <AnimatePresence>{open && <ProjectSheet key={open.slug} p={open} onClose={() => select(null)} />}</AnimatePresence>
      </LayoutGroup>
    </main>
  )
}

// motion.dev "modal shared layout" pattern: the card grows into the sheet.
function ProjectSheet({ p, onClose }: { p: Project; onClose: () => void }) {
  const t = useT()
  const lang = useLang()
  const [chapter, setChapter] = useState(0)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <>
      <motion.div className="sheet-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <div className="sheet-wrap">
        <motion.article layoutId={`card-${p.slug}`} className="sheet" role="dialog" aria-modal="true" aria-labelledby={`sheet-${p.slug}`} transition={spring}>
          <button className="sheet__close" onClick={onClose} aria-label={t.projectsPage.close} autoFocus>
            <Close />
          </button>
          <header className="sheet__head">
            <motion.span layoutId={`icon-${p.slug}`} transition={spring}>
              <AppIcon p={p} size={112} />
            </motion.span>
            <div>
              <motion.h2 layoutId={`name-${p.slug}`} id={`sheet-${p.slug}`} className="sheet__name" transition={spring}>
                {p.name}
              </motion.h2>
              <p className="sheet__desc">{p.desc[lang]}</p>
              <div className="sheet__ctas">
                {p.live && (
                  <a className="btn btn--primary label" href={p.live} target="_blank" rel="noreferrer">
                    {t.projectsPage.live} <ArrowUpRight />
                  </a>
                )}
                {p.url && (
                  <a className={`btn label${p.live ? '' : ' btn--primary'}`} href={p.url} target="_blank" rel="noreferrer">
                    {t.projectsPage.code} <ArrowUpRight />
                  </a>
                )}
              </div>
            </div>
          </header>

          <motion.dl className="sheet__info label" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.2 } }} exit={{ opacity: 0, transition: { duration: 0.1 } }}>
            <div>
              <dt>{t.projectsPage.type}</dt>
              <dd>{t.projectsPage.kinds[p.kind]}</dd>
            </div>
            {p.stack.length > 0 && (
              <div>
                <dt>{t.projectsPage.stack}</dt>
                <dd>{p.stack.join(' · ')}</dd>
              </div>
            )}
            {p.team && (
              <div>
                <dt>{t.projectsPage.team}</dt>
                <dd>{p.team}</dd>
              </div>
            )}
          </motion.dl>

          {/* motion.dev "base accordion" pattern */}
          <motion.div className="accordion" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.25 } }} exit={{ opacity: 0, transition: { duration: 0.1 } }}>
            {p.chapters.map((c, i) => {
              const isOpen = chapter === i
              return (
                <section key={i} className="accordion__item">
                  <h3>
                    <button className="accordion__trigger" aria-expanded={isOpen} onClick={() => setChapter(isOpen ? -1 : i)}>
                      <span className="accordion__num label">{String(i + 1).padStart(2, '0')}</span>
                      {c.title[lang]}
                      <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={spring} className="accordion__icon">
                        <Plus />
                      </motion.span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="accordion__panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ type: 'spring', visualDuration: 0.3, bounce: 0 }}
                      >
                        <p>{c.body[lang]}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </section>
              )
            })}
          </motion.div>
        </motion.article>
      </div>
    </>
  )
}

