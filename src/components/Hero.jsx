import { useRef } from 'react'
import {
  m,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { Magnetic } from './Magnetic'

const EASE = [0.22, 1, 0.36, 1]
const WORD = 'ATLANTL'.split('')
const HEADLINE = 'Soluciones digitales para el éxito de tu negocio.'.split(' ')

// Floating squares that echo the logo; depth controls parallax intensity.
const FLOATERS = [
  { size: 'size-28 md:size-36', pos: 'left-[6%] top-[16%]', depth: 40, rounded: 'rounded-3xl', tone: 'bg-brand' },
  { size: 'size-14 md:size-20', pos: 'right-[10%] top-[22%]', depth: -60, rounded: 'rounded-2xl', tone: 'bg-ink' },
  { size: 'size-8 md:size-10', pos: 'right-[24%] bottom-[22%] hidden md:block', depth: 80, rounded: 'rounded-lg', tone: 'bg-brand' },
  { size: 'size-5 md:size-6', pos: 'left-[22%] bottom-[18%] hidden md:block', depth: -90, rounded: 'rounded-md', tone: 'bg-ink' },
  { size: 'size-10 md:size-14', pos: 'left-[58%] top-[34%] md:left-[42%] md:top-[12%]', depth: 25, rounded: 'rounded-xl', tone: 'border-2 border-brand' },
]

function Floater({ f, mx, my, index }) {
  const x = useTransform(mx, (v) => v * f.depth)
  const y = useTransform(my, (v) => v * f.depth)
  return (
    <m.div
      className={`absolute ${f.pos}`}
      style={{ x, y }}
      initial={{ opacity: 0, scale: 0, rotate: -45 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.9 + index * 0.1 }}
    >
      <m.div
        className={`${f.size} ${f.rounded} ${f.tone}`}
        animate={{ y: [0, -14, 0], rotate: [0, index % 2 ? 8 : -8, 0] }}
        transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut' }}
      />
    </m.div>
  )
}

export function Hero() {
  const ref = useRef(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const mx = useSpring(rawX, { stiffness: 60, damping: 18 })
  const my = useSpring(rawY, { stiffness: 60, damping: 18 })

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const wordY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const radius = useTransform(scrollYProgress, [0, 1], [0, 48])

  const onMove = (e) => {
    const { innerWidth, innerHeight } = window
    rawX.set(e.clientX / innerWidth - 0.5)
    rawY.set(e.clientY / innerHeight - 0.5)
  }

  return (
    <section id="top" ref={ref} onPointerMove={onMove} className="relative h-[100svh] min-h-[640px]">
      <m.div
        style={{ scale, opacity, borderRadius: radius }}
        className="relative flex h-full flex-col justify-end overflow-hidden bg-mist px-5 pb-12 md:px-10 md:pb-16"
      >
        {FLOATERS.map((f, i) => (
          <Floater key={i} f={f} mx={mx} my={my} index={i} />
        ))}

        <div className="relative mx-auto w-full max-w-7xl">
          <m.p
            className="mb-6 font-label text-sm font-semibold uppercase tracking-[0.4em] text-ink md:text-base"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
          >
            Marketing <span className="text-brand">Digital</span> · México
          </m.p>

          <m.h1
            style={{ y: wordY }}
            className="flex overflow-hidden font-display text-[13vw] font-extrabold leading-[0.85] tracking-tight text-ink xl:text-[10.5rem]"
            aria-label="Atlantl"
          >
            {WORD.map((ch, i) => (
              <m.span
                key={i}
                className="inline-block"
                initial={{ y: '110%', rotate: 8 }}
                animate={{ y: '0%', rotate: 0 }}
                transition={{ duration: 1.1, ease: EASE, delay: 0.35 + i * 0.06 }}
                whileHover={{ y: '-8%', color: '#fe9900', transition: { duration: 0.2 } }}
                data-cursor
              >
                {ch}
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
                  className="group flex size-32 items-center justify-center rounded-full bg-ink text-center font-label text-sm font-bold uppercase tracking-[0.2em] text-paper transition-colors duration-300 hover:bg-brand hover:text-ink-deep md:size-40"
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
