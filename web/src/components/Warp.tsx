import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'

// Page transition: a short hyperspace streak burst from the centre on each route change.
// Inspired by motion.dev "warp overlay" (Motion+ only), written from scratch.
const DURATION = 650

export default function Warp() {
  const { pathname } = useLocation()
  const ref = useRef<HTMLCanvasElement>(null)
  const first = useRef(true)
  // Language switch keeps the page: no warp when only the /fr|/de|/en prefix changes.
  const page = pathname.replace(/^\/(fr|de|en)/, '')

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!(canvas && ctx)) return
    const w = window.innerWidth
    const h = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = w * dpr
    canvas.height = h * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const style = getComputedStyle(canvas)
    const bg = style.getPropertyValue('--bg').trim()
    const fg = style.getPropertyValue('--text').trim()
    const accent = style.getPropertyValue('--accent').trim()
    const stars = Array.from({ length: 220 }, () => ({ a: Math.random() * Math.PI * 2, d: Math.random() * 0.5 + 0.05, hot: Math.random() < 0.08 }))
    const maxR = Math.hypot(w, h) / 2
    let raf = 0
    const start = performance.now()
    const frame = (now: number) => {
      const t = Math.min((now - start) / DURATION, 1)
      // Fast in, slow out; overlay fades over the second half.
      const cover = t < 0.5 ? t / 0.5 : 1 - (t - 0.5) / 0.5
      ctx.clearRect(0, 0, w, h)
      ctx.globalAlpha = cover * 0.92
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, w, h)
      ctx.lineWidth = 1.2
      for (const s of stars) {
        const r0 = (s.d + t * 1.4) ** 2 * maxR
        const r1 = r0 * (1 - 0.25 * Math.sin(t * Math.PI))
        ctx.globalAlpha = cover * (s.hot ? 1 : 0.7)
        ctx.strokeStyle = s.hot ? accent : fg
        ctx.beginPath()
        ctx.moveTo(w / 2 + Math.cos(s.a) * r1, h / 2 + Math.sin(s.a) * r1)
        ctx.lineTo(w / 2 + Math.cos(s.a) * r0, h / 2 + Math.sin(s.a) * r0)
        ctx.stroke()
      }
      if (t < 1) raf = requestAnimationFrame(frame)
      else ctx.clearRect(0, 0, w, h)
    }
    raf = requestAnimationFrame(frame)
    window.scrollTo(0, 0)
    return () => cancelAnimationFrame(raf)
  }, [page])

  return <canvas ref={ref} className="warp" aria-hidden="true" style={{ width: '100vw', height: '100vh' }} />
}
