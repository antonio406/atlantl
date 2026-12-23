import { useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { Scramble } from './Scramble'

const EASE = [0.22, 1, 0.36, 1]

const FAQS = [
  {
    q: '¿Desarrollan plataformas SaaS a la medida o solo sitios web?',
    a: 'Hacemos ambos. Diseñamos y operamos plataformas SaaS completas en producción —con suscripciones, multi-empresa, roles y APIs— además de sitios web, tiendas en línea y sistemas de marca.',
  },
  {
    q: '¿Cuánto tiempo toma lanzar un proyecto?',
    a: 'Una landing o sitio corporativo suele salir en 2 a 4 semanas. Una tienda en línea o plataforma SaaS a la medida se entrega por etapas funcionales desde las primeras semanas para que puedas validar rápido.',
  },
  {
    q: '¿Cómo funciona la cotización y la forma de trabajo?',
    a: 'Arrancamos con un diagnóstico corto para entender tu operación y objetivos. Con eso definimos alcance, tiempos y presupuesto cerrado por entregables, sin letras chiquitas.',
  },
  {
    q: '¿Pueden integrar mi operación con ZOHO, pagos o facturación?',
    a: 'Sí. Implementamos y conectamos el ecosistema ZOHO (CRM, Books, automatizaciones), pasarelas de pago y flujos de facturación CFDI para que tu equipo no repita trabajo manual.',
  },
  {
    q: '¿Incluyen soporte y evolución después del lanzamiento?',
    a: 'Sí. Acompañamos el lanzamiento con monitoreo, correcciones y planes de mejora continua para escalar nuevas funciones o campañas conforme crece tu negocio.',
  },
]

function Item({ item, index, open, onToggle }) {
  return (
    <m.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px 0px' }}
      transition={{ duration: 0.6, ease: EASE, delay: index * 0.04 }}
      className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
        open ? 'border-brand/60 bg-white shadow-[0_14px_34px_-22px_rgba(31,34,42,0.18)]' : 'border-ink/10 bg-white/70 hover:border-ink/25'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left md:px-6 md:py-5"
      >
        <span className="flex items-baseline gap-3.5">
          <span className="font-label text-xs font-bold tracking-[0.22em] text-brand">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="font-display text-base font-bold tracking-tight text-ink md:text-lg">
            {item.q}
          </span>
        </span>
        <m.span
          aria-hidden="true"
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3, ease: EASE }}
          className={`flex size-8 shrink-0 items-center justify-center rounded-full text-lg font-bold transition-colors ${
            open ? 'bg-brand text-ink-deep' : 'bg-paper text-ink'
          }`}
        >
          +
        </m.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <m.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 pl-12 text-sm leading-relaxed text-ink/75 md:px-6 md:pb-6 md:pl-14 md:text-base">
              {item.a}
            </p>
          </m.div>
        )}
      </AnimatePresence>
    </m.div>
  )
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="mx-auto max-w-5xl px-5 py-20 md:px-10 md:py-28">
      <div className="mb-10 flex flex-col justify-between gap-4 md:mb-12 md:flex-row md:items-end">
        <h2 className="font-display text-3xl font-extrabold leading-none tracking-tight md:text-5xl">
          <Scramble text="Preguntas" /> <Scramble text="frecuentes" className="text-brand" delay={0.12} />
        </h2>
        <p className="max-w-xs text-sm text-ink/70 md:text-base">
          Respuestas claras antes de arrancar tu próximo proyecto.
        </p>
      </div>

      <div className="space-y-3">
        {FAQS.map((item, i) => (
          <Item
            key={item.q}
            item={item}
            index={i}
            open={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
          />
        ))}
      </div>
    </section>
  )
}
