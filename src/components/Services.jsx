import { useState } from 'react'
import { m } from 'motion/react'
import { Scramble } from './Scramble'

const EASE = [0.22, 1, 0.36, 1]

const SERVICES = [
  {
    n: '01',
    title: 'Plataformas SaaS',
    body: 'Diseñamos y desarrollamos software en la nube a la medida: multi-empresa, suscripciones, roles, paneles y operación en producción.',
    tags: ['Cloud', 'Multi-tenant', 'Suscripciones', 'APIs'],
    variant: 'dark',
    span: 'sm:col-span-2 lg:col-span-2',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-5">
        <path d="M12 3 3 7.5 12 12l9-4.5L12 3Z" />
        <path d="m3 12 9 4.5 9-4.5" />
        <path d="m3 16.5 9 4.5 9-4.5" />
      </svg>
    ),
  },
  {
    n: '02',
    title: 'Sitios Web',
    body: 'Sitios rápidos, claros y pensados para convertir visitas en clientes.',
    tags: ['Landing', 'Corporativo'],
    variant: 'light',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-5">
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="M3 9h18" />
        <path d="M8 14l2 2 4-4" />
      </svg>
    ),
  },
  {
    n: '03',
    title: 'E-commerce',
    body: 'Tiendas en línea listas para vender, con pagos, catálogo y logística integrados.',
    tags: ['Pagos', 'Catálogo'],
    variant: 'light',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-5">
        <path d="M6 7h12l-1 12H7L6 7Z" />
        <path d="M9 7V6a3 3 0 0 1 6 0v1" />
      </svg>
    ),
  },
  {
    n: '04',
    title: 'Email Marketing',
    body: 'Campañas segmentadas y automatizadas que nutren y fidelizan a tu audiencia.',
    tags: ['Flujos', 'Segmentación'],
    variant: 'light',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-5">
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    ),
  },
  {
    n: '05',
    title: 'Social Media',
    body: 'Estrategia, contenido y gestión de comunidad para que tu marca se note.',
    tags: ['Contenido', 'Comunidad'],
    variant: 'light',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-5">
        <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
        <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" />
      </svg>
    ),
  },
  {
    n: '06',
    title: 'Diseño',
    body: 'Identidad visual y piezas gráficas coherentes en cada punto de contacto.',
    tags: ['Branding', 'UI / UX'],
    variant: 'light',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-5">
        <path d="M12 19l7-7 3 3-7 7-3-3Z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z" />
        <circle cx="11" cy="11" r="1.5" />
      </svg>
    ),
  },
  {
    n: '07',
    title: 'ZOHO',
    body: 'Desarrollo e implementación de ZOHO para ordenar ventas, clientes y operación.',
    tags: ['CRM', 'Books'],
    variant: 'brand',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-5">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
]

const VARIANT_STYLES = {
  dark: {
    card: 'bg-ink-deep text-paper border-white/10 hover:border-brand/50',
    icon: 'bg-brand text-ink-deep',
    index: 'text-brand',
    body: 'text-mist/75',
    tag: 'border-white/15 bg-white/[0.06] text-mist/85',
    spotlight: 'rgba(254, 153, 0, 0.2)',
    arrow: 'text-paper/60 group-hover:text-brand',
  },
  light: {
    card: 'bg-white text-ink border-ink/10 hover:border-brand/60 shadow-[0_1px_2px_rgba(31,34,42,0.04)] hover:shadow-[0_18px_40px_-20px_rgba(31,34,42,0.18)]',
    icon: 'bg-paper text-ink group-hover:bg-brand group-hover:text-ink-deep',
    index: 'text-ink/40 group-hover:text-brand',
    body: 'text-ink/70',
    tag: 'border-ink/10 bg-paper text-ink/75',
    spotlight: 'rgba(254, 153, 0, 0.13)',
    arrow: 'text-ink/45 group-hover:text-ink-deep',
  },
  brand: {
    card: 'bg-brand text-ink-deep border-ink-deep/10 hover:border-ink-deep/30 shadow-[0_18px_40px_-20px_rgba(254,153,0,0.5)]',
    icon: 'bg-ink-deep text-brand',
    index: 'text-ink-deep/65',
    body: 'text-ink-deep/85',
    tag: 'border-ink-deep/15 bg-ink-deep/10 text-ink-deep',
    spotlight: 'rgba(255, 255, 255, 0.25)',
    arrow: 'text-ink-deep/75 group-hover:text-ink-deep',
  },
}

function handleSpotlight(e) {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

function ServiceCard({ service, index }) {
  const s = VARIANT_STYLES[service.variant]

  return (
    <m.a
      href="#contacto"
      aria-label={`${service.title} — Cotizar`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px 0px' }}
      transition={{ duration: 0.65, ease: EASE, delay: index * 0.04 }}
      onPointerMove={handleSpotlight}
      className={`group relative flex w-[82vw] max-w-[320px] shrink-0 snap-center flex-col justify-between gap-5 overflow-hidden rounded-3xl border p-5 transition-all duration-300 active:scale-[0.98] sm:w-auto sm:max-w-none sm:shrink sm:hover:-translate-y-1 md:p-6 ${s.card} ${service.span ?? ''}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), ${s.spotlight}, transparent 60%)`,
        }}
      />

      <div className="relative flex items-center justify-between">
        <div className={`flex size-10 items-center justify-center rounded-xl transition-all duration-300 group-hover:rotate-6 ${s.icon}`}>
          {service.icon}
        </div>
        <span className={`font-label text-xs font-bold tracking-[0.26em] transition-colors ${s.index}`}>
          {service.n}
        </span>
      </div>

      <div className="relative">
        <h3 className="font-display text-lg font-extrabold tracking-tight md:text-xl">{service.title}</h3>
        <p className={`mt-2 text-sm leading-relaxed ${s.body}`}>{service.body}</p>
      </div>

      <div className="relative flex items-center justify-between gap-2 pt-1">
        <div className="flex flex-wrap gap-1.5">
          {service.tags.map((tag) => (
            <span key={tag} className={`rounded-full border px-2.5 py-0.5 font-label text-[11px] font-bold uppercase tracking-[0.14em] ${s.tag}`}>
              {tag}
            </span>
          ))}
        </div>
        <span
          aria-hidden="true"
          className={`shrink-0 text-base transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${s.arrow}`}
        >
          ↗
        </span>
      </div>
    </m.a>
  )
}

export function Services() {
  const [mobileIndex, setMobileIndex] = useState(0)

  function handleMobileScroll(e) {
    const el = e.currentTarget
    const card = el.firstElementChild
    if (!card) return
    const step = card.getBoundingClientRect().width + 14
    const next = Math.round(el.scrollLeft / step)
    setMobileIndex(Math.max(0, Math.min(SERVICES.length - 1, next)))
  }

  return (
    <section
      id="servicios"
      className="mx-auto flex max-w-7xl flex-col justify-center px-5 py-16 md:min-h-[100svh] md:px-10 md:py-20"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 md:mb-10 md:flex-row md:items-end">
        <m.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          className="font-display text-4xl font-extrabold leading-none tracking-tight md:text-6xl"
        >
          <Scramble text="Lo que" /> <Scramble text="hacemos" className="text-brand" delay={0.12} />
        </m.h2>
        <p className="max-w-sm text-sm text-ink/70 md:text-base">
          Siete especialidades, un solo objetivo: maximizar tu presencia en línea y hacer crecer tu negocio.
        </p>
      </div>

      <div
        onScroll={handleMobileScroll}
        className="-mx-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4"
      >
        {SERVICES.map((service, i) => (
          <ServiceCard key={service.title} service={service} index={i} />
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between sm:hidden" aria-hidden="true">
        <div className="flex items-center gap-1.5">
          {SERVICES.map((s, i) => (
            <span
              key={s.n}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === mobileIndex ? 'w-6 bg-brand' : 'w-1.5 bg-ink/20'
              }`}
            />
          ))}
        </div>
        <span className="font-label text-xs font-bold uppercase tracking-[0.2em] text-ink/50">
          {String(mobileIndex + 1).padStart(2, '0')} / {String(SERVICES.length).padStart(2, '0')} · Desliza →
        </span>
      </div>
    </section>
  )
}
