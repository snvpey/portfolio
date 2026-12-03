import { useEffect, useState } from 'react'
import type { Lang } from './i18n'

export type Tag = 'culture' | 'pensees' | 'politique'
export type PostKind = 'article' | 'note' | 'event' | 'reco' | 'critique'
export type Post = {
  id: string
  group: number
  lang: Lang
  original?: boolean
  kind: PostKind
  tag: Tag
  title?: string
  subtitle?: string
  paragraphs: string[]
  image?: string
  date: string
  link?: string
}

// shortcut: admin settings come with the API (PORT-16). Politics shown until the toggle exists.
export const SHOW_POLITICS = true
// shortcut: Substack imports get one default tag until the admin can retag them (PORT-27/29).
const SUBSTACK_TAG: Tag = 'pensees'
// Posts written on the site itself (admin, later). Empty until Alexis publishes.
const localPosts: Post[] = []

export const TRUNCATE = 300

export function excerpt(p: Post): { text: string; cut: boolean } {
  const full = p.paragraphs.join(' ')
  if (full.length <= TRUNCATE) return { text: full, cut: false }
  const slice = full.slice(0, TRUNCATE)
  return { text: slice.slice(0, slice.lastIndexOf(' ')).replace(/[,;:.\s]+$/, '') + '…', cut: true }
}

export const readingMinutes = (p: Post) => Math.max(1, Math.round(p.paragraphs.join(' ').split(/\s+/).length / 220))

let cache: Promise<Post[]> | null = null
function load(): Promise<Post[]> {
  cache ??= fetch('/api/substack')
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((items: Omit<Post, 'kind' | 'tag'>[]) => [...localPosts, ...items.map((i) => ({ ...i, kind: 'article' as const, tag: SUBSTACK_TAG }))])
    .catch((e) => {
      cache = null
      throw e
    })
  return cache
}

export type FeedState = { posts: Post[] | null; error: boolean }

export function useFeed(): FeedState {
  const [state, setState] = useState<FeedState>({ posts: null, error: false })
  useEffect(() => {
    let live = true
    load().then(
      (posts) => live && setState({ posts, error: false }),
      () => live && setState({ posts: localPosts.length ? localPosts : null, error: true }),
    )
    return () => {
      live = false
    }
  }, [])
  return state
}

// One post per article: the version in the visitor's language, else the original.
export function forLang(posts: Post[], lang: Lang): Post[] {
  const groups = new Map<number, Post[]>()
  for (const p of posts) groups.set(p.group, [...(groups.get(p.group) ?? []), p])
  return [...groups.values()].map((g) => g.find((p) => p.lang === lang) ?? g.find((p) => p.original) ?? g[0])
}
