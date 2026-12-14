import { profile } from '../data/portfolio'
import { useLenis } from './SmoothScroll'
import { ChevronUp, Github, Linkedin, Mail } from './Icons'
import { Monogram } from './ui/Monogram'

const socials = [
  { label: 'GitHub', href: profile.github, Icon: Github },
  { label: 'LinkedIn', href: profile.linkedin, Icon: Linkedin },
  { label: 'Email', href: `mailto:${profile.email}`, Icon: Mail },
]

export function Footer() {
  const lenis = useLenis()

  function toTop() {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.3 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <footer className="relative border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-center gap-3">
          <Monogram className="h-10 w-10" />
          <div>
            <p className="font-math text-sm text-white">
              <span className="sr-only">Allabakash Arbaz</span>
              <span aria-hidden>
                {profile.nameMath.first} {profile.nameMath.last}
              </span>
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500">
              Generative AI · Agents · Full-stack
            </p>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-[10px] text-slate-500 transition-colors hover:text-cyan-200"
            >
              <Github className="h-3 w-3" />
              github.com/Arbaz0212
            </a>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {socials.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              aria-label={label}
              className="grid h-9 w-9 place-items-center rounded-full border border-white/[0.08] bg-white/[0.02] text-slate-400 transition-colors hover:border-iris/40 hover:text-white"
            >
              <Icon className="h-3.5 w-3.5" />
            </a>
          ))}
          <button
            type="button"
            onClick={toTop}
            className="ml-2 flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400 transition-colors hover:border-iris/40 hover:text-white"
          >
            <ChevronUp className="h-3 w-3" />
            Top
          </button>
        </div>
      </div>

      <div className="border-t border-white/[0.04] py-5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 text-center text-[11px] text-slate-500 sm:flex-row sm:text-left md:px-8">
          <p>© 2026 Allabakash Arbaz. All rights reserved.</p>
          <p>Crafted with React, Three.js & Framer Motion.</p>
        </div>
      </div>
    </footer>
  )
}
