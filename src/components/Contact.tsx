import type { ComponentType } from 'react'
import { profile } from '../data/portfolio'
import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from './Icons'
import { Magnetic } from './ui/Magnetic'
import { Reveal } from './ui/Reveal'

type IconProps = { className?: string }
type Channel = {
  label: string
  value: string
  href: string
  Icon: ComponentType<IconProps>
}

const telHref = `tel:${profile.phone.replace(/[^+\d]/g, '')}`

const channels: Channel[] = [
  {
    label: 'Call or WhatsApp',
    value: profile.phone,
    href: telHref,
    Icon: Phone,
  },
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: Mail,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/allabakasharbaz',
    href: profile.linkedin,
    Icon: Linkedin,
  },
  {
    label: 'GitHub',
    value: 'github.com/Arbaz0212',
    href: profile.github,
    Icon: Github,
  },
  {
    label: 'Résumé',
    value: 'One-page PDF · updated 2026',
    href: '/Allabakash_Arbaz_Resume.pdf',
    Icon: Download,
  },
]

export function Contact() {
  return (
    <section id="contact" className="relative px-5 pb-24 pt-20 md:px-8 md:pb-32 md:pt-24">
      <Reveal>
        <div
          className="card-sheen relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] border border-white/10 px-6 py-14 sm:px-10 md:py-16 lg:px-14"
          style={{
            background:
              'radial-gradient(130% 150% at 12% 0%, rgba(103,232,249,0.09), rgba(7,9,16,0.82) 44%, rgba(3,4,9,0.94))',
          }}
        >
          <div
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-[120px]"
            style={{ background: 'rgba(34,211,238,0.3)' }}
          />
          <div
            className="pointer-events-none absolute -bottom-28 -right-24 h-80 w-80 rounded-full opacity-25 blur-[120px]"
            style={{ background: 'rgba(192,132,252,0.32)' }}
          />

          <div className="relative grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-slate-500">
                06 — Contact
              </p>

              <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-4xl md:text-[2.65rem]">
                Hiring? <span className="text-gradient">I'm looking for the right team.</span>
              </h2>

              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-slate-300/90">
                I'm actively looking for a job — a full-time{' '}
                <span className="font-medium text-white">GenAI / AI engineering role</span> where I
                can own LLM agents, RAG pipelines and the APIs behind them. If you're hiring, my
                inbox and phone are open.
              </p>

              <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-3.5 py-1.5 text-[11px] font-medium text-emerald-200">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Open to full-time roles · available immediately
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <a href={`mailto:${profile.email}`} className="btn btn-primary px-7">
                    <Mail className="h-4 w-4" />
                    Email me
                  </a>
                </Magnetic>
                <Magnetic>
                  <a href={telHref} className="btn btn-ghost px-6">
                    <Phone className="h-4 w-4" />
                    {profile.phone}
                  </a>
                </Magnetic>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3 w-3 text-cyan-300/70" />
                  {profile.location} · IST
                </span>
                <span>Replies within 24 hours</span>
              </div>
            </div>

            <div className="grid gap-3">
              {channels.map(({ label, value, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/30 hover:bg-white/[0.055]"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition-colors duration-300 group-hover:text-white">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[9px] font-medium uppercase tracking-[0.2em] text-slate-500">
                      {label}
                    </span>
                    <span className="mt-0.5 block truncate text-[13px] text-slate-100">
                      {value}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-200" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
