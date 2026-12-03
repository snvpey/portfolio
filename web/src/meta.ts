import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { LANGS, PAGES, useLang, useT, type Page } from './i18n'

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = value
}

// Per-route title, description, Open Graph and hreflang alternates (client-side SPA).
export function useMeta() {
  const t = useT()
  const lang = useLang()
  const { pathname } = useLocation()

  useEffect(() => {
    const rest = pathname.replace(/^\/(fr|de|en)/, '')
    const seg = rest.split('/')[1] as Page | 'legal' | undefined
    const page = seg && (PAGES as readonly string[]).includes(seg) ? t.nav[seg as Page] : seg === 'legal' ? t.legal.title : null
    const title = page ? `${page} · Alexis Hummel` : `Alexis Hummel · ${t.meta.roleV}`
    const desc = t.tagline
    document.title = title
    setMeta('name', 'description', desc)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', desc)
    setMeta('property', 'og:url', location.origin + pathname)
    setMeta('property', 'og:image', location.origin + '/og.png')
    setMeta('property', 'og:locale', { fr: 'fr_FR', de: 'de_DE', en: 'en_GB' }[lang])

    document.head.querySelectorAll('link[rel="alternate"][hreflang], link[rel="canonical"]').forEach((n) => n.remove())
    const link = (attrs: Record<string, string>) => {
      const el = document.createElement('link')
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v))
      document.head.appendChild(el)
    }
    link({ rel: 'canonical', href: location.origin + pathname })
    for (const l of LANGS) link({ rel: 'alternate', hreflang: l, href: `${location.origin}/${l}${rest}` })
    link({ rel: 'alternate', hreflang: 'x-default', href: `${location.origin}/fr${rest}` })
  }, [t, lang, pathname])
}
