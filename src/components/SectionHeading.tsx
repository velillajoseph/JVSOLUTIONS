import type { ReactNode } from 'react'

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'left',
  id,
}: {
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  align?: 'left' | 'center'
  id?: string
}) {
  const centered = align === 'center'
  return (
    <div data-reveal className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="display mt-5 text-4xl leading-[1.1] sm:text-5xl">
        {title}
      </h2>
      {lead && <p className="mt-5 text-lg leading-relaxed text-white/78">{lead}</p>}
    </div>
  )
}
