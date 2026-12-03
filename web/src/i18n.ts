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
    lede: 'Développeur full-stack chez CNP Assurances, du front au back. En master MIAGE à Paris 1 Panthéon-Sorbonne.',
    ctaContact: 'Me contacter',
    ctaCv: 'Télécharger mon CV',
    meta: { role: 'Rôle', roleV: 'Développeur full-stack', base: 'Base', baseV: 'Paris, France', langs: 'Langues', langsV: 'FR · EL · EN · DE' },
    featured: 'Projets à la une',
    allProjects: 'Tous les projets',
    overview: 'En bref',
    overviewItems: {
      skills: 'Java, Spring Boot, SQL, Python, JavaScript',
      languages: 'Quatre langues, un globe',
      perso: 'Pensées, culture, événements',
      engagements: 'The Zaynab Project et mes passions',
    },
    projectsPage: {
      intro: 'Applications, sites et outils. Chaque fiche raconte le projet en quelques chapitres.',
      filters: { all: 'Tous', perso: 'Perso', uni: 'Université', client: 'Client' },
      kinds: { perso: 'Projet perso', uni: 'Projet universitaire', client: 'Refonte client' },
      code: 'Voir le code',
      live: 'Ouvrir le site',
      team: 'Avec',
      stack: 'Stack',
      type: 'Type',
      close: 'Fermer',
      soon: 'Bientôt',
      empty: 'Aucun projet dans cette catégorie.',
    },
    skillsPage: {
      intro: 'Ce que je maîtrise, où je l’ai appris, et où je l’applique.',
      stack: 'Stack technique',
      tools: 'Outils',
      experience: 'Expérience',
      education: 'Formation',
      level: 'sur 5',
    },
    contactPage: {
      intro: 'Un projet, un poste, une question ? Écris-moi, je réponds vite.',
      name: 'Nom',
      email: 'Email',
      message: 'Message',
      send: 'Envoyer',
      sending: 'Envoi…',
      sent: 'Envoyé',
      error: 'Échec, réessaie ou écris-moi directement.',
      thanks: 'Merci, ton message est parti. Je te réponds bientôt.',
      direct: 'Ou directement',
      copy: 'Copier',
      copied: 'Copié',
      elsewhere: 'Ailleurs',
    },
    engagementsPage: {
      intro: 'Les causes que je soutiens et ce qui m’occupe en dehors du code.',
      causes: 'Cagnottes',
      support: 'Soutenir',
      passions: 'Passions',
      read: 'Lire mes textes',
    },
    notFound: { title: 'Perdu dans l’espace', body: 'Cette page n’existe pas.', back: 'Retour à l’accueil' },
    soon: 'Page en construction. Elle arrive dans les prochaines étapes.',
    footer: 'Construit en Go et React.',
  },
  de: {
    nav: { projects: 'Projekte', skills: 'Kompetenzen', languages: 'Sprachen', perso: 'Persönlich', engagements: 'Engagement', contact: 'Kontakt' },
    menu: 'Menü',
    theme: 'Heller Modus',
    tagline: 'Ich baue solide Software, in vier Sprachen, und denke über die Welt nach, die sie umgibt.',
    lede: 'Full-Stack-Entwickler bei CNP Assurances, vom Frontend bis zum Backend. Masterstudium MIAGE an der Universität Paris 1 Panthéon-Sorbonne.',
    ctaContact: 'Kontakt aufnehmen',
    ctaCv: 'Lebenslauf herunterladen',
    meta: { role: 'Rolle', roleV: 'Full-Stack-Entwickler', base: 'Standort', baseV: 'Paris, Frankreich', langs: 'Sprachen', langsV: 'FR · EL · EN · DE' },
    featured: 'Ausgewählte Projekte',
    allProjects: 'Alle Projekte',
    overview: 'Kurz gesagt',
    overviewItems: {
      skills: 'Java, Spring Boot, SQL, Python, JavaScript',
      languages: 'Vier Sprachen, ein Globus',
      perso: 'Gedanken, Kultur, Veranstaltungen',
      engagements: 'The Zaynab Project und meine Leidenschaften',
    },
    projectsPage: {
      intro: 'Apps, Websites und Tools. Jede Seite erzählt das Projekt in wenigen Kapiteln.',
      filters: { all: 'Alle', perso: 'Privat', uni: 'Uni', client: 'Kunde' },
      kinds: { perso: 'Privates Projekt', uni: 'Uniprojekt', client: 'Kunden-Relaunch' },
      code: 'Code ansehen',
      live: 'Website öffnen',
      team: 'Mit',
      stack: 'Stack',
      type: 'Typ',
      close: 'Schließen',
      soon: 'Bald',
      empty: 'Kein Projekt in dieser Kategorie.',
    },
    skillsPage: {
      intro: 'Was ich beherrsche, wo ich es gelernt habe und wo ich es anwende.',
      stack: 'Tech-Stack',
      tools: 'Tools',
      experience: 'Erfahrung',
      education: 'Ausbildung',
      level: 'von 5',
    },
    contactPage: {
      intro: 'Ein Projekt, eine Stelle, eine Frage? Schreib mir, ich antworte schnell.',
      name: 'Name',
      email: 'E-Mail',
      message: 'Nachricht',
      send: 'Senden',
      sending: 'Senden…',
      sent: 'Gesendet',
      error: 'Fehlgeschlagen, versuch es erneut oder schreib mir direkt.',
      thanks: 'Danke, deine Nachricht ist unterwegs. Ich antworte bald.',
      direct: 'Oder direkt',
      copy: 'Kopieren',
      copied: 'Kopiert',
      elsewhere: 'Anderswo',
    },
    engagementsPage: {
      intro: 'Die Anliegen, die ich unterstütze, und was mich neben dem Code beschäftigt.',
      causes: 'Spendenaktionen',
      support: 'Unterstützen',
      passions: 'Leidenschaften',
      read: 'Meine Texte lesen',
    },
    notFound: { title: 'Im All verloren', body: 'Diese Seite gibt es nicht.', back: 'Zur Startseite' },
    soon: 'Seite im Aufbau. Sie folgt in den nächsten Schritten.',
    footer: 'Gebaut mit Go und React.',
  },
  en: {
    nav: { projects: 'Projects', skills: 'Skills', languages: 'Languages', perso: 'Personal', engagements: 'Causes', contact: 'Contact' },
    menu: 'Menu',
    theme: 'Light mode',
    tagline: 'I build solid software, in four languages, and think about the world around it.',
    lede: 'Full-stack developer at CNP Assurances, front to back. MIAGE master student at Paris 1 Panthéon-Sorbonne.',
    ctaContact: 'Get in touch',
    ctaCv: 'Download my CV',
    meta: { role: 'Role', roleV: 'Full-stack developer', base: 'Based in', baseV: 'Paris, France', langs: 'Languages', langsV: 'FR · EL · EN · DE' },
    featured: 'Featured projects',
    allProjects: 'All projects',
    overview: 'At a glance',
    overviewItems: {
      skills: 'Java, Spring Boot, SQL, Python, JavaScript',
      languages: 'Four languages, one globe',
      perso: 'Thoughts, culture, events',
      engagements: 'The Zaynab Project and what I care about',
    },
    projectsPage: {
      intro: 'Apps, sites and tools. Each page tells the project in a few chapters.',
      filters: { all: 'All', perso: 'Personal', uni: 'University', client: 'Client' },
      kinds: { perso: 'Personal project', uni: 'University project', client: 'Client redesign' },
      code: 'View code',
      live: 'Open site',
      team: 'With',
      stack: 'Stack',
      type: 'Type',
      close: 'Close',
      soon: 'Soon',
      empty: 'No project in this category.',
    },
    skillsPage: {
      intro: 'What I know, where I learned it, and where I use it.',
      stack: 'Tech stack',
      tools: 'Tools',
      experience: 'Experience',
      education: 'Education',
      level: 'out of 5',
    },
    contactPage: {
      intro: 'A project, a role, a question? Write to me, I reply fast.',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      send: 'Send',
      sending: 'Sending…',
      sent: 'Sent',
      error: 'Failed. Try again or email me directly.',
      thanks: 'Thanks, your message is on its way. I will reply soon.',
      direct: 'Or directly',
      copy: 'Copy',
      copied: 'Copied',
      elsewhere: 'Elsewhere',
    },
    engagementsPage: {
      intro: 'The causes I support and what keeps me busy outside code.',
      causes: 'Fundraisers',
      support: 'Support',
      passions: 'Passions',
      read: 'Read my writing',
    },
    notFound: { title: 'Lost in space', body: 'This page does not exist.', back: 'Back home' },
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
