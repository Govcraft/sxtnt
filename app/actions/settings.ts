/**
 * Settings Server Actions
 * Persist and retrieve user settings using cookies
 */

'use server'

import { cookies } from 'next/headers'

// =============================================================================
// Types
// =============================================================================

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system'
  compactMode: boolean
  showKeyboardShortcuts: boolean
  defaultSort: 'priority' | 'date' | 'demand'
}

export interface PrivacySettings {
  shareUsageData: boolean
  allowCrashReporting: boolean
}

export interface AIFeatureSettings {
  [featureId: string]: boolean
}

export interface UserSettings {
  preferences: UserPreferences
  privacy: PrivacySettings
  aiFeatures: AIFeatureSettings
  apiKeyConfigured: boolean
}

// Cookie names
const PREFERENCES_COOKIE = 'sxtnt-preferences'
const PRIVACY_COOKIE = 'sxtnt-privacy'
const AI_FEATURES_COOKIE = 'sxtnt-ai-features'
const API_KEY_CONFIGURED_COOKIE = 'sxtnt-api-key-configured'

// Default values
const defaultPreferences: UserPreferences = {
  theme: 'system',
  compactMode: false,
  showKeyboardShortcuts: true,
  defaultSort: 'priority',
}

const defaultPrivacy: PrivacySettings = {
  shareUsageData: false,
  allowCrashReporting: true,
}

const defaultAIFeatures: AIFeatureSettings = {
  'priority-scoring': true,
  'living-summary': true,
  'theme-detection': true,
  'duplicate-detection': false,
}

// Cookie options - 1 year expiry
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  maxAge: 60 * 60 * 24 * 365, // 1 year
  path: '/',
}

// =============================================================================
// Get Settings
// =============================================================================

export async function getSettings(): Promise<UserSettings> {
  const cookieStore = await cookies()

  // Parse preferences
  let preferences = defaultPreferences
  const preferencesValue = cookieStore.get(PREFERENCES_COOKIE)?.value
  if (preferencesValue) {
    try {
      preferences = { ...defaultPreferences, ...JSON.parse(preferencesValue) }
    } catch {
      // Use defaults on parse error
    }
  }

  // Parse privacy
  let privacy = defaultPrivacy
  const privacyValue = cookieStore.get(PRIVACY_COOKIE)?.value
  if (privacyValue) {
    try {
      privacy = { ...defaultPrivacy, ...JSON.parse(privacyValue) }
    } catch {
      // Use defaults on parse error
    }
  }

  // Parse AI features
  let aiFeatures = defaultAIFeatures
  const aiFeaturesValue = cookieStore.get(AI_FEATURES_COOKIE)?.value
  if (aiFeaturesValue) {
    try {
      aiFeatures = { ...defaultAIFeatures, ...JSON.parse(aiFeaturesValue) }
    } catch {
      // Use defaults on parse error
    }
  }

  // Check if API key is configured
  const apiKeyConfigured = cookieStore.get(API_KEY_CONFIGURED_COOKIE)?.value === 'true'

  return {
    preferences,
    privacy,
    aiFeatures,
    apiKeyConfigured,
  }
}

// =============================================================================
// Save Settings
// =============================================================================

export async function savePreferences(preferences: Partial<UserPreferences>): Promise<void> {
  const cookieStore = await cookies()
  const current = await getSettings()
  const updated = { ...current.preferences, ...preferences }
  cookieStore.set(PREFERENCES_COOKIE, JSON.stringify(updated), cookieOptions)
}

export async function savePrivacy(privacy: Partial<PrivacySettings>): Promise<void> {
  const cookieStore = await cookies()
  const current = await getSettings()
  const updated = { ...current.privacy, ...privacy }
  cookieStore.set(PRIVACY_COOKIE, JSON.stringify(updated), cookieOptions)
}

export async function saveAIFeature(featureId: string, enabled: boolean): Promise<void> {
  const cookieStore = await cookies()
  const current = await getSettings()
  const updated = { ...current.aiFeatures, [featureId]: enabled }
  cookieStore.set(AI_FEATURES_COOKIE, JSON.stringify(updated), cookieOptions)
}

export async function saveAllAIFeatures(features: AIFeatureSettings): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.set(AI_FEATURES_COOKIE, JSON.stringify(features), cookieOptions)
}

export async function setApiKeyConfigured(configured: boolean): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.set(API_KEY_CONFIGURED_COOKIE, String(configured), cookieOptions)
}

// =============================================================================
// Save All Settings
// =============================================================================

export async function saveAllSettings(settings: {
  preferences?: Partial<UserPreferences>
  privacy?: Partial<PrivacySettings>
  aiFeatures?: AIFeatureSettings
}): Promise<void> {
  const cookieStore = await cookies()
  const current = await getSettings()

  if (settings.preferences) {
    const updated = { ...current.preferences, ...settings.preferences }
    cookieStore.set(PREFERENCES_COOKIE, JSON.stringify(updated), cookieOptions)
  }

  if (settings.privacy) {
    const updated = { ...current.privacy, ...settings.privacy }
    cookieStore.set(PRIVACY_COOKIE, JSON.stringify(updated), cookieOptions)
  }

  if (settings.aiFeatures) {
    cookieStore.set(AI_FEATURES_COOKIE, JSON.stringify(settings.aiFeatures), cookieOptions)
  }
}
