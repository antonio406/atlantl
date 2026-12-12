import { useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { Scramble } from './Scramble'

const EASE = [0.22, 1, 0.36, 1]

const SERVICES = [
  { title: 'Sitios Web', body: 'Sitios rápidos, claros y pensados para convertir visitas en clientes.' },
  { title: 'E-commerce', body: 'Tiendas en línea listas para vender, con pagos, catálogo y logística integrados.' },
  { title: 'Email Marketing', body: 'Campañas segmentadas y automatizadas que nutren y fidelizan a tu audiencia.' },
  { title: 'Social Media', body: 'Estrategia, contenido y gestión de comunidad para que tu marca se note.' },
  { title: 'Diseño', body: 'Identidad visual y piezas gráficas coherentes en cada punto de contacto.' },
  { title: 'ZOHO', body: 'Desarrollo e implementación de ZOHO para ordenar ventas, clientes y operación.' },
]

function Row({ service, index, active, onEnter }) {
  return (
    <m.li
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px 0px' }}
      transition={{ duration: 0.8, ease: EASE, delay: index * 0.05 }}
      onPointerEnter={onEnter}
      onFocus={onEnter}
      className="relative border-t border-ink/15 last:border-b"
    >
      <m.div
        className="absolute inset-0 origin-bottom bg-brand"
        initial={false}
        animate={{ scaleY: active ? 1 : 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      />
      <div className="relative grid grid-cols-[3rem_1fr] items-baseline gap-4 px-2 py-7 md:grid-cols-[6rem_1fr_1fr] md:px-6 md:py-10">
        <span className="font-label text-sm font-bold tracking-[0.2em] text-ink/50">
          {String(index + 1).padStart(2, '0')}
        </span>
        <m.h3
          animate={{ x: active ? 16 : 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="font-display text-3xl font-extrabold tracking-tight text-ink md:text-6xl"
        >
          {service.title}
        </m.h3>
        <AnimatePresence initial={false}>
          {active && (
            <m.p
              key="body"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="col-span-2 col-start-1 overflow-hidden text-base text-ink-deep md:col-span-1 md:col-start-3 md:text-lg"
            >
              {service.body}
            </m.p>
          )}
        </AnimatePresence>
      </div>
    </m.li>
  )
}

export function Services() {
  const [active, setActive] = useState(0)

  return (
    <section id="servicios" className="mx-auto max-w-7xl px-5 py-28 md:px-10 md:py-40">
      <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <m.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE }}
          className="font-display text-4xl font-extrabold leading-none tracking-tight md:text-7xl"
        >
          <Scramble text="Lo que" /> <Scramble text="hacemos" className="text-brand" />
        </m.h2>
        <p className="max-w-sm text-ink/70">
          Seis especialidades, un solo objetivo: maximizar tu presencia en línea y hacer crecer tu negocio.
        </p>
      </div>

      <ul onPointerLeave={() => setActive(-1)}>
        {SERVICES.map((s, i) => (
          <Row key={s.title} service={s} index={i} active={active === i} onEnter={() => setActive(i)} />
        ))}
      </ul>
    </section>
  )
}
