import { PROCESS } from '@/content'
import { SectionHeading } from './SectionHeading'

export function Process() {
  return (
    <section id="process" className="relative py-20 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              From first call to lasting results, <span className="text-gradient">in five clear steps</span>.
            </>
          }
          lead="A structured, methodical approach so you always know where things stand, what comes next and what it costs."
        />

        <ol className="relative mt-16 grid gap-6 lg:grid-cols-5 lg:gap-5">
          {/* The connecting line, in the logo's gradient. */}
          <div
            aria-hidden="true"
            className="absolute top-6 right-[calc(20%-40px)] left-6 hidden h-px bg-gradient-to-r from-sky via-gold to-flame opacity-60 lg:block"
          />
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-6 w-px bg-gradient-to-b from-sky via-gold to-flame opacity-50 lg:hidden"
          />
          {PROCESS.map((p, i) => (
            <li
              key={p.step}
              data-reveal
              style={{ '--reveal-delay': `${i * 100}ms` } as React.CSSProperties}
              className="relative flex gap-5 lg:flex-col lg:gap-0"
            >
              <div className="relative z-10 grid size-12 shrink-0 place-items-center rounded-full border border-gold/40 bg-night font-display text-lg text-gold shadow-[0_0_0_6px_var(--color-ink)]">
                {String(i + 1).padStart(2, '0')}
              </div>
              <div className="lg:mt-7">
                <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">{p.step}</p>
                <h3 className="mt-2 text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/75">{p.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
