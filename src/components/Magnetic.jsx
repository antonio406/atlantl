import { useRef } from 'react'
import { m, useMotionValue, useSpring } from 'motion/react'

// Pulls its child toward the pointer while hovered.
export function Magnetic({ children, strength = 0.35, className = '' }) {
  const ref = useRef(null)
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 14 })
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 14 })

  const pull = (clientX, clientY) => {
    const rect = ref.current.getBoundingClientRect()
    x.set((clientX - (rect.left + rect.width / 2)) * strength)
    y.set((clientY - (rect.top + rect.height / 2)) * strength)
  }

  const onMove = (e) => pull(e.clientX, e.clientY)
  const onTouch = (e) => {
    const t = e.touches[0]
    if (t) pull(t.clientX, t.clientY)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <m.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      onTouchStart={onTouch}
      onTouchMove={onTouch}
      onTouchEnd={reset}
      onTouchCancel={reset}
      style={{ x, y }}
      className={`inline-block ${className}`}
    >
      {children}
    </m.div>
  )
}
