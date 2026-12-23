import { useEffect, useState } from 'react'
import { AnimatePresence, m, useMotionValueEvent, useScroll } from 'motion/react'
import { LogoMark, Wordmark } from './LogoMark'
import { Scramble } from './Scramble'

const EASE = [0.76, 0, 0.24, 1]

const LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#proceso', label: 'Proceso' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contacto', label: 'Contacto' },
]

// Full-screen mobile menu revealed with an expanding circle from the toggle.
function MobileMenu({ onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <m.div
      id="menu-movil"
      className="fixed inset-0 z-40 flex flex-col justify-between bg-ink-deep px-5 pb-10 pt-28 text-paper md:hidden"
      initial={{ clipPath: 'circle(0% at calc(100% - 44px) 36px)' }}
      animate={{ clipPath: 'circle(150% at calc(100% - 44px) 36px)' }}
      exit={{ clipPath: 'circle(0% at calc(100% - 44px) 36px)' }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      <nav className="flex flex-col gap-2" aria-label="Menú principal">
        {LINKS.map((link, i) => (
          <div key={link.href} className="overflow-hidden">
            <m.a
              href={link.href}
              onClick={onClose}
              className="flex items-baseline gap-4 py-1 font-display text-[clamp(2rem,11vw,3rem)] font-extrabold tracking-tight"
              initial={{ y: '110%' }}
              animate={{ y: '0%' }}
              exit={{ y: '110%' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 + i * 0.07 }}
            >
              <span className="font-label text-sm font-bold tracking-[0.2em] text-brand">0{i + 1}</span>
              {link.label}
            </m.a>
          </div>
        ))}
      </nav>
      <m.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="flex items-end justify-between"
      >
        <p className="text-sm text-mist/60">
          Zumpango, Estado de México
          <br />
          Software, SaaS y marketing digital
        </p>
        <LogoMark className="size-14 text-brand" animate={false} />
      </m.div>
    </m.div>
  )
}

export function Nav() {
  const { scrollY, scrollYProgress } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (current) => {
    const previous = scrollY.getPrevious() ?? 0
    setHidden(current > previous && current > 160)
    setScrolled(current > 40)
  })

  const close = () => setOpen(false)
  const onDark = open

  return (
    <>
      <AnimatePresence>{open && <MobileMenu onClose={close} />}</AnimatePresence>

      <m.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden && !open ? '-110%' : '0%' }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-5 py-4 transition-colors duration-500 md:px-10 ${
            scrolled && !open ? 'bg-paper/80 backdrop-blur-md' : ''
          }`}
        >
          <a
            href="#top"
            onClick={close}
            className={`flex items-center gap-2.5 transition-colors duration-500 ${onDark ? 'text-paper' : 'text-ink'}`}
            aria-label="Atlantl México, inicio"
          >
            <LogoMark className="size-8 text-brand" delay={0.2} />
            <Wordmark className="text-lg" />
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative font-label text-sm font-semibold uppercase tracking-[0.2em] text-ink"
              >
                <Scramble text={link.label} duration={450} />
                <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-right scale-x-0 bg-brand transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contacto"
              onClick={close}
              className={`rounded-full px-4 py-2.5 font-label text-xs font-semibold uppercase tracking-[0.2em] transition-colors hover:bg-brand hover:text-ink-deep md:px-5 md:text-sm ${
                onDark ? 'bg-brand text-ink-deep' : 'bg-ink text-paper'
              }`}
            >
              Cotizar
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-movil"
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              className={`relative grid size-11 place-items-center rounded-full transition-colors duration-500 md:hidden ${
                onDark ? 'bg-paper/10' : 'bg-mist'
              }`}
            >
              {[0, 1].map((i) => (
                <m.span
                  key={i}
                  className={`absolute h-0.5 w-5 rounded-full transition-colors duration-500 ${onDark ? 'bg-paper' : 'bg-ink'}`}
                  initial={false}
                  animate={open ? { y: 0, rotate: i ? -45 : 45 } : { y: i ? 4 : -4, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                />
              ))}
            </button>
          </div>
        </div>
        <m.div className="h-0.5 origin-left bg-brand" style={{ scaleX: scrollYProgress }} />
      </m.header>
    </>
  )
}
