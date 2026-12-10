import { ArrowRight01Icon } from '@hugeicons/core-free-icons'
import { GlassCard } from '@/components/liquid-glass'
import { PROBLEMS } from '@/content'
import { Icon } from './Icon'
import { SectionHeading } from './SectionHeading'

/** Diagonal bands in the logo's angle and colours: something bright for the glass to bend. */
function Bands() {
  return (
    <svg aria-hidden="true" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 1200 800">
      <defs>
        <linearGradient id="band-blue" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#00a2e9" />
          <stop offset="1" stopColor="#2b1972" />
        </linearGradient>
        <linearGradient id="band-fire" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#ff2800" />
          <stop offset="1" stopColor="#edbe00" />
        </linearGradient>
      </defs>
      <polygon points="80,800 300,800 760,0 540,0" fill="url(#band-fire)" opacity="0.85" />
      <polygon points="380,800 470,800 930,0 840,0" fill="#edbe00" opacity="0.7" />
      <polygon points="700,800 980,800 1200,420 1200,0 1130,0" fill="url(#band-blue)" opacity="0.9" />
      <polygon points="-60,520 140,520 440,0 240,0" fill="url(#band-blue)" opacity="0.6" />
    </svg>
  )
}

export function Problems() {
  return (
    <section id="problems" aria-labelledby="problems-title" className="relative py-20 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="problems-title"
          eyebrow="Sound familiar?"
          title="The problems we solve every day."
          lead="Most technology problems aren't exotic. They're the slow, expensive friction everyone has learned to live with. Here's how we'd approach some of the most common ones."
        />

        <div className="relative isolate mt-14 overflow-hidden rounded-[40px] p-4 sm:p-6 lg:p-8">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,#120f3a_0%,#0b1030_45%,#1c0f0a_100%)]" />
          <div className="absolute inset-0 -z-10">
            <Bands />
          </div>

          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PROBLEMS.map((p, i) => (
              <li key={p.pain} data-reveal style={{ '--reveal-delay': `${(i % 3) * 90}ms` } as React.CSSProperties}>
                <GlassCard className="h-full rounded-[28px] p-6 sm:p-7" tint={0.7}>
                  <p className="text-lg leading-snug font-semibold">“{p.pain}”</p>
                  <div className="mt-5 flex items-start gap-3 border-t border-current/10 pt-5">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-gold text-ink">
                      <Icon icon={ArrowRight01Icon} size={14} strokeWidth={2.2} />
                    </span>
                    <p className="text-[15px] leading-relaxed opacity-80">{p.fix}</p>
                  </div>
                </GlassCard>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
