import { useRef, useState } from 'react'
import {
  m,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { Magnetic } from './Magnetic'
import { SQUARES } from './LogoMark'

const EASE = [0.22, 1, 0.36, 1]
const WORD = 'ATLANTL'.split('')
const HEADLINE = 'Soluciones digitales para el éxito de tu negocio.'.split(' ')

// The Atlantl mark, oversized. Each square keeps its logo position but gets its own
// parallax depth and idle float, so the cluster feels alive without breaking apart.
const MARK = [
  { ...SQUARES[0], depth: 14, spread: { x: -30, y: -24 } },
  { ...SQUARES[1], depth: -20, spread: { x: 34, y: -12 } },
  { ...SQUARES[2], depth: 28, spread: { x: -18, y: 30 } },
  { ...SQUARES[3], depth: -12, spread: { x: 26, y: 34 } },
]
const VB = { x: 25, y: 35, w: 150, h: 130 }

function MarkSquare({ sq, index, mx, my, exit }) {
  const x = useTransform(() => mx.get() * sq.depth * 2 + exit.get() * sq.spread.x)
  const y = useTransform(() => my.get() * sq.depth * 2 + exit.get() * sq.spread.y)
  const pct = (v, total) => `${(v / total) * 100}%`

  return (
    <m.div
      className="absolute"
      style={{
        left: pct(sq.x - VB.x, VB.w),
        top: pct(sq.y - VB.y, VB.h),
        width: pct(sq.s, VB.w),
        aspectRatio: '1',
        x,
        y,
      }}
      initial={{ scale: 0, rotate: -60, opacity: 0 }}
      animate={{ scale: 1, rotate: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 170, damping: 15, delay: 0.55 + index * 0.12 }}
    >
      <m.div
        className="size-full bg-brand"
        style={{ borderRadius: pct(sq.r, sq.s) }}
        animate={{ y: [0, -6 - index * 2, 0], rotate: [0, index % 2 ? 3 : -3, 0] }}
        transition={{ duration: 4 + index * 0.7, repeat: Infinity, ease: 'easeInOut', delay: 1.6 + index * 0.2 }}
        whileHover={{ scale: 1.08, rotate: index % 2 ? 8 : -8 }}
        whileTap={{ scale: 1.1, rotate: index % 2 ? 9 : -9 }}
        data-cursor
      />
    </m.div>
  )
}

function HeroMark({ mx, my, exit }) {
  return (
    <div
      className="absolute right-5 top-[16%] w-[68vw] md:right-[7%] md:top-[12%] md:w-[min(32vw,440px)]"
      style={{ aspectRatio: `${VB.w} / ${VB.h}` }}
      aria-hidden="true"
    >
      {MARK.map((sq, i) => (
        <MarkSquare key={i} sq={sq} index={i} mx={mx} my={my} exit={exit} />
      ))}
    </div>
  )
}

export function Hero() {
  const ref = useRef(null)
  const wordRef = useRef(null)
  const [activeLetter, setActiveLetter] = useState(-1)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const mx = useSpring(rawX, { stiffness: 60, damping: 18 })
  const my = useSpring(rawY, { stiffness: 60, damping: 18 })

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const wordY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const radius = useTransform(scrollYProgress, [0, 1], [0, 48])

  const updatePointer = (clientX, clientY) => {
    const { innerWidth, innerHeight } = window
    rawX.set(clientX / innerWidth - 0.5)
    rawY.set(clientY / innerHeight - 0.5)
  }

  const onMove = (e) => updatePointer(e.clientX, e.clientY)

  const onTouch = (e) => {
    const t = e.touches[0]
    if (t) updatePointer(t.clientX, t.clientY)
  }

  const resetPointer = () => {
    rawX.set(0)
    rawY.set(0)
  }

  const onWordTouch = (e) => {
    const t = e.touches[0]
    const el = wordRef.current
    if (!t || !el) return
    const rect = el.getBoundingClientRect()
    if (t.clientY < rect.top - 16 || t.clientY > rect.bottom + 16) {
      setActiveLetter(-1)
      return
    }
    const idx = Math.floor(((t.clientX - rect.left) / rect.width) * WORD.length)
    setActiveLetter(idx >= 0 && idx < WORD.length ? idx : -1)
  }

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={onMove}
      onTouchStart={onTouch}
      onTouchMove={onTouch}
      onTouchEnd={resetPointer}
      onTouchCancel={resetPointer}
      className="relative h-[100svh] min-h-[640px]"
    >
      <m.div
        style={{ scale, opacity, borderRadius: radius }}
        className="relative flex h-full flex-col justify-end overflow-hidden bg-mist px-5 pb-12 md:px-10 md:pb-16"
      >
        <HeroMark mx={mx} my={my} exit={scrollYProgress} />

        <div className="relative mx-auto w-full max-w-7xl">
          <m.p
            className="mb-6 font-label text-sm font-semibold uppercase tracking-[0.4em] text-ink md:text-base"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
          >
            Software, <span className="text-brand">SaaS</span> &amp; Marketing · México
          </m.p>

          <m.h1
            ref={wordRef}
            style={{ y: wordY }}
            onTouchStart={onWordTouch}
            onTouchMove={onWordTouch}
            onTouchEnd={() => setActiveLetter(-1)}
            onTouchCancel={() => setActiveLetter(-1)}
            className="flex select-none overflow-hidden font-display text-[13vw] font-extrabold leading-[0.85] tracking-tight text-ink xl:text-[10.5rem]"
            aria-label="Atlantl"
          >
            {WORD.map((ch, i) => (
              <m.span
                key={i}
                className="inline-block"
                initial={{ y: '110%', rotate: 8 }}
                animate={{ y: '0%', rotate: 0 }}
                transition={{ duration: 1.1, ease: EASE, delay: 0.35 + i * 0.06 }}
                onPointerEnter={() => setActiveLetter(i)}
                onPointerLeave={() => setActiveLetter(-1)}
                data-cursor
              >
                <m.span
                  className="inline-block"
                  animate={
                    activeLetter === i
                      ? { y: '-8%', color: '#fe9900' }
                      : { y: '0%', color: 'var(--color-ink)' }
                  }
                  transition={{ duration: 0.2, ease: EASE }}
                >
                  {ch}
                </m.span>
              </m.span>
            ))}
          </m.h1>

          <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-xl font-display text-xl font-semibold leading-snug text-ink md:text-3xl">
              {HEADLINE.map((w, i) => (
                <span key={i} className="inline-block overflow-hidden align-bottom">
                  <m.span
                    className={`inline-block ${w === 'éxito' ? 'text-brand' : ''}`}
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.8, ease: EASE, delay: 1 + i * 0.05 }}
                  >
                    {w}&nbsp;
                  </m.span>
                </span>
              ))}
            </p>

            <m.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 160, damping: 14, delay: 1.5 }}
            >
              <Magnetic>
                <a
                  href="#servicios"
                  className="group flex size-32 items-center justify-center rounded-full bg-ink text-center font-label text-sm font-bold uppercase tracking-[0.2em] text-paper transition-all duration-300 hover:bg-brand hover:text-ink-deep active:scale-95 active:bg-brand active:text-ink-deep md:size-40"
                >
                  <span>
                    Explorar
                    <m.span
                      className="mx-auto mt-1 block w-fit"
                      animate={{ y: [0, 6, 0] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      ↓
                    </m.span>
                  </span>
                </a>
              </Magnetic>
            </m.div>
          </div>
        </div>
      </m.div>
    </section>
  )
}
