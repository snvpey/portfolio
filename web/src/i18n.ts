import { useParams } from 'react-router'

export const LANGS = ['fr', 'de', 'en'] as const
export type Lang = (typeof LANGS)[number]

export const PAGES = ['projects', 'skills', 'languages', 'perso', 'engagements', 'contact'] as const
export type Page = (typeof PAGES)[number]

export const isLang = (v: string | undefined): v is Lang => LANGS.includes(v as Lang)

// shortcut: static UI dictionary; dynamic content will come from the API (PORT-17).
const dict = {
  fr: {
    nav: { projects: 'Projets', skills: 'Compétences', languages: 'Langues', perso: 'Perso', engagements: 'Engagements', contact: 'Contact' },
    menu: 'Menu',
    theme: 'Mode clair',
    tagline: "Je construis du logiciel solide, en quatre langues, et je pense le monde qui l'entoure.",
    lede: 'Développeur full-stack. Java, Spring Boot, Go et React en production chez CNP Assurances, en master MIAGE à Paris 1 Panthéon-Sorbonne.',
    ctaContact: 'Me contacter',
    ctaCv: 'Télécharger mon CV',
    meta: { role: 'Rôle', roleV: 'Développeur full-stack', base: 'Base', baseV: 'Paris, France', langs: 'Langues', langsV: 'FR · EL · EN · DE' },
    featured: 'Projets à la une',
    allProjects: 'Tous les projets',
    overview: 'En bref',
    overviewItems: {
      skills: 'Java, Spring Boot, Go, React, SQL',
      languages: 'Quatre langues, un globe',
      perso: 'Pensées, culture, événements',
      engagements: 'The Zaynab Project et mes passions',
    },
    soon: 'Page en construction. Elle arrive dans les prochaines étapes.',
    footer: 'Construit en Go et React.',
  },
  de: {
    nav: { projects: 'Projekte', skills: 'Kompetenzen', languages: 'Sprachen', perso: 'Persönlich', engagements: 'Engagement', contact: 'Kontakt' },
    menu: 'Menü',
    theme: 'Heller Modus',
    tagline: 'Ich baue solide Software, in vier Sprachen, und denke über die Welt nach, die sie umgibt.',
    lede: 'Full-Stack-Entwickler. Java, Spring Boot, Go und React im Einsatz bei CNP Assurances, Masterstudium MIAGE an der Universität Paris 1 Panthéon-Sorbonne.',
    ctaContact: 'Kontakt aufnehmen',
    ctaCv: 'Lebenslauf herunterladen',
    meta: { role: 'Rolle', roleV: 'Full-Stack-Entwickler', base: 'Standort', baseV: 'Paris, Frankreich', langs: 'Sprachen', langsV: 'FR · EL · EN · DE' },
    featured: 'Ausgewählte Projekte',
    allProjects: 'Alle Projekte',
    overview: 'Kurz gesagt',
    overviewItems: {
      skills: 'Java, Spring Boot, Go, React, SQL',
      languages: 'Vier Sprachen, ein Globus',
      perso: 'Gedanken, Kultur, Veranstaltungen',
      engagements: 'The Zaynab Project und meine Leidenschaften',
    },
    soon: 'Seite im Aufbau. Sie folgt in den nächsten Schritten.',
    footer: 'Gebaut mit Go und React.',
  },
  en: {
    nav: { projects: 'Projects', skills: 'Skills', languages: 'Languages', perso: 'Personal', engagements: 'Causes', contact: 'Contact' },
    menu: 'Menu',
    theme: 'Light mode',
    tagline: 'I build solid software, in four languages, and think about the world around it.',
    lede: 'Full-stack developer. Java, Spring Boot, Go and React in production at CNP Assurances, MIAGE master student at Paris 1 Panthéon-Sorbonne.',
    ctaContact: 'Get in touch',
    ctaCv: 'Download my CV',
    meta: { role: 'Role', roleV: 'Full-stack developer', base: 'Based in', baseV: 'Paris, France', langs: 'Languages', langsV: 'FR · EL · EN · DE' },
    featured: 'Featured projects',
    allProjects: 'All projects',
    overview: 'At a glance',
    overviewItems: {
      skills: 'Java, Spring Boot, Go, React, SQL',
      languages: 'Four languages, one globe',
      perso: 'Thoughts, culture, events',
      engagements: 'The Zaynab Project and what I care about',
    },
    soon: 'Page under construction. It comes in the next steps.',
    footer: 'Built with Go and React.',
  },
} as const

export type Dict = (typeof dict)['fr']

export function useLang(): Lang {
  const { lang } = useParams()
  return isLang(lang) ? lang : 'fr'
}

export function useT(): Dict {
  return dict[useLang()] as Dict
}

export function preferredLang(): Lang {
  const nav = navigator.language.slice(0, 2)
  return isLang(nav) ? nav : 'fr'
}
