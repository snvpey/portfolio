import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import CopyButton from '../components/CopyButton'
import PageHead from '../components/PageHead'
import { ArrowRight, ArrowUpRight, Check } from '../components/Icons'
import { EMAIL } from '../content'
import { useContent } from '../store'
import { useLang, useT } from '../i18n'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const { socials } = useContent()
  const t = useT()
  const lang = useLang()
  const c = t.contactPage
  const [status, setStatus] = useState<Status>('idle')

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), lang }),
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const label = { idle: c.send, sending: c.sending, sent: c.sent, error: c.send }[status]

  return (
    <main className="page">
      <PageHead title={t.nav.contact} intro={c.intro} />
      <div className="contact">
        <form className="form" onSubmit={submit}>
          <label className="field">
            <span className="label">{c.name}</span>
            <input name="name" required maxLength={120} autoComplete="name" />
          </label>
          <label className="field">
            <span className="label">{c.email}</span>
            <input name="email" type="email" required maxLength={200} autoComplete="email" />
          </label>
          <label className="field">
            <span className="label">{c.message}</span>
            <textarea name="message" required minLength={10} maxLength={5000} rows={7} />
          </label>
          {/* Honeypot: hidden from people, bots fill it. */}
          <label className="hp" aria-hidden="true">
            Company
            <input name="company" tabIndex={-1} autoComplete="off" />
          </label>

          {/* motion.dev "multi-state badge" + "keyframes" (shake on error) */}
          <motion.button
            className="btn btn--primary label form__submit"
            disabled={status === 'sending'}
            animate={status === 'error' ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={status}
                className="form__state"
                initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                transition={{ type: 'spring', visualDuration: 0.25, bounce: 0 }}
              >
                {status === 'sending' && <span className="spinner" aria-hidden="true" />}
                {label}
                {status === 'sent' ? <Check /> : status !== 'sending' && <ArrowRight />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
          <p className="form__note" role="status">
            {status === 'sent' && c.thanks}
            {status === 'error' && c.error}
          </p>
        </form>

        <aside className="contact__side">
          <h2 className="label contact__head">{c.direct}</h2>
          <p className="contact__email">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
          <CopyButton text={EMAIL} label={c.copy} done={c.copied} />
          <h2 className="label contact__head">{c.elsewhere}</h2>
          <ul className="contact__socials">
            {socials.map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noreferrer">
                  <span>{s.name}</span>
                  <span className="label">{s.handle}</span>
                  <ArrowUpRight />
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </main>
  )
}
