import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useEffect, useState } from 'react'
import type { MouseEvent } from 'react'
import { navLinks, profile } from '../data/portfolio'
import { useLenis } from './SmoothScroll'
import { ArrowUpRight, Close, Download, Github, Linkedin, Mail, Menu } from './Icons'
import { Magnetic } from './ui/Magnetic'
import { Monogram } from './ui/Monogram'
import { EASE } from './ui/Reveal'

const socials = [
  { label: 'GitHub', href: profile.github, Icon: Github },
  { label: 'LinkedIn', href: profile.linkedin, Icon: Linkedin },
  { label: 'Email', href: `mailto:${profile.email}`, Icon: Mail },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()
  const lenis = useLenis()

  useMotionValueEvent(scrollY, 'change', (latest) => setScrolled(latest > 24))

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((element): element is HTMLElement => Boolean(element))

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-42% 0px -52% 0px' },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) lenis?.stop()
    else lenis?.start()
    return () => {
      document.body.style.overflow = ''
    }
  }, [open, lenis])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  function go(id: string) {
    return (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault()
      const element = document.getElementById(id)
      if (!element) return
      setOpen(false)
      if (lenis) {
        lenis.start()
        lenis.scrollTo(element, { duration: 1.4, offset: -8 })
      } else {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  function goHome(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault()
    setOpen(false)
    if (lenis) {
      lenis.start()
      lenis.scrollTo(0, { duration: 1.3 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[90]">
        <div className="px-4 sm:px-6">
          <nav
            className={`mx-auto mt-3 flex max-w-5xl items-center justify-between gap-3 rounded-2xl px-4 py-2.5 transition-all duration-500 ${
              scrolled || open
                ? 'border border-white/10 bg-ink/70 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-2xl'
                : 'border border-transparent'
            }`}
          >
            <a href="#top" onClick={goHome} className="group flex items-center gap-2.5">
              <Monogram className="h-9 w-9 transition-transform duration-500 group-hover:rotate-6" />
              <span className="hidden font-name text-[15px] font-semibold tracking-tight text-white sm:block">
                Arbaz<span className="text-aurora">.dev</span>
              </span>
            </a>

            <div className="hidden items-center gap-0.5 rounded-full border border-white/[0.06] bg-white/[0.03] p-1 md:flex">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={go(link.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-[13px] transition-colors duration-300 ${
                    active === link.id ? 'text-white' : 'text-mist hover:text-white'
                  }`}
                >
                  {active === link.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.08]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Magnetic>
                <a href="#contact" onClick={go('contact')} className="btn btn-primary btn-sm">
                  Hire me
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </Magnetic>

              <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-200 transition-colors hover:border-white/25 md:hidden"
              >
                {open ? <Close className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="fixed inset-0 z-[85] flex flex-col justify-center bg-[#04050c]/95 px-8 pb-16 pt-24 backdrop-blur-2xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
              }}
              className="flex flex-col"
            >
              {navLinks.map((link) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={go(link.id)}
                  variants={{
                    hidden: { opacity: 0, y: 22 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
                  }}
                  className="flex items-center justify-between border-b border-white/[0.06] py-4 font-display text-2xl font-medium text-slate-200 transition-colors hover:text-white"
                >
                  {link.label}
                  <ArrowUpRight className="h-5 w-5 text-slate-500" />
                </motion.a>
              ))}
            </motion.div>

            <div className="mt-10 flex items-center gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-iris/50 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            <a
              href="/Allabakash_Arbaz_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost btn-sm mt-6 w-max"
            >
              Download résumé
              <Download className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
