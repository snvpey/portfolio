import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Copy } from './Icons'

// motion.dev "copy button" pattern: icon swaps with a blur cross-fade.
export default function CopyButton({ text, label, done }: { text: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const id = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(id)
  }, [copied])
  const copy = () => navigator.clipboard?.writeText(text).then(() => setCopied(true), () => {})

  return (
    <button type="button" className="copy label" onClick={copy} aria-live="polite">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={copied ? 'y' : 'n'}
          className="copy__inner"
          initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
          transition={{ type: 'spring', visualDuration: 0.25, bounce: 0 }}
        >
          {copied ? <Check /> : <Copy />} {copied ? done : label}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}
