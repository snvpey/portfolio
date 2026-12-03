import { motion } from 'motion/react'

// motion.dev "fx motion blur" idea: each word slides in out of a horizontal blur.
export default function PageHead({ title, intro }: { title: string; intro?: string }) {
  const words = title.split(' ')
  return (
    <header className="pagehead">
      <h1 className="page__title" aria-label={title}>
        {words.map((w, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            style={{ display: 'inline-block', marginRight: '0.22em' }}
            initial={{ opacity: 0, x: -40, filter: 'blur(14px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, delay: 0.15 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            {w}
          </motion.span>
        ))}
      </h1>
      {intro && (
        <motion.p className="pagehead__intro" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}>
          {intro}
        </motion.p>
      )}
    </header>
  )
}
