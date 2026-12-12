import { m } from 'motion/react'

// Atlantl mark: four rounded squares, traced from the official logo.
export const SQUARES = [
  { x: 30, y: 38, s: 80, r: 13 },
  { x: 117, y: 65, s: 53, r: 10 },
  { x: 88, y: 125, s: 22, r: 5 },
  { x: 116, y: 124, s: 36, r: 8 },
]

export function LogoMark({ className = '', animate = true, delay = 0 }) {
  return (
    <svg viewBox="25 35 150 130" className={className} aria-hidden="true">
      {SQUARES.map((sq, i) => (
        <m.rect
          key={i}
          x={sq.x}
          y={sq.y}
          width={sq.s}
          height={sq.s}
          rx={sq.r}
          fill="currentColor"
          style={{ transformOrigin: `${sq.x + sq.s / 2}px ${sq.y + sq.s / 2}px` }}
          initial={animate ? { scale: 0, rotate: -90 } : false}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18, delay: delay + i * 0.08 }}
        />
      ))}
    </svg>
  )
}

export function Wordmark({ className = '' }) {
  return (
    <span className={`font-display font-extrabold tracking-[0.12em] ${className}`}>
      ATLANTL
    </span>
  )
}
