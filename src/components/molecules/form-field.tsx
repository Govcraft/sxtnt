import * as Headless from '@headlessui/react'
import { ExclamationCircleIcon } from '@heroicons/react/20/solid'
import clsx from 'clsx'
import React, { forwardRef, useId, type ReactNode, type ComponentPropsWithoutRef } from 'react'

import { Input, InputGroup } from '@/src/components/atoms/input'
import { Textarea } from '@/src/components/atoms/textarea'
import { Select } from '@/src/components/atoms/select'

// =============================================================================
// Types
// =============================================================================

export type FormFieldInputType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search' | 'date' | 'time' | 'datetime-local'

export interface FormFieldProps {
  /** Field label */
  label: string
  /** Optional helper text displayed below the field */
  helperText?: string
  /** Error message (displays instead of helper text when present) */
  error?: string
  /** Whether the field is required */
  required?: boolean
  /** Whether the field is disabled */
  disabled?: boolean
  /** Field ID (auto-generated if not provided) */
  id?: string
  /** Additional className for the wrapper */
  className?: string
  /** Children rendered inside the control area (for InputGroup icons) */
  children?: ReactNode
}

// =============================================================================
// FormFieldInput
// =============================================================================

export interface FormFieldInputProps extends FormFieldProps {
  /** Input type */
  type?: FormFieldInputType
  /** Placeholder text */
  placeholder?: string
  /** Input value (controlled) */
  value?: string
  /** Default value (uncontrolled) */
  defaultValue?: string
  /** Change handler */
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  /** Blur handler */
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void
  /** Auto-complete attribute */
  autoComplete?: string
  /** Name attribute */
  name?: string
  /** Leading icon element */
  leadingIcon?: ReactNode
  /** Trailing icon element */
  trailingIcon?: ReactNode
}

export const FormFieldInput = forwardRef<HTMLInputElement, FormFieldInputProps>(function FormFieldInput(
  {
    label,
    helperText,
    error,
    required = false,
    disabled = false,
    id,
    className,
    type = 'text',
    placeholder,
    leadingIcon,
    trailingIcon,
    ...inputProps
  },
  ref
) {
  const generatedId = useId()
  const fieldId = id || generatedId
  const helperId = `${fieldId}-helper`
  const errorId = `${fieldId}-error`
  const hasError = Boolean(error)

  return (
    <Headless.Field
      disabled={disabled}
      className={clsx(
        className,
        '[&>[data-slot=label]+[data-slot=control]]:mt-3',
        '[&>[data-slot=label]+[data-slot=description]]:mt-1',
        '[&>[data-slot=description]+[data-slot=control]]:mt-3',
        '[&>[data-slot=control]+[data-slot=description]]:mt-3',
        '[&>[data-slot=control]+[data-slot=error]]:mt-3',
        '*:data-[slot=label]:font-medium'
      )}
    >
      <Headless.Label
        data-slot="label"
        htmlFor={fieldId}
        className="text-base/6 text-zinc-950 select-none data-disabled:opacity-50 sm:text-sm/6 dark:text-white"
      >
        {label}
        {required && <span className="ml-0.5 text-red-500" aria-hidden="true">*</span>}
      </Headless.Label>

      {leadingIcon || trailingIcon ? (
        <InputGroup>
          {leadingIcon}
          <Input
            ref={ref}
            id={fieldId}
            type={type}
            placeholder={placeholder}
            invalid={hasError}
            aria-describedby={hasError ? errorId : helperText ? helperId : undefined}
            aria-required={required}
            {...inputProps}
          />
          {trailingIcon}
        </InputGroup>
      ) : (
        <Input
          ref={ref}
          id={fieldId}
          type={type}
          placeholder={placeholder}
          invalid={hasError}
          aria-describedby={hasError ? errorId : helperText ? helperId : undefined}
          aria-required={required}
          {...inputProps}
        />
      )}

      {hasError ? (
        <Headless.Description
          data-slot="error"
          id={errorId}
          className="flex items-center gap-1.5 text-base/6 text-red-600 data-disabled:opacity-50 sm:text-sm/6 dark:text-red-500"
        >
          <ExclamationCircleIcon className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
          {error}
        </Headless.Description>
      ) : helperText ? (
        <Headless.Description
          data-slot="description"
          id={helperId}
          className="text-base/6 text-zinc-500 data-disabled:opacity-50 sm:text-sm/6 dark:text-zinc-400"
        >
          {helperText}
        </Headless.Description>
      ) : null}
    </Headless.Field>
  )
})

// =============================================================================
// FormFieldTextarea
// =============================================================================

export interface FormFieldTextareaProps extends FormFieldProps {
  /** Placeholder text */
  placeholder?: string
  /** Textarea value (controlled) */
  value?: string
  /** Default value (uncontrolled) */
  defaultValue?: string
  /** Change handler */
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
  /** Blur handler */
  onBlur?: (e: React.FocusEvent<HTMLTextAreaElement>) => void
  /** Number of visible text rows */
  rows?: number
  /** Whether the textarea is resizable */
  resizable?: boolean
  /** Name attribute */
  name?: string
}

export const FormFieldTextarea = forwardRef<HTMLTextAreaElement, FormFieldTextareaProps>(function FormFieldTextarea(
  {
    label,
    helperText,
    error,
    required = false,
    disabled = false,
    id,
    className,
    placeholder,
    rows = 3,
    resizable = true,
    ...textareaProps
  },
  ref
) {
  const generatedId = useId()
  const fieldId = id || generatedId
  const helperId = `${fieldId}-helper`
  const errorId = `${fieldId}-error`
  const hasError = Boolean(error)

  return (
    <Headless.Field
      disabled={disabled}
      className={clsx(
        className,
        '[&>[data-slot=label]+[data-slot=control]]:mt-3',
        '[&>[data-slot=label]+[data-slot=description]]:mt-1',
        '[&>[data-slot=description]+[data-slot=control]]:mt-3',
        '[&>[data-slot=control]+[data-slot=description]]:mt-3',
        '[&>[data-slot=control]+[data-slot=error]]:mt-3',
        '*:data-[slot=label]:font-medium'
      )}
    >
      <Headless.Label
        data-slot="label"
        htmlFor={fieldId}
        className="text-base/6 text-zinc-950 select-none data-disabled:opacity-50 sm:text-sm/6 dark:text-white"
      >
        {label}
        {required && <span className="ml-0.5 text-red-500" aria-hidden="true">*</span>}
      </Headless.Label>

      <Textarea
        ref={ref}
        id={fieldId}
        placeholder={placeholder}
        rows={rows}
        resizable={resizable}
        invalid={hasError}
        aria-describedby={hasError ? errorId : helperText ? helperId : undefined}
        aria-required={required}
        {...textareaProps}
      />

      {hasError ? (
        <Headless.Description
          data-slot="error"
          id={errorId}
          className="flex items-center gap-1.5 text-base/6 text-red-600 data-disabled:opacity-50 sm:text-sm/6 dark:text-red-500"
        >
          <ExclamationCircleIcon className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
          {error}
        </Headless.Description>
      ) : helperText ? (
        <Headless.Description
          data-slot="description"
          id={helperId}
          className="text-base/6 text-zinc-500 data-disabled:opacity-50 sm:text-sm/6 dark:text-zinc-400"
        >
          {helperText}
        </Headless.Description>
      ) : null}
    </Headless.Field>
  )
})

// =============================================================================
// FormFieldSelect
// =============================================================================

export interface FormFieldSelectProps extends FormFieldProps {
  /** Select value (controlled) */
  value?: string
  /** Default value (uncontrolled) */
  defaultValue?: string
  /** Change handler */
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void
  /** Blur handler */
  onBlur?: (e: React.FocusEvent<HTMLSelectElement>) => void
  /** Name attribute */
  name?: string
  /** Select options as children */
  children: ReactNode
  /** Allow multiple selection */
  multiple?: boolean
}

export const FormFieldSelect = forwardRef<HTMLSelectElement, FormFieldSelectProps>(function FormFieldSelect(
  {
    label,
    helperText,
    error,
    required = false,
    disabled = false,
    id,
    className,
    children,
    multiple = false,
    ...selectProps
  },
  ref
) {
  const generatedId = useId()
  const fieldId = id || generatedId
  const helperId = `${fieldId}-helper`
  const errorId = `${fieldId}-error`
  const hasError = Boolean(error)

  return (
    <Headless.Field
      disabled={disabled}
      className={clsx(
        className,
        '[&>[data-slot=label]+[data-slot=control]]:mt-3',
        '[&>[data-slot=label]+[data-slot=description]]:mt-1',
        '[&>[data-slot=description]+[data-slot=control]]:mt-3',
        '[&>[data-slot=control]+[data-slot=description]]:mt-3',
        '[&>[data-slot=control]+[data-slot=error]]:mt-3',
        '*:data-[slot=label]:font-medium'
      )}
    >
      <Headless.Label
        data-slot="label"
        htmlFor={fieldId}
        className="text-base/6 text-zinc-950 select-none data-disabled:opacity-50 sm:text-sm/6 dark:text-white"
      >
        {label}
        {required && <span className="ml-0.5 text-red-500" aria-hidden="true">*</span>}
      </Headless.Label>

      <Select
        ref={ref}
        id={fieldId}
        invalid={hasError}
        multiple={multiple}
        aria-describedby={hasError ? errorId : helperText ? helperId : undefined}
        aria-required={required}
        {...selectProps}
      >
        {children}
      </Select>

      {hasError ? (
        <Headless.Description
          data-slot="error"
          id={errorId}
          className="flex items-center gap-1.5 text-base/6 text-red-600 data-disabled:opacity-50 sm:text-sm/6 dark:text-red-500"
        >
          <ExclamationCircleIcon className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
          {error}
        </Headless.Description>
      ) : helperText ? (
        <Headless.Description
          data-slot="description"
          id={helperId}
          className="text-base/6 text-zinc-500 data-disabled:opacity-50 sm:text-sm/6 dark:text-zinc-400"
        >
          {helperText}
        </Headless.Description>
      ) : null}
    </Headless.Field>
  )
})

// =============================================================================
// FormFieldSkeleton - Loading state
// =============================================================================

export interface FormFieldSkeletonProps {
  /** Whether to show helper text skeleton */
  showHelperText?: boolean
  /** Skeleton variant (input, textarea, select) */
  variant?: 'input' | 'textarea' | 'select'
  /** Additional className */
  className?: string
}

export function FormFieldSkeleton({
  showHelperText = false,
  variant = 'input',
  className,
}: FormFieldSkeletonProps) {
  return (
    <div className={clsx('animate-pulse', className)} aria-busy="true">
      {/* Label skeleton */}
      <div className="mb-3 h-5 w-24 rounded bg-zinc-200 dark:bg-zinc-700" />

      {/* Control skeleton */}
      {variant === 'textarea' ? (
        <div className="h-24 w-full rounded-lg bg-zinc-200 dark:bg-zinc-700" />
      ) : (
        <div className="h-10 w-full rounded-lg bg-zinc-200 dark:bg-zinc-700" />
      )}

      {/* Helper text skeleton */}
      {showHelperText && (
        <div className="mt-3 h-4 w-48 rounded bg-zinc-200 dark:bg-zinc-700" />
      )}
    </div>
  )
}

// =============================================================================
// Compound FormField Component
// =============================================================================

/**
 * FormField - A composed molecule that combines label, input control, and helper/error text
 *
 * Per `component-specs-sxtnt.md` §1.3:
 * - Label: slate-700, 14px, medium weight, 4px margin-bottom
 * - Helper text: slate-500, 12px, 4px margin-top
 * - Error text: red-600, 12px, 4px margin-top
 * - Error state: border-red-500, icon indicator
 *
 * Accessibility:
 * - Label associated via id/for
 * - Error state uses aria-invalid="true" and aria-describedby
 * - Required fields marked with aria-required
 */
export const FormField = {
  Input: FormFieldInput,
  Textarea: FormFieldTextarea,
  Select: FormFieldSelect,
  Skeleton: FormFieldSkeleton,
}
