import { useSyncExternalStore } from 'react'
import * as seed from './content'
import type { Post } from './feed'

// Site content = seed values from content.ts, overridden key by key by what the admin saved in the DB.
export const SEED = {
  projects: seed.projects,
  skillGroups: seed.skillGroups,
  tools: seed.tools,
  experience: seed.experience,
  education: seed.education,
  socials: seed.socials,
  causes: seed.causes,
  passions: seed.passions,
  languages: seed.languages,
  journal: seed.journal,
  companies: seed.companies,
  posts: [] as Post[],
  settings: { showPolitics: false },
}
export type Data = typeof SEED
export type Key = keyof Data

// Admin UI is French-only (Alexis's tool).
export const KEY_LABELS: Record<Key, string> = {
  projects: 'Projets',
  skillGroups: 'Compétences',
  tools: 'Outils',
  experience: 'Expérience',
  education: 'Formation',
  socials: 'Réseaux',
  causes: 'Cagnottes',
  passions: 'Passions',
  languages: 'Langues',
  journal: 'Journal (films, livres…)',
  companies: 'Entreprises',
  posts: 'Posts perso',
  settings: 'Réglages',
}

type State = { data: Data; saved: Partial<Data>; admin: boolean }
let state: State = { data: SEED, saved: {}, admin: false }
const subs = new Set<() => void>()
const set = (s: Partial<State>) => {
  state = { ...state, ...s }
  subs.forEach((f) => f())
}
const subscribe = (f: () => void) => {
  subs.add(f)
  return () => subs.delete(f)
}

// Projects added to the seed after the admin saved the list are appended, so new ones show up.
// shortcut: a seed project deleted in the admin comes back; hide it by editing instead.
const withNewProjects = (saved: Partial<Data>): Partial<Data> => {
  if (!saved.projects) return saved
  const have = new Set(saved.projects.map((p) => p.slug))
  return { ...saved, projects: [...saved.projects, ...SEED.projects.filter((p) => !have.has(p.slug))] }
}
const apply = (saved: Partial<Data>) => set({ saved, data: { ...SEED, ...withNewProjects(saved) } })

let started = false
function start() {
  if (started) return
  started = true
  fetch('/api/content')
    .then((r) => (r.ok ? r.json() : {}))
    .then((saved: Partial<Data>) => apply(saved ?? {}))
    .catch(() => {})
  fetch('/api/auth')
    .then((r) => (r.ok ? r.json() : { admin: 'false' }))
    .then((r: { admin: string }) => set({ admin: r.admin === 'true' }))
    .catch(() => {})
}

export function useContent(): Data {
  start()
  return useSyncExternalStore(subscribe, () => state.data)
}

export function useAdmin(): boolean {
  start()
  return useSyncExternalStore(subscribe, () => state.admin)
}

export const isSaved = (k: Key) => k in state.saved

async function call(url: string, init: RequestInit): Promise<void> {
  const r = await fetch(url, { ...init, headers: { 'Content-Type': 'application/json' } })
  if (r.status === 401) set({ admin: false })
  if (!r.ok) throw new Error(String(r.status))
}

export async function login(email: string, password: string): Promise<void> {
  await call('/api/auth', { method: 'POST', body: JSON.stringify({ email, password }) })
  set({ admin: true })
}

export async function logout(): Promise<void> {
  await call('/api/auth', { method: 'DELETE' }).catch(() => {})
  set({ admin: false })
}

export async function save<K extends Key>(k: K, v: Data[K]): Promise<void> {
  await call(`/api/content?key=${k}`, { method: 'PUT', body: JSON.stringify(v) })
  apply({ ...state.saved, [k]: v })
}

export async function reset(k: Key): Promise<void> {
  await call(`/api/content?key=${k}`, { method: 'DELETE' })
  const rest = { ...state.saved }
  delete rest[k]
  apply(rest)
}
