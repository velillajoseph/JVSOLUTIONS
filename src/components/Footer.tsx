import { NAV, SERVICES, SITE } from '@/content'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative border-t border-white/[0.08] bg-night">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <img src="/brand/logo-white.svg" alt="JV Solutions. Your vision, our tech solutions." width={240} height={69} className="h-16 w-auto" />
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/72">
            Independent technology consulting for organizations that want practical, scalable change. Remote-first, serving
            clients nationwide.
          </p>
          <a href={`mailto:${SITE.email}`} className="mt-4 inline-block py-2 text-gold hover:underline">
            {SITE.email}
          </a>
        </div>
        <nav aria-label="Services">
          <p className="text-xs font-semibold tracking-[0.18em] text-white/60 uppercase">Services</p>
          <ul className="mt-4 grid gap-1 text-[15px] text-white/78">
            {SERVICES.map((s) => (
              <li key={s.key}>
                <a href="#services" className="inline-block py-1.5 hover:text-white">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company">
          <p className="text-xs font-semibold tracking-[0.18em] text-white/60 uppercase">Company</p>
          <ul className="mt-4 grid gap-1 text-[15px] text-white/78">
            {NAV.filter((n) => n.href !== '#services').map((n) => (
              <li key={n.href}>
                <a href={n.href} className="inline-block py-1.5 hover:text-white">
                  {n.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="inline-block py-1.5 hover:text-white">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/[0.06]">
        <div className="container-x flex flex-col gap-2 py-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.legalName}. All rights reserved.
          </p>
          <p className="tracking-[0.18em] text-gold/70 uppercase">{SITE.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
