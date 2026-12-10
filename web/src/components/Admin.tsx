import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { Close } from './Icons'
import { KEY_LABELS, SEED, isSaved, logout, reset, save, useAdmin, useContent, type Data, type Key } from '../store'


const PAGE_KEYS: Record<string, Key[]> = {
  '': ['projects'],
  projects: ['projects'],
  skills: ['skillGroups', 'tools', 'experience', 'education', 'companies'],
  languages: ['languages'],
  perso: ['journal', 'posts', 'settings'],
  engagements: ['causes', 'passions', 'settings'],
  contact: ['socials'],
}

const FIELD_LABELS: Record<string, string> = {
  slug: 'Identifiant (URL)', name: 'Nom', kind: 'Type', featured: 'Mis en avant sur l’accueil', desc: 'Description',
  stack: 'Stack', url: 'Lien code', live: 'Lien site', team: 'Équipe', chapters: 'Chapitres', title: 'Titre', body: 'Texte',
  items: 'Éléments', level: 'Niveau (1 à 5)', when: 'Date ou année', place: 'Lieu', label: 'Libellé', href: 'Lien',
  code: 'Code', speakers: 'Locuteurs (millions)', focus: 'Centre du globe', full: 'Pays (langue officielle)',
  partial: 'Pays (langue parlée)', showPolitics: 'Afficher la politique', id: 'Identifiant', group: 'Groupe (même nombre = traductions)',
  lang: 'Langue', original: 'Version originale', tag: 'Tag', subtitle: 'Sous-titre', paragraphs: 'Paragraphes',
  image: 'Image (URL)', by: 'Par (réalisateur, auteur, lieu)', note: 'Une ligne', politique: 'Politique (masqué si la politique est cachée)', date: 'Date (AAAA-MM-JJ)', link: 'Lien externe',
}

const ENUMS: Record<string, string[]> = {
  'projects.kind': ['perso', 'uni', 'client'],
  'posts.kind': ['article', 'note', 'event', 'reco', 'critique'],
  'posts.tag': ['culture', 'pensees', 'politique'],
  'posts.lang': ['fr', 'de', 'en'],
  'journal.kind': ['film', 'serie', 'livre', 'theatre', 'event'],
}

const POST_SHAPE = {
  id: '', group: 0, lang: 'fr', original: true, kind: 'note', tag: 'culture', title: '', subtitle: '',
  paragraphs: [''], image: '', date: new Date().toISOString().slice(0, 10), link: '',
}

type V = unknown
const isObj = (v: V): v is Record<string, V> => typeof v === 'object' && v !== null && !Array.isArray(v)

// Union of all samples, so optional fields (url, live, team…) show on every item.
function merge(a: V, b: V): V {
  if (isObj(a) && isObj(b)) {
    const out: Record<string, V> = { ...a }
    for (const k of Object.keys(b)) out[k] = k in a ? merge(a[k], b[k]) : b[k]
    return out
  }
  if (Array.isArray(a) && Array.isArray(b)) return [...a, ...b]
  return a === undefined ? b : a
}
const itemShape = (arr: V[]): V => arr.reduce(merge, undefined)

function blank(shape: V): V {
  if (typeof shape === 'string') return ''
  if (typeof shape === 'number') return 0
  if (typeof shape === 'boolean') return false
  if (Array.isArray(shape)) return []
  if (isObj(shape)) return Object.fromEntries(Object.entries(shape).map(([k, v]) => [k, blank(v)]))
  return ''
}

function Field({ value, shape, path, onChange }: { value: V; shape: V; path: string; onChange: (v: V) => void }) {
  const field = path.split('.').pop() ?? ''
  const enumKey = `${path.split('.')[0]}.${field}`
  const kind = typeof (value ?? shape)
  if (ENUMS[enumKey])
    return (
      <select value={String(value ?? '')} onChange={(e) => onChange(e.target.value)}>
        {!value && <option value="">—</option>}
        {ENUMS[enumKey].map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    )
  if (kind === 'boolean') return <input type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} />
  if (kind === 'number') return <input type="number" value={Number(value ?? 0)} onChange={(e) => onChange(e.target.valueAsNumber || 0)} />
  if (Array.isArray(value ?? shape)) {
    const arr = (value as V[] | undefined) ?? []
    const inner = itemShape([...((shape as V[]) ?? []), ...arr]) ?? (path === 'posts' ? POST_SHAPE : '')
    const move = (i: number, d: number) => {
      const next = [...arr]
      ;[next[i], next[i + d]] = [next[i + d], next[i]]
      onChange(next)
    }
    return (
      <div className="af-list">
        {arr.map((item, i) => (
          <div key={i} className="af-item">
            <div className="af-item__bar label">
              <span>#{i + 1}</span>
              <button type="button" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Monter">↑</button>
              <button type="button" disabled={i === arr.length - 1} onClick={() => move(i, 1)} aria-label="Descendre">↓</button>
              <button type="button" onClick={() => onChange(arr.filter((_, j) => j !== i))} aria-label="Supprimer">✕</button>
            </div>
            <Field value={item} shape={inner} path={path} onChange={(v) => onChange(arr.map((x, j) => (j === i ? v : x)))} />
          </div>
        ))}
        <button type="button" className="btn label af-add" onClick={() => onChange([...arr, path === 'posts' ? { ...POST_SHAPE } : blank(inner)])}>
          + Ajouter
        </button>
      </div>
    )
  }
  if (isObj(value ?? shape)) {
    const obj = (value as Record<string, V> | undefined) ?? {}
    const keys = [...new Set([...Object.keys(isObj(shape) ? shape : {}), ...Object.keys(obj)])]
    const lang = keys.length === 3 && keys.every((k) => ['fr', 'de', 'en'].includes(k))
    return (
      <div className={lang ? 'af-obj af-obj--lang' : 'af-obj'}>
        {keys.map((k) => (
          <label key={k} className="af-field">
            <span className="label">{FIELD_LABELS[k] ?? k}</span>
            <Field value={obj[k]} shape={isObj(shape) ? shape[k] : undefined} path={`${path}.${k}`} onChange={(v) => onChange({ ...obj, [k]: v })} />
          </label>
        ))}
      </div>
    )
  }
  const s = String(value ?? '')
  return s.length > 70 || ['body', 'desc', 'paragraphs', 'subtitle'].includes(field) ? (
    <textarea rows={Math.min(10, Math.max(2, Math.ceil(s.length / 70)))} value={s} onChange={(e) => onChange(e.target.value)} />
  ) : (
    <input value={s} onChange={(e) => onChange(e.target.value)} />
  )
}

export function Editor({ k, onClose }: { k: Key; onClose: () => void }) {
  const data = useContent()
  const [draft, setDraft] = useState<V>(() => structuredClone(data[k]))
  const [status, setStatus] = useState<'idle' | 'saving' | 'error'>('idle')

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const run = async (fn: () => Promise<void>) => {
    setStatus('saving')
    try {
      await fn()
      onClose()
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <motion.div className="sheet-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.aside
        className="admin-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={KEY_LABELS[k]}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', visualDuration: 0.4, bounce: 0 }}
      >
        <header className="admin-drawer__head">
          <h2>{KEY_LABELS[k]}</h2>
          <button className="sheet__close" onClick={onClose} aria-label="Fermer">
            <Close />
          </button>
        </header>
        <div className="admin-drawer__body">
          <Field value={draft} shape={SEED[k]} path={k} onChange={setDraft} />
        </div>
        <footer className="admin-drawer__foot">
          {status === 'error' && <span className="admin-error label">Échec de l’enregistrement. Reconnecte-toi ?</span>}
          {isSaved(k) && (
            <button className="btn label" disabled={status === 'saving'} onClick={() => confirm('Revenir au contenu d’origine ?') && run(() => reset(k))}>
              Contenu d’origine
            </button>
          )}
          <button className="btn btn--primary label" disabled={status === 'saving'} onClick={() => run(() => save(k, draft as Data[typeof k]))}>
            {status === 'saving' ? 'Enregistrement…' : 'Enregistrer'}
          </button>
        </footer>
      </motion.aside>
    </>
  )
}

export function EditButtons({ keys, onPick }: { keys: Key[]; onPick: (k: Key) => void }) {
  return keys.map((k) => (
    <button key={k} className="admin-bar__btn label" onClick={() => onPick(k)}>
      {KEY_LABELS[k]}
    </button>
  ))
}

// Shown at the bottom of every page once logged in: one click opens the editor for that page's content.
export default function AdminBar() {
  const admin = useAdmin()
  const { pathname } = useLocation()
  const [open, setOpen] = useState<Key | null>(null)
  if (!admin) return null
  const seg = pathname.split('/')[2] ?? ''
  const keys = PAGE_KEYS[seg] ?? (Object.keys(KEY_LABELS) as Key[])
  return (
    <>
      <div className="admin-bar" role="toolbar" aria-label="Admin">
        <span className="admin-bar__tag label">Admin</span>
        <span className="admin-bar__hint label">Modifier :</span>
        <EditButtons keys={keys} onPick={setOpen} />
        <button className="admin-bar__btn admin-bar__out label" onClick={logout}>
          Déconnexion
        </button>
      </div>
      <AnimatePresence>{open && <Editor key={open} k={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </>
  )
}
