import { useEffect, useRef } from 'react'

// Canvas particle sphere: entrance, idle spin, sway, drag-to-throw with inertia, hover swell.
// Inspired by the motion.dev "particle orb" example (Motion+ only), written from scratch.
type Props = { className?: string; count?: number }

const TILT = 0.38

export default function ParticleOrb({ className, count = 1400 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!(canvas && ctx)) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Fibonacci sphere: even spread, no clumping at the poles.
    const pts = Array.from({ length: count }, (_, i) => {
      const y = 1 - (i / (count - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const th = i * Math.PI * (3 - Math.sqrt(5))
      return { x: Math.cos(th) * r, y, z: Math.sin(th) * r, hot: (i * 7919) % 17 === 0, jitter: ((i * 2654435761) % 1000) / 1000 }
    })

    let size = 0
    let dpr = 1
    let accent = ''
    let text = ''
    const readColors = () => {
      const s = getComputedStyle(canvas)
      accent = s.getPropertyValue('--accent').trim() || '#ff5a1f'
      text = s.color
    }
    const resize = () => {
      const r = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      size = r.width
      canvas.width = Math.round(r.width * dpr)
      canvas.height = Math.round(r.height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      readColors()
    }

    let rot = 0
    let vel = 0.0016 // idle spin, rad/ms
    let tiltX = 0
    let tiltVel = 0
    let swell = 0
    let hover = false
    let drag: { x: number; y: number; t: number } | null = null
    let born = 0
    let raf = 0
    let visible = true
    let last = 0

    const draw = (now: number) => {
      const intro = reduce ? 1 : Math.min((now - born) / 1800, 1)
      const e = 1 - (1 - intro) ** 4
      const R = size * 0.36 * (0.6 + 0.4 * e) * (1 + swell * 0.04)
      const c = size / 2
      ctx.clearRect(0, 0, size, size)
      const sinR = Math.sin(rot), cosR = Math.cos(rot)
      const tx = TILT + tiltX + Math.sin(now / 3200) * 0.05 // gentle sway
      const sinT = Math.sin(tx), cosT = Math.cos(tx)
      for (const p of pts) {
        // rotate around Y, then tilt around X
        const x1 = p.x * cosR - p.z * sinR
        const z1 = p.x * sinR + p.z * cosR
        const y2 = p.y * cosT - z1 * sinT
        const z2 = p.y * sinT + z1 * cosT
        const depth = (z2 + 1) / 2 // 0 back, 1 front
        const breathe = 1 + Math.sin(now / 900 + p.jitter * 6.28) * 0.012 * (1 + swell)
        const px = c + x1 * R * breathe
        const py = c + y2 * R * breathe
        const a = (0.12 + depth * 0.75) * e
        ctx.globalAlpha = p.hot ? Math.min(1, a + 0.2) : a
        ctx.fillStyle = p.hot ? accent : text
        const s = (p.hot ? 2.2 : 1.2) * (0.6 + depth * 0.7)
        ctx.fillRect(px - s / 2, py - s / 2, s, s)
      }
      ctx.globalAlpha = 1
    }

    const loop = (now: number) => {
      raf = 0
      const dt = Math.min(now - (last || now), 50)
      last = now
      if (!drag) {
        rot += vel * dt
        vel += (0.0016 - vel) * 0.02 // throw decays back to idle spin
        tiltVel *= 0.92
        tiltX += tiltVel * dt
        tiltX *= 0.97 // spring back toward rest tilt
      }
      swell += ((hover || drag ? 1 : 0) - swell) * 0.08
      draw(now)
      if (visible && !reduce) raf = requestAnimationFrame(loop)
    }
    const play = () => {
      if (!raf && visible && !reduce) raf = requestAnimationFrame(loop)
    }

    const onDown = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY, t: performance.now() }
      canvas.setPointerCapture(e.pointerId)
    }
    const onMove = (e: PointerEvent) => {
      if (!drag) return
      const now = performance.now()
      const dt = Math.max(now - drag.t, 1)
      const dx = e.clientX - drag.x
      const dy = e.clientY - drag.y
      rot += dx * 0.006
      tiltX = Math.max(-0.9, Math.min(0.9, tiltX - dy * 0.004))
      vel = (dx * 0.006) / dt
      tiltVel = (-dy * 0.004) / dt
      drag = { x: e.clientX, y: e.clientY, t: now }
    }
    const onUp = () => (drag = null)
    const onEnter = () => (hover = true)
    const onLeave = () => (hover = false)

    resize()
    born = performance.now()
    if (reduce) draw(born)
    const ro = new ResizeObserver(() => {
      resize()
      if (reduce) draw(performance.now())
    })
    ro.observe(canvas)
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting
      if (visible) play()
    })
    io.observe(canvas)
    const themeObs = new MutationObserver(() => {
      readColors()
      if (reduce) draw(performance.now())
    })
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointercancel', onUp)
    canvas.addEventListener('pointerenter', onEnter)
    canvas.addEventListener('pointerleave', onLeave)
    play()
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      themeObs.disconnect()
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onUp)
      canvas.removeEventListener('pointerenter', onEnter)
      canvas.removeEventListener('pointerleave', onLeave)
    }
  }, [count])

  return <canvas ref={ref} className={className} style={{ width: '100%', height: '100%', touchAction: 'pan-y', cursor: 'grab' }} aria-hidden="true" />
}
