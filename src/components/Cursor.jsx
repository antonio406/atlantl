import { useEffect, useState } from 'react'
import { m, useMotionValue, useSpring } from 'motion/react'

export function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 220, damping: 22, mass: 0.6 })
  const ringY = useSpring(y, { stiffness: 220, damping: 22, mass: 0.6 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return
    setEnabled(true)
    document.body.classList.add('has-cursor')

    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    const over = (e) => setHovering(Boolean(e.target.closest('a, button, [data-cursor]')))

    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', over)
    return () => {
      document.body.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
    }
  }, [x, y])

  if (!enabled) return null

  return (
    <>
      <m.div
        className="pointer-events-none fixed left-0 top-0 z-[100] size-2 rounded-[3px] bg-brand"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
      />
      <m.div
        className="pointer-events-none fixed left-0 top-0 z-[100] rounded-xl border border-brand mix-blend-difference"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: hovering ? 64 : 34,
          height: hovering ? 64 : 34,
          rotate: hovering ? 45 : 0,
          backgroundColor: hovering ? 'rgba(254,153,0,0.9)' : 'rgba(254,153,0,0)',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      />
    </>
  )
}
