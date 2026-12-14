import { profile } from '../data/portfolio'
import { projects } from '../data/portfolio'
import type { Project } from '../data/portfolio'
import { ArrowUpRight, Github, Lock, Sparkles } from './Icons'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'
import { TiltCard } from './ui/TiltCard'

export function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          kicker="04 — Selected work"
          title={
            <>
              Projects with <span className="text-gradient">real-world gravity.</span>
            </>
          }
        />
        <Reveal delay={0.2}>
          <p className="max-w-sm text-sm leading-relaxed text-mist lg:text-right">
            A government monitoring system, a live AI SaaS, and an agentic RAG pipeline — each
            taken from architecture to deployment.
          </p>
        </Reveal>
      </div>

      <div className="mt-12 space-y-6">
        {projects.map((project, index) => (
          <ProjectCaseStudy key={project.id} project={project} reversed={index % 2 === 1} />
        ))}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-10 flex justify-center">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost"
          >
            <Github className="h-4 w-4" />
            More experiments on GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </Reveal>
    </section>
  )
}

function ProjectCaseStudy({ project, reversed }: { project: Project; reversed: boolean }) {
  return (
    <Reveal>
      <article className="card-sheen group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.02] p-4 sm:p-7 lg:p-9">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-25"
          style={{
            background:
              project.visual === 'copilot'
                ? 'rgba(168,85,247,0.5)'
                : project.visual === 'agent'
                  ? 'rgba(52,211,153,0.4)'
                  : 'rgba(34,211,238,0.45)',
          }}
        />

        <div className="relative grid items-center gap-9 lg:grid-cols-2 lg:gap-12">
          <div className={reversed ? 'lg:order-2' : ''}>
            <TiltCard>
              <ProjectVisual project={project} />
            </TiltCard>
          </div>

          <div className={reversed ? 'lg:order-1' : ''}>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-mist">
                <span className="text-gradient text-xs font-semibold tracking-normal">
                  {project.index}
                </span>
                <span className="h-px w-6 bg-white/15" />
                {project.tag}
              </div>
              <span className="font-mono text-[10px] text-slate-500">{project.year}</span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-white md:text-[1.8rem]">
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-iris/90">{project.subtitle}</p>

            <p className="mt-4 text-[14px] leading-relaxed text-slate-300/85">
              {project.description}
            </p>

            <ul className="mt-5 space-y-2.5">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex gap-2.5 text-[13px] leading-relaxed text-slate-300/85"
                >
                  <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-linear-to-r from-cyan-300 to-indigo-400" />
                  {highlight}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  Visit live platform
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.badge && (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-[11px] text-slate-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                  {project.badge}
                </span>
              )}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

function ProjectVisual({ project }: { project: Project }) {
  if (project.visual === 'kavach') return <KavachVisual />
  if (project.visual === 'copilot') return <CopilotVisual />
  return <AgentVisual />
}

const pinTones = {
  cyan: {
    dot: '#22d3ee',
    ring: 'bg-cyan-400/25',
  },
  emerald: {
    dot: '#34d399',
    ring: 'bg-emerald-400/25',
  },
  amber: {
    dot: '#fbbf24',
    ring: 'bg-amber-400/25',
  },
}

function Pin({
  className,
  tone,
  label,
}: {
  className: string
  tone: keyof typeof pinTones
  label: string
}) {
  const colors = pinTones[tone]

  return (
    <div className={`absolute -translate-x-1/2 -translate-y-1/2 ${className}`}>
      <span
        className={`absolute -inset-2.5 animate-ping rounded-full ${colors.ring}`}
        style={{ animationDuration: '2.6s' }}
      />
      <span
        className="relative block h-2.5 w-2.5 rounded-full border border-white/50"
        style={{
          backgroundColor: colors.dot,
          boxShadow: `0 0 12px 2px ${colors.dot}66`,
        }}
      />
      <span className="absolute left-4 top-1/2 -translate-y-1/2 whitespace-nowrap rounded border border-white/10 bg-[#050d16]/90 px-1.5 py-0.5 font-mono text-[7.5px] uppercase tracking-wider text-slate-300">
        {label}
      </span>
    </div>
  )
}

function KavachVisual() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#050d16] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-400/80" />
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400/80" />
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 font-mono text-[9px] uppercase tracking-[0.22em] text-slate-400">
            Kavach · Command
          </span>
        </div>
        <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.18em] text-emerald-300">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          Live
        </span>
      </div>

      <div
        className="relative mt-4 overflow-hidden rounded-xl border border-white/[0.06]"
        style={{
          background:
            'radial-gradient(circle at 60% 25%, rgba(34,211,238,0.09), transparent 55%), #060e18',
        }}
      >
        <div
          className="relative h-44 sm:h-52"
          style={{
            backgroundImage: 'radial-gradient(rgba(148,163,184,0.16) 1px, transparent 1px)',
            backgroundSize: '16px 16px',
          }}
        >
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M18 68 C 34 44, 52 62, 64 34 S 84 24, 88 18"
              stroke="rgba(34,211,238,0.35)"
              strokeWidth="0.5"
              strokeDasharray="1.6 1.6"
            />
          </svg>

          <Pin className="left-[16%] top-[62%]" tone="cyan" label="Booth 112" />
          <Pin className="left-[52%] top-[40%]" tone="emerald" label="Booth 214" />
          <Pin className="left-[82%] top-[20%]" tone="amber" label="Alert" />

          <div className="absolute left-3 top-3 rounded-lg border border-white/[0.08] bg-[#061018]/85 px-3 py-2 backdrop-blur">
            <p className="font-mono text-[7.5px] uppercase tracking-[0.18em] text-slate-500">
              Personnel on duty
            </p>
            <p className="mt-0.5 font-display text-sm font-semibold text-white">
              1,842 <span className="text-[9px] font-normal text-slate-500">/ 2,148</span>
            </p>
            <div className="mt-1.5 h-[3px] w-24 overflow-hidden rounded-full bg-white/[0.08]">
              <div className="h-full w-[86%] rounded-full bg-linear-to-r from-cyan-400 to-emerald-400" />
            </div>
          </div>

          <div className="absolute bottom-3 right-3 rounded-lg border border-white/[0.08] bg-[#061018]/85 px-2.5 py-1.5 font-mono text-[8px] text-slate-400 backdrop-blur">
            Booths covered <span className="text-white">312 / 312</span>
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          { label: 'Personnel', value: '1,842' },
          { label: 'Booths', value: '312' },
          { label: 'Open alerts', value: '06' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2"
          >
            <p className="font-mono text-[7.5px] uppercase tracking-[0.16em] text-slate-500">
              {stat.label}
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-white">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

const matches = [
  { role: 'AI Engineer', tag: 'LangChain · FastAPI', initials: 'AI', pct: 94 },
  { role: 'Backend Engineer', tag: 'Python · PostgreSQL', initials: 'BE', pct: 88 },
  { role: 'ML Engineer', tag: 'PyTorch · RAG', initials: 'ML', pct: 81 },
]

function CopilotVisual() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a0918]">
      <div className="flex items-center gap-2 border-b border-white/[0.07] bg-white/[0.02] px-4 py-2.5">
        <span className="h-1.5 w-1.5 rounded-full bg-rose-400/80" />
        <span className="h-1.5 w-1.5 rounded-full bg-amber-400/80" />
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
        <div className="mx-auto flex items-center gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.04] px-3 py-1 font-mono text-[8.5px] text-slate-400">
          <Lock className="h-2.5 w-2.5 text-emerald-400/80" />
          ai-career-copilot-alpha.vercel.app
        </div>
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-medium text-white">Top semantic matches</p>
          <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-slate-500">
            500+ profiles · ChromaDB
          </span>
        </div>

        <div className="mt-3 space-y-2">
          {matches.map((match) => (
            <div
              key={match.role}
              className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2.5 transition-colors hover:border-white/15"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-6 w-6 place-items-center rounded-md bg-white/[0.06] font-mono text-[7.5px] font-semibold text-slate-300">
                    {match.initials}
                  </span>
                  <div>
                    <p className="text-[10px] font-medium text-white">{match.role}</p>
                    <p className="font-mono text-[7.5px] text-slate-500">{match.tag}</p>
                  </div>
                </div>
                <span className="font-mono text-[10px] text-violet-300">{match.pct}%</span>
              </div>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${match.pct}%`,
                    backgroundImage: 'linear-gradient(90deg, #818cf8, #c084fc)',
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3.5 flex items-center justify-between border-t border-white/[0.05] pt-2.5">
          <span className="flex items-center gap-1.5 font-mono text-[8px] text-slate-500">
            <Lock className="h-2.5 w-2.5 text-emerald-400/70" />
            OTP · OAuth · JWT
          </span>
          <span className="rounded border border-white/[0.07] bg-white/[0.03] px-1.5 py-0.5 font-mono text-[7.5px] text-slate-400">
            Razorpay
          </span>
          <span className="font-mono text-[8px] text-slate-500">avg 42 ms</span>
        </div>
      </div>
    </div>
  )
}

function AgentVisual() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#06100e]">
      <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span
            className="grid h-7 w-7 place-items-center rounded-lg text-emerald-950"
            style={{ backgroundImage: 'linear-gradient(135deg, #6ee7b7, #22d3ee)' }}
          >
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="text-[10px] font-medium text-white">GenAI Support Agent</p>
            <p className="font-mono text-[7.5px] text-slate-500">FAISS · Ollama · offline-ready</p>
          </div>
        </div>
        <span className="flex items-center gap-1 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 font-mono text-[7.5px] uppercase tracking-widest text-emerald-300">
          <span className="h-1 w-1 rounded-full bg-emerald-400" />
          Online
        </span>
      </div>

      <div className="space-y-3 p-4">
        <div className="flex justify-end">
          <div className="max-w-[85%] rounded-2xl rounded-br-sm border border-white/[0.08] bg-white/[0.05] px-3 py-2 text-[10.5px] leading-relaxed text-slate-200">
            My payment failed twice, but the amount was deducted…
          </div>
        </div>

        <div className="flex items-start gap-2">
          <span
            className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg text-emerald-950"
            style={{ backgroundImage: 'linear-gradient(135deg, #6ee7b7, #22d3ee)' }}
          >
            <Sparkles className="h-3 w-3" />
          </span>
          <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-emerald-300/10 bg-emerald-400/[0.07] px-3 py-2 text-[10.5px] leading-relaxed text-slate-200">
            I checked both transactions — they're pending and will auto-reverse within 24 hours.
            Case <span className="font-mono text-emerald-300">#SUP-4821</span>.
          </div>
        </div>

        <div className="flex items-center gap-1.5 pl-8 font-mono text-[8px] uppercase tracking-[0.14em] text-slate-500">
          <span className="h-1 w-1 rounded-full bg-emerald-400" />
          grounded in 3 docs · FAISS
        </div>

        <div className="flex flex-wrap justify-end gap-1.5 pt-1">
          {['Refund status', 'Talk to human'].map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[8.5px] text-slate-300"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.05] px-4 py-2 font-mono text-[8px] text-slate-500">
        <span>guardrails · tool-calling agent</span>
        <span className="flex items-center gap-1">
          <Lock className="h-2.5 w-2.5" /> prompt-controlled
        </span>
      </div>
    </div>
  )
}
