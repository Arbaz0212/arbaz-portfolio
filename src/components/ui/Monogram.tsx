type MonogramProps = {
  className?: string
}

export function Monogram({ className = 'h-9 w-9' }: MonogramProps) {
  return (
    <span
      className={`relative grid shrink-0 place-items-center overflow-hidden rounded-xl shadow-[0_6px_24px_-6px_rgba(129,140,248,0.7)] ${className}`}
      style={{ backgroundImage: 'linear-gradient(135deg, #67e8f9, #818cf8 52%, #c084fc)' }}
    >
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.55),transparent_45%)]" />
      <span className="relative font-display text-lg font-bold text-ink">A</span>
    </span>
  )
}
