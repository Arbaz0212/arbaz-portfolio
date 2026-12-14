import { motion, useMotionTemplate, useMotionValue } from 'framer-motion'
import type { MouseEvent, ReactNode } from 'react'

type SpotlightCardProps = {
  children: ReactNode
  className?: string
  glow?: string
}

export function SpotlightCard({
  children,
  className = '',
  glow = 'rgba(129, 140, 248, 0.16)',
}: SpotlightCardProps) {
  const mx = useMotionValue(-400)
  const my = useMotionValue(-400)
  const background = useMotionTemplate`radial-gradient(380px circle at ${mx}px ${my}px, ${glow}, transparent 70%)`

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    mx.set(event.clientX - rect.left)
    my.set(event.clientY - rect.top)
  }

  return (
    <div
      className={`group relative overflow-hidden ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        mx.set(-400)
        my.set(-400)
      }}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
