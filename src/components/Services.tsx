import {
  ChartLineData01Icon,
  CloudIcon,
  Compass01Icon,
  SourceCodeIcon,
  Tick02Icon,
  WebDesign01Icon,
  WorkflowSquare01Icon,
} from '@hugeicons/core-free-icons'
import { SERVICES, type ServiceKey } from '@/content'
import { Icon } from './Icon'
import { SectionHeading } from './SectionHeading'

const ICONS: Record<ServiceKey, Parameters<typeof Icon>[0]['icon']> = {
  strategy: Compass01Icon,
  software: SourceCodeIcon,
  automation: WorkflowSquare01Icon,
  data: ChartLineData01Icon,
  web: WebDesign01Icon,
  cloud: CloudIcon,
}

export function Services() {
  return (
    <section id="services" className="relative py-20 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Services"
          title={
            <>
              Six ways we turn technology into <span className="text-gradient">an advantage</span>.
            </>
          }
          lead="Vendor-neutral, industry-agnostic consulting that moves from strategy to working solutions. Start with one area or combine them; every engagement is scoped to what you actually need."
        />

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <li
              key={s.key}
              data-reveal
              style={{ '--reveal-delay': `${(i % 3) * 90}ms` } as React.CSSProperties}
              className="panel group relative flex flex-col overflow-hidden p-7 transition-colors duration-300 hover:border-white/15 hover:bg-white/[0.055]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full bg-gold/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
              />
              <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-cobalt to-indigo text-gold ring-1 ring-white/10">
                <Icon icon={ICONS[s.key]} size={24} />
              </span>
              <h3 className="mt-6 text-xl font-semibold text-white">{s.title}</h3>
              <p className="mt-1 text-sm font-medium text-gold">{s.hook}</p>
              <p className="mt-4 text-[15px] leading-relaxed text-white/78">{s.summary}</p>
              <ul className="mt-6 grid gap-2.5 border-t border-white/[0.08] pt-6 text-sm text-white/80">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2.5">
                    <Icon icon={Tick02Icon} size={16} className="mt-0.5 shrink-0 text-gold" />
                    {d}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
