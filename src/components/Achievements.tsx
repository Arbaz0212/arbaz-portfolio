import { certifications } from '../data/portfolio'
import { ArrowUpRight, Award, Sparkles, Trophy, Zap } from './Icons'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

type Highlight = {
  glyph: string
  icon: typeof Trophy
  badge: string
  title: string
  description: string
  gradient: string
}

const highlights: Highlight[] = [
  {
    glyph: '\u265E',
    icon: Trophy,
    badge: 'Gold medalist',
    title: 'College chess champion',
    description:
      'Won gold at the college chess championship and finished Top 25 at the 2025 university-level tournament. Strategy, patience and thinking three moves ahead — the same instincts I bring to system design.',
    gradient: 'linear-gradient(135deg, #fbbf24, #f97316)',
  },
  {
    glyph: '\u2726',
    icon: Zap,
    badge: 'Hackathon recognition',
    title: 'NeuroSprings Hackathon',
    description:
      'Recognized for innovation in agentic AI — an offline, emotion-aware, multi-tool agent built to reason and act without the cloud.',
    gradient: 'linear-gradient(135deg, #818cf8, #e879f9)',
  },
]

export function Achievements() {
  return (
    <section
      id="achievements"
      className="relative mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32"
    >
      <SectionHeading
        kicker="05 — Beyond the code"
        title={
          <>
            Strategy, discipline & <span className="text-gradient">the occasional trophy.</span>
          </>
        }
        description="The habits behind the builds — competitive chess, hackathon pressure, and continuous learning."
      />

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {highlights.map((highlight, index) => {
          const Icon = highlight.icon
          return (
            <Reveal key={highlight.title} delay={index * 0.08}>
              <div className="card-sheen relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-7 transition-colors duration-300 hover:border-white/[0.16] sm:p-8">
                <span className="pointer-events-none absolute -bottom-10 -right-1 select-none font-display text-[10rem] leading-none text-white/[0.035]">
                  {highlight.glyph}
                </span>

                <div className="flex items-center justify-between gap-3">
                  <span
                    className="grid h-11 w-11 place-items-center rounded-2xl text-white"
                    style={{
                      backgroundImage: highlight.gradient,
                      boxShadow:
                        'inset 0 1px 0 rgba(255,255,255,0.35), 0 12px 28px -12px rgba(99,102,241,0.7)',
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-300">
                    {highlight.badge}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-semibold text-white">
                  {highlight.title}
                </h3>
                <p className="mt-2.5 max-w-md text-sm leading-relaxed text-slate-300/85">
                  {highlight.description}
                </p>
              </div>
            </Reveal>
          )
        })}
      </div>

      <div className="mt-16">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-mist">
                <span className="h-px w-8 bg-linear-to-r from-iris/70 to-transparent" />
                Certifications
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Click any credential to open the certificate.
              </p>
            </div>
            <span className="font-mono text-[10px] text-slate-500">
              {String(certifications.length).padStart(2, '0')} credentials · PDF
            </span>
          </div>
        </Reveal>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <Reveal key={cert.name} delay={index * 0.05}>
              <a
                href={cert.file}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${cert.name} certificate from ${cert.issuer} (opens PDF)`}
                className="group flex h-full flex-col rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/30 hover:bg-white/[0.045] focus-visible:border-cyan-300/50"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-iris/80 transition-colors duration-300 group-hover:text-cyan-300">
                    <Award className="h-5 w-5" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-200" />
                </div>
                <p className="mt-4 text-[13px] font-medium leading-snug text-slate-100">
                  {cert.name}
                </p>
                <p className="mt-1 flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.2em] text-slate-500">
                  <Sparkles className="h-2.5 w-2.5" />
                  {cert.issuer}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500 transition-colors duration-300 group-hover:text-cyan-200">
                  View certificate
                  <ArrowUpRight className="h-2.5 w-2.5" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
