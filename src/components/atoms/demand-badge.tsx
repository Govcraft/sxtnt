import * as React from 'react'
import { FireIcon, ArrowTrendingUpIcon, MinusIcon } from '@heroicons/react/20/solid'
import type { ComponentProps } from 'react'
import { Badge } from './badge'
import clsx from 'clsx'

export type DemandLevel = 'high' | 'medium' | 'low'

export interface DemandBadgeProps {
  level: DemandLevel
  className?: string
}

const demandConfig: Record<
  DemandLevel,
  {
    label: string
    color: 'red' | 'amber' | 'zinc'
    Icon: React.ComponentType<ComponentProps<'svg'>>
  }
> = {
  high: { label: 'HIGH', color: 'red', Icon: FireIcon },
  medium: { label: 'MEDIUM', color: 'amber', Icon: ArrowTrendingUpIcon },
  low: { label: 'LOW', color: 'zinc', Icon: MinusIcon },
}

/**
 * Demand Signal Badge for sxtnt
 *
 * Displays issue demand level with icon and text.
 * Per sxtnt design specs, color is never the sole indicator - always icon + text.
 *
 * @example
 * ```tsx
 * <DemandBadge level="high" />
 * <DemandBadge level="medium" />
 * <DemandBadge level="low" />
 * ```
 */
export function DemandBadge({ level, className }: DemandBadgeProps) {
  const config = demandConfig[level]
  const { Icon, label, color } = config

  return (
    <Badge color={color} className={clsx('uppercase', className)}>
      <Icon data-slot="icon" className="size-3.5" />
      {label}
    </Badge>
  )
}
