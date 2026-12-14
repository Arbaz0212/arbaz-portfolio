import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { lazy, Suspense } from 'react'
import { profile } from '../data/portfolio'
import { useScrollTo } from '../lib/useScrollTo'
import { Counter } from './ui/Counter'

const Hero3D = lazy(() =>
  import('./Hero3D').then((module) => ({ default: module.Hero3D })),
)
import { Magnetic } from './ui/Magnetic'
import { EASE } from './ui/Reveal'
import { Typewriter } from './ui/Typewriter'
import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
  Sparkles,
} from './Icons'

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
}

const socials = [
  { label: 'GitHub', href: profile.github, Icon: Github },
  { label: 'LinkedIn', href: profile.linkedin, Icon: Linkedin },
  { label: 'Email', href: `mailto:${profile.email}`, Icon: Mail },
]

export function Hero() {
  const scrollTo = useScrollTo()

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-28 pt-32 md:pt-36"
    >
      <Suspense fallback={null}>
        <Hero3D />
      </Suspense>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-16 px-5 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs text-slate-300 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {profile.availability}
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-7 whitespace-nowrap font-math text-[clamp(2.1rem,5.5vw,3.9rem)] font-normal leading-[1.1] tracking-[-0.01em] text-white"
          >
            <span className="sr-only">Allabakash Arbaz</span>
            <span aria-hidden>
              {profile.nameMath.first} <span className="text-gradient">{profile.nameMath.last}</span>
            </span>
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-5 flex items-center gap-2 font-mono text-sm text-mist"
          >
            <span className="text-aurora">$</span>
            <Typewriter words={profile.roles} />
          </motion.div>

          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-300/90 md:text-base"
          >
            Engineer at the intersection of{' '}
            <span className="font-medium text-white">Generative AI</span> and product — building
            LLM agents, RAG pipelines and full-stack AI platforms that leave the demo and reach
            real users.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href="#projects"
                onClick={(event) => {
                  event.preventDefault()
                  scrollTo('projects')
                }}
                className="btn btn-primary"
              >
                Explore my work
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault()
                  scrollTo('contact')
                }}
                className="btn btn-ghost"
              >
                Let's talk
                <Send className="h-4 w-4" />
              </a>
            </Magnetic>

            <div className="ml-1 flex flex-wrap items-center gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-iris/40 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
              <a
                href="/Allabakash_Arbaz_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 text-[12px] font-medium text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/40 hover:text-white"
              >
                Résumé
                <Download className="h-3.5 w-3.5 text-cyan-300/80 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </div>
          </motion.div>

          <motion.div variants={item} className="mt-12 grid max-w-md grid-cols-2 gap-x-6 gap-y-7">
            {profile.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-semibold tracking-tight text-white md:text-[1.75rem]">
                  <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </p>
                <p className="mt-1.5 text-xs leading-snug text-mist">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <HeroAvatar />
      </div>

      <motion.a
        href="#about"
        onClick={(event) => {
          event.preventDefault()
          scrollTo('about')
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7, duration: 1 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[9px] uppercase tracking-[0.35em] text-slate-500 transition-colors hover:text-slate-300 md:flex"
      >
        <span className="flex h-9 w-[22px] items-start justify-center rounded-full border border-white/15 p-1.5">
          <motion.span
            animate={{ y: [0, 8, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1 rounded-full bg-cyan-300"
          />
        </span>
        scroll
      </motion.a>
    </section>
  )
}

function FloatChip({
  label,
  dot,
  className,
  delay,
}: {
  label: string
  dot: string
  className: string
  delay: number
}) {
  return (
    <div
      className={`animate-float absolute z-20 flex items-center gap-2 rounded-full border border-white/15 bg-[#0a0d1c]/90 px-3 py-1.5 text-[11px] font-medium text-slate-100 shadow-[0_14px_34px_-14px_rgba(0,0,0,0.9)] backdrop-blur-md ${className}`}
      style={{ animationDelay: `-${delay}s` }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: dot, boxShadow: `0 0 10px ${dot}` }}
      />
      {label}
    </div>
  )
}

function HeroAvatar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1, delay: 0.35, ease: EASE }}
      className="relative mx-auto mt-2 w-full max-w-[320px] sm:max-w-[370px] lg:mt-0 lg:max-w-[400px]"
    >
      <div
        className="absolute -inset-12 -z-10 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            'conic-gradient(from 140deg, rgba(255,255,255,0.14), rgba(103,232,249,0.16), rgba(255,255,255,0.1), rgba(192,132,252,0.12), rgba(255,255,255,0.14))',
        }}
      />

      <div className="animate-float-slow relative">
        <div className="card-sheen relative rounded-[2rem] border border-white/10 bg-[#080a10]/70 p-2.5 shadow-[0_50px_120px_-40px_rgba(0,0,0,0.95)] backdrop-blur-xl">
          <div className="relative overflow-hidden rounded-[1.6rem]">
            <img
              src="/avatar.jpg"
              alt="Bitmoji illustration of Allabakash Arbaz"
              className="aspect-[4/5] w-full object-cover"
              style={{ objectPosition: 'center 38%' }}
              draggable={false}
            />
            <div
              className="absolute inset-x-0 bottom-0 h-32"
              style={{
                background:
                  'linear-gradient(to top, rgba(3,4,8,0.95), rgba(3,4,8,0.45) 55%, transparent)',
              }}
            />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
              <div>
                <p className="font-math text-[16px] text-white">
                  <span className="sr-only">Allabakash Arbaz</span>
                  <span aria-hidden>
                    {profile.nameMath.first} {profile.nameMath.last}
                  </span>
                </p>
                <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.22em] text-cyan-200/80">
                  GenAI · Agents · RAG
                </p>
              </div>
              <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-emerald-300">
                <span className="h-1 w-1 rounded-full bg-emerald-300" />
                Open
              </span>
            </div>
          </div>
        </div>

        <FloatChip label="Python" dot="#facc15" className="-left-4 top-14 sm:-left-7" delay={0} />
        <FloatChip
          label="LangChain"
          dot="#22d3ee"
          className="-right-3 top-28 sm:-right-6"
          delay={2.2}
        />
        <FloatChip
          label="FastAPI"
          dot="#34d399"
          className="-left-5 bottom-44 sm:-left-9"
          delay={1.1}
        />
        <FloatChip
          label="React"
          dot="#818cf8"
          className="-right-2 bottom-32 sm:-right-5"
          delay={3.1}
        />

        <div className="glass absolute -bottom-10 left-1/2 z-20 flex w-max -translate-x-1/2 items-center gap-3 rounded-2xl px-4 py-2.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)]">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-white/[0.06] text-cyan-300">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[9px] uppercase tracking-[0.22em] text-mist">Currently building</p>
            <p className="text-[12px] font-medium text-white">
              AI Career Copilot <span className="text-emerald-300">· live</span>
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
