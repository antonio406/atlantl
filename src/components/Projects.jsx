import { useRef } from 'react'
import { m, useScroll, useTransform } from 'motion/react'
import { Scramble } from './Scramble'
import { BrowserFrame } from './Mockups'

const PROJECTS = [
  {
    name: 'MisFacturas',
    category: 'Plataforma Web · SaaS Fiscal',
    year: '2026',
    url: 'https://misfacturas.com.mx/',
    displayUrl: 'misfacturas.com.mx',
    image: '/projects/misfacturas.png',
    imageAlt: 'Captura de la plataforma MisFacturas para descarga masiva del SAT y conciliación de CFDI',
    summary:
      'Descarga masiva automática de CFDI del SAT, conciliación de complementos de pago (REP), validación CEP en Banxico y generación de PDF al instante.',
    highlight: 'SAT · CFDI · REP en automático',
    palette: { bg: '#15182e', fg: '#eef0ff', accent: '#6366f1' },
  },
  {
    name: 'Turna',
    category: 'Aplicación Web · Gestión de Citas',
    year: '2026',
    url: 'https://citas.misfacturas.com.mx/presentacion',
    displayUrl: 'citas.misfacturas.com.mx/presentacion',
    image: '/projects/citas-misfacturas.png',
    imageAlt: 'Captura de la presentación de Turna para reservas 24/7, agenda en vivo, comisiones, inventario y utilidad neta',
    summary:
      'Reservas 24/7 desde el celular, agenda en 5 vistas, ticket en vivo, comisiones, inventario y utilidad neta en una sola plataforma.',
    highlight: 'Portal 24/7 · Agenda · Finanzas',
    palette: { bg: '#eff3f0', fg: '#10241d', accent: '#1d5c49' },
  },
  {
    name: 'Bitagym',
    category: 'Plataforma Web · SaaS para Gimnasios',
    year: '2026',
    url: 'https://bitagym.com/',
    displayUrl: 'bitagym.com',
    image: '/projects/bitagym.png',
    imageAlt: 'Captura de la plataforma Bitagym para gestión de gimnasios, afiliados, cobros, tienda, empleados y sedes',
    summary:
      'Software de gestión para gimnasios que centraliza afiliados, cobros, tienda, inventario, empleados y múltiples sedes desde una sola cuenta.',
    highlight: 'Afiliados · Cobros · Multi-sede',
    palette: { bg: '#111626', fg: '#f2f5ff', accent: '#f04e23' },
  },
]

function Card({ project, index, total, progress }) {
  const { palette } = project
  const start = index / total
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - index) * 0.04])
  const shade = useTransform(progress, [start, 1], [0, index === total - 1 ? 0 : 0.45])

  return (
    <div className="sticky top-0 flex h-[100svh] items-center justify-center px-3 md:px-10">
      <m.article
        style={{
          scale,
          top: `calc(-4vh + ${index * 22}px)`,
          backgroundColor: palette.bg,
          color: palette.fg,
        }}
        className="relative grid h-[82svh] w-full max-w-6xl origin-top grid-rows-[auto_1fr] overflow-hidden rounded-[2rem] md:h-[76svh] md:grid-cols-[0.82fr_1.18fr] md:grid-rows-1"
      >
        <div className="flex flex-col justify-between gap-4 p-6 md:p-12">
          <div className="flex items-center justify-between font-label text-xs font-bold uppercase tracking-[0.3em] opacity-70 md:text-sm">
            <span>{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
            <span>{project.year}</span>
          </div>
          <div>
            <p className="font-label text-sm font-bold uppercase tracking-[0.3em]" style={{ color: palette.accent }}>
              {project.category}
            </p>
            <h3 className="mt-2 font-display text-3xl font-extrabold leading-[0.95] tracking-tight md:text-6xl">{project.name}</h3>
            <p className="mt-4 hidden max-w-sm opacity-75 md:block">{project.summary}</p>
          </div>
          <div className="flex flex-col gap-3">
            <p className="font-display text-lg font-extrabold md:text-2xl">
              <span style={{ color: palette.accent }}>■</span> {project.highlight}
            </p>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 font-label text-xs font-bold uppercase tracking-[0.25em] transition-opacity hover:opacity-80 md:text-sm"
              style={{ borderColor: `${palette.fg}33`, color: palette.fg }}
            >
              Visitar proyecto <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="relative flex items-center justify-center overflow-hidden p-4 md:p-10">
          <div
            className="absolute inset-0 opacity-60"
            style={{ background: `radial-gradient(circle at 60% 50%, ${palette.accent}55, transparent 60%)` }}
          />
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Abrir ${project.name}`}
            className="group relative block w-full max-w-2xl transition-transform duration-500 hover:scale-[1.02]"
          >
            <BrowserFrame url={project.displayUrl} className="w-full">
              <img
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                className="block aspect-[16/10] w-full object-cover object-top"
              />
            </BrowserFrame>
          </a>
        </div>

        <m.div className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: shade }} />
      </m.article>
    </div>
  )
}

// Full-screen cards that stack on scroll: each new one covers and pushes back the previous.
export function Projects() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  return (
    <section id="proyectos" className="relative bg-ink-deep text-paper">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 opacity-40"
        style={{ background: 'radial-gradient(60% 100% at 20% 0%, rgba(254, 153, 0, 0.18), transparent 70%)' }}
      />

      <div className="relative mx-auto max-w-7xl px-5 pt-16 md:px-10 md:pt-24">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-8 md:flex-row md:items-end md:pb-10">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 font-label text-xs font-bold uppercase tracking-[0.3em] text-brand">
              <span className="size-1.5 rounded-full bg-brand" />
              Portafolio · En producción
            </p>
            <h2 className="font-display text-4xl font-extrabold leading-none tracking-tight md:text-7xl">
              <Scramble text="Proyectos" /> <Scramble text="recientes" className="text-brand" delay={0.12} />
            </h2>
          </div>

          <div className="flex flex-col gap-4 md:items-end">
            <p className="max-w-sm text-sm text-mist/70 md:text-right md:text-base">
              Plataformas SaaS reales que diseñamos, desarrollamos y operamos hoy en producción.
            </p>
            <div className="flex flex-wrap gap-2">
              {PROJECTS.map((p, i) => (
                <a
                  key={p.name}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-label text-xs font-bold uppercase tracking-[0.18em] text-mist/85 transition-colors hover:border-brand/60 hover:text-brand"
                >
                  <span className="text-brand">{String(i + 1).padStart(2, '0')}</span>
                  {p.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div ref={ref} className="relative pb-[6vh]">
        {PROJECTS.map((p, i) => (
          <Card key={p.name} project={p} index={i} total={PROJECTS.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  )
}
