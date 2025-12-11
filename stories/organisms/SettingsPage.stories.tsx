import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import {
  SettingsPage,
  SettingsPageSkeleton,
  type SettingsSection,
  type AIFeature,
  type RepositoryConfig,
  type PreferencesConfig,
  type PrivacyConfig,
  type UsageStats,
  type APIConnectionStatus,
} from '@/src/components/organisms/settings-page'

const meta: Meta<typeof SettingsPage> = {
  title: 'Organisms/SettingsPage',
  component: SettingsPage,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Settings Page provides configuration options for AI features, repository management, user preferences, privacy settings, and account management. Per wireframes WF-9, features sidebar navigation with multiple sections.',
      },
    },
  },
  argTypes: {
    activeSection: {
      control: 'select',
      options: ['ai-configuration', 'repository', 'preferences', 'privacy', 'account'],
    },
    apiStatus: {
      control: 'select',
      options: ['connected', 'error', 'unconfigured'],
    },
    loading: { control: 'boolean' },
    saving: { control: 'boolean' },
    hasUnsavedChanges: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof SettingsPage>

// =============================================================================
// Sample Data
// =============================================================================

const sampleAIFeatures: AIFeature[] = [
  {
    id: 'priority-scoring',
    name: 'Priority scoring',
    description: 'Suggest priority based on signals',
    enabled: true,
  },
  {
    id: 'living-summaries',
    name: 'Living summaries',
    description: 'Auto-generate issue summaries',
    enabled: true,
  },
  {
    id: 'theme-detection',
    name: 'Theme detection',
    description: 'Automatically cluster related issues',
    enabled: true,
  },
  {
    id: 'semantic-search',
    name: 'Semantic search',
    description: 'Natural language search queries',
    enabled: true,
  },
  {
    id: 'suggested-links',
    name: 'Suggested issue links',
    description: 'Recommend similar/duplicate issues',
    enabled: false,
  },
]

const sampleUsageStats: UsageStats = {
  apiCalls: 1234,
  estimatedCost: 2.34,
}

const sampleRepositories: RepositoryConfig[] = [
  {
    fullName: 'owner/repo-name',
    syncEnabled: true,
    lastSync: new Date(Date.now() - 2 * 60 * 1000),
    syncInterval: 15,
  },
  {
    fullName: 'owner/another-repo',
    syncEnabled: false,
    lastSync: new Date(Date.now() - 24 * 60 * 60 * 1000),
    syncInterval: 30,
  },
]

const samplePreferences: PreferencesConfig = {
  theme: 'system',
  compactMode: false,
  showKeyboardShortcuts: true,
  defaultSort: 'priority',
}

const samplePrivacy: PrivacyConfig = {
  shareUsageData: false,
  allowCrashReporting: true,
}

// =============================================================================
// Interactive Wrapper
// =============================================================================

function SettingsPageWrapper(props: Partial<React.ComponentProps<typeof SettingsPage>>) {
  const [activeSection, setActiveSection] = useState<SettingsSection>('ai-configuration')
  const [apiKey, setApiKey] = useState('sk-proj-abc123xyz789Hx7j')
  const [aiFeatures, setAIFeatures] = useState(sampleAIFeatures)
  const [repositories, setRepositories] = useState(sampleRepositories)
  const [preferences, setPreferences] = useState(samplePreferences)
  const [privacy, setPrivacy] = useState(samplePrivacy)
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
  const [saving, setSaving] = useState(false)

  const handleFeatureToggle = (featureId: string, enabled: boolean) => {
    setAIFeatures((prev) =>
      prev.map((f) => (f.id === featureId ? { ...f, enabled } : f))
    )
    setHasUnsavedChanges(true)
  }

  const handlePreferencesChange = (changes: Partial<PreferencesConfig>) => {
    setPreferences((prev) => ({ ...prev, ...changes }))
    setHasUnsavedChanges(true)
  }

  const handlePrivacyChange = (changes: Partial<PrivacyConfig>) => {
    setPrivacy((prev) => ({ ...prev, ...changes }))
    setHasUnsavedChanges(true)
  }

  const handleRepositoryChange = (fullName: string, config: Partial<RepositoryConfig>) => {
    setRepositories((prev) =>
      prev.map((r) => (r.fullName === fullName ? { ...r, ...config } : r))
    )
    setHasUnsavedChanges(true)
  }

  const handleSaveChanges = async () => {
    setSaving(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setSaving(false)
    setHasUnsavedChanges(false)
    console.log('Settings saved!')
  }

  return (
    <div className="mx-auto max-w-5xl">
      <SettingsPage
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        apiKey={apiKey}
        apiStatus="connected"
        aiFeatures={aiFeatures}
        usageStats={sampleUsageStats}
        onApiKeyChange={(key) => {
          setApiKey(key)
          setHasUnsavedChanges(true)
        }}
        onAIFeatureToggle={handleFeatureToggle}
        repositories={repositories}
        onSyncNow={(repo) => console.log('Sync:', repo)}
        onRepositoryChange={handleRepositoryChange}
        onConnectRepository={() => console.log('Connect repository')}
        onDisconnectRepository={(repo) => {
          setRepositories((prev) => prev.filter((r) => r.fullName !== repo))
          setHasUnsavedChanges(true)
        }}
        preferences={preferences}
        onPreferencesChange={handlePreferencesChange}
        privacy={privacy}
        onPrivacyChange={handlePrivacyChange}
        userName="Priya Sharma"
        userEmail="priya@example.com"
        userAvatar="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=128&h=128&fit=crop&crop=face"
        onSignOut={() => console.log('Sign out')}
        onDeleteAccount={() => console.log('Delete account')}
        onSaveChanges={handleSaveChanges}
        hasUnsavedChanges={hasUnsavedChanges}
        saving={saving}
        {...props}
      />
    </div>
  )
}

// =============================================================================
// Stories - Default and Sections
// =============================================================================

/**
 * Default Settings Page with all sections available
 */
export const Default: Story = {
  render: () => <SettingsPageWrapper />,
}

/**
 * AI Configuration section - main settings view per WF-9
 */
export const AIConfigurationSection: Story = {
  render: () => (
    <div className="mx-auto max-w-5xl">
      <SettingsPage
        activeSection="ai-configuration"
        apiKey="sk-proj-abc123xyz789Hx7j"
        apiStatus="connected"
        aiFeatures={sampleAIFeatures}
        usageStats={sampleUsageStats}
        onApiKeyChange={(key) => console.log('API key changed:', key)}
        onAIFeatureToggle={(id, enabled) => console.log('Toggle:', id, enabled)}
        onSaveChanges={() => console.log('Save')}
        hasUnsavedChanges={false}
      />
    </div>
  ),
}

/**
 * Repository section showing connected repos
 */
export const RepositorySection: Story = {
  render: () => (
    <div className="mx-auto max-w-5xl">
      <SettingsPage
        activeSection="repository"
        repositories={sampleRepositories}
        onSyncNow={(repo) => console.log('Sync:', repo)}
        onRepositoryChange={(repo, config) => console.log('Change:', repo, config)}
        onConnectRepository={() => console.log('Connect')}
        onDisconnectRepository={(repo) => console.log('Disconnect:', repo)}
        onSaveChanges={() => console.log('Save')}
        hasUnsavedChanges={false}
      />
    </div>
  ),
}

/**
 * Preferences section with theme and display options
 */
export const PreferencesSection: Story = {
  render: () => {
    const [preferences, setPreferences] = useState(samplePreferences)

    return (
      <div className="mx-auto max-w-5xl">
        <SettingsPage
          activeSection="preferences"
          preferences={preferences}
          onPreferencesChange={(changes) =>
            setPreferences((prev) => ({ ...prev, ...changes }))
          }
          onSaveChanges={() => console.log('Save')}
          hasUnsavedChanges={false}
        />
      </div>
    )
  },
}

/**
 * Privacy section with data sharing options
 */
export const PrivacySection: Story = {
  render: () => {
    const [privacy, setPrivacy] = useState(samplePrivacy)

    return (
      <div className="mx-auto max-w-5xl">
        <SettingsPage
          activeSection="privacy"
          privacy={privacy}
          onPrivacyChange={(changes) => setPrivacy((prev) => ({ ...prev, ...changes }))}
          onSaveChanges={() => console.log('Save')}
          hasUnsavedChanges={false}
        />
      </div>
    )
  },
}

/**
 * Account section with user info and actions
 */
export const AccountSection: Story = {
  render: () => (
    <div className="mx-auto max-w-5xl">
      <SettingsPage
        activeSection="account"
        userName="Priya Sharma"
        userEmail="priya@example.com"
        userAvatar="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=128&h=128&fit=crop&crop=face"
        onSignOut={() => console.log('Sign out')}
        onDeleteAccount={() => console.log('Delete account')}
      />
    </div>
  ),
}

// =============================================================================
// Stories - API Status States
// =============================================================================

/**
 * API key not configured
 */
export const APIUnconfigured: Story = {
  render: () => (
    <div className="mx-auto max-w-5xl">
      <SettingsPage
        activeSection="ai-configuration"
        apiKey=""
        apiStatus="unconfigured"
        aiFeatures={sampleAIFeatures.map((f) => ({ ...f, enabled: false }))}
        onApiKeyChange={(key) => console.log('API key:', key)}
        onAIFeatureToggle={(id, enabled) => console.log('Toggle:', id, enabled)}
        onSaveChanges={() => console.log('Save')}
        hasUnsavedChanges={false}
      />
    </div>
  ),
}

/**
 * API key with connection error
 */
export const APIConnectionError: Story = {
  render: () => (
    <div className="mx-auto max-w-5xl">
      <SettingsPage
        activeSection="ai-configuration"
        apiKey="sk-invalid-key-12345"
        apiStatus="error"
        aiFeatures={sampleAIFeatures}
        onApiKeyChange={(key) => console.log('API key:', key)}
        onAIFeatureToggle={(id, enabled) => console.log('Toggle:', id, enabled)}
        onSaveChanges={() => console.log('Save')}
        hasUnsavedChanges={false}
      />
    </div>
  ),
}

/**
 * API connected and working
 */
export const APIConnected: Story = {
  render: () => (
    <div className="mx-auto max-w-5xl">
      <SettingsPage
        activeSection="ai-configuration"
        apiKey="sk-proj-abc123xyz789Hx7j"
        apiStatus="connected"
        aiFeatures={sampleAIFeatures}
        usageStats={sampleUsageStats}
        onApiKeyChange={(key) => console.log('API key:', key)}
        onAIFeatureToggle={(id, enabled) => console.log('Toggle:', id, enabled)}
        onSaveChanges={() => console.log('Save')}
        hasUnsavedChanges={false}
      />
    </div>
  ),
}

// =============================================================================
// Stories - Repository States
// =============================================================================

/**
 * No repositories connected (first-time user)
 */
export const NoRepositories: Story = {
  render: () => (
    <div className="mx-auto max-w-5xl">
      <SettingsPage
        activeSection="repository"
        repositories={[]}
        onConnectRepository={() => console.log('Connect repository')}
        onSaveChanges={() => console.log('Save')}
        hasUnsavedChanges={false}
      />
    </div>
  ),
}

/**
 * Single repository connected
 */
export const SingleRepository: Story = {
  render: () => (
    <div className="mx-auto max-w-5xl">
      <SettingsPage
        activeSection="repository"
        repositories={[sampleRepositories[0]]}
        onSyncNow={(repo) => console.log('Sync:', repo)}
        onRepositoryChange={(repo, config) => console.log('Change:', repo, config)}
        onConnectRepository={() => console.log('Connect')}
        onDisconnectRepository={(repo) => console.log('Disconnect:', repo)}
        onSaveChanges={() => console.log('Save')}
        hasUnsavedChanges={false}
      />
    </div>
  ),
}

/**
 * Multiple repositories connected
 */
export const MultipleRepositories: Story = {
  render: () => (
    <div className="mx-auto max-w-5xl">
      <SettingsPage
        activeSection="repository"
        repositories={[
          ...sampleRepositories,
          {
            fullName: 'org/third-repo',
            syncEnabled: true,
            lastSync: new Date(Date.now() - 60 * 60 * 1000),
            syncInterval: 60,
          },
        ]}
        onSyncNow={(repo) => console.log('Sync:', repo)}
        onRepositoryChange={(repo, config) => console.log('Change:', repo, config)}
        onConnectRepository={() => console.log('Connect')}
        onDisconnectRepository={(repo) => console.log('Disconnect:', repo)}
        onSaveChanges={() => console.log('Save')}
        hasUnsavedChanges={false}
      />
    </div>
  ),
}

// =============================================================================
// Stories - Preferences States
// =============================================================================

/**
 * Dark theme selected
 */
export const DarkThemePreference: Story = {
  render: () => (
    <div className="mx-auto max-w-5xl">
      <SettingsPage
        activeSection="preferences"
        preferences={{
          theme: 'dark',
          compactMode: false,
          showKeyboardShortcuts: true,
          defaultSort: 'priority',
        }}
        onPreferencesChange={(changes) => console.log('Preferences:', changes)}
        onSaveChanges={() => console.log('Save')}
        hasUnsavedChanges={false}
      />
    </div>
  ),
}

/**
 * Compact mode enabled
 */
export const CompactModeEnabled: Story = {
  render: () => (
    <div className="mx-auto max-w-5xl">
      <SettingsPage
        activeSection="preferences"
        preferences={{
          theme: 'system',
          compactMode: true,
          showKeyboardShortcuts: false,
          defaultSort: 'demand',
        }}
        onPreferencesChange={(changes) => console.log('Preferences:', changes)}
        onSaveChanges={() => console.log('Save')}
        hasUnsavedChanges={false}
      />
    </div>
  ),
}

// =============================================================================
// Stories - Account States
// =============================================================================

/**
 * Account without avatar
 */
export const AccountWithoutAvatar: Story = {
  render: () => (
    <div className="mx-auto max-w-5xl">
      <SettingsPage
        activeSection="account"
        userName="Jamie Developer"
        userEmail="jamie@example.com"
        onSignOut={() => console.log('Sign out')}
        onDeleteAccount={() => console.log('Delete account')}
      />
    </div>
  ),
}

/**
 * Account with minimal info
 */
export const AccountMinimal: Story = {
  render: () => (
    <div className="mx-auto max-w-5xl">
      <SettingsPage
        activeSection="account"
        userEmail="user@example.com"
        onSignOut={() => console.log('Sign out')}
      />
    </div>
  ),
}

// =============================================================================
// Stories - Loading and Saving States
// =============================================================================

/**
 * Loading state
 */
export const Loading: Story = {
  render: () => (
    <div className="mx-auto max-w-5xl">
      <SettingsPage loading />
    </div>
  ),
}

/**
 * Saving state
 */
export const Saving: Story = {
  render: () => (
    <div className="mx-auto max-w-5xl">
      <SettingsPage
        activeSection="ai-configuration"
        apiKey="sk-proj-abc123xyz789Hx7j"
        apiStatus="connected"
        aiFeatures={sampleAIFeatures}
        usageStats={sampleUsageStats}
        onApiKeyChange={(key) => console.log('API key:', key)}
        onAIFeatureToggle={(id, enabled) => console.log('Toggle:', id, enabled)}
        onSaveChanges={() => console.log('Save')}
        hasUnsavedChanges={true}
        saving={true}
      />
    </div>
  ),
}

/**
 * With unsaved changes
 */
export const WithUnsavedChanges: Story = {
  render: () => (
    <div className="mx-auto max-w-5xl">
      <SettingsPage
        activeSection="ai-configuration"
        apiKey="sk-proj-abc123xyz789Hx7j"
        apiStatus="connected"
        aiFeatures={sampleAIFeatures}
        usageStats={sampleUsageStats}
        onApiKeyChange={(key) => console.log('API key:', key)}
        onAIFeatureToggle={(id, enabled) => console.log('Toggle:', id, enabled)}
        onSaveChanges={() => console.log('Save')}
        hasUnsavedChanges={true}
        saving={false}
      />
    </div>
  ),
}

// =============================================================================
// Stories - Skeleton
// =============================================================================

/**
 * Standalone skeleton component
 */
export const Skeleton: Story = {
  render: () => (
    <div className="mx-auto max-w-5xl">
      <SettingsPageSkeleton />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Loading skeleton for the Settings Page. Use when fetching settings data.',
      },
    },
  },
}

/**
 * Skeleton with fewer sections
 */
export const SkeletonMinimal: Story = {
  render: () => (
    <div className="mx-auto max-w-5xl">
      <SettingsPageSkeleton showAllSections={false} />
    </div>
  ),
}

// =============================================================================
// Stories - Real World Examples
// =============================================================================

/**
 * Real-world: New user setup
 */
export const RealWorldNewUser: Story = {
  name: 'Real World: New User Setup',
  render: () => {
    const [activeSection, setActiveSection] = useState<SettingsSection>('ai-configuration')
    const [apiKey, setApiKey] = useState('')
    const [apiStatus, setApiStatus] = useState<APIConnectionStatus>('unconfigured')

    const handleApiKeyChange = (key: string) => {
      setApiKey(key)
      // Simulate API validation
      setTimeout(() => {
        if (key.startsWith('sk-')) {
          setApiStatus('connected')
        } else {
          setApiStatus('error')
        }
      }, 1000)
    }

    return (
      <div className="space-y-4">
        <div className="rounded-lg bg-blue-50 p-4 dark:bg-blue-900/20">
          <p className="text-sm text-blue-700 dark:text-blue-300">
            <strong>Try it:</strong> Enter an API key starting with "sk-" to see the connected state.
          </p>
        </div>
        <div className="mx-auto max-w-5xl">
          <SettingsPage
            activeSection={activeSection}
            onSectionChange={setActiveSection}
            apiKey={apiKey}
            apiStatus={apiStatus}
            aiFeatures={sampleAIFeatures.map((f) => ({ ...f, enabled: false }))}
            onApiKeyChange={handleApiKeyChange}
            onAIFeatureToggle={(id, enabled) => console.log('Toggle:', id, enabled)}
            repositories={[]}
            onConnectRepository={() => console.log('Connect')}
          />
        </div>
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Example of a new user setting up their account with no API key or repositories.',
      },
    },
  },
}

/**
 * Real-world: Power user configuration
 */
export const RealWorldPowerUser: Story = {
  name: 'Real World: Power User',
  render: () => <SettingsPageWrapper />,
  parameters: {
    docs: {
      description: {
        story: 'Example of a power user with multiple repositories and all features enabled.',
      },
    },
  },
}

/**
 * Real-world: Enterprise user
 */
export const RealWorldEnterprise: Story = {
  name: 'Real World: Enterprise User',
  render: () => (
    <div className="mx-auto max-w-5xl">
      <SettingsPage
        activeSection="ai-configuration"
        apiKey="sk-enterprise-managed-key"
        apiStatus="connected"
        aiFeatures={sampleAIFeatures}
        usageStats={{
          apiCalls: 45678,
          maxCalls: 100000,
          estimatedCost: 89.45,
        }}
        onApiKeyChange={(key) => console.log('API key:', key)}
        onAIFeatureToggle={(id, enabled) => console.log('Toggle:', id, enabled)}
        repositories={[
          {
            fullName: 'enterprise/main-app',
            syncEnabled: true,
            lastSync: new Date(Date.now() - 5 * 60 * 1000),
            syncInterval: 5,
          },
          {
            fullName: 'enterprise/backend-services',
            syncEnabled: true,
            lastSync: new Date(Date.now() - 5 * 60 * 1000),
            syncInterval: 5,
          },
          {
            fullName: 'enterprise/shared-libs',
            syncEnabled: true,
            lastSync: new Date(Date.now() - 5 * 60 * 1000),
            syncInterval: 5,
          },
        ]}
        onSaveChanges={() => console.log('Save')}
        hasUnsavedChanges={false}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Example of an enterprise user with managed API key and multiple repositories.',
      },
    },
  },
}

/**
 * Interactive: Toggle AI features
 */
export const InteractiveAIFeatures: Story = {
  name: 'Interactive: AI Features',
  render: () => {
    const [features, setFeatures] = useState(sampleAIFeatures)

    const handleToggle = (featureId: string, enabled: boolean) => {
      setFeatures((prev) =>
        prev.map((f) => (f.id === featureId ? { ...f, enabled } : f))
      )
    }

    const enabledCount = features.filter((f) => f.enabled).length

    return (
      <div className="space-y-4">
        <div className="rounded-lg bg-zinc-100 p-4 dark:bg-zinc-800">
          <p className="text-sm text-zinc-700 dark:text-zinc-300">
            <strong>Enabled features:</strong> {enabledCount} of {features.length}
          </p>
        </div>
        <div className="mx-auto max-w-5xl">
          <SettingsPage
            activeSection="ai-configuration"
            apiKey="sk-proj-abc123xyz789Hx7j"
            apiStatus="connected"
            aiFeatures={features}
            usageStats={sampleUsageStats}
            onApiKeyChange={(key) => console.log('API key:', key)}
            onAIFeatureToggle={handleToggle}
            onSaveChanges={() => console.log('Save')}
            hasUnsavedChanges={enabledCount !== sampleAIFeatures.filter((f) => f.enabled).length}
          />
        </div>
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Interactive demo for toggling AI features on and off.',
      },
    },
  },
}

/**
 * Responsive layout demonstration
 */
export const ResponsiveDemo: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h3 className="mb-2 text-sm font-medium text-zinc-500">Settings Page (responsive layout)</h3>
        <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
          <SettingsPage
            activeSection="ai-configuration"
            apiKey="sk-proj-abc123xyz789Hx7j"
            apiStatus="connected"
            aiFeatures={sampleAIFeatures}
            usageStats={sampleUsageStats}
            onApiKeyChange={(key) => console.log('API key:', key)}
            onAIFeatureToggle={(id, enabled) => console.log('Toggle:', id, enabled)}
            onSaveChanges={() => console.log('Save')}
            hasUnsavedChanges={false}
          />
        </div>
      </div>
      <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
        Resize the browser window to see responsive behavior:
        <br />
        Desktop: 4-column grid layout | Mobile: stacked single column
      </p>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates the responsive layout behavior on different screen sizes.',
      },
    },
  },
}

/**
 * All sections overview
 */
export const AllSections: Story = {
  render: () => {
    const sections: SettingsSection[] = [
      'ai-configuration',
      'repository',
      'preferences',
      'privacy',
      'account',
    ]

    return (
      <div className="space-y-12">
        {sections.map((section) => (
          <div key={section} className="space-y-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
              {section.replace('-', ' ')}
            </h3>
            <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
              <SettingsPage
                activeSection={section}
                apiKey="sk-proj-abc123xyz789Hx7j"
                apiStatus="connected"
                aiFeatures={sampleAIFeatures}
                usageStats={sampleUsageStats}
                repositories={sampleRepositories}
                preferences={samplePreferences}
                privacy={samplePrivacy}
                userName="Priya Sharma"
                userEmail="priya@example.com"
                userAvatar="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=128&h=128&fit=crop&crop=face"
                onApiKeyChange={(key) => console.log('API key:', key)}
                onAIFeatureToggle={(id, enabled) => console.log('Toggle:', id, enabled)}
                onSyncNow={(repo) => console.log('Sync:', repo)}
                onConnectRepository={() => console.log('Connect')}
                onPreferencesChange={(changes) => console.log('Preferences:', changes)}
                onPrivacyChange={(changes) => console.log('Privacy:', changes)}
                onSignOut={() => console.log('Sign out')}
                onDeleteAccount={() => console.log('Delete account')}
              />
            </div>
          </div>
        ))}
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Overview of all settings sections for reference.',
      },
    },
  },
}
