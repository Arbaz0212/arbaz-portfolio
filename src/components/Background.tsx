const particles = [
  { left: '6%', top: '18%', size: 2, delay: 0, duration: 8 },
  { left: '14%', top: '62%', size: 1, delay: 2.4, duration: 6 },
  { left: '22%', top: '34%', size: 2, delay: 4.1, duration: 9 },
  { left: '31%', top: '76%', size: 1, delay: 1.2, duration: 7 },
  { left: '38%', top: '12%', size: 1.5, delay: 3.6, duration: 8 },
  { left: '46%', top: '52%', size: 1, delay: 0.8, duration: 6 },
  { left: '53%', top: '28%', size: 2, delay: 5.2, duration: 10 },
  { left: '61%', top: '68%', size: 1, delay: 2.9, duration: 7 },
  { left: '68%', top: '16%', size: 1.5, delay: 4.7, duration: 9 },
  { left: '74%', top: '44%', size: 1, delay: 1.6, duration: 6 },
  { left: '81%', top: '72%', size: 2, delay: 3.3, duration: 8 },
  { left: '88%', top: '24%', size: 1, delay: 0.4, duration: 7 },
  { left: '93%', top: '58%', size: 1.5, delay: 5.8, duration: 10 },
  { left: '10%', top: '86%', size: 1, delay: 2.1, duration: 9 },
  { left: '57%', top: '88%', size: 1.5, delay: 4.4, duration: 8 },
  { left: '84%', top: '90%', size: 1, delay: 1.9, duration: 6 },
]

export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#020306]">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 90% at 50% -12%, #0a0c13 0%, #04050a 52%, #010103 100%)',
        }}
      />

      <div
        className="animate-beam absolute -top-1/4 left-[6%] h-[80rem] w-[26rem] rounded-full opacity-[0.14] blur-[110px]"
        style={{
          background:
            'linear-gradient(to bottom, rgba(203, 213, 225, 0.3), rgba(45, 212, 191, 0.1) 45%, transparent 75%)',
          animationDelay: '-6s',
        }}
      />
      <div
        className="animate-beam absolute -top-1/3 right-[2%] h-[86rem] w-[22rem] rounded-full opacity-[0.11] blur-[120px]"
        style={{
          background:
            'linear-gradient(to bottom, rgba(226, 232, 240, 0.26), rgba(129, 140, 248, 0.12) 50%, transparent 78%)',
          animationDelay: '-13s',
        }}
      />
      <div
        className="animate-beam absolute top-[8%] left-[63%] h-[72rem] w-[32rem] rounded-full opacity-[0.09] blur-[130px]"
        style={{
          background:
            'linear-gradient(to bottom, rgba(255, 255, 255, 0.2), rgba(192, 132, 252, 0.1) 55%, transparent 80%)',
          animationDelay: '-20s',
        }}
      />

      <div
        className="animate-spin-slower absolute left-1/2 top-1/2 h-[92rem] w-[92rem] -translate-x-1/2 -translate-y-1/2 opacity-[0.05]"
        style={{
          background:
            'conic-gradient(from 0deg, transparent 0deg, rgba(255, 255, 255, 0.55) 16deg, transparent 46deg, transparent 180deg, rgba(103, 232, 249, 0.3) 212deg, transparent 252deg)',
        }}
      />

      <div
        className="animate-grid absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.14) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse 85% 70% at 50% 28%, black 0%, transparent 74%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 70% at 50% 28%, black 0%, transparent 74%)',
        }}
      />

      {particles.map((particle, index) => (
        <span
          key={index}
          className="animate-twinkle absolute rounded-full bg-white"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            animationDelay: `-${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
            boxShadow: '0 0 8px rgba(255, 255, 255, 0.65)',
          }}
        />
      ))}

      <svg className="absolute inset-0 h-full w-full opacity-[0.04]">
        <filter id="bg-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#bg-noise)" />
      </svg>

      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 78% 62% at 50% 42%, transparent 42%, rgba(0, 0, 0, 0.62) 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-40"
        style={{ background: 'linear-gradient(to top, rgba(0, 0, 0, 0.7), transparent)' }}
      />
    </div>
  )
}
