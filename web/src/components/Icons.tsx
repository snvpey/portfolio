// Authored SVG icons, 1.5px stroke, currentColor.
const base = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'square' as const, 'aria-hidden': true }

export const ArrowRight = () => (
  <svg {...base}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
)
export const ArrowUpRight = () => (
  <svg {...base}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)
export const Download = () => (
  <svg {...base}>
    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
  </svg>
)
export const Menu = () => (
  <svg {...base} width={24} height={24}>
    <path d="M4 8h16M4 16h16" />
  </svg>
)
export const Close = () => (
  <svg {...base} width={24} height={24}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
)

export const Plus = () => (
  <svg {...base}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)
export const Check = () => (
  <svg {...base}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
)
export const Copy = () => (
  <svg {...base}>
    <path d="M8 8h11v11H8zM16 8V5H5v11h3" />
  </svg>
)
