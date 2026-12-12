import { Marquee } from './Marquee'

const OUTLINE = 'text-transparent [-webkit-text-stroke:1.5px_currentColor] md:[-webkit-text-stroke:2px_currentColor]'

// Alternate filled and outlined words for an editorial rhythm.
const toItems = (words, outlineClass) =>
  words.map((w, i) => (
    <span key={w} className={i % 2 ? outlineClass : ''}>
      {w}
    </span>
  ))

const TOP = ['Más ventas', 'Más clientes', 'Cero excusas', 'Hecho en México']
const BOTTOM = ['Ideas que venden', 'Marcas que se notan', 'Datos, no corazonadas', 'Resultados medibles']

const TAPE = 'absolute left-1/2 w-[130vw] -translate-x-1/2 py-4 font-display text-2xl font-extrabold uppercase tracking-tight shadow-xl md:py-6 md:text-5xl'

// Two crossing "construction tape" strips moving in opposite directions.
export function Tapes() {
  return (
    <section aria-label="Lo que buscamos para tu negocio" className="relative h-56 overflow-hidden bg-paper md:h-80">
      <div className={`${TAPE} top-1/2 -translate-y-1/2 rotate-[4deg] bg-ink text-paper`}>
        <Marquee items={toItems(BOTTOM, OUTLINE)} baseVelocity={-2.5} dotClassName="bg-brand" />
      </div>
      <div className={`${TAPE} top-1/2 -translate-y-1/2 -rotate-[4deg] bg-brand text-ink-deep`}>
        <Marquee items={toItems(TOP, OUTLINE)} baseVelocity={3} dotClassName="bg-ink-deep" />
      </div>
    </section>
  )
}
