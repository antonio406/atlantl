import { useEffect, useRef } from 'react'
import { animate, m, useInView, useScroll, useTransform } from 'motion/react'
import { LogoMark, Wordmark } from './LogoMark'
import { Magnetic } from './Magnetic'

const EASE = [0.22, 1, 0.36, 1]
const LINKEDIN = 'https://mx.linkedin.com/company/atlantl-mexico'
const YEAR = new Date().getFullYear()

const FACTS = [
  { value: 2022, label: 'Año de fundación', format: (v) => Math.round(v) },
  { value: 7, label: 'Especialidades', format: (v) => Math.round(v) },
  { value: 100, label: 'Enfoque digital', format: (v) => `${Math.round(v)}%` },
]

function Counter({ value, format }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px 0px' })

  useEffect(() => {
    if (!inView) return
    const from = value > 1000 ? value - 60 : 0
    // Animate a 0→1 progress and interpolate, so any start value counts up reliably.
    const controls = animate(0, 1, {
      duration: 1.8,
      ease: EASE,
      onUpdate: (t) => {
        if (ref.current) ref.current.textContent = format(from + (value - from) * t)
      },
    })
    return () => controls.stop()
  }, [inView, value, format])

  return <span ref={ref}>{format(0)}</span>
}

export function Contact() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const titleX = useTransform(scrollYProgress, [0, 1], ['30%', '0%'])

  return (
    <footer id="contacto" ref={ref} className="overflow-hidden bg-ink-deep text-paper">
      <div className="mx-auto grid max-w-7xl grid-cols-3 gap-4 border-b border-paper/10 px-5 py-14 md:gap-10 md:px-10 md:py-20">
        {FACTS.map((f, i) => (
          <m.div
            key={f.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE, delay: i * 0.1 }}
          >
            <p className="font-display text-3xl font-extrabold text-brand sm:text-5xl md:text-7xl">
              <Counter value={f.value} format={f.format} />
            </p>
            <p className="mt-2 font-label text-[10px] font-semibold uppercase tracking-[0.2em] text-mist/60 md:text-sm md:tracking-[0.3em]">
              {f.label}
            </p>
          </m.div>
        ))}
      </div>

      <div className="mx-auto max-w-7xl px-5 pt-24 md:px-10 md:pt-32">
        <p className="font-label text-sm font-semibold uppercase tracking-[0.4em] text-brand">¿Listo para crecer?</p>
        <m.h2
          style={{ x: titleX }}
          className="mt-4 whitespace-nowrap font-display text-[13vw] font-extrabold leading-none tracking-tight md:text-[12vw] xl:text-[11rem]"
        >
          Hablemos<span className="text-brand">.</span>
        </m.h2>

        <div className="mt-14 flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <Magnetic strength={0.25}>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full border border-brand whitespace-nowrap px-6 py-4 font-label text-sm font-bold md:px-8 md:py-5 md:text-lg uppercase tracking-[0.2em]"
            >
              <span className="absolute inset-0 translate-y-full rounded-full bg-brand transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0" />
              <span className="relative transition-colors duration-500 group-hover:text-ink-deep">Escríbenos en LinkedIn</span>
              <span className="relative transition-transform duration-500 group-hover:rotate-45 group-hover:text-ink-deep">↗</span>
            </a>
          </Magnetic>
          <address className="not-italic text-mist/70">
            Zumpango, Estado de México
            <br />
            C.P. 55600, México
          </address>
        </div>
      </div>

      <div className="mx-auto mt-24 flex max-w-7xl flex-col items-start justify-between gap-4 border-t border-paper/10 px-5 py-8 md:flex-row md:items-center md:px-10">
        <div className="flex items-center gap-2.5">
          <LogoMark className="size-7 text-brand" animate={false} />
          <Wordmark className="text-base" />
          <span className="font-label text-xs font-semibold tracking-[0.3em] text-brand">MÉXICO</span>
        </div>
        <p className="text-sm text-mist/50">© {YEAR} Atlantl México. Soluciones digitales para el éxito de tu negocio.</p>
      </div>
    </footer>
  )
}
