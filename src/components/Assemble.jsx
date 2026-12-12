import { useRef } from 'react'
import { m, useScroll, useSpring, useTransform } from 'motion/react'
import { SQUARES } from './LogoMark'

// Scattered start positions (px offsets) and spins for each logo square.
const SCATTER = [
  { x: -420, y: -260, r: -120 },
  { x: 460, y: -220, r: 160 },
  { x: -360, y: 280, r: 220 },
  { x: 400, y: 300, r: -200 },
]

const SCALE = 2.4
const PHRASES = ['Ideas sueltas', 'Estrategia', 'Presencia digital']

// Narrow screens get a tighter scatter so the squares stay in view.
const spread = () => (typeof window === 'undefined' ? 1 : Math.min(1, window.innerWidth / 650))

function Square({ sq, from, progress }) {
  const k = spread()
  const x = useTransform(progress, [0, 0.7], [from.x * k, 0])
  const y = useTransform(progress, [0, 0.7], [from.y * k, 0])
  const rotate = useTransform(progress, [0, 0.7], [from.r, 0])
  const opacity = useTransform(progress, [0, 0.2], [0.25, 1])

  return (
    <m.div
      className="absolute bg-brand"
      style={{
        left: (sq.x - 25) * SCALE,
        top: (sq.y - 35) * SCALE,
        width: sq.s * SCALE,
        height: sq.s * SCALE,
        borderRadius: sq.r * SCALE,
        x,
        y,
        rotate,
        opacity,
      }}
    />
  )
}

function Phrase({ text, index, progress }) {
  const start = index / PHRASES.length
  const end = (index + 1) / PHRASES.length
  const isLast = index === PHRASES.length - 1
  const opacity = useTransform(
    progress,
    isLast ? [start - 0.05, start + 0.05] : [start - 0.05, start + 0.05, end - 0.05, end + 0.05],
    isLast ? [0, 1] : [0, 1, 1, 0],
  )
  const y = useTransform(progress, [start - 0.05, start + 0.05], [40, 0])

  return (
    <m.span style={{ opacity, y }} className="absolute inset-x-0 text-center">
      {text}
    </m.span>
  )
}

export function Assemble() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 })
  const bg = useTransform(progress, [0, 0.75], ['#1f222a', '#323641'])
  const glow = useTransform(progress, [0.6, 0.9], [0, 1])

  return (
    <section ref={ref} className="relative h-[220vh] md:h-[320vh]" aria-label="De idea a presencia digital">
      <m.div style={{ backgroundColor: bg }} className="sticky top-0 flex h-[100svh] flex-col items-center justify-center overflow-hidden">
        <m.div
          style={{ opacity: glow }}
          className="absolute size-[60vmin] rounded-full bg-brand/25 blur-[120px]"
        />
        <div
          className="relative origin-center scale-[0.55] md:scale-100"
          style={{ width: 150 * SCALE, height: 130 * SCALE }}
        >
          {SQUARES.map((sq, i) => (
            <Square key={i} sq={sq} from={SCATTER[i]} progress={progress} />
          ))}
        </div>

        <div className="relative mt-4 h-16 w-full font-display text-3xl font-extrabold tracking-tight text-paper md:mt-14 md:text-6xl">
          {PHRASES.map((p, i) => (
            <Phrase key={p} text={p} index={i} progress={progress} />
          ))}
        </div>
        <p className="absolute bottom-8 font-label text-xs font-semibold uppercase tracking-[0.4em] text-mist/50">
          Sigue bajando
        </p>
      </m.div>
    </section>
  )
}
