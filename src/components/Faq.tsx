import {
  GlassAccordion,
  GlassAccordionClose,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionList,
  GlassAccordionNext,
  GlassAccordionPrevious,
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion'
import { FAQS, SITE } from '@/content'
import { useMediaQuery } from '@/useMediaQuery'
import { SectionHeading } from './SectionHeading'

/** Phones: long questions need to wrap, which a pill cannot, so they get a plain disclosure list. */
function FaqList() {
  return (
    <ul className="grid gap-3">
      {FAQS.map((f) => (
        <li key={f.q}>
          <details className="group rounded-[22px] border border-white/10 bg-ink/70 backdrop-blur-md open:bg-ink/85">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 font-medium text-white [&::-webkit-details-marker]:hidden">
              {f.q}
              <span aria-hidden="true" className="mt-0.5 text-xl leading-none text-gold transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="px-5 pb-5 leading-relaxed text-white/82">{f.a}</p>
          </details>
        </li>
      ))}
    </ul>
  )
}

export function Faq() {
  const pills = useMediaQuery('(min-width: 768px)', true)
  return (
    <section id="faq" className="relative py-20 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="FAQ"
            title="Questions, answered plainly."
            lead={
              <>
                Don't see yours? Email{' '}
                <a className="text-gold underline-offset-4 hover:underline" href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </a>{' '}
                and you'll get a straight answer.
              </>
            }
          />
        </div>

        {/* The pills are glass: give them a lit surface to bend. */}
        <div
          data-reveal
          className="relative isolate overflow-hidden rounded-[40px] p-5 sm:p-8"
          style={{
            background:
              'radial-gradient(70% 60% at 15% 10%, rgba(0,162,233,0.45), transparent 70%), radial-gradient(60% 55% at 90% 90%, rgba(255,40,0,0.35), transparent 70%), radial-gradient(60% 60% at 70% 30%, rgba(237,190,0,0.28), transparent 70%), linear-gradient(160deg,#16124a 0%,#0b0e26 60%,#1b0f0c 100%)',
          }}
        >
          {pills ? (
          <GlassAccordion keepMounted hiddenUntilFound className="relative">
            <div className="absolute top-0 right-0 z-10 flex gap-2">
              <GlassAccordionPrevious aria-label="Previous question" />
              <GlassAccordionNext aria-label="Next question" />
              <GlassAccordionClose aria-label="Close answer" />
            </div>
            <GlassAccordionList>
              {FAQS.map((f, i) => (
                <GlassAccordionItem key={f.q} value={`q${i}`}>
                  <GlassAccordionTrigger>{f.q}</GlassAccordionTrigger>
                  <GlassAccordionContent>
                    <p className="font-semibold">{f.q}</p>
                    <p className="mt-3 leading-relaxed opacity-80">{f.a}</p>
                  </GlassAccordionContent>
                </GlassAccordionItem>
              ))}
            </GlassAccordionList>
          </GlassAccordion>
          ) : (
            <FaqList />
          )}
        </div>
      </div>
    </section>
  )
}
