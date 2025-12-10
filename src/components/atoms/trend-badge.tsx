import * as React from 'react'
import { ArrowTrendingUpIcon, ArrowRightIcon, ArrowTrendingDownIcon } from '@heroicons/react/20/solid'
import { Badge } from './badge'
import clsx from 'clsx'

type HeroIcon = React.ComponentType<React.SVGProps<SVGSVGElement>>

export type TrendDirection = 'growing' | 'stable' | 'declining'

export interface TrendBadgeProps {
  trend: TrendDirection
  className?: string
}

const trendConfig: Record<
  TrendDirection,
  {
    label: string
    color: 'green' | 'zinc' | 'blue'
    Icon: HeroIcon
  }
> = {
  growing: { label: 'Growing', color: 'green', Icon: ArrowTrendingUpIcon },
  stable: { label: 'Stable', color: 'zinc', Icon: ArrowRightIcon },
  // Note: declining uses blue - positive connotation for maintainers (less work!)
  declining: { label: 'Declining', color: 'blue', Icon: ArrowTrendingDownIcon },
}

/**
 * Trend Badge for sxtnt
 *
 * Displays theme trend direction with icon and text.
 * Per sxtnt design specs:
 * - Growing: green (more attention needed)
 * - Stable: neutral gray
 * - Declining: blue (positive - fewer issues, less work!)
 *
 * @example
 * ```tsx
 * <TrendBadge trend="growing" />
 * <TrendBadge trend="stable" />
 * <TrendBadge trend="declining" />
 * ```
 */
export function TrendBadge({ trend, className }: TrendBadgeProps) {
  const config = trendConfig[trend]
  const { Icon, label, color } = config

  return (
    <Badge color={color} className={className}>
      <Icon data-slot="icon" className="size-3.5" />
      {label}
    </Badge>
  )
}
