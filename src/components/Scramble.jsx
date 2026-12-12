import { useCallback, useEffect, useRef } from 'react'
import { useInView, useReducedMotion } from 'motion/react'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+<>/'

// Text that decodes from random glyphs on first view and on hover.
export function Scramble({ text, className = '', duration = 700 }) {
  const ref = useRef(null)
  const frame = useRef(0)
  const inView = useInView(ref, { once: true, margin: '-60px 0px' })
  const reduced = useReducedMotion()

  const run = useCallback(() => {
    if (reduced || !ref.current) return
    cancelAnimationFrame(frame.current)
    const start = performance.now()
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const revealed = Math.floor(progress * text.length)
      ref.current.textContent = text
        .split('')
        .map((ch, i) => {
          if (ch === ' ' || i < revealed) return ch
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
        })
        .join('')
      if (progress < 1) frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }, [text, duration, reduced])

  useEffect(() => {
    if (inView) run()
  }, [inView, run])

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  return (
    <span className={className} onPointerEnter={run}>
      <span ref={ref} aria-hidden="true">
        {text}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  )
}
