import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, LazyMotion, MotionConfig } from 'motion/react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { Cursor } from './components/Cursor'
import { Intro } from './components/Intro'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Tapes } from './components/Tapes'
import { Services } from './components/Services'
import { Projects } from './components/Projects'
import { Assemble } from './components/Assemble'
import { Process } from './components/Process'
import { Faq } from './components/Faq'
import { Contact } from './components/Contact'

// Animation features are code-split and fetched after first paint.
const loadFeatures = () => import('./motion-features').then((mod) => mod.default)

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function App() {
  const [ready, setReady] = useState(prefersReducedMotion)
  const lenis = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    lenis.current = new Lenis({ autoRaf: true, anchors: true, lerp: 0.09 })
    return () => lenis.current?.destroy()
  }, [])

  useEffect(() => {
    if (ready) lenis.current?.start()
    else lenis.current?.stop()
  }, [ready])

  const finishIntro = useCallback(() => setReady(true), [])

  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <a
          href="#contenido"
          className="fixed left-4 top-4 z-[110] -translate-y-24 rounded-full bg-brand px-5 py-3 font-label font-bold uppercase tracking-[0.2em] text-ink-deep focus:translate-y-0"
        >
          Saltar al contenido
        </a>
        <AnimatePresence>{!ready && <Intro key="intro" onDone={finishIntro} />}</AnimatePresence>
        <Cursor />
        {ready && (
          <>
            <Nav />
            <main id="contenido">
              <Hero />
              <Tapes />
              <Services />
              <Projects />
              <Assemble />
              <Process />
              <Faq />
            </main>
            <Contact />
          </>
        )}
      </MotionConfig>
    </LazyMotion>
  )
}
