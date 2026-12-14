import { timeline } from '../data/portfolio'
import { GraduationCap, Zap } from './Icons'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Experience() {
  return (
    <section
      id="experience"
      className="relative border-t border-white/[0.04] py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-6xl gap-14 px-5 md:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            kicker="03 — Journey"
            title={
              <>
                Experience & <span className="text-gradient">education.</span>
              </>
            }
            description="A corporate virtual program, a government-grade build, and a degree that taught me how to learn fast."
          />

          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap gap-2">
              {["B.E. ECE '26", 'CGPA 7.6 / 10', 'Gold · Chess'].map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-300"
                >
                  {badge}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="relative">
          <div className="absolute bottom-2 left-[7px] top-2 w-px bg-linear-to-b from-cyan-400/50 via-indigo-400/30 to-transparent" />

          <div className="space-y-5">
            {timeline.map((entry, index) => {
              const isExperience = entry.kind === 'experience'
              const Icon = isExperience ? Zap : GraduationCap

              return (
                <Reveal key={entry.title} delay={index * 0.06}>
                  <div className="relative pl-9">
                    <span className="absolute left-0 top-3 grid h-[15px] w-[15px] place-items-center rounded-full border border-white/20 bg-ink">
                      <span
                        className={`h-[7px] w-[7px] rounded-full ${
                          isExperience
                            ? 'bg-aurora shadow-[0_0_10px_2px_rgba(34,211,238,0.6)]'
                            : 'bg-indigo-300/80'
                        }`}
                      />
                    </span>

                    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition-colors duration-300 hover:border-white/[0.16] sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] ${
                            isExperience
                              ? 'border-cyan-400/25 bg-cyan-400/[0.07] text-cyan-200'
                              : 'border-white/10 bg-white/[0.03] text-slate-400'
                          }`}
                        >
                          <Icon className="h-3 w-3" />
                          {entry.period}
                        </span>
                        {entry.meta && (
                          <span className="font-mono text-[10px] text-slate-500">{entry.meta}</span>
                        )}
                      </div>

                      <h3 className="mt-3 font-display text-[16px] font-semibold leading-snug text-white">
                        {entry.title}
                      </h3>
                      <p className="mt-1 text-[13px] text-iris/90">{entry.org}</p>

                      {entry.points && (
                        <ul className="mt-3.5 space-y-2">
                          {entry.points.map((point) => (
                            <li
                              key={point}
                              className="flex gap-2.5 text-[13px] leading-relaxed text-slate-300/85"
                            >
                              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-linear-to-r from-cyan-300 to-indigo-400" />
                              {point}
                            </li>
                          ))}
                        </ul>
                      )}

                      {entry.chips && entry.chips.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {entry.chips.map((chip) => (
                            <span
                              key={chip}
                              className="rounded-full border border-white/[0.07] bg-white/[0.02] px-2.5 py-0.5 font-mono text-[10px] text-slate-400"
                            >
                              {chip}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
