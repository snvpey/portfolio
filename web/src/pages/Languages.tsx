import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import Globe from '../components/Globe'
import PageHead from '../components/PageHead'
import { SPEAKERS_SOURCE, type Language } from '../content'
import { useContent } from '../store'
import { useLang, useT } from '../i18n'

type Pick = Language['code'] | 'all'
const spring = { type: 'spring', visualDuration: 0.45, bounce: 0.12 } as const

export default function Languages() {
  const { languages } = useContent()
  const t = useT()
  const lang = useLang()
  const lp = t.languagesPage
  const [pick, setPick] = useState<Pick>('all')
  const fmt = useMemo(() => new Intl.NumberFormat(lang, { notation: 'compact', maximumFractionDigits: 1 }), [lang])

  const sel = useMemo(() => {
    const chosen = pick === 'all' ? languages : languages.filter((x) => x.code === pick)
    const full = new Set(chosen.flatMap((x) => x.full))
    const partial = new Set(chosen.flatMap((x) => x.partial).filter((id) => !full.has(id)))
    const focus: [number, number] = pick === 'all' ? [5, 40] : chosen[0].focus
    return { full, partial, focus }
  }, [pick, languages])

  return (
    <main className="page">
      <PageHead title={t.nav.languages} intro={lp.intro} />

      <div className="tabs label" role="tablist" aria-label={t.nav.languages}>
        {(['all', ...languages.map((x) => x.code)] as Pick[]).map((c) => (
          <button key={c} role="tab" aria-selected={pick === c} className="tabs__tab" onClick={() => setPick(c)}>
            {pick === c && <motion.span layoutId="lang-pill" className="tabs__pill" transition={spring} />}
            <span className="tabs__label">{c === 'all' ? lp.all : c.toUpperCase()}</span>
          </button>
        ))}
      </div>

      <div className="langs">
        <motion.div className="langs__globe" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}>
          <Globe full={sel.full} partial={sel.partial} focus={sel.focus} />
          <ul className="langs__legend label">
            <li>
              <i className="sw sw--full" /> {lp.full}
            </li>
            <li>
              <i className="sw sw--partial" /> {lp.partial}
            </li>
          </ul>
        </motion.div>

        <ul className="langs__list">
          {languages.map((x) => {
            const on = pick === 'all' || pick === x.code
            return (
              <li key={x.code}>
                <button className="langrow" aria-pressed={pick === x.code} data-dim={!on} onClick={() => setPick(pick === x.code ? 'all' : x.code)}>
                  <span className="langrow__code label">{x.code.toUpperCase()}</span>
                  <span className="langrow__main">
                    <span className="langrow__name">{x.name[lang]}</span>
                    <span className="langrow__level">{x.level[lang]}</span>
                  </span>
                  <span className="langrow__num">
                    <b>{fmt.format(x.speakers * 1e6)}</b>
                    <span className="label">
                      {lp.speakers} · {x.full.length + x.partial.length} {lp.countries}
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
          <li className="langs__source label">
            {lp.source}, {SPEAKERS_SOURCE}
          </li>
        </ul>
      </div>
    </main>
  )
}
