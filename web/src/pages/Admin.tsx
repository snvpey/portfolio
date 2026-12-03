import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { AnimatePresence } from 'motion/react'
import PageHead from '../components/PageHead'
import { EditButtons, Editor } from '../components/Admin'
import { KEY_LABELS, login, logout, useAdmin, type Key } from '../store'
import { useLang } from '../i18n'

// /:lang/admin: login form, then every editable section in one place. French-only (Alexis's tool).
export default function Admin() {
  const admin = useAdmin()
  const lang = useLang()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [open, setOpen] = useState<Key | null>(null)

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    setBusy(true)
    setError('')
    try {
      await login(String(f.get('email')), String(f.get('password')))
    } catch (err) {
      setError(String(err).includes('429') ? 'Trop d’essais. Réessaie dans 10 minutes.' : 'Email ou mot de passe incorrect.')
    } finally {
      setBusy(false)
    }
  }

  if (!admin)
    return (
      <main className="page">
        <PageHead title="Admin" intro="Connexion à l’espace d’édition du site." />
        <form className="form admin-login" onSubmit={submit}>
          <label className="field">
            <span className="label">Email</span>
            <input name="email" type="email" required autoComplete="username" />
          </label>
          <label className="field">
            <span className="label">Mot de passe</span>
            <input name="password" type="password" required autoComplete="current-password" />
          </label>
          {error && (
            <p className="admin-error label" role="alert">
              {error}
            </p>
          )}
          <button className="btn btn--primary label form__submit" disabled={busy}>
            {busy ? 'Connexion…' : 'Se connecter'}
          </button>
        </form>
      </main>
    )

  return (
    <main className="page">
      <PageHead title="Admin" intro="Tu es connecté. Une barre en bas de chaque page te permet de modifier son contenu. Tu peux aussi tout modifier d’ici." />
      <div className="admin-keys">
        <EditButtons keys={Object.keys(KEY_LABELS) as Key[]} onPick={setOpen} />
      </div>
      <p className="page__note">
        <Link to={`/${lang}`}>Voir le site</Link> · <button className="admin-link" onClick={logout}>Déconnexion</button>
      </p>
      <AnimatePresence>{open && <Editor key={open} k={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </main>
  )
}
