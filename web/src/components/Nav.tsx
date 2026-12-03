import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { motion } from 'motion/react'
import { LANGS, PAGES, useLang, useT } from '../i18n'
import { useTheme } from '../theme'
import Switch from './Switch'
import { Close, Menu } from './Icons'

export default function Nav() {
  const t = useT()
  const lang = useLang()
  const { pathname } = useLocation()
  const [theme, setTheme] = useTheme()
  const [open, setOpen] = useState(false)
  const rest = pathname.replace(/^\/(fr|de|en)/, '')

  return (
    <header className="nav">
      <Link to={`/${lang}`} className="nav__brand">
        ALEXIS HUMMEL
      </Link>
      <nav aria-label="Principale">
        <ul className="nav__links label" id="nav-links" data-open={open} onClick={() => setOpen(false)}>
          {PAGES.map((p) => (
            <li key={p}>
              <NavLink to={`/${lang}/${p}`} className="nav__link">
                {({ isActive }) => (
                  <>
                    {t.nav[p]}
                    {/* motion.dev "base tabs" pattern: shared layout indicator */}
                    {isActive && <motion.span layoutId="nav-indicator" className="nav__indicator" transition={{ type: 'spring', visualDuration: 0.3, bounce: 0 }} />}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="nav__tools">
        <div className="lang label" role="group" aria-label="Langue">
          {LANGS.map((l) => (
            <Link key={l} to={`/${l}${rest}`} aria-current={l === lang} lang={l} hrefLang={l}>
              {l.toUpperCase()}
            </Link>
          ))}
        </div>
        <Switch checked={theme === 'light'} onChange={(v) => setTheme(v ? 'light' : 'dark')} label={t.theme} />
        <button className="nav__menu-btn" aria-expanded={open} aria-controls="nav-links" aria-label={t.menu} onClick={() => setOpen((o) => !o)}>
          {open ? <Close /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
