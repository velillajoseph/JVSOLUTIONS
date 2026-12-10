import { useId } from 'react'

/** The JV Solutions "V" mark, inline so glass can see and bend it. Paths from logo/Asset 1.svg. */
export function BrandMark({ className = '', title }: { className?: string; title?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg
      viewBox="664 532 284 336"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id={`${id}-a`} x1="583.44" y1="491.56" x2="881.61" y2="581.95" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#00a2e9" />
          <stop offset="1" stopColor="#2b1972" />
        </linearGradient>
        <linearGradient id={`${id}-b`} x1="679.66" y1="872.14" x2="878.44" y2="591.97" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ff2800" />
          <stop offset="1" stopColor="#ebbd00" />
        </linearGradient>
      </defs>
      <path
        fill="#edbe00"
        d="M703.78,654.54h49.76v80.17l114-145.52h72.89v5.48H936.9A21,21,0,0,0,920,602.34c-.34.41-.66.82-1,1.25-.06.08-.13.15-.17.21L730.37,844.38a33.79,33.79,0,0,1-26.59,12.94h0v-164c-.26-5.26-2.67-33.31-25.49-33.31h-3.58v-5.48Z"
      />
      <path fill={`url(#${id}-a)`} d="M867.58,589.19,904,542.68H806.09a33.08,33.08,0,0,0-26,12.67l-26.51,33.84Z" />
      <polygon fill={`url(#${id}-b)`} points="867.58 589.19 753.54 734.71 753.54 779.15 904.03 589.19 867.58 589.19" />
    </svg>
  )
}
