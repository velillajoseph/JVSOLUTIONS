import { Cancel01Icon, Menu01Icon } from '@hugeicons/core-free-icons'
import { useEffect, useRef, useState } from 'react'
import { GlassButton, GlassCard, GlassLens } from '@/components/liquid-glass'
import { NAV } from '@/content'
import { Icon } from './Icon'

/** The section in the middle band of the screen, for highlighting its link. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el)
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(SECTION_ALIAS[e.target.id] ?? e.target.id)
      },
      // A thin band 35–40% down the screen: one section is in it at a time.
      { rootMargin: '-35% 0px -60% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    const onScroll = () => window.scrollY < 200 && setActive(null)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [ids])
  return active
}

/** Whether the page has scrolled away from the very top. */
function useScrolled(offset = 24) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [offset])
  return scrolled
}

const SECTION_IDS = [...NAV.map((n) => n.href.slice(1)), 'problems', 'contact']
/** Sections without a link of their own that light their neighbour's: Problems belongs to Services. */
const SECTION_ALIAS: Record<string, string> = { problems: 'services' }

export function Header() {
  const [open, setOpen] = useState(false)
  const [engaged, setEngaged] = useState(false)
  const [hovered, setHovered] = useState<string | null>(null)
  // The liquid-glass travel is for a hand on the links. While the page scrolls the lens is off
  // and the gold pill steps from section to section with a short fade instead.
  const [glass, setGlass] = useState(false)
  const glassOff = useRef(0)
  const active = useActiveSection(SECTION_IDS)
  const scrolled = useScrolled()

  const engage = () => {
    clearTimeout(glassOff.current)
    setGlass(true)
  }
  const release = () => {
    setHovered(null)
    // Long enough for the lens to glide back to the section in view before it switches off.
    clearTimeout(glassOff.current)
    glassOff.current = window.setTimeout(() => setGlass(false), 1200)
  }
  useEffect(() => () => clearTimeout(glassOff.current), [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // At the top of the page the bar melts into the hero; the glass pane fades in once the
  // page scrolls, or while the bar is in use (pointer over it, keyboard focus, menu open).
  const solid = scrolled || open || engaged
  // The gold lens follows the pointer across the links and rests on the section in view.
  const lens = hovered ?? active

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setEngaged(true)}
      onPointerLeave={() => setEngaged(false)}
      onFocus={() => setEngaged(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setEngaged(false)}
    >
      <div className="container-x">
        <div className="relative">
          {/* The pane of liquid glass behind the bar: its rim bends the page as it scrolls underneath. */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ease-out motion-reduce:transition-none ${
              solid ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <GlassCard tint={0.55} blur={8} className="size-full rounded-full" />
          </div>

          {/* data-glass-skip: the pane behind shows the page, not the bar's own links and buttons. */}
          <nav aria-label="Primary" data-glass-skip="" className="relative flex h-16 items-center justify-between gap-4 px-3 pl-5 sm:pl-6">
            <a href="#top" className="flex shrink-0 items-center" aria-label="JV Solutions, back to top">
              <img src="/brand/wordmark-white.svg" alt="JV Solutions" width={140} height={41} className="h-9 w-auto sm:h-10" />
            </a>

            <ul
              data-glass-host=""
              onPointerEnter={(e) => e.pointerType === 'mouse' && engage()}
              onPointerLeave={release}
              onFocus={engage}
              onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && release()}
              className="relative isolate hidden items-center gap-1 rounded-full bg-white/[0.06] p-1 lg:flex"
            >
              <GlassLens value={lens} orientation="horizontal" disabled={!glass} />
              {NAV.map((item) => {
                const id = item.href.slice(1)
                const lit = lens === id
                return (
                  <li key={item.href} className="flex">
                    <a
                      href={item.href}
                      aria-current={active === id ? 'location' : undefined}
                      onPointerEnter={() => setHovered(id)}
                      onFocus={() => setHovered(id)}
                      className={`relative rounded-full px-4 py-2 text-sm font-semibold ${
                        lit ? 'text-ink [[data-glass-traveling]_&]:text-white/85' : 'text-white/85 hover:text-white'
                      }`}
                    >
                      {lit && (
                        <span
                          aria-hidden="true"
                          data-glass-highlight=""
                          className="absolute inset-0 animate-[pillIn_.35s_var(--ease-out-soft)] rounded-full bg-gold [[data-glass-moving]_&]:opacity-0"
                        />
                      )}
                      <span className="relative z-20">{item.label}</span>
                    </a>
                  </li>
                )
              })}
            </ul>

            <div className="flex items-center gap-2">
              <div className="hidden sm:block">
                <GlassButton asChild material="tinted" className="bg-gold font-semibold text-ink">
                  <a href="#contact">Book a free call</a>
                </GlassButton>
              </div>
              <div className="lg:hidden">
                <GlassButton
                  aria-label={open ? 'Close menu' : 'Open menu'}
                  aria-expanded={open}
                  aria-controls="mobile-menu"
                  onClick={() => setOpen((v) => !v)}
                  icon={<Icon icon={open ? Cancel01Icon : Menu01Icon} />}
                  className="w-10 !px-0 text-white"
                />
              </div>
            </div>
          </nav>
        </div>

        <div id="mobile-menu" hidden={!open} className="mt-2 lg:hidden">
          {open && (
            <GlassCard tint={0.72} blur={12} className="rounded-[28px] p-3">
              <ul className="grid gap-1">
                {NAV.map((item) => {
                  const current = active === item.href.slice(1)
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        aria-current={current ? 'location' : undefined}
                        onClick={() => setOpen(false)}
                        className={`block rounded-2xl px-4 py-3 text-base font-medium transition-colors ${
                          current ? 'bg-gold text-ink' : 'text-white/85 hover:bg-white/[0.07] hover:text-white'
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  )
                })}
                <li className="mt-1 sm:hidden">
                  <GlassButton asChild material="tinted" size="lg" className="w-full bg-gold font-semibold text-ink">
                    <a href="#contact" onClick={() => setOpen(false)}>
                      Book a free call
                    </a>
                  </GlassButton>
                </li>
              </ul>
            </GlassCard>
          )}
        </div>
      </div>
    </header>
  )
}
