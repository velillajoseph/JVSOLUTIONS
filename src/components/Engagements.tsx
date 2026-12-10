import { Clock01Icon, Tick02Icon, Wallet01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'
import { GlassButton, GlassTabs } from '@/components/liquid-glass'
import { ENGAGEMENTS } from '@/content'
import { useMediaQuery } from '@/useMediaQuery'
import { Icon } from './Icon'
import { SectionHeading } from './SectionHeading'

export function Engagements() {
  const [value, setValue] = useState(ENGAGEMENTS[0].value)
  const wide = useMediaQuery('(min-width: 640px)', true)
  const current = ENGAGEMENTS.find((e) => e.value === value) ?? ENGAGEMENTS[0]

  return (
    <section id="engagements" className="relative py-20 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 h-[520px] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(35,72,168,0.22),transparent_70%)]"
      />
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="Ways to work together"
          title="Pick the engagement that fits where you are."
          lead="Clear structures, clear pricing models, and a written proposal before anything starts."
        />

        <div data-reveal className="mt-12 flex justify-center">
          {/* The tabs sit on a coloured rail so the travelling lens has something to magnify.
              Phones stack them: full-size tap targets that can never overflow the screen. */}
          <div
            className={`bg-[linear-gradient(90deg,rgba(0,162,233,0.25),rgba(43,25,114,0.45),rgba(242,107,0,0.25))] p-1.5 ring-1 ring-white/10 ${
              wide ? 'rounded-full' : 'w-full max-w-sm rounded-[26px]'
            }`}
          >
            <GlassTabs
              aria-label="Engagement type"
              size="lg"
              orientation={wide ? 'horizontal' : 'vertical'}
              className={wide ? '' : 'w-full'}
              value={value}
              onValueChange={(v) => v && setValue(v)}
              highlightClassName="bg-cobalt"
              options={ENGAGEMENTS.map((e) => ({ value: e.value, label: e.label }))}
            />
          </div>
        </div>

        <div
          data-reveal
          className="panel mx-auto mt-8 grid max-w-5xl gap-10 p-7 sm:p-10 lg:grid-cols-[1fr_1.15fr]"
          aria-live="polite"
        >
          <div key={current.value} className="animate-[fadeUp_0.5s_var(--ease-out-soft)]">
            <h3 className="display text-3xl sm:text-4xl">{current.title}</h3>
            <p className="mt-4 text-lg leading-relaxed text-white/82">{current.bestFor}</p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                <dt className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-white/65 uppercase">
                  <Icon icon={Wallet01Icon} size={16} className="text-gold" /> Pricing
                </dt>
                <dd className="mt-1.5 font-semibold text-white">{current.pricing}</dd>
              </div>
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                <dt className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-white/65 uppercase">
                  <Icon icon={Clock01Icon} size={16} className="text-gold" /> Timeline
                </dt>
                <dd className="mt-1.5 font-semibold text-white">{current.duration}</dd>
              </div>
            </dl>
          </div>

          <div key={`${current.value}-list`} className="animate-[fadeUp_0.6s_var(--ease-out-soft)]">
            <p className="text-xs font-semibold tracking-[0.16em] text-white/65 uppercase">What's included</p>
            <ul className="mt-4 grid gap-3">
              {current.includes.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-2xl bg-white/[0.03] px-4 py-3.5 text-white/85">
                  <Icon icon={Tick02Icon} size={18} className="mt-0.5 shrink-0 text-gold" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <GlassButton asChild material="tinted" className="bg-gold font-semibold text-ink">
                <a href="#contact">{current.cta}</a>
              </GlassButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
