import { useEffect, useRef } from 'react'
import { geoGraticule10, geoOrthographic, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import type { Topology, GeometryCollection } from 'topojson-specification'
import world from 'world-atlas/countries-110m.json'
import type { Feature, Geometry } from 'geojson'

type Props = { full: Set<string>; partial: Set<string>; focus: [number, number]; className?: string }

const countries = feature(world as unknown as Topology, (world as unknown as Topology).objects.countries as GeometryCollection).features as Feature<Geometry>[]
const graticule = geoGraticule10()
const sphere = { type: 'Sphere' } as const

// Orthographic canvas globe: idle spin, drag to turn, eases to the selected language.
export default function Globe({ full, partial, focus, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  const state = useRef({ full, partial, target: focus as [number, number] | null })
  const playRef = useRef<() => void>(() => {})

  // Selection changed: new target, then wake the loop (or redraw in reduced motion).
  useEffect(() => {
    state.current = { full, partial, target: focus }
    playRef.current()
  }, [full, partial, focus])

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!(canvas && ctx)) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const proj = geoOrthographic().clipAngle(90).precision(0.4)
    const path = geoPath(proj, ctx)
    let rot: [number, number] = [-state.current.target![0], -state.current.target![1] * 0.6]
    let size = 0
    let colors = { text: '', line: '', accent: '', muted: '' }
    let drag: { x: number; y: number; r: [number, number] } | null = null
    let raf = 0
    let visible = true

    const readColors = () => {
      const s = getComputedStyle(canvas)
      colors = {
        text: s.getPropertyValue('--text').trim(),
        line: s.getPropertyValue('--line').trim(),
        accent: s.getPropertyValue('--accent').trim(),
        muted: s.getPropertyValue('--muted').trim(),
      }
    }
    const resize = () => {
      const r = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      size = r.width
      canvas.width = Math.round(r.width * dpr)
      canvas.height = Math.round(r.width * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      proj.translate([size / 2, size / 2]).scale(size / 2 - 2)
      readColors()
    }

    const draw = () => {
      proj.rotate(rot)
      ctx.clearRect(0, 0, size, size)
      ctx.lineWidth = 1
      ctx.beginPath()
      path(graticule)
      ctx.strokeStyle = colors.line
      ctx.globalAlpha = 0.6
      ctx.stroke()
      ctx.globalAlpha = 1
      const { full: f, partial: p } = state.current
      for (const c of countries) {
        const id = String(c.id)
        ctx.beginPath()
        path(c)
        if (f.has(id)) {
          ctx.fillStyle = colors.accent
          ctx.fill()
        } else if (p.has(id)) {
          ctx.fillStyle = colors.accent
          ctx.globalAlpha = 0.38
          ctx.fill()
          ctx.globalAlpha = 1
        } else {
          ctx.fillStyle = colors.line
          ctx.fill()
        }
      }
      ctx.beginPath()
      path(sphere)
      ctx.strokeStyle = colors.muted
      ctx.globalAlpha = 0.5
      ctx.stroke()
      ctx.globalAlpha = 1
    }

    const loop = () => {
      raf = 0
      const t = state.current.target
      if (!drag) {
        if (t) {
          const goal: [number, number] = [-t[0], -t[1] * 0.6]
          let d = (((goal[0] - rot[0]) % 360) + 540) % 360 - 180
          rot = [rot[0] + d * 0.06, rot[1] + (goal[1] - rot[1]) * 0.06]
          d = Math.abs(d) + Math.abs(goal[1] - rot[1])
          if (d < 0.3) state.current.target = null
        } else rot = [rot[0] + 0.08, rot[1]]
      }
      draw()
      if (visible && !reduce) raf = requestAnimationFrame(loop)
    }
    const play = () => {
      if (reduce) {
        const t = state.current.target
        if (t) rot = [-t[0], -t[1] * 0.6]
        draw()
      } else if (!raf && visible) raf = requestAnimationFrame(loop)
    }

    const onDown = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY, r: rot }
      state.current.target = null
      canvas.setPointerCapture(e.pointerId)
    }
    const onMove = (e: PointerEvent) => {
      if (!drag) return
      const k = 180 / size
      rot = [drag.r[0] + (e.clientX - drag.x) * k, Math.max(-60, Math.min(60, drag.r[1] - (e.clientY - drag.y) * k))]
      if (reduce) draw()
    }
    const onUp = () => (drag = null)

    resize()
    const ro = new ResizeObserver(() => {
      resize()
      draw()
    })
    ro.observe(canvas)
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting
      if (visible) play()
    })
    io.observe(canvas)
    const mo = new MutationObserver(() => {
      readColors()
      draw()
    })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointercancel', onUp)
    playRef.current = play
    play()
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      mo.disconnect()
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onUp)
    }
  }, [])

  return <canvas ref={ref} className={className} style={{ width: '100%', aspectRatio: '1', touchAction: 'none', cursor: 'grab' }} aria-hidden="true" />
}
