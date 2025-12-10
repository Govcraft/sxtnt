/**
 * sxtnt Semantic Design Tokens
 *
 * TypeScript exports of semantic token mappings.
 * These reference CSS custom properties for theme support.
 */

// =============================================================================
// Surface Colors
// =============================================================================

export const surface = {
  primary: 'var(--surface-primary)',
  secondary: 'var(--surface-secondary)',
  tertiary: 'var(--surface-tertiary)',
  invert: 'var(--surface-invert)',
} as const;

// =============================================================================
// Text Colors
// =============================================================================

export const text = {
  primary: 'var(--text-primary)',
  secondary: 'var(--text-secondary)',
  tertiary: 'var(--text-tertiary)',
  muted: 'var(--text-muted)',
  invert: 'var(--text-invert)',
} as const;

// =============================================================================
// Action Colors
// =============================================================================

export const action = {
  primary: 'var(--action-primary)',
  primaryHover: 'var(--action-primary-hover)',
  primaryPressed: 'var(--action-primary-pressed)',
  secondary: 'var(--action-secondary)',
  secondaryHover: 'var(--action-secondary-hover)',
  destructive: 'var(--action-destructive)',
  destructiveHover: 'var(--action-destructive-hover)',
} as const;

// =============================================================================
// Status Colors
// =============================================================================

export const status = {
  success: {
    bg: 'var(--status-success-bg)',
    text: 'var(--status-success-text)',
    border: 'var(--status-success-border)',
    icon: 'var(--status-success-icon)',
  },
  warning: {
    bg: 'var(--status-warning-bg)',
    text: 'var(--status-warning-text)',
    border: 'var(--status-warning-border)',
    icon: 'var(--status-warning-icon)',
  },
  error: {
    bg: 'var(--status-error-bg)',
    text: 'var(--status-error-text)',
    border: 'var(--status-error-border)',
    icon: 'var(--status-error-icon)',
  },
  info: {
    bg: 'var(--status-info-bg)',
    text: 'var(--status-info-text)',
    border: 'var(--status-info-border)',
    icon: 'var(--status-info-icon)',
  },
} as const;

// =============================================================================
// Demand Signal Colors (sxtnt-specific)
// =============================================================================

export const signal = {
  high: {
    bg: 'var(--signal-high-bg)',
    text: 'var(--signal-high-text)',
    border: 'var(--signal-high-border)',
  },
  medium: {
    bg: 'var(--signal-medium-bg)',
    text: 'var(--signal-medium-text)',
    border: 'var(--signal-medium-border)',
  },
  low: {
    bg: 'var(--signal-low-bg)',
    text: 'var(--signal-low-text)',
    border: 'var(--signal-low-border)',
  },
} as const;

export type SignalLevel = keyof typeof signal;

// =============================================================================
// Trend Indicator Colors
// =============================================================================

export const trend = {
  growing: {
    text: 'var(--trend-growing-text)',
    icon: 'var(--trend-growing-icon)',
  },
  stable: {
    text: 'var(--trend-stable-text)',
    icon: 'var(--trend-stable-icon)',
  },
  declining: {
    text: 'var(--trend-declining-text)',
    icon: 'var(--trend-declining-icon)',
  },
} as const;

export type TrendDirection = keyof typeof trend;

// =============================================================================
// AI/Confidence Colors
// =============================================================================

export const ai = {
  bg: 'var(--ai-indicator-bg)',
  text: 'var(--ai-indicator-text)',
  border: 'var(--ai-indicator-border)',
  icon: 'var(--ai-indicator-icon)',
} as const;

export const confidence = {
  high: 'var(--confidence-high)',
  medium: 'var(--confidence-medium)',
  low: 'var(--confidence-low)',
} as const;

export type ConfidenceLevel = keyof typeof confidence;

// =============================================================================
// Border Colors
// =============================================================================

export const border = {
  default: 'var(--border-default)',
  strong: 'var(--border-strong)',
  subtle: 'var(--border-subtle)',
  focus: 'var(--border-focus)',
} as const;

// =============================================================================
// Utility Functions
// =============================================================================

/**
 * Get the confidence level based on a percentage
 */
export function getConfidenceLevel(percentage: number): ConfidenceLevel {
  if (percentage >= 80) return 'high';
  if (percentage >= 50) return 'medium';
  return 'low';
}

/**
 * Get status type from roadmap goal status
 */
export type GoalStatus = 'planned' | 'in_progress' | 'completed' | 'deferred';

export const goalStatusMap: Record<GoalStatus, keyof typeof status> = {
  planned: 'info',
  in_progress: 'info',
  completed: 'success',
  deferred: 'warning',
} as const;
