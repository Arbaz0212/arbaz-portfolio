import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

export function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [pressed, setPressed] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 350, damping: 28, mass: 0.4 })
  const ringY = useSpring(y, { stiffness: 350, damping: 28, mass: 0.4 })

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return

    setEnabled(true)
    document.body.classList.add('custom-cursor')

    const move = (event: MouseEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
    }
    const over = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      setHovering(Boolean(target.closest('a, button, [role="button"], [data-cursor="hover"]')))
    }
    const down = () => setPressed(true)
    const up = () => setPressed(false)

    window.addEventListener('mousemove', move, { passive: true })
    window.addEventListener('mouseover', over, { passive: true })
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)

    return () => {
      document.body.classList.remove('custom-cursor')
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
    }
  }, [x, y])

  if (!enabled) return null

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[200]"
        style={{ x, y }}
      >
        <div
          className="rounded-full bg-cyan-200 transition-all duration-200"
          style={{
            width: pressed ? 4 : hovering ? 5 : 6,
            height: pressed ? 4 : hovering ? 5 : 6,
            transform: 'translate(-50%, -50%)',
            boxShadow: '0 0 14px 2px rgba(103, 232, 249, 0.85)',
          }}
        />
      </motion.div>

      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[199]"
        style={{ x: ringX, y: ringY }}
      >
        <motion.div
          className="rounded-full border border-white/60"
          animate={{
            width: hovering ? 54 : 32,
            height: hovering ? 54 : 32,
            opacity: hovering ? 1 : 0.45,
            backgroundColor: hovering ? 'rgba(129, 140, 248, 0.14)' : 'rgba(0, 0, 0, 0)',
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          style={{ transform: 'translate(-50%, -50%)' }}
        />
      </motion.div>
    </>
  )
}
