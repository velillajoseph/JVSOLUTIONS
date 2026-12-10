import { ArrowDown01Icon, Calendar03Icon, CheckmarkCircle02Icon, Key01Icon } from '@hugeicons/core-free-icons'
import { GlassBadge, GlassButton, GlassCard } from '@/components/liquid-glass'
import { BrandMark } from './BrandMark'
import { Icon } from './Icon'

const TRUST = ['Vendor-neutral advice', 'Remote-first, nationwide', 'Fixed-scope proposals', 'You own everything we build']

/**
 * The hero's backdrop is painted with gradients and inline SVG, which the glass can see
 * and bend (it ignores ::before/::after, filters and conic gradients).
 */
function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: [
            'radial-gradient(60% 55% at 12% 8%, rgba(43,25,114,0.75) 0%, rgba(43,25,114,0) 70%)',
            'radial-gradient(45% 45% at 88% 18%, rgba(0,162,233,0.30) 0%, rgba(0,162,233,0) 70%)',
            'radial-gradient(50% 50% at 78% 88%, rgba(242,107,0,0.28) 0%, rgba(242,107,0,0) 70%)',
            'radial-gradient(35% 40% at 55% 60%, rgba(237,190,0,0.14) 0%, rgba(237,190,0,0) 70%)',
            'linear-gradient(180deg, #070818 0%, #05060c 100%)',
          ].join(','),
        }}
      />
      {/* A faint grid: plain linear gradients. */}
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(70% 60% at 50% 40%, black, transparent)',
          WebkitMaskImage: 'radial-gradient(70% 60% at 50% 40%, black, transparent)',
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
    </div>
  )
}

function HeroVisual() {
  return (
    <div className="relative mx-auto flex w-full max-w-[520px] flex-col gap-4 px-3 py-10 sm:block sm:aspect-[4/5] sm:p-0 lg:mx-0 lg:ml-auto">
      {/* Coloured light for the glass to bend. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[36px] sm:inset-[6%] sm:rounded-[44px]"
        style={{
          background:
            'radial-gradient(60% 50% at 30% 25%, rgba(0,162,233,0.55), rgba(0,162,233,0) 70%), radial-gradient(60% 55% at 75% 75%, rgba(255,40,0,0.45), rgba(255,40,0,0) 70%), radial-gradient(70% 60% at 55% 50%, rgba(237,190,0,0.35), rgba(237,190,0,0) 72%), linear-gradient(150deg, #1b1550 0%, #0b0d22 55%, #1a0d08 100%)',
        }}
      />
      <BrandMark className="absolute top-[8%] left-[14%] w-[72%] drop-shadow-[0_30px_60px_rgba(237,190,0,0.25)]" />

      <GlassCard className="relative w-[88%] self-start rounded-[28px] p-5 sm:absolute sm:top-[10%] sm:left-0 sm:w-[62%] sm:max-w-[300px] sm:p-6" role="group" aria-label="Step one">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-2xl bg-gold/90 text-ink">
            <Icon icon={Calendar03Icon} size={20} />
          </span>
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase opacity-60">Step 1 · Discover</p>
            <p className="font-semibold">Free 30-minute call</p>
          </div>
        </div>
        <p className="mt-3 text-sm leading-relaxed opacity-75">An honest conversation about your goals. No obligation, no pitch.</p>
      </GlassCard>

      <GlassCard className="relative w-[88%] self-end rounded-[28px] p-5 sm:absolute sm:top-[44%] sm:right-0 sm:w-[66%] sm:max-w-[320px] sm:p-6" role="group" aria-label="What you receive">
        <p className="text-xs font-semibold tracking-[0.16em] uppercase opacity-60">What you receive</p>
        <ul className="mt-3 grid gap-2.5 text-sm">
          {['Clear findings in plain language', 'A prioritized roadmap', 'A fixed-scope proposal'].map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <Icon icon={CheckmarkCircle02Icon} size={18} className="mt-px shrink-0 text-gold" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </GlassCard>

      <GlassCard className="relative w-[80%] self-start rounded-[24px] px-5 py-4 sm:absolute sm:bottom-[3%] sm:left-[6%] sm:w-[58%] sm:max-w-[280px]" role="group" aria-label="Ownership">
        <div className="flex items-center gap-3">
          <Icon icon={Key01Icon} size={22} className="shrink-0 text-gold" />
          <p className="text-sm font-medium leading-snug">Your code, your data, your accounts. No lock-in.</p>
        </div>
      </GlassCard>
    </div>
  )
}

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-28">
      <HeroBackdrop />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
        <div>
          <div className="flex items-center gap-3">
            <GlassBadge className="bg-gold/90 text-ink">Open</GlassBadge>
            <p className="text-sm text-white/82">Now booking projects for 2027</p>
          </div>

          <h1 className="display mt-6 text-[2.75rem] leading-[1.04] sm:text-6xl lg:text-[4.6rem]">
            Your vision,
            <br />
            <span className="text-gradient">built into technology</span>
            <br />
            that works.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/82 sm:text-xl">
            JV Solutions is an independent technology consulting firm. We help growing organizations modernize systems,
            automate busywork and turn data into decisions, with senior guidance from the first call to the final handoff.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <GlassButton asChild material="tinted" size="lg" className="bg-gold font-semibold text-ink">
              <a href="#contact">Book a free consultation</a>
            </GlassButton>
            <GlassButton asChild size="lg" icon={<Icon icon={ArrowDown01Icon} />} className="text-white">
              <a href="#services">Explore services</a>
            </GlassButton>
          </div>

          <ul className="mt-10 grid max-w-xl grid-cols-1 gap-x-6 gap-y-2.5 text-sm text-white/78 sm:grid-cols-2">
            {TRUST.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Icon icon={CheckmarkCircle02Icon} size={16} className="text-gold" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <HeroVisual />
      </div>
    </section>
  )
}
