/**
 * Client Wrapper for SettingsPage
 * Handles client-side state and interactions for settings
 */

'use client'

import { useState, useCallback, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import {
  SettingsPage,
  type SettingsSection,
  type AIFeature,
  type APIConnectionStatus,
  type UsageStats,
  type RepositoryConfig,
  type PreferencesConfig,
  type PrivacyConfig,
} from '@/src/components/organisms/settings-page'
import {
  saveAllSettings,
  type UserSettings,
  type UserPreferences,
  type PrivacySettings,
  type AIFeatureSettings,
} from '@/app/actions/settings'
import { syncRepository, trackRepository } from '@/app/actions/repository'

// =============================================================================
// Types
// =============================================================================

export interface UserData {
  name: string
  email: string
  avatar?: string
}

export interface RepositoryData {
  id?: number
  githubId: number
  owner: string
  name: string
  fullName: string
  lastSync?: Date
  syncStatus?: string
  issueCount?: number
  analyzedCount?: number
  isTracked: boolean
}

interface Props {
  user: UserData
  repositories: RepositoryData[]
  initialSettings: UserSettings
  signOutAction: () => Promise<void>
}

// =============================================================================
// Default Configuration
// =============================================================================

const defaultAIFeatures: AIFeature[] = [
  {
    id: 'priority-scoring',
    name: 'Priority Scoring',
    description: 'AI-powered priority scoring based on issue content and context',
    enabled: true,
  },
  {
    id: 'living-summary',
    name: 'Living Summary',
    description: 'Automatically generate and update issue summaries',
    enabled: true,
  },
  {
    id: 'theme-detection',
    name: 'Theme Detection',
    description: 'Identify patterns and themes across issues',
    enabled: true,
  },
  {
    id: 'duplicate-detection',
    name: 'Duplicate Detection',
    description: 'Find and flag potential duplicate issues',
    enabled: false,
  },
]

const defaultPreferences: PreferencesConfig = {
  theme: 'system',
  compactMode: false,
  showKeyboardShortcuts: true,
  defaultSort: 'priority',
}

const defaultPrivacy: PrivacyConfig = {
  shareUsageData: true,
  allowCrashReporting: true,
}

// =============================================================================
// Component
// =============================================================================

export function SettingsWrapper({
  user,
  repositories,
  initialSettings,
  signOutAction,
}: Props) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  // State
  const [activeSection, setActiveSection] = useState<SettingsSection>('ai-configuration')
  const [saving, setSaving] = useState(false)
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)

  // AI Configuration state - initialize from saved settings
  const [apiKey, setApiKey] = useState('')
  const [apiStatus] = useState<APIConnectionStatus>(
    initialSettings.apiKeyConfigured ? 'connected' : 'unconfigured'
  )
  const [aiFeatures, setAIFeatures] = useState<AIFeature[]>(
    defaultAIFeatures.map((f) => ({
      ...f,
      enabled: initialSettings.aiFeatures[f.id] ?? f.enabled,
    }))
  )
  const [usageStats] = useState<UsageStats>({
    apiCalls: 0,
    maxCalls: 10000,
    estimatedCost: 0,
  })

  // Repository state - map from initial data including sync status from backend
  const [repositoryConfigs, setRepositoryConfigs] = useState<RepositoryConfig[]>(
    repositories.map((repo) => ({
      fullName: repo.fullName,
      syncEnabled: repo.isTracked,
      lastSync: repo.lastSync,
      syncInterval: 60,
    }))
  )

  // Keep track of repo data for sync operations
  const repoDataMap = new Map(repositories.map((r) => [r.fullName, r]))

  // Preferences state - initialize from saved settings
  const [preferences, setPreferences] = useState<PreferencesConfig>(initialSettings.preferences)

  // Privacy state - initialize from saved settings
  const [privacy, setPrivacy] = useState<PrivacyConfig>(initialSettings.privacy)

  // Handlers
  const handleSectionChange = useCallback((section: SettingsSection) => {
    setActiveSection(section)
  }, [])

  const handleApiKeyChange = useCallback((key: string) => {
    setApiKey(key)
    setHasUnsavedChanges(true)
  }, [])

  const handleAIFeatureToggle = useCallback((featureId: string, enabled: boolean) => {
    setAIFeatures((prev) =>
      prev.map((f) => (f.id === featureId ? { ...f, enabled } : f))
    )
    setHasUnsavedChanges(true)
  }, [])

  const handleSyncNow = useCallback(async (repoFullName: string) => {
    setSaving(true)
    try {
      const repoData = repoDataMap.get(repoFullName)
      if (!repoData) {
        throw new Error(`Repository not found: ${repoFullName}`)
      }

      let repoId = repoData.id

      // If repository is not tracked yet, track it first
      if (!repoData.isTracked || !repoId) {
        const trackedRepo = await trackRepository(
          repoData.githubId,
          repoData.owner,
          repoData.name
        )
        repoId = trackedRepo.id
      }

      // Trigger sync via backend API
      await syncRepository(repoId)

      // Update the local sync timestamp
      setRepositoryConfigs((prev) =>
        prev.map((r) =>
          r.fullName === repoFullName
            ? { ...r, lastSync: new Date(), syncEnabled: true }
            : r
        )
      )

      // Trigger Next.js revalidation to re-fetch all data
      router.refresh()
    } catch (error) {
      console.error('Failed to sync repository:', error)
    } finally {
      setSaving(false)
    }
  }, [router, repoDataMap])

  const handleRepositoryChange = useCallback(
    (repoFullName: string, config: Partial<RepositoryConfig>) => {
      setRepositoryConfigs((prev) =>
        prev.map((r) => (r.fullName === repoFullName ? { ...r, ...config } : r))
      )
      setHasUnsavedChanges(true)
    },
    []
  )

  const handleConnectRepository = useCallback(() => {
    // Open GitHub's installed apps settings to manage repository access
    window.open('https://github.com/settings/installations', '_blank')
  }, [])

  const handleDisconnectRepository = useCallback((repoFullName: string) => {
    setRepositoryConfigs((prev) => prev.filter((r) => r.fullName !== repoFullName))
    setHasUnsavedChanges(true)
  }, [])

  const handlePreferencesChange = useCallback((newPreferences: Partial<PreferencesConfig>) => {
    setPreferences((prev) => ({ ...prev, ...newPreferences }))
    setHasUnsavedChanges(true)
  }, [])

  const handlePrivacyChange = useCallback((newPrivacy: Partial<PrivacyConfig>) => {
    setPrivacy((prev) => ({ ...prev, ...newPrivacy }))
    setHasUnsavedChanges(true)
  }, [])

  const handleSignOut = useCallback(async () => {
    await signOutAction()
  }, [signOutAction])

  const handleDeleteAccount = useCallback(() => {
    // Show confirmation and sign out - actual data deletion would require backend
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      signOutAction()
    }
  }, [signOutAction])

  const handleSaveChanges = useCallback(async () => {
    setSaving(true)
    try {
      // Build AI features map
      const aiFeatureSettings: AIFeatureSettings = {}
      for (const feature of aiFeatures) {
        aiFeatureSettings[feature.id] = feature.enabled
      }

      // Save all settings to cookies
      await saveAllSettings({
        preferences: {
          theme: preferences.theme,
          compactMode: preferences.compactMode,
          showKeyboardShortcuts: preferences.showKeyboardShortcuts,
          defaultSort: preferences.defaultSort,
        },
        privacy: {
          shareUsageData: privacy.shareUsageData,
          allowCrashReporting: privacy.allowCrashReporting,
        },
        aiFeatures: aiFeatureSettings,
      })

      setHasUnsavedChanges(false)
      router.refresh()
    } finally {
      setSaving(false)
    }
  }, [aiFeatures, preferences, privacy, router])

  return (
    <SettingsPage
      activeSection={activeSection}
      onSectionChange={handleSectionChange}
      saving={saving}
      // AI Configuration
      apiKey={apiKey ? '••••••••••••' + apiKey.slice(-4) : undefined}
      apiStatus={apiStatus}
      aiFeatures={aiFeatures}
      usageStats={usageStats}
      onApiKeyChange={handleApiKeyChange}
      onAIFeatureToggle={handleAIFeatureToggle}
      // Repository
      repositories={repositoryConfigs}
      onSyncNow={handleSyncNow}
      onRepositoryChange={handleRepositoryChange}
      onConnectRepository={handleConnectRepository}
      onDisconnectRepository={handleDisconnectRepository}
      // Preferences
      preferences={preferences}
      onPreferencesChange={handlePreferencesChange}
      // Privacy
      privacy={privacy}
      onPrivacyChange={handlePrivacyChange}
      // Account
      userName={user.name}
      userEmail={user.email}
      userAvatar={user.avatar}
      onSignOut={handleSignOut}
      onDeleteAccount={handleDeleteAccount}
      // General
      onSaveChanges={handleSaveChanges}
      hasUnsavedChanges={hasUnsavedChanges}
    />
  )
}
