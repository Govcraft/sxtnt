/**
 * Client Wrapper for SettingsPage
 * Handles client-side state and interactions for settings
 */

'use client'

import { useState, useCallback } from 'react'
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

// =============================================================================
// Types
// =============================================================================

export interface UserData {
  name: string
  email: string
  avatar?: string
}

export interface RepositoryData {
  fullName: string
  lastSync?: Date
}

interface Props {
  user: UserData
  repositories: RepositoryData[]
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
  signOutAction,
}: Props) {
  const router = useRouter()

  // State
  const [activeSection, setActiveSection] = useState<SettingsSection>('ai-configuration')
  const [saving, setSaving] = useState(false)
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)

  // AI Configuration state
  const [apiKey, setApiKey] = useState('')
  const [apiStatus] = useState<APIConnectionStatus>('unconfigured')
  const [aiFeatures, setAIFeatures] = useState<AIFeature[]>(defaultAIFeatures)
  const [usageStats] = useState<UsageStats>({
    apiCalls: 0,
    maxCalls: 10000,
    estimatedCost: 0,
  })

  // Repository state
  const [repositoryConfigs, setRepositoryConfigs] = useState<RepositoryConfig[]>(
    repositories.map((repo) => ({
      fullName: repo.fullName,
      syncEnabled: true,
      lastSync: repo.lastSync,
      syncInterval: 60,
    }))
  )

  // Preferences state
  const [preferences, setPreferences] = useState<PreferencesConfig>(defaultPreferences)

  // Privacy state
  const [privacy, setPrivacy] = useState<PrivacyConfig>(defaultPrivacy)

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
    console.log(`Syncing repository: ${repoFullName}`)
    // TODO: Implement actual sync
  }, [])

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
    // TODO: Implement repository connection flow
    console.log('Connect repository clicked')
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
    // TODO: Implement account deletion with confirmation
    console.log('Delete account clicked')
  }, [])

  const handleSaveChanges = useCallback(async () => {
    setSaving(true)
    try {
      // TODO: Implement actual save logic
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setHasUnsavedChanges(false)
    } finally {
      setSaving(false)
    }
  }, [])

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
