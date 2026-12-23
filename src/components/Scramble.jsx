import { useRef } from 'react'
import { m, useInView, useReducedMotion } from 'motion/react'

const EASE = [0.22, 1, 0.36, 1]

// Editorial masked slide-up reveal: observes the outer static wrapper so intersection always fires.
export function Scramble({ text, className = '', duration = 700, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })
  const reduced = useReducedMotion()

  if (reduced) {
    return <span className={className}>{text}</span>
  }

  const words = text.split(' ')
  const sec = Math.max(0.35, duration / 1000)

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={`${word}-${i}`} className="inline-block">
            <span className="-my-[0.08em] inline-block overflow-hidden py-[0.08em] align-bottom">
              <m.span
                className="inline-block will-change-transform"
                initial={{ y: '105%', opacity: 0 }}
                animate={inView ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
                transition={{ duration: sec, ease: EASE, delay: delay + i * 0.07 }}
              >
                {word}
              </m.span>
            </span>
            {i < words.length - 1 ? '\u00A0' : ''}
          </span>
        ))}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  )
}
