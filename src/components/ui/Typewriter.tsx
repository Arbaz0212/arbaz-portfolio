import { useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

type TypewriterProps = {
  words: string[]
  typeSpeed?: number
  deleteSpeed?: number
  pause?: number
  className?: string
}

export function Typewriter({
  words,
  typeSpeed = 55,
  deleteSpeed = 28,
  pause = 1700,
  className,
}: TypewriterProps) {
  const [index, setIndex] = useState(0)
  const [length, setLength] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return
    const current = words[index % words.length]

    if (!deleting && length === current.length) {
      const timeout = setTimeout(() => setDeleting(true), pause)
      return () => clearTimeout(timeout)
    }

    if (deleting && length === 0) {
      setDeleting(false)
      setIndex((prev) => (prev + 1) % words.length)
      return
    }

    const timeout = setTimeout(
      () => setLength((prev) => prev + (deleting ? -1 : 1)),
      deleting ? deleteSpeed : typeSpeed,
    )
    return () => clearTimeout(timeout)
  }, [words, index, length, deleting, typeSpeed, deleteSpeed, pause, reduce])

  if (reduce) return <span className={className}>{words[0]}</span>

  return (
    <span className={className}>
      {words[index % words.length].slice(0, length)}
      <span className="caret ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.15em] bg-aurora" />
    </span>
  )
}
