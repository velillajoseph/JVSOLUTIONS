import { useEffect } from 'react'

/**
 * Fades [data-reveal] elements in as they scroll into view.
 *
 * Content is only hidden once this runs (it adds `reveal-on` to <html>), so if JavaScript is
 * slow, blocked or fails, every section simply stays visible. It runs after React has
 * committed the page and also picks up elements rendered later.
 */
export function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -5% 0px', threshold: 0 },
    )

    const track = (el: Element) => {
      if (el.classList.contains('is-visible')) return
      // Anything already scrolled past or on screen shows at once.
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-visible')
      else io.observe(el)
    }
    const watch = (root: ParentNode) => {
      if (root instanceof Element && root.matches('[data-reveal]')) track(root)
      root.querySelectorAll('[data-reveal]').forEach(track)
    }

    watch(document)
    document.documentElement.classList.add('reveal-on')

    const mo = new MutationObserver((records) => {
      for (const r of records) r.addedNodes.forEach((n) => n instanceof Element && watch(n))
    })
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
      document.documentElement.classList.remove('reveal-on')
    }
  }, [])
}
