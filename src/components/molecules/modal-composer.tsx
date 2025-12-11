import * as Headless from '@headlessui/react'
import {
  ExclamationTriangleIcon,
  InformationCircleIcon,
  CheckCircleIcon,
  XCircleIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import clsx from 'clsx'
import React, { type ReactNode, useState, useCallback, createContext, useContext } from 'react'

import { Button } from '@/src/components/atoms/button'
import {
  Dialog,
  DialogTitle,
  DialogDescription,
  DialogBody,
  DialogActions,
} from '@/src/components/atoms/dialog'

// =============================================================================
// Types
// =============================================================================

type ModalSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl'
type ModalVariant = 'default' | 'danger' | 'warning' | 'success' | 'info'

export interface ModalComposerProps {
  /** Whether the modal is open */
  open: boolean
  /** Called when the modal should close */
  onClose: () => void
  /** Modal title */
  title: string
  /** Optional description below the title */
  description?: string
  /** Modal size */
  size?: ModalSize
  /** Modal variant (affects icon and button colors) */
  variant?: ModalVariant
  /** Modal content */
  children: ReactNode
  /** Footer actions - replaces default DialogActions */
  actions?: ReactNode
  /** Show close button in header */
  showCloseButton?: boolean
  /** Whether clicking the backdrop closes the modal */
  closeOnBackdropClick?: boolean
  /** Additional className for the dialog panel */
  className?: string
}

export interface ConfirmModalProps {
  /** Whether the modal is open */
  open: boolean
  /** Called when the modal should close */
  onClose: () => void
  /** Modal title */
  title: string
  /** Description/message */
  description: string
  /** Variant determines styling */
  variant?: ModalVariant
  /** Confirm button text */
  confirmText?: string
  /** Cancel button text */
  cancelText?: string
  /** Called when confirm is clicked */
  onConfirm: () => void | Promise<void>
  /** Whether the confirm action is destructive */
  destructive?: boolean
  /** Whether the confirm button is loading */
  loading?: boolean
}

export interface FormModalProps<T = Record<string, unknown>> {
  /** Whether the modal is open */
  open: boolean
  /** Called when the modal should close */
  onClose: () => void
  /** Modal title */
  title: string
  /** Optional description */
  description?: string
  /** Modal size */
  size?: ModalSize
  /** Submit button text */
  submitText?: string
  /** Cancel button text */
  cancelText?: string
  /** Called when form is submitted */
  onSubmit: (data: T) => void | Promise<void>
  /** Form content (should contain form fields) */
  children: ReactNode
  /** Whether the form is submitting */
  loading?: boolean
  /** Whether the submit button is disabled */
  submitDisabled?: boolean
}

export interface SelectionModalProps<T> {
  /** Whether the modal is open */
  open: boolean
  /** Called when the modal should close */
  onClose: () => void
  /** Modal title */
  title: string
  /** Optional description */
  description?: string
  /** Modal size */
  size?: ModalSize
  /** Available options */
  options: T[]
  /** Currently selected value(s) */
  selected: T | T[] | null
  /** Called when selection changes */
  onSelect: (selected: T | T[]) => void
  /** Whether multiple selection is allowed */
  multiple?: boolean
  /** Render function for each option */
  renderOption: (option: T, isSelected: boolean) => ReactNode
  /** Get unique key for option */
  getOptionKey: (option: T) => string | number
  /** Confirm button text */
  confirmText?: string
  /** Cancel button text */
  cancelText?: string
  /** Optional search/filter functionality */
  searchable?: boolean
  /** Search placeholder */
  searchPlaceholder?: string
  /** Filter function for search */
  filterOptions?: (options: T[], query: string) => T[]
  /** Empty state message */
  emptyMessage?: string
}

// =============================================================================
// Variant Icons and Colors
// =============================================================================

const variantConfig: Record<
  ModalVariant,
  {
    icon: typeof ExclamationTriangleIcon
    iconBg: string
    iconColor: string
    buttonColor: 'red' | 'amber' | 'green' | 'blue' | 'zinc'
  }
> = {
  default: {
    icon: InformationCircleIcon,
    iconBg: 'bg-zinc-100 dark:bg-zinc-800',
    iconColor: 'text-zinc-600 dark:text-zinc-400',
    buttonColor: 'blue',
  },
  danger: {
    icon: XCircleIcon,
    iconBg: 'bg-red-100 dark:bg-red-900/30',
    iconColor: 'text-red-600 dark:text-red-400',
    buttonColor: 'red',
  },
  warning: {
    icon: ExclamationTriangleIcon,
    iconBg: 'bg-amber-100 dark:bg-amber-900/30',
    iconColor: 'text-amber-600 dark:text-amber-400',
    buttonColor: 'amber',
  },
  success: {
    icon: CheckCircleIcon,
    iconBg: 'bg-green-100 dark:bg-green-900/30',
    iconColor: 'text-green-600 dark:text-green-400',
    buttonColor: 'green',
  },
  info: {
    icon: InformationCircleIcon,
    iconBg: 'bg-blue-100 dark:bg-blue-900/30',
    iconColor: 'text-blue-600 dark:text-blue-400',
    buttonColor: 'blue',
  },
}

// =============================================================================
// ModalComposer - Base composable modal
// =============================================================================

export function ModalComposer({
  open,
  onClose,
  title,
  description,
  size = 'md',
  variant = 'default',
  children,
  actions,
  showCloseButton = true,
  closeOnBackdropClick = true,
  className,
}: ModalComposerProps) {
  const config = variantConfig[variant]
  const Icon = config.icon

  const handleClose = useCallback(() => {
    if (closeOnBackdropClick) {
      onClose()
    }
  }, [closeOnBackdropClick, onClose])

  return (
    <Dialog open={open} onClose={handleClose} size={size} className={className}>
      <div className="flex items-start gap-4">
        {/* Variant Icon */}
        {variant !== 'default' && (
          <div
            className={clsx(
              'flex size-10 shrink-0 items-center justify-center rounded-full',
              config.iconBg
            )}
          >
            <Icon className={clsx('size-5', config.iconColor)} aria-hidden="true" />
          </div>
        )}

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4">
            <DialogTitle>{title}</DialogTitle>
            {showCloseButton && (
              <button
                type="button"
                onClick={onClose}
                className="rounded-md p-1 text-zinc-400 hover:text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 dark:hover:text-zinc-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                aria-label="Close modal"
              >
                <XMarkIcon className="size-5" />
              </button>
            )}
          </div>
          {description && <DialogDescription>{description}</DialogDescription>}
        </div>
      </div>

      <DialogBody>{children}</DialogBody>

      {actions && <DialogActions>{actions}</DialogActions>}
    </Dialog>
  )
}

// =============================================================================
// ConfirmModal - Confirmation dialog with optional destructive action
// =============================================================================

export function ConfirmModal({
  open,
  onClose,
  title,
  description,
  variant = 'default',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  destructive = false,
  loading = false,
}: ConfirmModalProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const config = variantConfig[destructive ? 'danger' : variant]
  const Icon = config.icon

  const handleConfirm = useCallback(async () => {
    setIsProcessing(true)
    try {
      await onConfirm()
      onClose()
    } finally {
      setIsProcessing(false)
    }
  }, [onConfirm, onClose])

  const isLoading = loading || isProcessing

  return (
    <Dialog open={open} onClose={onClose} size="sm">
      <div className="flex items-start gap-4">
        <div
          className={clsx(
            'flex size-10 shrink-0 items-center justify-center rounded-full',
            config.iconBg
          )}
        >
          <Icon className={clsx('size-5', config.iconColor)} aria-hidden="true" />
        </div>

        <div className="flex-1">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </div>
      </div>

      <DialogActions>
        <Button plain onClick={onClose} disabled={isLoading}>
          {cancelText}
        </Button>
        <Button
          color={destructive ? 'red' : config.buttonColor}
          onClick={handleConfirm}
          disabled={isLoading}
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <LoadingSpinner className="size-4" />
              <span>Processing...</span>
            </span>
          ) : (
            confirmText
          )}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

// =============================================================================
// FormModal - Modal with form support
// =============================================================================

export function FormModal<T = Record<string, unknown>>({
  open,
  onClose,
  title,
  description,
  size = 'md',
  submitText = 'Save',
  cancelText = 'Cancel',
  onSubmit,
  children,
  loading = false,
  submitDisabled = false,
}: FormModalProps<T>) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault()
      setIsSubmitting(true)

      try {
        const formData = new FormData(e.currentTarget)
        const data = Object.fromEntries(formData.entries()) as T
        await onSubmit(data)
        onClose()
      } finally {
        setIsSubmitting(false)
      }
    },
    [onSubmit, onClose]
  )

  const isLoading = loading || isSubmitting

  return (
    <Dialog open={open} onClose={onClose} size={size}>
      <form onSubmit={handleSubmit}>
        <DialogTitle>{title}</DialogTitle>
        {description && <DialogDescription>{description}</DialogDescription>}

        <DialogBody>{children}</DialogBody>

        <DialogActions>
          <Button type="button" plain onClick={onClose} disabled={isLoading}>
            {cancelText}
          </Button>
          <Button type="submit" color="blue" disabled={isLoading || submitDisabled}>
            {isLoading ? (
              <span className="flex items-center gap-2">
                <LoadingSpinner className="size-4" />
                <span>Saving...</span>
              </span>
            ) : (
              submitText
            )}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}

// =============================================================================
// SelectionModal - Modal for selecting from a list of options
// =============================================================================

export function SelectionModal<T>({
  open,
  onClose,
  title,
  description,
  size = 'md',
  options,
  selected,
  onSelect,
  multiple = false,
  renderOption,
  getOptionKey,
  confirmText = 'Select',
  cancelText = 'Cancel',
  searchable = false,
  searchPlaceholder = 'Search...',
  filterOptions,
  emptyMessage = 'No options available',
}: SelectionModalProps<T>) {
  const [searchQuery, setSearchQuery] = useState('')
  const [localSelected, setLocalSelected] = useState<T | T[] | null>(selected)

  // Reset local selection when modal opens
  React.useEffect(() => {
    if (open) {
      setLocalSelected(selected)
      setSearchQuery('')
    }
  }, [open, selected])

  const filteredOptions = searchable && filterOptions && searchQuery
    ? filterOptions(options, searchQuery)
    : options

  const isSelected = useCallback(
    (option: T) => {
      if (localSelected === null) return false
      if (multiple && Array.isArray(localSelected)) {
        return localSelected.some((s) => getOptionKey(s) === getOptionKey(option))
      }
      return getOptionKey(localSelected as T) === getOptionKey(option)
    },
    [localSelected, multiple, getOptionKey]
  )

  const handleOptionClick = useCallback(
    (option: T) => {
      if (multiple) {
        setLocalSelected((prev) => {
          const prevArray = Array.isArray(prev) ? prev : prev ? [prev] : []
          const optionKey = getOptionKey(option)
          const exists = prevArray.some((s) => getOptionKey(s) === optionKey)
          if (exists) {
            return prevArray.filter((s) => getOptionKey(s) !== optionKey)
          }
          return [...prevArray, option]
        })
      } else {
        setLocalSelected(option)
      }
    },
    [multiple, getOptionKey]
  )

  const handleConfirm = useCallback(() => {
    if (localSelected !== null) {
      onSelect(localSelected as T | T[])
    }
    onClose()
  }, [localSelected, onSelect, onClose])

  const hasSelection = multiple
    ? Array.isArray(localSelected) && localSelected.length > 0
    : localSelected !== null

  return (
    <Dialog open={open} onClose={onClose} size={size}>
      <DialogTitle>{title}</DialogTitle>
      {description && <DialogDescription>{description}</DialogDescription>}

      <DialogBody>
        {searchable && (
          <div className="mb-4">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className={clsx(
                'block w-full rounded-lg border-0 bg-transparent py-2 px-3',
                'text-zinc-950 dark:text-white',
                'ring-1 ring-inset ring-zinc-950/10 dark:ring-white/10',
                'placeholder:text-zinc-500 dark:placeholder:text-zinc-400',
                'focus:outline-none focus:ring-2 focus:ring-blue-500',
                'sm:text-sm/6'
              )}
            />
          </div>
        )}

        <div className="max-h-64 overflow-y-auto -mx-1">
          {filteredOptions.length === 0 ? (
            <div className="py-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
              {emptyMessage}
            </div>
          ) : (
            <div className="space-y-1">
              {filteredOptions.map((option) => {
                const key = getOptionKey(option)
                const isOptionSelected = isSelected(option)
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleOptionClick(option)}
                    className={clsx(
                      'w-full rounded-lg px-3 py-2 text-left transition-colors',
                      isOptionSelected
                        ? 'bg-blue-100 dark:bg-blue-900/30 ring-1 ring-blue-500'
                        : 'hover:bg-zinc-100 dark:hover:bg-zinc-800'
                    )}
                  >
                    {renderOption(option, isOptionSelected)}
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </DialogBody>

      <DialogActions>
        <Button plain onClick={onClose}>
          {cancelText}
        </Button>
        <Button color="blue" onClick={handleConfirm} disabled={!hasSelection}>
          {confirmText}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

// =============================================================================
// Modal Context for imperative usage
// =============================================================================

interface ModalContextValue {
  confirm: (props: Omit<ConfirmModalProps, 'open' | 'onClose'>) => Promise<boolean>
  alert: (props: { title: string; description: string; variant?: ModalVariant }) => Promise<void>
}

const ModalContext = createContext<ModalContextValue | null>(null)

export function useModal() {
  const context = useContext(ModalContext)
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider')
  }
  return context
}

interface ConfirmState {
  open: boolean
  props: Omit<ConfirmModalProps, 'open' | 'onClose' | 'onConfirm'> | null
  resolve: ((value: boolean) => void) | null
}

interface AlertState {
  open: boolean
  props: { title: string; description: string; variant?: ModalVariant } | null
  resolve: (() => void) | null
}

export function ModalProvider({ children }: { children: ReactNode }) {
  const [confirmState, setConfirmState] = useState<ConfirmState>({
    open: false,
    props: null,
    resolve: null,
  })

  const [alertState, setAlertState] = useState<AlertState>({
    open: false,
    props: null,
    resolve: null,
  })

  const confirm = useCallback(
    (props: Omit<ConfirmModalProps, 'open' | 'onClose'>): Promise<boolean> => {
      return new Promise((resolve) => {
        const { onConfirm, ...rest } = props
        setConfirmState({
          open: true,
          props: rest,
          resolve: (value: boolean) => {
            if (value) {
              // Call the original onConfirm if provided
              const maybePromise = onConfirm()
              if (maybePromise instanceof Promise) {
                maybePromise.then(() => resolve(true))
              } else {
                resolve(true)
              }
            } else {
              resolve(false)
            }
          },
        })
      })
    },
    []
  )

  const alert = useCallback(
    (props: { title: string; description: string; variant?: ModalVariant }): Promise<void> => {
      return new Promise((resolve) => {
        setAlertState({
          open: true,
          props,
          resolve: () => resolve(),
        })
      })
    },
    []
  )

  const handleConfirmClose = useCallback(() => {
    confirmState.resolve?.(false)
    setConfirmState({ open: false, props: null, resolve: null })
  }, [confirmState])

  const handleConfirmConfirm = useCallback(() => {
    confirmState.resolve?.(true)
    setConfirmState({ open: false, props: null, resolve: null })
  }, [confirmState])

  const handleAlertClose = useCallback(() => {
    alertState.resolve?.()
    setAlertState({ open: false, props: null, resolve: null })
  }, [alertState])

  return (
    <ModalContext.Provider value={{ confirm, alert }}>
      {children}

      {/* Confirmation Modal */}
      {confirmState.props && (
        <ConfirmModal
          {...confirmState.props}
          open={confirmState.open}
          onClose={handleConfirmClose}
          onConfirm={handleConfirmConfirm}
        />
      )}

      {/* Alert Modal */}
      {alertState.props && (
        <Dialog open={alertState.open} onClose={handleAlertClose} size="sm">
          <div className="flex items-start gap-4">
            <div
              className={clsx(
                'flex size-10 shrink-0 items-center justify-center rounded-full',
                variantConfig[alertState.props.variant ?? 'info'].iconBg
              )}
            >
              {React.createElement(variantConfig[alertState.props.variant ?? 'info'].icon, {
                className: clsx(
                  'size-5',
                  variantConfig[alertState.props.variant ?? 'info'].iconColor
                ),
                'aria-hidden': true,
              })}
            </div>

            <div className="flex-1">
              <DialogTitle>{alertState.props.title}</DialogTitle>
              <DialogDescription>{alertState.props.description}</DialogDescription>
            </div>
          </div>

          <DialogActions>
            <Button color="blue" onClick={handleAlertClose}>
              OK
            </Button>
          </DialogActions>
        </Dialog>
      )}
    </ModalContext.Provider>
  )
}

// =============================================================================
// Loading Spinner Helper
// =============================================================================

function LoadingSpinner({ className }: { className?: string }) {
  return (
    <svg
      className={clsx('animate-spin', className)}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  )
}

// =============================================================================
// Skeleton Components
// =============================================================================

export function ModalComposerSkeleton({
  size = 'md',
  hasDescription = true,
  contentLines = 3,
}: {
  size?: ModalSize
  hasDescription?: boolean
  contentLines?: number
}) {
  return (
    <div
      className={clsx(
        'rounded-2xl bg-white dark:bg-zinc-900 p-8 shadow-lg ring-1 ring-zinc-950/10 dark:ring-white/10',
        'animate-pulse',
        size === 'xs' && 'max-w-xs',
        size === 'sm' && 'max-w-sm',
        size === 'md' && 'max-w-md',
        size === 'lg' && 'max-w-lg',
        size === 'xl' && 'max-w-xl'
      )}
    >
      {/* Title skeleton */}
      <div className="h-6 w-48 bg-zinc-200 dark:bg-zinc-700 rounded" />

      {/* Description skeleton */}
      {hasDescription && (
        <div className="mt-2 h-4 w-full bg-zinc-200 dark:bg-zinc-700 rounded" />
      )}

      {/* Content skeleton */}
      <div className="mt-6 space-y-3">
        {Array.from({ length: contentLines }).map((_, i) => (
          <div
            key={i}
            className="h-4 bg-zinc-200 dark:bg-zinc-700 rounded"
            style={{ width: `${Math.max(60, 100 - i * 15)}%` }}
          />
        ))}
      </div>

      {/* Actions skeleton */}
      <div className="mt-8 flex justify-end gap-3">
        <div className="h-9 w-20 bg-zinc-200 dark:bg-zinc-700 rounded-lg" />
        <div className="h-9 w-24 bg-zinc-200 dark:bg-zinc-700 rounded-lg" />
      </div>
    </div>
  )
}
