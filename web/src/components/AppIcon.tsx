import type { Project } from '../content'

// App-icon tile: monogram + orbit, no fake screenshots.
export default function AppIcon({ p, size = 72 }: { p: Project; size?: number }) {
  const seed = p.slug.length % 4
  return (
    <span className="appicon" style={{ width: size, height: size, fontSize: size * 0.46 }} aria-hidden="true">
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2">
        <ellipse cx="50" cy="50" rx={44 - seed * 3} ry={16 + seed * 3} transform={`rotate(${-30 + seed * 20} 50 50)`} />
      </svg>
      <b>{p.name.replace(/^La /, '').charAt(0).toUpperCase()}</b>
      <i />
    </span>
  )
}
