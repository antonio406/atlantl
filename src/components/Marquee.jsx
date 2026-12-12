import { useRef } from 'react'
import {
  m,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react'

const wrap = (min, max, v) => {
  const range = max - min
  return ((((v - min) % range) + range) % range) + min
}

// Infinite strip whose speed, direction and skew react to scroll velocity.
export function Marquee({ items, baseVelocity = 3, className = '', dotClassName = 'bg-brand' }) {
  const base = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const factor = useTransform(velocity, [0, 1000], [0, 5], { clamp: false })
  const skew = useTransform(velocity, [-2000, 2000], [8, -8])
  const direction = useRef(1)

  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`)

  useAnimationFrame((_, delta) => {
    let move = direction.current * baseVelocity * (delta / 1000)
    const f = factor.get()
    if (f < 0) direction.current = -1
    else if (f > 0) direction.current = 1
    move += direction.current * move * f
    base.set(base.get() + move)
  })

  const row = [...items, ...items]

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <m.div className="flex w-max" style={{ x, skewX: skew }}>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
            {row.map((item, i) => (
              <span key={i} className="flex items-center">
                <span className="px-6 md:px-10">{item}</span>
                <span className={`inline-block size-3 shrink-0 rounded-[3px] md:size-4 ${dotClassName}`} />
              </span>
            ))}
          </div>
        ))}
      </m.div>
    </div>
  )
}
