'use client'

import * as React from 'react'
import {
  useFloating,
  autoUpdate,
  offset,
  flip,
  shift,
  useHover,
  useFocus,
  useDismiss,
  useRole,
  useInteractions,
  FloatingPortal,
  arrow,
  type Placement,
} from '@floating-ui/react'
import clsx from 'clsx'

export type TooltipPlacement = Placement

export interface TooltipProps {
  /** Content to display in the tooltip */
  content: React.ReactNode
  /** The element that triggers the tooltip */
  children: React.ReactElement
  /** Placement of the tooltip relative to the trigger */
  placement?: TooltipPlacement
  /** Delay before showing the tooltip (ms) */
  showDelay?: number
  /** Delay before hiding the tooltip (ms) */
  hideDelay?: number
  /** Whether the tooltip is disabled */
  disabled?: boolean
  /** Additional class name for the tooltip content */
  className?: string
  /** Whether to show the arrow */
  showArrow?: boolean
}

/**
 * Tooltip component for displaying contextual information on hover/focus.
 *
 * Uses Floating UI for intelligent positioning that automatically flips
 * and shifts to stay within viewport boundaries.
 *
 * ## Features
 * - Accessible: Shows on hover and focus, dismisses on Escape
 * - Keyboard navigable: Works with Tab navigation
 * - Smart positioning: Auto-flips and shifts to stay in view
 * - Dark mode support
 * - Reduced motion: Respects prefers-reduced-motion
 *
 * ## Accessibility
 * - Uses `role="tooltip"` for screen readers
 * - Trigger has `aria-describedby` linking to tooltip
 * - Keyboard accessible via focus
 * - Dismissible with Escape key
 *
 * @example
 * ```tsx
 * <Tooltip content="This is helpful information">
 *   <button>Hover me</button>
 * </Tooltip>
 *
 * <Tooltip content="Appears below" placement="bottom">
 *   <span>Bottom tooltip</span>
 * </Tooltip>
 * ```
 */
export function Tooltip({
  content,
  children,
  placement = 'top',
  showDelay = 200,
  hideDelay = 0,
  disabled = false,
  className,
  showArrow = true,
}: TooltipProps) {
  const [isOpen, setIsOpen] = React.useState(false)
  const arrowRef = React.useRef<HTMLDivElement>(null)

  const { refs, floatingStyles, context, middlewareData } = useFloating({
    open: isOpen,
    onOpenChange: setIsOpen,
    placement,
    whileElementsMounted: autoUpdate,
    middleware: [
      offset(8),
      flip({
        fallbackAxisSideDirection: 'start',
        crossAxis: false,
      }),
      shift({ padding: 8 }),
      ...(showArrow ? [arrow({ element: arrowRef })] : []),
    ],
  })

  const hover = useHover(context, {
    move: false,
    delay: {
      open: showDelay,
      close: hideDelay,
    },
    enabled: !disabled,
  })

  const focus = useFocus(context, {
    enabled: !disabled,
  })

  const dismiss = useDismiss(context)
  const role = useRole(context, { role: 'tooltip' })

  const { getReferenceProps, getFloatingProps } = useInteractions([
    hover,
    focus,
    dismiss,
    role,
  ])

  // Merge refs and props for the child element
  const child = React.Children.only(children) as React.ReactElement<
    React.HTMLAttributes<HTMLElement> & { ref?: React.Ref<HTMLElement> }
  >
  const childWithProps = React.cloneElement(child, {
    ref: refs.setReference,
    ...getReferenceProps(child.props as React.HTMLProps<HTMLElement>),
  })

  // Calculate arrow position
  const arrowX = middlewareData.arrow?.x
  const arrowY = middlewareData.arrow?.y
  const staticSide =
    {
      top: 'bottom',
      right: 'left',
      bottom: 'top',
      left: 'right',
    }[placement.split('-')[0] as 'top' | 'right' | 'bottom' | 'left'] ?? 'bottom'

  return (
    <>
      {childWithProps}
      {isOpen && !disabled && (
        <FloatingPortal>
          <div
            ref={refs.setFloating}
            style={floatingStyles}
            {...getFloatingProps()}
            className={clsx(
              // Base styles
              'z-50 max-w-xs px-2.5 py-1.5',
              'text-xs font-medium leading-tight',
              'rounded-md',
              // Colors
              'bg-zinc-900 text-white',
              'dark:bg-zinc-100 dark:text-zinc-900',
              // Shadow
              'shadow-md',
              // Animation - respects reduced motion
              'motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95',
              'motion-safe:duration-150',
              className
            )}
          >
            {content}
            {showArrow && (
              <div
                ref={arrowRef}
                className={clsx(
                  'absolute h-2 w-2 rotate-45',
                  'bg-zinc-900 dark:bg-zinc-100'
                )}
                style={{
                  left: arrowX != null ? `${arrowX}px` : '',
                  top: arrowY != null ? `${arrowY}px` : '',
                  [staticSide]: '-4px',
                }}
              />
            )}
          </div>
        </FloatingPortal>
      )}
    </>
  )
}

/**
 * TooltipTrigger is a wrapper component for elements that don't forward refs.
 * Use this when you need to wrap components that don't accept ref props.
 *
 * @example
 * ```tsx
 * <Tooltip content="Helpful info">
 *   <TooltipTrigger>
 *     <MyCustomComponent />
 *   </TooltipTrigger>
 * </Tooltip>
 * ```
 */
export const TooltipTrigger = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(function TooltipTrigger({ children, className, ...props }, ref) {
  return (
    <span
      ref={ref}
      className={clsx('inline-flex', className)}
      {...props}
    >
      {children}
    </span>
  )
})
