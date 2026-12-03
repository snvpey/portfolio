import { motion } from 'motion/react'

// motion.dev "base switch" pattern: knob slides with a layout animation.
export default function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} className="switch" onClick={() => onChange(!checked)}>
      <motion.span layout className="switch__knob" transition={{ type: 'spring', visualDuration: 0.25, bounce: 0 }} />
    </button>
  )
}
