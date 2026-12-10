import { Cancel01Icon, Menu01Icon } from '@hugeicons/core-free-icons'
import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass'
import { NAV } from '@/content'
import { Icon } from './Icon'

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
      <div className="container-x">
        <nav
          aria-label="Primary"
          className={`flex h-16 items-center justify-between gap-4 rounded-full border px-3 pl-5 transition-[background-color,border-color,box-shadow] duration-500 sm:pl-6 ${
            scrolled || open
              ? 'border-white/10 bg-night/90 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl'
              : 'border-transparent bg-transparent'
          }`}
        >
          <a href="#top" className="flex shrink-0 items-center" aria-label="JV Solutions, back to top">
            <img src="/brand/wordmark-white.svg" alt="JV Solutions" width={140} height={41} className="h-9 w-auto sm:h-10" />
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-4 py-2 text-sm font-medium text-white/82 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <GlassButton asChild material="tinted" className="bg-gold font-semibold text-ink">
                <a href="#contact">Book a free call</a>
              </GlassButton>
            </div>
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-full text-white/80 hover:bg-white/[0.08] lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <Icon icon={open ? Cancel01Icon : Menu01Icon} size={22} />
            </button>
          </div>
        </nav>

        <div
          id="mobile-menu"
          hidden={!open}
          className="mt-2 rounded-3xl border border-white/10 bg-night/90 p-3 shadow-2xl backdrop-blur-xl lg:hidden"
        >
          <ul className="grid gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-base font-medium text-white/80 hover:bg-white/[0.06] hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="sm:hidden">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-1 block rounded-2xl bg-gold px-4 py-3 text-center text-base font-semibold text-ink"
              >
                Book a free call
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  )
}
