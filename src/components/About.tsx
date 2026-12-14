import { profile } from '../data/portfolio'
import { GraduationCap, MapPin, Sparkles, Zap } from './Icons'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

const factIcons = [MapPin, GraduationCap, Sparkles, Zap]

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <div className="grid items-start gap-14 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
        <div>
          <SectionHeading
            kicker="01 — About"
            title={
              <>
                Turning hard AI problems into products people{' '}
                <span className="text-gradient">actually use.</span>
              </>
            }
          />

          <div className="mt-6 space-y-5">
            {profile.summary.map((paragraph, index) => (
              <Reveal key={index} delay={0.1 + index * 0.08}>
                <p className="text-[15px] leading-relaxed text-slate-300/85">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {profile.facts.map((fact, index) => {
              const Icon = factIcons[index]
              return (
                <Reveal key={fact.label} delay={0.15 + index * 0.06}>
                  <div className="flex items-center gap-3.5 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-3.5 transition-colors duration-300 hover:border-white/[0.14]">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/[0.05] text-cyan-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-slate-500">
                        {fact.label}
                      </p>
                      <p className="mt-0.5 text-[13px] font-medium text-slate-200">{fact.value}</p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>

        <Reveal delay={0.2} className="lg:sticky lg:top-28">
          <div className="card-sheen relative overflow-hidden rounded-3xl border border-white/10 bg-[#070a16]/80 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
              </div>
              <span className="font-mono text-[10px] text-slate-500">arbaz@genai — zsh</span>
              <Sparkles className="h-3.5 w-3.5 text-cyan-300/70" />
            </div>

            <div className="space-y-2.5 px-5 py-6 font-mono text-[12.5px] leading-relaxed">
              <p>
                <span className="text-emerald-300">➜</span>{' '}
                <span className="text-cyan-300">~</span>{' '}
                <span className="text-white">whoami</span>
              </p>
              <p className="text-slate-300">Allabakash Arbaz — Generative AI engineer</p>

              <p className="pt-2">
                <span className="text-emerald-300">➜</span>{' '}
                <span className="text-cyan-300">~</span>{' '}
                <span className="text-white">cat focus.txt</span>
              </p>
              <p className="text-slate-300">
                llm-agents · rag-pipelines · fastapi · vector-search
              </p>

              <p className="pt-2">
                <span className="text-emerald-300">➜</span>{' '}
                <span className="text-cyan-300">~</span>{' '}
                <span className="text-white">status --now</span>
              </p>
              <p className="text-slate-300">
                building <span className="text-violet-300">→</span> AI Career Copilot{' '}
                <span className="text-emerald-300">(live)</span>
              </p>
              <p className="text-slate-300">
                open_to <span className="text-violet-300">→</span>{' '}
                <span className="text-white">full-time GenAI roles</span>
              </p>

              <p className="pt-2">
                <span className="text-emerald-300">➜</span>{' '}
                <span className="text-cyan-300">~</span> <span className="caret text-white">▌</span>
              </p>
            </div>

            <div className="border-t border-white/[0.06] px-5 py-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-slate-500">
                Currently exploring
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {['MCP servers', 'Multi-agent systems', 'LLM evaluation', 'Guardrails'].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-slate-300"
                    >
                      {item}
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
