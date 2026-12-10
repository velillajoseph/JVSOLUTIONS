import { useEffect, useState } from 'react'

/**
 * Matches a media query after hydration. The server render and first client render use
 * `initial`, so the prerendered HTML hydrates without a mismatch.
 */
export function useMediaQuery(query: string, initial = false) {
  const [matches, setMatches] = useState(initial)
  useEffect(() => {
    const mql = window.matchMedia(query)
    const update = () => setMatches(mql.matches)
    update()
    mql.addEventListener('change', update)
    return () => mql.removeEventListener('change', update)
  }, [query])
  return matches
}
