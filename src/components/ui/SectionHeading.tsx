import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type SectionHeadingProps = {
  kicker: string
  title: ReactNode
  description?: ReactNode
  center?: boolean
}

export function SectionHeading({ kicker, title, description, center = false }: SectionHeadingProps) {
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : ''}>
      <Reveal>
        <p
          className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-aurora/80 ${
            center ? 'justify-center' : ''
          }`}
        >
          <span className="h-px w-8 bg-linear-to-r from-aurora/80 to-transparent" />
          {kicker}
          {center && <span className="h-px w-8 bg-linear-to-l from-aurora/80 to-transparent" />}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-white md:text-4xl lg:text-[2.7rem]">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p
            className={`mt-4 max-w-xl text-[15px] leading-relaxed text-mist ${
              center ? 'mx-auto' : ''
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}
