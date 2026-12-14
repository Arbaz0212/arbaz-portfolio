import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { profile } from '../data/portfolio'
import { ArrowUpRight } from './Icons'
import { EASE } from './ui/Reveal'
import { Monogram } from './ui/Monogram'

type PreloaderProps = {
  onEnter: () => void
  onDone: () => void
}

export function Preloader({ onEnter, onDone }: PreloaderProps) {
  const [exiting, setExiting] = useState(false)
  const entered = useRef(false)

  const enter = useCallback(() => {
    if (entered.current) return
    entered.current = true
    onEnter()
    setExiting(true)
  }, [onEnter])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        enter()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [enter])

  return (
    <AnimatePresence onExitComplete={onDone}>
      {!exiting && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[150] cursor-pointer overflow-hidden bg-[#020306]"
          exit={{ opacity: 0, scale: 1.045 }}
          transition={{ duration: 1, ease: EASE }}
          onClick={enter}
        >
          <motion.img
            src="/avatar.jpg"
            alt="Bitmoji illustration of Allabakash Arbaz"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: 'center 40%' }}
            initial={{ scale: 1.12 }}
            animate={{ scale: 1.01 }}
            transition={{ duration: 8, ease: 'easeOut' }}
            draggable={false}
          />
          <div className="absolute inset-0 bg-black/25" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, rgba(2,3,6,0.82) 0%, rgba(2,3,6,0.18) 26%, rgba(2,3,6,0.1) 44%, rgba(2,3,6,0.68) 66%, rgba(2,3,6,0.98) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 72% 56% at 50% 40%, transparent 32%, rgba(2,3,6,0.55) 100%)',
            }}
          />

          <div className="relative z-10 flex h-full flex-col">
            <div className="flex items-center justify-between px-6 pt-6 md:px-10 md:pt-8">
              <div className="flex items-center gap-3">
                <Monogram className="h-9 w-9" />
                <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-slate-300">
                  Portfolio · 2026
                </span>
              </div>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-slate-400 sm:block">
                {profile.location}
              </span>
            </div>

            <div className="mt-auto px-5 pb-12 text-center md:pb-16">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.7, ease: EASE }}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/40 px-3.5 py-1.5 text-xs text-slate-200 backdrop-blur"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {profile.availability}
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22, duration: 0.8, ease: EASE }}
                className="mt-5 whitespace-nowrap font-math text-[clamp(1.75rem,6.5vw,4.4rem)] font-normal leading-[1.12] tracking-[-0.01em] text-white drop-shadow-[0_18px_40px_rgba(0,0,0,0.65)]"
              >
                <span className="sr-only">Allabakash Arbaz</span>
                <span aria-hidden>
                  {profile.nameMath.first}{' '}
                  <span className="text-gradient">{profile.nameMath.last}</span>
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.32, duration: 0.8, ease: EASE }}
                className="mt-3 font-mono text-[10px] uppercase tracking-[0.3em] text-slate-300/90 sm:text-[11px]"
              >
                Generative AI · Agents · RAG
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.8, ease: EASE }}
                className="mt-8"
              >
                <motion.button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    enter()
                  }}
                  whileHover={{ scale: 1.035 }}
                  whileTap={{ scale: 0.975 }}
                  className="btn btn-primary group px-8 py-3.5 text-[15px] shadow-[0_20px_70px_-16px_rgba(129,140,248,0.9)]"
                >
                  Click me to enter
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </motion.button>
                <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.28em] text-slate-400">
                  or press Enter
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
