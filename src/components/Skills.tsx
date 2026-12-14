import { skillGroups } from '../data/portfolio'
import type { SkillGroup } from '../data/portfolio'
import { Cloud, Code, Database, Layers, Server, Shield, Sparkles } from './Icons'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'
import { SpotlightCard } from './ui/SpotlightCard'

const iconMap = {
  agents: Sparkles,
  rag: Database,
  backend: Server,
  cloud: Cloud,
  code: Code,
  mobile: Layers,
  shield: Shield,
}

function SkillCard({ group, wide = false }: { group: SkillGroup; wide?: boolean }) {
  const Icon = iconMap[group.icon]

  return (
    <SpotlightCard className="h-full rounded-3xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/20">
      <div className={wide ? 'flex flex-col gap-5 md:flex-row md:items-center' : ''}>
        <div className={wide ? 'md:w-1/3' : ''}>
          <div
            className="grid h-11 w-11 place-items-center rounded-2xl text-white"
            style={{
              backgroundImage: group.gradient,
              boxShadow:
                'inset 0 1px 0 rgba(255,255,255,0.35), 0 12px 28px -12px rgba(99,102,241,0.7)',
            }}
          >
            <Icon className="h-5 w-5" />
          </div>
          <h3 className="mt-5 font-display text-[17px] font-semibold text-white">{group.title}</h3>
          <p className="mt-1.5 text-[13px] leading-relaxed text-mist">{group.tagline}</p>
        </div>

        <div className={`mt-5 flex flex-wrap gap-1.5 ${wide ? 'md:mt-0 md:flex-1' : ''}`}>
          {group.chips.map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors duration-300 hover:border-iris/30 hover:text-white"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
    </SpotlightCard>
  )
}

export function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          kicker="02 — Arsenal"
          title={
            <>
              Tools I use to <span className="text-gradient">ship intelligence.</span>
            </>
          }
        />
        <Reveal delay={0.2}>
          <p className="max-w-sm text-sm leading-relaxed text-mist lg:text-right">
            Deep in the AI stack, comfortable across the backend, and opinionated about the
            details that make systems reliable in production.
          </p>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => (
          <Reveal
            key={group.title}
            delay={index * 0.05}
            className={group.wide ? 'md:col-span-2 lg:col-span-3' : 'h-full'}
          >
            <SkillCard group={group} wide={group.wide} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
