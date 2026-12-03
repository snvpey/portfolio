import type { Lang } from './i18n'

// shortcut: static seed data until the Go API + admin exist (PORT-11/12). Same shape the API will return.
export type Project = {
  slug: string
  name: string
  desc: Record<Lang, string>
  stack: string[]
  url: string
}

export const projects: Project[] = [
  {
    slug: 'gymio',
    name: 'GymIo',
    desc: {
      fr: "Application de salle de sport : programmes, séances et suivi de progression.",
      de: 'Fitnessstudio-App: Trainingspläne, Einheiten und Fortschrittsverfolgung.',
      en: 'Gym app: training plans, sessions and progress tracking.',
    },
    stack: ['Java', 'Spring Boot', 'React'],
    url: 'https://github.com/snvpey/GymIo',
  },
  {
    slug: 'outlook-mcp',
    name: 'Outlook MCP lite',
    desc: {
      fr: 'Serveur MCP qui donne à un assistant IA un accès léger à Outlook.',
      de: 'MCP-Server, der einem KI-Assistenten schlanken Zugriff auf Outlook gibt.',
      en: 'MCP server giving an AI assistant lightweight access to Outlook.',
    },
    stack: ['MCP', 'Microsoft Graph'],
    url: 'https://github.com/snvpey/outlook-mcp-lite',
  },
  {
    slug: 'tripboard',
    name: 'Tripboard',
    desc: {
      fr: 'Organiser un voyage à plusieurs sur un seul tableau.',
      de: 'Eine Gruppenreise auf einem einzigen Board planen.',
      en: 'Plan a group trip on a single board.',
    },
    stack: ['Web', 'Projet MIAGE'],
    url: 'https://github.com/imad-aliaoui/projet-tripboard-alexis-imad',
  },
]
