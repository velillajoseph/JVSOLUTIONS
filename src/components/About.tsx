import {
  BubbleChatIcon,
  DocumentValidationIcon,
  FileValidationIcon,
  Key01Icon,
  PuzzleIcon,
  SecurityCheckIcon,
} from '@hugeicons/core-free-icons'
import { GlassButton } from '@/components/liquid-glass'
import { FOUNDER, PRINCIPLES, SITE } from '@/content'
import { BrandMark } from './BrandMark'
import { Icon } from './Icon'
import { SectionHeading } from './SectionHeading'

const PRINCIPLE_ICONS = [PuzzleIcon, BubbleChatIcon, FileValidationIcon, Key01Icon, SecurityCheckIcon, DocumentValidationIcon]

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow="About JV Solutions" title="Senior guidance, without the big-firm overhead." />
          <div data-reveal className="mt-6 space-y-5 text-lg leading-relaxed text-white/82">
            <p>
              {SITE.legalName} is an independent technology consulting firm providing advisory, technical and implementation
              support for organizations that want practical, scalable change.
            </p>
            <p>{FOUNDER.intro}</p>
          </div>

          <figure data-reveal className="panel relative mt-10 overflow-hidden p-7">
            <BrandMark className="pointer-events-none absolute -right-6 -bottom-10 w-44 opacity-[0.08]" />
            <div className="flex items-center gap-4">
              <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-cobalt via-indigo to-ink ring-1 ring-gold/30">
                <span className="font-display text-2xl text-gold">JV</span>
              </div>
              <figcaption>
                <p className="text-lg font-semibold text-white">{FOUNDER.name}</p>
                <p className="text-sm text-gold">{FOUNDER.role}</p>
              </figcaption>
            </div>
            <blockquote className="relative mt-5 text-[15px] leading-relaxed text-white/82">{FOUNDER.bio}</blockquote>
            <div className="relative mt-6">
              <GlassButton asChild material="tinted" className="bg-cobalt text-white">
                <a href="#contact">Talk with {FOUNDER.name.split(' ')[0]}</a>
              </GlassButton>
            </div>
          </figure>
        </div>

        <div>
          <p data-reveal className="eyebrow">
            What you can count on
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {PRINCIPLES.map((p, i) => (
              <li
                key={p.title}
                data-reveal
                style={{ '--reveal-delay': `${(i % 2) * 90}ms` } as React.CSSProperties}
                className="panel p-6"
              >
                <Icon icon={PRINCIPLE_ICONS[i]} size={24} className="text-gold" />
                <h3 className="mt-4 text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/75">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
