import { marqueeItems } from '../data/portfolio'

export function TechMarquee() {
  const items = [...marqueeItems, ...marqueeItems]

  return (
    <section
      aria-label="Technologies I work with"
      className="relative border-y border-white/[0.06] bg-white/[0.015] py-5"
    >
      <div className="marquee-mask marquee-pause overflow-hidden">
        <div className="animate-marquee flex w-max items-center">
          {items.map((item, index) => (
            <div key={`${item}-${index}`} className="flex items-center">
              <span className="whitespace-nowrap px-7 font-mono text-[11px] uppercase tracking-[0.3em] text-slate-400">
                {item}
              </span>
              <span className="text-cyan-300/50">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
