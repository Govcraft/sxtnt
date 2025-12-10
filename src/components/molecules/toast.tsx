'use client'

import * as React from 'react'
import { createContext, useCallback, useContext, useReducer, useRef } from 'react'
import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  XCircleIcon,
  XMarkIcon,
} from '@heroicons/react/20/solid'
import clsx from 'clsx'

// =============================================================================
// Types
// =============================================================================

export type ToastVariant = 'success' | 'error' | 'warning' | 'info'

export interface Toast {
  /** Unique identifier for the toast */
  id: string
  /** Title text for the toast */
  title: string
  /** Optional description/body text */
  description?: string
  /** Visual variant determining color and icon */
  variant: ToastVariant
  /** Duration in ms before auto-dismiss (0 = no auto-dismiss) */
  duration?: number
  /** Optional action button */
  action?: {
    label: string
    onClick: () => void
  }
}

export interface ToastProps extends Omit<Toast, 'id'> {
  /** Unique identifier for the toast */
  id: string
  /** Callback when toast is dismissed */
  onDismiss: (id: string) => void
  /** Whether the toast is exiting (for animation) */
  isExiting?: boolean
}

// =============================================================================
// Toast Component
// =============================================================================

const variantConfig: Record<
  ToastVariant,
  {
    icon: React.ComponentType<{ className?: string }>
    containerClasses: string
    iconClasses: string
    titleClasses: string
    descriptionClasses: string
  }
> = {
  success: {
    icon: CheckCircleIcon,
    containerClasses:
      'bg-green-50 ring-green-200 dark:bg-green-500/10 dark:ring-green-500/20',
    iconClasses: 'text-green-500 dark:text-green-400',
    titleClasses: 'text-green-800 dark:text-green-200',
    descriptionClasses: 'text-green-700 dark:text-green-300',
  },
  error: {
    icon: XCircleIcon,
    containerClasses:
      'bg-red-50 ring-red-200 dark:bg-red-500/10 dark:ring-red-500/20',
    iconClasses: 'text-red-500 dark:text-red-400',
    titleClasses: 'text-red-800 dark:text-red-200',
    descriptionClasses: 'text-red-700 dark:text-red-300',
  },
  warning: {
    icon: ExclamationTriangleIcon,
    containerClasses:
      'bg-amber-50 ring-amber-200 dark:bg-amber-500/10 dark:ring-amber-500/20',
    iconClasses: 'text-amber-500 dark:text-amber-400',
    titleClasses: 'text-amber-800 dark:text-amber-200',
    descriptionClasses: 'text-amber-700 dark:text-amber-300',
  },
  info: {
    icon: InformationCircleIcon,
    containerClasses:
      'bg-blue-50 ring-blue-200 dark:bg-blue-500/10 dark:ring-blue-500/20',
    iconClasses: 'text-blue-500 dark:text-blue-400',
    titleClasses: 'text-blue-800 dark:text-blue-200',
    descriptionClasses: 'text-blue-700 dark:text-blue-300',
  },
}

/**
 * Individual toast notification component
 *
 * Per motion-specs-sxtnt.md Part 4.3:
 * - Enter: translateY(-100%) → translateY(0), opacity 0 → 1, 300ms ease-out
 * - Exit: opacity 1 → 0, translateY(0) → translateY(-20px), 200ms ease-in
 */
export function ToastNotification({
  id,
  title,
  description,
  variant,
  action,
  onDismiss,
  isExiting = false,
}: ToastProps) {
  const config = variantConfig[variant]
  const Icon = config.icon

  return (
    <div
      role="alert"
      aria-live={variant === 'error' ? 'assertive' : 'polite'}
      aria-atomic="true"
      className={clsx(
        // Base styles
        'pointer-events-auto w-full max-w-sm overflow-hidden rounded-lg shadow-lg ring-1',
        // Variant styles
        config.containerClasses,
        // Animation classes
        isExiting
          ? 'animate-toast-exit'
          : 'animate-toast-enter',
        // Reduced motion
        'motion-reduce:animate-none motion-reduce:opacity-100 motion-reduce:translate-y-0'
      )}
    >
      <div className="p-4">
        <div className="flex items-start gap-3">
          {/* Icon */}
          <div className="shrink-0">
            <Icon className={clsx('size-5', config.iconClasses)} aria-hidden="true" />
          </div>

          {/* Content */}
          <div className="min-w-0 flex-1 pt-0.5">
            <p className={clsx('text-sm font-medium', config.titleClasses)}>
              {title}
            </p>
            {description && (
              <p className={clsx('mt-1 text-sm', config.descriptionClasses)}>
                {description}
              </p>
            )}
            {action && (
              <div className="mt-3">
                <button
                  type="button"
                  onClick={action.onClick}
                  className={clsx(
                    'rounded-md text-sm font-medium',
                    'focus:outline-none focus:ring-2 focus:ring-offset-2',
                    variant === 'success' && 'text-green-700 hover:text-green-600 focus:ring-green-500 dark:text-green-300 dark:hover:text-green-200',
                    variant === 'error' && 'text-red-700 hover:text-red-600 focus:ring-red-500 dark:text-red-300 dark:hover:text-red-200',
                    variant === 'warning' && 'text-amber-700 hover:text-amber-600 focus:ring-amber-500 dark:text-amber-300 dark:hover:text-amber-200',
                    variant === 'info' && 'text-blue-700 hover:text-blue-600 focus:ring-blue-500 dark:text-blue-300 dark:hover:text-blue-200'
                  )}
                >
                  {action.label}
                </button>
              </div>
            )}
          </div>

          {/* Dismiss button */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onDismiss(id)}
              className={clsx(
                'inline-flex rounded-md p-1.5',
                'transition-colors duration-150',
                'focus:outline-none focus:ring-2 focus:ring-offset-2',
                variant === 'success' && 'text-green-500 hover:bg-green-100 focus:ring-green-500 dark:text-green-400 dark:hover:bg-green-500/20',
                variant === 'error' && 'text-red-500 hover:bg-red-100 focus:ring-red-500 dark:text-red-400 dark:hover:bg-red-500/20',
                variant === 'warning' && 'text-amber-500 hover:bg-amber-100 focus:ring-amber-500 dark:text-amber-400 dark:hover:bg-amber-500/20',
                variant === 'info' && 'text-blue-500 hover:bg-blue-100 focus:ring-blue-500 dark:text-blue-400 dark:hover:bg-blue-500/20'
              )}
            >
              <span className="sr-only">Dismiss</span>
              <XMarkIcon className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// =============================================================================
// Toast Context & Provider
// =============================================================================

type ToastState = {
  toasts: Array<Toast & { isExiting?: boolean }>
}

type ToastAction =
  | { type: 'ADD_TOAST'; toast: Toast }
  | { type: 'MARK_EXITING'; id: string }
  | { type: 'REMOVE_TOAST'; id: string }
  | { type: 'DISMISS_ALL' }

function toastReducer(state: ToastState, action: ToastAction): ToastState {
  switch (action.type) {
    case 'ADD_TOAST':
      return {
        ...state,
        toasts: [...state.toasts, action.toast],
      }
    case 'MARK_EXITING':
      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === action.id ? { ...t, isExiting: true } : t
        ),
      }
    case 'REMOVE_TOAST':
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.id),
      }
    case 'DISMISS_ALL':
      return {
        ...state,
        toasts: state.toasts.map((t) => ({ ...t, isExiting: true })),
      }
    default:
      return state
  }
}

interface ToastContextValue {
  toast: (options: Omit<Toast, 'id'>) => string
  dismiss: (id: string) => void
  dismissAll: () => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

/**
 * Hook to access toast functionality
 *
 * @example
 * ```tsx
 * const { toast, dismiss } = useToast()
 *
 * // Show success toast
 * toast({
 *   title: 'Issue triaged',
 *   description: 'Issue #234 has been marked as triaged',
 *   variant: 'success',
 * })
 *
 * // Show error toast with action
 * toast({
 *   title: 'Sync failed',
 *   description: 'Could not sync with GitHub',
 *   variant: 'error',
 *   action: {
 *     label: 'Retry',
 *     onClick: () => handleRetry(),
 *   },
 * })
 * ```
 */
export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}

interface ToastProviderProps {
  children: React.ReactNode
  /** Maximum number of toasts to show at once */
  maxToasts?: number
  /** Default duration in ms for auto-dismiss (default: 5000) */
  defaultDuration?: number
  /** Position of toasts on screen */
  position?: 'top-right' | 'top-left' | 'top-center' | 'bottom-right' | 'bottom-left' | 'bottom-center'
}

const positionClasses: Record<NonNullable<ToastProviderProps['position']>, string> = {
  'top-right': 'top-0 right-0',
  'top-left': 'top-0 left-0',
  'top-center': 'top-0 left-1/2 -translate-x-1/2',
  'bottom-right': 'bottom-0 right-0',
  'bottom-left': 'bottom-0 left-0',
  'bottom-center': 'bottom-0 left-1/2 -translate-x-1/2',
}

/**
 * Toast Provider component
 *
 * Wrap your app with this provider to enable toast notifications.
 *
 * @example
 * ```tsx
 * <ToastProvider position="top-right" defaultDuration={5000}>
 *   <App />
 * </ToastProvider>
 * ```
 */
export function ToastProvider({
  children,
  maxToasts = 5,
  defaultDuration = 5000,
  position = 'top-right',
}: ToastProviderProps) {
  const [state, dispatch] = useReducer(toastReducer, { toasts: [] })
  const timersRef = useRef<Map<string, NodeJS.Timeout>>(new Map())

  // Generate unique ID
  const generateId = useCallback(() => {
    return `toast-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
  }, [])

  // Dismiss a toast
  const dismiss = useCallback((id: string) => {
    // Clear any existing timer
    const timer = timersRef.current.get(id)
    if (timer) {
      clearTimeout(timer)
      timersRef.current.delete(id)
    }

    // Mark as exiting for animation
    dispatch({ type: 'MARK_EXITING', id })

    // Remove after exit animation (200ms per motion specs)
    setTimeout(() => {
      dispatch({ type: 'REMOVE_TOAST', id })
    }, 200)
  }, [])

  // Show a toast
  const toast = useCallback(
    (options: Omit<Toast, 'id'>) => {
      const id = generateId()
      const duration = options.duration ?? defaultDuration

      const newToast: Toast = {
        ...options,
        id,
        duration,
      }

      dispatch({ type: 'ADD_TOAST', toast: newToast })

      // Set up auto-dismiss if duration > 0
      if (duration > 0) {
        const timer = setTimeout(() => {
          dismiss(id)
        }, duration)
        timersRef.current.set(id, timer)
      }

      // If we exceed max toasts, dismiss oldest
      if (state.toasts.length >= maxToasts) {
        const oldestToast = state.toasts.find((t) => !t.isExiting)
        if (oldestToast) {
          dismiss(oldestToast.id)
        }
      }

      return id
    },
    [generateId, defaultDuration, dismiss, maxToasts, state.toasts]
  )

  // Dismiss all toasts
  const dismissAll = useCallback(() => {
    // Clear all timers
    timersRef.current.forEach((timer) => clearTimeout(timer))
    timersRef.current.clear()

    dispatch({ type: 'DISMISS_ALL' })

    // Remove all after animation
    setTimeout(() => {
      state.toasts.forEach((t) => {
        dispatch({ type: 'REMOVE_TOAST', id: t.id })
      })
    }, 200)
  }, [state.toasts])

  // Cleanup timers on unmount
  React.useEffect(() => {
    return () => {
      timersRef.current.forEach((timer) => clearTimeout(timer))
    }
  }, [])

  return (
    <ToastContext.Provider value={{ toast, dismiss, dismissAll }}>
      {children}
      {/* Toast Container */}
      <div
        aria-label="Notifications"
        className={clsx(
          'pointer-events-none fixed z-50 flex flex-col gap-3 p-4',
          positionClasses[position],
          // Stack direction based on position
          position.startsWith('bottom') ? 'flex-col-reverse' : 'flex-col'
        )}
      >
        {state.toasts.map((t) => (
          <ToastNotification
            key={t.id}
            id={t.id}
            title={t.title}
            description={t.description}
            variant={t.variant}
            action={t.action}
            onDismiss={dismiss}
            isExiting={t.isExiting}
          />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

// =============================================================================
// Standalone Toast Container (for Storybook demos)
// =============================================================================

interface ToastContainerProps {
  toasts: Array<Toast & { isExiting?: boolean }>
  onDismiss: (id: string) => void
  position?: ToastProviderProps['position']
}

/**
 * Standalone toast container for demos and testing
 */
export function ToastContainer({
  toasts,
  onDismiss,
  position = 'top-right',
}: ToastContainerProps) {
  return (
    <div
      aria-label="Notifications"
      className={clsx(
        'pointer-events-none fixed z-50 flex flex-col gap-3 p-4',
        positionClasses[position],
        position.startsWith('bottom') ? 'flex-col-reverse' : 'flex-col'
      )}
    >
      {toasts.map((t) => (
        <ToastNotification
          key={t.id}
          id={t.id}
          title={t.title}
          description={t.description}
          variant={t.variant}
          action={t.action}
          onDismiss={onDismiss}
          isExiting={t.isExiting}
        />
      ))}
    </div>
  )
}
