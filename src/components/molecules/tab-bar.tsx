'use client'

import * as React from 'react'
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react'
import clsx from 'clsx'

export interface TabItem {
  /** Unique identifier for the tab */
  id: string
  /** Display label for the tab */
  label: string
  /** Optional icon to show before the label */
  icon?: React.ComponentType<{ className?: string }>
  /** Whether the tab is disabled */
  disabled?: boolean
  /** Optional badge count to display */
  badge?: number
}

export interface TabBarProps {
  /** Array of tab items */
  tabs: TabItem[]
  /** Currently selected tab ID (controlled mode) */
  selectedId?: string
  /** Default selected tab ID (uncontrolled mode) */
  defaultSelectedId?: string
  /** Callback when selected tab changes */
  onChange?: (tabId: string) => void
  /** Size variant */
  size?: 'sm' | 'md'
  /** Whether tabs should fill the available width */
  fullWidth?: boolean
  /** Additional class name for the tab list container */
  className?: string
  /** Children to render as tab panels (optional) */
  children?: React.ReactNode
  /** Render tabs without panels (standalone mode) */
  standalone?: boolean
  /** Aria label for the tab list */
  'aria-label'?: string
}

/**
 * Tab Bar component for navigation between related content sections
 *
 * Built on Headless UI Tab component for full accessibility support.
 *
 * @example Basic usage with panels
 * ```tsx
 * <TabBar
 *   tabs={[
 *     { id: 'active', label: 'Active Themes' },
 *     { id: 'emerging', label: 'Emerging' },
 *     { id: 'archived', label: 'Archived' },
 *   ]}
 * >
 *   <div>Active themes content</div>
 *   <div>Emerging themes content</div>
 *   <div>Archived themes content</div>
 * </TabBar>
 * ```
 *
 * @example Standalone tabs (without panels)
 * ```tsx
 * <TabBar
 *   standalone
 *   tabs={[
 *     { id: 'active', label: 'Active Themes' },
 *     { id: 'emerging', label: 'Emerging' },
 *   ]}
 *   onChange={(id) => router.push(`/themes?tab=${id}`)}
 * />
 * ```
 *
 * @example With badges
 * ```tsx
 * <TabBar
 *   tabs={[
 *     { id: 'active', label: 'Active', badge: 12 },
 *     { id: 'emerging', label: 'Emerging', badge: 3 },
 *   ]}
 * />
 * ```
 */
export function TabBar({
  tabs,
  selectedId,
  defaultSelectedId,
  onChange,
  size = 'md',
  fullWidth = false,
  className,
  children,
  standalone = false,
  'aria-label': ariaLabel = 'Tab navigation',
}: TabBarProps) {
  // Find the index of selected/default tab
  const selectedIndex = React.useMemo(() => {
    const id = selectedId ?? defaultSelectedId
    if (!id) return 0
    const index = tabs.findIndex((tab) => tab.id === id)
    return index >= 0 ? index : 0
  }, [tabs, selectedId, defaultSelectedId])

  const handleChange = React.useCallback(
    (index: number) => {
      if (onChange && tabs[index]) {
        onChange(tabs[index].id)
      }
    },
    [onChange, tabs]
  )

  const sizeClasses = {
    sm: {
      tab: 'px-3 py-1.5 text-sm',
      icon: 'size-4',
      badge: 'text-xs px-1.5 py-0.5',
    },
    md: {
      tab: 'px-3 py-2 text-sm',
      icon: 'size-5',
      badge: 'text-xs px-2 py-0.5',
    },
  }

  const tabContent = (
    <TabList
      className={clsx(
        'flex gap-1',
        fullWidth && 'w-full',
        className
      )}
      aria-label={ariaLabel}
    >
      {tabs.map((tab) => {
        const IconComponent = tab.icon
        return (
          <Tab
            key={tab.id}
            disabled={tab.disabled}
            className={clsx(
              // Base styles
              'relative inline-flex items-center justify-center gap-2',
              'font-medium transition-colors duration-150',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
              'rounded-md',
              // Reduced motion
              'motion-reduce:transition-none',
              // Size
              sizeClasses[size].tab,
              // Full width
              fullWidth && 'flex-1',
              // States via data attributes
              // Default state
              'text-zinc-500 dark:text-zinc-400',
              // Hover state
              'data-[hover]:bg-zinc-100 data-[hover]:text-zinc-700',
              'dark:data-[hover]:bg-zinc-800 dark:data-[hover]:text-zinc-300',
              // Selected/Active state
              'data-[selected]:text-blue-700 dark:data-[selected]:text-blue-400',
              // Disabled state
              'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
              // Focus state handled by focus-visible above
            )}
          >
            {({ selected }) => (
              <>
                {IconComponent && (
                  <IconComponent
                    className={clsx(
                      sizeClasses[size].icon,
                      'shrink-0'
                    )}
                    aria-hidden="true"
                  />
                )}
                <span>{tab.label}</span>
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span
                    className={clsx(
                      'inline-flex items-center justify-center rounded-full',
                      'font-medium',
                      sizeClasses[size].badge,
                      selected
                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'
                        : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300'
                    )}
                  >
                    {tab.badge}
                  </span>
                )}
                {/* Active indicator line */}
                {selected && (
                  <span
                    className={clsx(
                      'absolute inset-x-0 -bottom-px h-0.5',
                      'bg-blue-500 dark:bg-blue-400',
                      // Animate in
                      'motion-safe:animate-in motion-safe:fade-in motion-safe:duration-150'
                    )}
                    aria-hidden="true"
                  />
                )}
              </>
            )}
          </Tab>
        )
      })}
    </TabList>
  )

  // Standalone mode - just render tabs without panels
  if (standalone || !children) {
    return (
      <TabGroup
        selectedIndex={selectedIndex}
        onChange={handleChange}
      >
        <div className="border-b border-zinc-200 dark:border-zinc-700">
          {tabContent}
        </div>
      </TabGroup>
    )
  }

  // Full mode with panels
  const childArray = React.Children.toArray(children)

  return (
    <TabGroup
      selectedIndex={selectedIndex}
      onChange={handleChange}
    >
      <div className="border-b border-zinc-200 dark:border-zinc-700">
        {tabContent}
      </div>
      <TabPanels className="mt-4">
        {childArray.map((child, index) => (
          <TabPanel
            key={tabs[index]?.id ?? index}
            className={clsx(
              'focus:outline-none',
              'focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
              'rounded-md'
            )}
          >
            {child}
          </TabPanel>
        ))}
      </TabPanels>
    </TabGroup>
  )
}

/**
 * Skeleton loader for TabBar during loading states
 */
export function TabBarSkeleton({
  tabCount = 3,
  size = 'md',
  className,
}: {
  tabCount?: number
  size?: 'sm' | 'md'
  className?: string
}) {
  const sizeClasses = {
    sm: 'h-8 w-20',
    md: 'h-9 w-24',
  }

  return (
    <div
      className={clsx(
        'flex gap-1 border-b border-zinc-200 dark:border-zinc-700',
        className
      )}
      role="tablist"
      aria-busy="true"
      aria-label="Loading tabs"
    >
      {Array.from({ length: tabCount }).map((_, index) => (
        <div
          key={index}
          className={clsx(
            'animate-pulse rounded-md bg-zinc-200 dark:bg-zinc-700',
            sizeClasses[size]
          )}
        />
      ))}
    </div>
  )
}
