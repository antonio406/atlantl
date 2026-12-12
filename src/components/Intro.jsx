import { useEffect, useRef } from 'react'
import { animate, m } from 'motion/react'
import { LogoMark } from './LogoMark'

const EASE = [0.76, 0, 0.24, 1]

// Full-screen preloader: logo assembles, counter runs, then the panel lifts away.
export function Intro({ onDone }) {
  const counter = useRef(null)

  useEffect(() => {
    const controls = animate(0, 100, {
      duration: 1.6,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => {
        if (counter.current) counter.current.textContent = String(Math.round(v)).padStart(3, '0')
      },
      onComplete: onDone,
    })
    return () => controls.stop()
  }, [onDone])

  return (
    <m.div
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-ink-deep text-paper"
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      transition={{ duration: 0.9, ease: EASE }}
      role="status"
      aria-label="Cargando"
    >
      <m.div exit={{ scale: 6, opacity: 0 }} transition={{ duration: 0.8, ease: EASE }}>
        <LogoMark className="size-24 text-brand md:size-32" />
      </m.div>
      <m.p
        className="mt-8 font-display text-sm font-extrabold tracking-[0.5em]"
        initial={{ opacity: 0, letterSpacing: '1.2em' }}
        animate={{ opacity: 1, letterSpacing: '0.5em' }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        ATLANTL
      </m.p>
      <span
        ref={counter}
        className="absolute bottom-8 right-6 font-display text-6xl font-extrabold text-paper/10 md:bottom-12 md:right-12 md:text-9xl"
      >
        000
      </span>
    </m.div>
  )
}
