import { HugeiconsIcon } from '@hugeicons/react'
import type { ComponentProps } from 'react'

type IconProps = { icon: ComponentProps<typeof HugeiconsIcon>['icon']; className?: string; size?: number; strokeWidth?: number }

/** Decorative icon. Give the surrounding control an aria-label when an icon stands alone. */
export function Icon({ icon, className, size = 20, strokeWidth = 1.6 }: IconProps) {
  return <HugeiconsIcon icon={icon} size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />
}
