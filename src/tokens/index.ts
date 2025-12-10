/**
 * sxtnt Design Tokens - Barrel Export
 *
 * Central export point for all design tokens
 */

// Primitives
export {
  colors,
  spacing,
  spacingPx,
  fontFamily,
  fontSize,
  fontSizePx,
  lineHeight,
  fontWeight,
  borderRadius,
  boxShadow,
  duration,
  easing,
  components,
  iconSize,
  avatarSize,
} from './primitives';

// Semantic tokens
export {
  surface,
  text,
  action,
  status,
  signal,
  trend,
  ai,
  confidence,
  border,
  getConfidenceLevel,
  goalStatusMap,
} from './semantic';

// Types
export type {
  SignalLevel,
  TrendDirection,
  ConfidenceLevel,
  GoalStatus,
} from './semantic';
