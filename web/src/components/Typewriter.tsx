import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

// Kokonut "type-writer" behaviour: types the text once, caret keeps blinking.
export default function Typewriter({ text, speed = 32, delay = 400 }: { text: string; speed?: number; delay?: number }) {
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [n, setN] = useState(reduce ? text.length : 0)

  useEffect(() => {
    // Parent remounts with a new key when the text changes, so state starts at 0.
    if (reduce) return
    let i = 0
    let timer = 0
    const tick = () => {
      i++
      setN(i)
      // Small pause after punctuation reads more human.
      if (i < text.length) timer = window.setTimeout(tick, /[,.]/.test(text[i - 1]) ? speed * 8 : speed)
    }
    timer = window.setTimeout(tick, delay)
    return () => window.clearTimeout(timer)
  }, [text, speed, delay, reduce])

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, n)}
        <motion.span
          className="hero__caret"
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1], ease: 'linear' }}
        />
      </span>
    </>
  )
}
