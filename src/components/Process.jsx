import { useRef, useState } from 'react'
import { AnimatePresence, m, useMotionValueEvent, useScroll, useSpring, useTransform } from 'motion/react'
import { Scramble } from './Scramble'
import { BrowserFrame } from './Mockups'

const EASE = [0.22, 1, 0.36, 1]
const SMOOTH = { duration: 0.65, ease: EASE }

const STEPS = [
  { n: '01', title: 'Diagnóstico', body: 'Entendemos tu negocio y bocetamos la estructura antes de mover un solo pixel.' },
  { n: '02', title: 'Estrategia', body: 'Definimos identidad, tono y jerarquía: cada color y cada palabra tiene un porqué.' },
  { n: '03', title: 'Ejecución', body: 'Diseñamos y desarrollamos el producto real, rápido y listo para vender.' },
  { n: '04', title: 'Crecimiento', body: 'Medimos todo, optimizamos lo que funciona y escalamos los resultados.' },
]

const WIRE = '#d7d9df'

// A wireframe block that smoothly morphs into its final look once the step is reached.
function Block({ step, from, className = '', final = {}, children }) {
  const done = step >= from
  return (
    <m.div
      className={`rounded-md ${className}`}
      initial={false}
      animate={{
        backgroundColor: done ? final.bg ?? 'rgba(0,0,0,0)' : WIRE,
        borderColor: done ? 'rgba(0,0,0,0)' : '#b9bcc6',
      }}
      style={{ borderWidth: 1, borderStyle: 'dashed' }}
      transition={{ duration: 0.75, ease: EASE }}
    >
      <AnimatePresence initial={false}>
        {done && children && (
          <m.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="h-full"
          >
            {children}
          </m.div>
        )}
      </AnimatePresence>
    </m.div>
  )
}

function Dashboard() {
  const points = '0,60 30,52 60,55 90,38 120,40 150,22 180,14'
  return (
    <m.div
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.98 }}
      transition={SMOOTH}
      className="absolute -bottom-6 -right-3 w-56 rounded-2xl bg-ink-deep p-4 text-paper shadow-2xl md:-right-10 md:w-72"
    >
      <p className="font-label text-[11px] font-bold uppercase tracking-[0.25em] text-mist/60">Visitas · 30 días</p>
      <p className="font-display text-2xl font-extrabold">
        12.4k <span className="text-sm text-brand">▲ 38%</span>
      </p>
      <svg viewBox="0 0 180 70" className="mt-2 w-full">
        <m.polyline
          points={points}
          fill="none"
          stroke="#fe9900"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.3, ease: EASE, delay: 0.15 }}
        />
      </svg>
      <div className="mt-2 grid grid-cols-2 gap-2 text-[10px]">
        <span className="rounded-lg bg-white/10 px-2 py-1.5">
          Conversión <b className="text-brand">4.8%</b>
        </span>
        <span className="rounded-lg bg-white/10 px-2 py-1.5">
          Leads <b className="text-brand">+212</b>
        </span>
      </div>
    </m.div>
  )
}

function StepBar({ progress, index, total }) {
  const start = index / total
  const end = (index + 1) / total
  const scaleX = useTransform(progress, [start, end], [0, 1])

  return (
    <span className="h-1 flex-1 overflow-hidden rounded-full bg-ink/10">
      <m.span className="block h-full origin-left bg-brand" style={{ scaleX }} />
    </span>
  )
}

function BuildMockup({ step, smoothProgress }) {
  const styled = step >= 1
  const floatY = useTransform(smoothProgress, [0, 1], [10, -10])

  return (
    <m.div style={{ y: floatY }} className="relative w-full max-w-2xl">
      <BrowserFrame url="tunegocio.mx">
        <m.div
          className="space-y-3 p-4 md:p-6"
          initial={false}
          animate={{ backgroundColor: styled ? '#f4f4f6' : '#ffffff' }}
          transition={{ duration: 0.75, ease: EASE }}
        >
          {/* Nav */}
          <div className="flex items-center justify-between">
            <Block step={step} from={1} className="h-6 w-24" final={{ bg: '#323641' }}>
              <span className="flex h-full items-center px-2 font-display text-[10px] font-extrabold tracking-widest text-paper">
                TU MARCA
              </span>
            </Block>
            <div className="flex gap-2">
              {[0, 1, 2].map((i) => (
                <Block key={i} step={step} from={1} className="h-3 w-10" final={{ bg: '#c9cbd3' }} />
              ))}
            </div>
          </div>

          {/* Hero */}
          <div className="grid grid-cols-[1.2fr_1fr] gap-3">
            <div className="space-y-2">
              <Block step={step} from={2} className="h-14 md:h-16">
                <p className="font-display text-base font-extrabold leading-tight text-ink md:text-xl">
                  Tu negocio, <span className="text-brand">en línea</span> y vendiendo.
                </p>
              </Block>
              <Block step={step} from={2} className="h-3 w-4/5" final={{ bg: '#c9cbd3' }} />
              <Block step={step} from={1} className="h-7 w-28" final={{ bg: '#fe9900' }}>
                <span className="flex h-full items-center justify-center text-[11px] font-bold text-ink-deep">
                  Cotizar ahora
                </span>
              </Block>
            </div>
            <Block step={step} from={2} className="h-full min-h-28" final={{ bg: '#323641' }}>
              <div className="relative h-full overflow-hidden rounded-md">
                <m.span
                  className="absolute left-4 top-4 size-12 rounded-xl bg-brand"
                  animate={{ rotate: [0, 6, 0] }}
                  transition={{ duration: 5, ease: 'easeInOut', repeat: Infinity }}
                />
                <span className="absolute bottom-4 right-6 size-8 rounded-lg bg-mist" />
                <span className="absolute bottom-6 right-16 size-4 rounded bg-brand/70" />
              </div>
            </Block>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-3 gap-3">
            {['Rápido', 'Seguro', 'Medible'].map((label, i) => (
              <Block key={label} step={step} from={2} className="h-16 md:h-20" final={{ bg: '#ffffff' }}>
                <div className="p-2.5">
                  <span className={`block size-5 rounded-md ${i === 1 ? 'bg-ink' : 'bg-brand'}`} />
                  <p className="mt-2 text-[11px] font-bold text-ink">{label}</p>
                </div>
              </Block>
            ))}
          </div>
        </m.div>
      </BrowserFrame>

      {/* Strategy layer: palette + type specimen */}
      <AnimatePresence>
        {step === 1 && (
          <m.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={SMOOTH}
            className="absolute -left-3 -top-8 flex items-center gap-3 rounded-2xl bg-white p-3 shadow-2xl md:-left-12"
          >
            {['#fe9900', '#323641', '#e2e3e7'].map((c, i) => (
              <m.span
                key={c}
                className="size-8 rounded-lg border border-black/5 md:size-10"
                style={{ backgroundColor: c }}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: EASE, delay: 0.08 + i * 0.06 }}
              />
            ))}
            <span className="font-display text-2xl font-extrabold text-ink md:text-3xl">Aa</span>
          </m.div>
        )}
      </AnimatePresence>

      <AnimatePresence>{step >= 3 && <Dashboard />}</AnimatePresence>
    </m.div>
  )
}

// Scroll smoothly scrubs through the steps while a site is built live in the mockup.
export function Process() {
  const ref = useRef(null)
  const [step, setStep] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.5 })

  useMotionValueEvent(smoothProgress, 'change', (v) => {
    const next = Math.min(STEPS.length - 1, Math.max(0, Math.floor(v * STEPS.length)))
    setStep((prev) => (prev === next ? prev : next))
  })

  const current = STEPS[step]

  return (
    <section id="proceso" ref={ref} className="relative h-[240vh] bg-paper md:h-[280vh]">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:px-10">
          <div>
            <h2 className="font-display text-4xl font-extrabold tracking-tight md:text-6xl">
              <Scramble text="Cómo" /> <Scramble text="trabajamos" className="text-brand" delay={0.12} />
            </h2>

            <div className="mt-6 flex gap-2" aria-hidden="true">
              {STEPS.map((s, i) => (
                <StepBar key={s.n} progress={smoothProgress} index={i} total={STEPS.length} />
              ))}
            </div>

            <div className="relative mt-8 h-44 md:h-56">
              <AnimatePresence mode="popLayout" initial={false}>
                <m.div
                  key={current.n}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="absolute inset-0"
                >
                  <span className="font-display text-6xl font-extrabold text-brand md:text-8xl">{current.n}</span>
                  <h3 className="mt-1 font-display text-2xl font-extrabold md:text-4xl">{current.title}</h3>
                  <p className="mt-3 max-w-sm text-ink/70">{current.body}</p>
                </m.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex justify-center">
            <BuildMockup step={step} smoothProgress={smoothProgress} />
          </div>
        </div>
      </div>
    </section>
  )
}
