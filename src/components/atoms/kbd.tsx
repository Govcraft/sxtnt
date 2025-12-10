import * as React from 'react'
import clsx from 'clsx'

export type KbdSize = 'xs' | 'sm' | 'md'
export type KbdVariant = 'default' | 'outline' | 'subtle'

export interface KbdProps extends React.HTMLAttributes<HTMLElement> {
  /** Size of the keyboard indicator */
  size?: KbdSize
  /** Visual variant */
  variant?: KbdVariant
  /** Whether to use monospace font */
  mono?: boolean
  /** The keyboard shortcut(s) to display */
  children: React.ReactNode
}

/**
 * Kbd component for displaying keyboard shortcuts
 *
 * Per `screen-mockups-sxtnt.md` §5.1:
 * - Font: text-xs mono
 * - Background: slate-100
 * - Border-radius: rounded
 * - Padding: px-1
 *
 * @example
 * ```tsx
 * <Kbd>⌘K</Kbd>
 * <Kbd>Ctrl</Kbd> + <Kbd>C</Kbd>
 * <KbdCombo keys={['⌘', 'K']} />
 * ```
 */
export function Kbd({
  className,
  size = 'sm',
  variant = 'default',
  mono = true,
  children,
  ...props
}: KbdProps) {
  const sizeClasses: Record<KbdSize, string> = {
    xs: 'px-1 py-0.5 text-[10px] min-w-4',
    sm: 'px-1.5 py-0.5 text-xs min-w-5',
    md: 'px-2 py-1 text-sm min-w-6',
  }

  const variantClasses: Record<KbdVariant, string> = {
    default: clsx(
      'bg-slate-100 text-slate-700 border border-slate-200',
      'dark:bg-zinc-700 dark:text-zinc-200 dark:border-zinc-600',
      // Subtle shadow for 3D effect
      'shadow-[0_1px_0_0_theme(colors.slate.300)] dark:shadow-[0_1px_0_0_theme(colors.zinc.500)]'
    ),
    outline: clsx(
      'bg-transparent text-slate-600 border border-slate-300',
      'dark:text-zinc-300 dark:border-zinc-500'
    ),
    subtle: clsx(
      'bg-slate-50 text-slate-500 border border-transparent',
      'dark:bg-zinc-800 dark:text-zinc-400'
    ),
  }

  return (
    <kbd
      className={clsx(
        // Base styles
        'inline-flex items-center justify-center',
        'rounded',
        'font-medium',
        'leading-none',
        'select-none',
        // Font family
        mono && 'font-mono',
        // Size
        sizeClasses[size],
        // Variant
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </kbd>
  )
}

/**
 * Props for KbdCombo component
 */
export interface KbdComboProps extends Omit<KbdProps, 'children'> {
  /** Array of keys to display */
  keys: string[]
  /** Separator between keys */
  separator?: '+' | 'then' | 'or' | React.ReactNode
  /** Whether to show visual separator */
  showSeparator?: boolean
}

/**
 * KbdCombo component for displaying multi-key shortcuts
 *
 * @example
 * ```tsx
 * <KbdCombo keys={['⌘', 'K']} />
 * <KbdCombo keys={['Ctrl', 'Shift', 'P']} separator="+" />
 * <KbdCombo keys={['G', 'D']} separator="then" />
 * ```
 */
export function KbdCombo({
  keys,
  separator = '+',
  showSeparator = true,
  size,
  variant,
  mono,
  className,
  ...props
}: KbdComboProps) {
  const getSeparatorElement = () => {
    if (!showSeparator) return null

    if (typeof separator === 'string') {
      const separatorText: Record<string, string> = {
        '+': '',
        then: 'then',
        or: 'or',
      }

      if (separator === '+') {
        return null // No visible separator, just spacing
      }

      return (
        <span className="text-slate-400 dark:text-zinc-500 text-xs mx-1">
          {separatorText[separator]}
        </span>
      )
    }

    return separator
  }

  return (
    <span
      className={clsx('inline-flex items-center gap-0.5', className)}
      aria-label={`Keyboard shortcut: ${keys.join(' ')}`}
      {...props}
    >
      {keys.map((key, index) => (
        <React.Fragment key={index}>
          <Kbd size={size} variant={variant} mono={mono}>
            {key}
          </Kbd>
          {index < keys.length - 1 && getSeparatorElement()}
        </React.Fragment>
      ))}
    </span>
  )
}

/**
 * Common keyboard symbols for convenience
 */
export const KeySymbols = {
  // macOS
  command: '⌘',
  cmd: '⌘',
  option: '⌥',
  opt: '⌥',
  alt: '⌥',
  shift: '⇧',
  control: '⌃',
  ctrl: '⌃',
  capsLock: '⇪',
  fn: 'fn',
  delete: '⌫',
  forwardDelete: '⌦',
  return: '↩',
  enter: '↩',
  tab: '⇥',
  escape: '⎋',
  esc: '⎋',

  // Arrows
  up: '↑',
  down: '↓',
  left: '←',
  right: '→',

  // Other
  space: '␣',
  pageUp: 'PgUp',
  pageDown: 'PgDn',
  home: 'Home',
  end: 'End',
} as const
