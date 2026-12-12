import { useRef } from 'react'
import { m, useScroll, useTransform } from 'motion/react'
import { Scramble } from './Scramble'
import { BookingMockup, CrmMockup, EmailMockup, ShopMockup, SocialMockup } from './Mockups'

// PLACEHOLDER: fictional projects. Replace with real client work before publishing.
const PROJECTS = [
  {
    name: 'Tostadores Altamira',
    category: 'E-commerce',
    year: '2025',
    summary: 'Tienda en línea para café de especialidad con suscripciones mensuales y pagos integrados.',
    result: '+42% ventas en línea',
    palette: { bg: '#3b2a20', fg: '#f3e6d6', accent: '#fe9900' },
    Mockup: ShopMockup,
  },
  {
    name: 'Nova Dental',
    category: 'Sitio Web',
    year: '2025',
    summary: 'Sitio para clínica dental con agenda de citas desde el celular, sin llamadas.',
    result: '3× citas agendadas',
    palette: { bg: '#e8f1f4', fg: '#14323d', accent: '#3aa7c4' },
    Mockup: BookingMockup,
  },
  {
    name: 'Ferretería El Puente',
    category: 'ZOHO',
    year: '2024',
    summary: 'ZOHO CRM e inventario conectados para tres sucursales y su equipo de ventas.',
    result: '−60% tiempo en cotizaciones',
    palette: { bg: '#323641', fg: '#e2e3e7', accent: '#fe9900' },
    Mockup: CrmMockup,
  },
  {
    name: 'Mezcal Sombra Azul',
    category: 'Diseño · Social Media',
    year: '2024',
    summary: 'Identidad visual y estrategia de contenido para el lanzamiento de la marca.',
    result: '18k seguidores en 6 meses',
    palette: { bg: '#141b3a', fg: '#dfe4ff', accent: '#6c7cff' },
    Mockup: SocialMockup,
  },
  {
    name: 'Horizonte Norte',
    category: 'Email Marketing',
    year: '2023',
    summary: 'Campañas automatizadas para inmobiliaria con seguimiento de prospectos.',
    result: '34% tasa de apertura',
    palette: { bg: '#f1ebe0', fg: '#2b2a26', accent: '#d9622b' },
    Mockup: EmailMockup,
  },
]

function Card({ project, index, total, progress }) {
  const { palette, Mockup } = project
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
        className="relative grid h-[82svh] w-full max-w-6xl origin-top grid-rows-[auto_1fr] overflow-hidden rounded-[2rem] md:h-[76svh] md:grid-cols-[0.85fr_1.15fr] md:grid-rows-1"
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
          <p className="font-display text-xl font-extrabold md:text-3xl">
            <span style={{ color: palette.accent }}>■</span> {project.result}
          </p>
        </div>

        <div className="relative flex items-center justify-center overflow-hidden p-4 md:p-10">
          <div
            className="absolute inset-0 opacity-60"
            style={{ background: `radial-gradient(circle at 60% 50%, ${palette.accent}55, transparent 60%)` }}
          />
          <div className="relative flex w-full origin-center scale-[0.8] justify-center md:scale-100">
            <Mockup palette={palette} />
          </div>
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
    <section id="proyectos" className="bg-ink-deep text-paper">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 pt-28 md:flex-row md:items-end md:px-10 md:pt-40">
        <h2 className="font-display text-4xl font-extrabold leading-none tracking-tight md:text-7xl">
          <Scramble text="Proyectos" /> <Scramble text="recientes" className="text-brand" />
        </h2>
        <p className="max-w-sm text-mist/60">Marcas que confiaron en nosotros para crecer en digital.</p>
      </div>

      <div ref={ref} className="relative pb-[8vh]">
        {PROJECTS.map((p, i) => (
          <Card key={p.name} project={p} index={i} total={PROJECTS.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  )
}
