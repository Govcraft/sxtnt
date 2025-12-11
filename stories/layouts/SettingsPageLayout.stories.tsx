import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import {
  SettingsPageLayout,
  SettingsPageLayoutSkeleton,
} from '@/src/components/layouts/settings-page-layout'
import {
  SettingsPage,
  SettingsPageSkeleton,
  type SettingsSection,
  type AIFeature,
  type RepositoryConfig,
  type PreferencesConfig,
  type PrivacyConfig,
  type UsageStats,
} from '@/src/components/organisms/settings-page'
import { Button } from '@/src/components/atoms/button'

const meta: Meta<typeof SettingsPageLayout> = {
  title: 'Layouts/SettingsPageLayout',
  component: SettingsPageLayout,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Settings Page Layout provides the outer page structure for the Settings view per wireframes WF-9. It wraps the SettingsPage organism with consistent header, responsive padding, and maximum width constraints.',
      },
    },
  },
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    loading: { control: 'boolean' },
    maxWidth: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl', '2xl', '4xl', '6xl', 'full'],
    },
    padding: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg'],
    },
  },
}

export default meta
type Story = StoryObj<typeof SettingsPageLayout>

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

function SettingsPageLayoutWrapper() {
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
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setSaving(false)
    setHasUnsavedChanges(false)
    console.log('Settings saved!')
  }

  return (
    <SettingsPageLayout
      title="Settings"
      description="Configure your preferences and account settings"
    >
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
      />
    </SettingsPageLayout>
  )
}

// =============================================================================
// Stories - Default and Basic
// =============================================================================

/**
 * Default Settings Page Layout with interactive SettingsPage
 */
export const Default: Story = {
  render: () => <SettingsPageLayoutWrapper />,
}

/**
 * Layout with title only
 */
export const TitleOnly: Story = {
  render: () => (
    <SettingsPageLayout title="Settings">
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
    </SettingsPageLayout>
  ),
}

/**
 * Layout with title and description
 */
export const WithDescription: Story = {
  render: () => (
    <SettingsPageLayout
      title="Settings"
      description="Configure your preferences and account settings"
    >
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
    </SettingsPageLayout>
  ),
}

/**
 * Layout with custom actions
 */
export const WithActions: Story = {
  render: () => (
    <SettingsPageLayout
      title="Settings"
      description="Configure your preferences and account settings"
      actions={
        <Button outline onClick={() => console.log('Reset settings')}>
          Reset to Defaults
        </Button>
      }
    >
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
    </SettingsPageLayout>
  ),
}

/**
 * Layout without header (for embedding)
 */
export const NoHeader: Story = {
  render: () => (
    <SettingsPageLayout title="" description="">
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
    </SettingsPageLayout>
  ),
}

// =============================================================================
// Stories - Max Width Variants
// =============================================================================

/**
 * Small max width
 */
export const MaxWidthSm: Story = {
  render: () => (
    <SettingsPageLayout
      title="Settings"
      description="Small width container"
      maxWidth="sm"
    >
      <div className="rounded-lg border border-dashed border-zinc-300 p-8 text-center text-zinc-500 dark:border-zinc-600 dark:text-zinc-400">
        <p>Content with max-w-sm</p>
      </div>
    </SettingsPageLayout>
  ),
}

/**
 * Medium max width
 */
export const MaxWidthMd: Story = {
  render: () => (
    <SettingsPageLayout
      title="Settings"
      description="Medium width container"
      maxWidth="md"
    >
      <div className="rounded-lg border border-dashed border-zinc-300 p-8 text-center text-zinc-500 dark:border-zinc-600 dark:text-zinc-400">
        <p>Content with max-w-md</p>
      </div>
    </SettingsPageLayout>
  ),
}

/**
 * Large max width
 */
export const MaxWidthLg: Story = {
  render: () => (
    <SettingsPageLayout
      title="Settings"
      description="Large width container"
      maxWidth="lg"
    >
      <div className="rounded-lg border border-dashed border-zinc-300 p-8 text-center text-zinc-500 dark:border-zinc-600 dark:text-zinc-400">
        <p>Content with max-w-lg</p>
      </div>
    </SettingsPageLayout>
  ),
}

/**
 * Extra large max width
 */
export const MaxWidthXl: Story = {
  render: () => (
    <SettingsPageLayout
      title="Settings"
      description="Extra large width container"
      maxWidth="xl"
    >
      <div className="rounded-lg border border-dashed border-zinc-300 p-8 text-center text-zinc-500 dark:border-zinc-600 dark:text-zinc-400">
        <p>Content with max-w-xl</p>
      </div>
    </SettingsPageLayout>
  ),
}

/**
 * 2XL max width
 */
export const MaxWidth2xl: Story = {
  render: () => (
    <SettingsPageLayout
      title="Settings"
      description="2XL width container"
      maxWidth="2xl"
    >
      <div className="rounded-lg border border-dashed border-zinc-300 p-8 text-center text-zinc-500 dark:border-zinc-600 dark:text-zinc-400">
        <p>Content with max-w-2xl</p>
      </div>
    </SettingsPageLayout>
  ),
}

/**
 * 4XL max width
 */
export const MaxWidth4xl: Story = {
  render: () => (
    <SettingsPageLayout
      title="Settings"
      description="4XL width container"
      maxWidth="4xl"
    >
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
    </SettingsPageLayout>
  ),
}

/**
 * 6XL max width (default)
 */
export const MaxWidth6xl: Story = {
  render: () => (
    <SettingsPageLayout
      title="Settings"
      description="6XL width container (default)"
      maxWidth="6xl"
    >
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
    </SettingsPageLayout>
  ),
}

/**
 * Full width
 */
export const MaxWidthFull: Story = {
  render: () => (
    <SettingsPageLayout
      title="Settings"
      description="Full width container"
      maxWidth="full"
    >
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
    </SettingsPageLayout>
  ),
}

// =============================================================================
// Stories - Padding Variants
// =============================================================================

/**
 * No padding
 */
export const PaddingNone: Story = {
  render: () => (
    <SettingsPageLayout
      title="Settings"
      description="No padding"
      padding="none"
    >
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
    </SettingsPageLayout>
  ),
}

/**
 * Small padding
 */
export const PaddingSm: Story = {
  render: () => (
    <SettingsPageLayout
      title="Settings"
      description="Small padding"
      padding="sm"
    >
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
    </SettingsPageLayout>
  ),
}

/**
 * Medium padding (default)
 */
export const PaddingMd: Story = {
  render: () => (
    <SettingsPageLayout
      title="Settings"
      description="Medium padding (default)"
      padding="md"
    >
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
    </SettingsPageLayout>
  ),
}

/**
 * Large padding
 */
export const PaddingLg: Story = {
  render: () => (
    <SettingsPageLayout
      title="Settings"
      description="Large padding"
      padding="lg"
    >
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
    </SettingsPageLayout>
  ),
}

// =============================================================================
// Stories - Loading States
// =============================================================================

/**
 * Loading state
 */
export const Loading: Story = {
  render: () => (
    <SettingsPageLayout
      title="Settings"
      description="Configure your preferences and account settings"
      loading
    >
      <SettingsPageSkeleton />
    </SettingsPageLayout>
  ),
}

/**
 * Skeleton component standalone
 */
export const Skeleton: Story = {
  render: () => <SettingsPageLayoutSkeleton />,
  parameters: {
    docs: {
      description: {
        story: 'Loading skeleton for the Settings Page Layout with sidebar and content skeletons.',
      },
    },
  },
}

/**
 * Skeleton with header but no description
 */
export const SkeletonNoDescription: Story = {
  render: () => <SettingsPageLayoutSkeleton showDescription={false} />,
}

/**
 * Skeleton without header
 */
export const SkeletonNoHeader: Story = {
  render: () => <SettingsPageLayoutSkeleton showHeader={false} />,
}

/**
 * Skeleton with custom nav item count
 */
export const SkeletonCustomNavCount: Story = {
  render: () => <SettingsPageLayoutSkeleton navItemCount={3} />,
  parameters: {
    docs: {
      description: {
        story: 'Skeleton with fewer navigation items for simplified settings views.',
      },
    },
  },
}

// =============================================================================
// Stories - Section-Specific Integration
// =============================================================================

/**
 * Layout with AI Configuration section
 */
export const AIConfigurationSection: Story = {
  render: () => (
    <SettingsPageLayout
      title="Settings"
      description="Manage your AI configuration and features"
    >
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
    </SettingsPageLayout>
  ),
}

/**
 * Layout with Repository section
 */
export const RepositorySection: Story = {
  render: () => (
    <SettingsPageLayout
      title="Settings"
      description="Manage your connected repositories"
    >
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
    </SettingsPageLayout>
  ),
}

/**
 * Layout with Preferences section
 */
export const PreferencesSection: Story = {
  render: () => (
    <SettingsPageLayout
      title="Settings"
      description="Customize your experience"
    >
      <SettingsPage
        activeSection="preferences"
        preferences={samplePreferences}
        onPreferencesChange={(changes) => console.log('Preferences:', changes)}
        onSaveChanges={() => console.log('Save')}
        hasUnsavedChanges={false}
      />
    </SettingsPageLayout>
  ),
}

/**
 * Layout with Privacy section
 */
export const PrivacySection: Story = {
  render: () => (
    <SettingsPageLayout
      title="Settings"
      description="Manage your privacy settings"
    >
      <SettingsPage
        activeSection="privacy"
        privacy={samplePrivacy}
        onPrivacyChange={(changes) => console.log('Privacy:', changes)}
        onSaveChanges={() => console.log('Save')}
        hasUnsavedChanges={false}
      />
    </SettingsPageLayout>
  ),
}

/**
 * Layout with Account section
 */
export const AccountSection: Story = {
  render: () => (
    <SettingsPageLayout
      title="Settings"
      description="Manage your account"
    >
      <SettingsPage
        activeSection="account"
        userName="Priya Sharma"
        userEmail="priya@example.com"
        userAvatar="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=128&h=128&fit=crop&crop=face"
        onSignOut={() => console.log('Sign out')}
        onDeleteAccount={() => console.log('Delete account')}
      />
    </SettingsPageLayout>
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
  render: () => (
    <SettingsPageLayout
      title="Settings"
      description="Welcome! Let's get you set up."
    >
      <SettingsPage
        activeSection="ai-configuration"
        apiKey=""
        apiStatus="unconfigured"
        aiFeatures={sampleAIFeatures.map((f) => ({ ...f, enabled: false }))}
        onApiKeyChange={(key) => console.log('API key:', key)}
        onAIFeatureToggle={(id, enabled) => console.log('Toggle:', id, enabled)}
        repositories={[]}
        onConnectRepository={() => console.log('Connect')}
      />
    </SettingsPageLayout>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Example of a new user setting up their account for the first time.',
      },
    },
  },
}

/**
 * Real-world: Power user
 */
export const RealWorldPowerUser: Story = {
  name: 'Real World: Power User',
  render: () => <SettingsPageLayoutWrapper />,
  parameters: {
    docs: {
      description: {
        story: 'Example of an experienced user with multiple repositories and all features enabled.',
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
    <SettingsPageLayout
      title="Settings"
      description="Enterprise account configuration"
    >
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
        ]}
        onSaveChanges={() => console.log('Save')}
        hasUnsavedChanges={false}
      />
    </SettingsPageLayout>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Example of an enterprise user with managed API key and organization settings.',
      },
    },
  },
}

// =============================================================================
// Stories - Responsive Demo
// =============================================================================

/**
 * Responsive layout demonstration
 */
export const ResponsiveDemo: Story = {
  render: () => (
    <div className="space-y-8">
      <div className="rounded-lg bg-blue-50 p-4 dark:bg-blue-900/20">
        <p className="text-sm text-blue-700 dark:text-blue-300">
          <strong>Resize the browser window</strong> to see responsive behavior:
          <br />
          Desktop: 4-column grid (sidebar + content) | Mobile: stacked single column
        </p>
      </div>
      <SettingsPageLayout
        title="Settings"
        description="Configure your preferences and account settings"
      >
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
      </SettingsPageLayout>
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
 * Dark mode demonstration
 */
export const DarkModeDemo: Story = {
  render: () => (
    <div className="dark rounded-lg bg-zinc-900 p-4">
      <SettingsPageLayout
        title="Settings"
        description="Configure your preferences and account settings"
      >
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
      </SettingsPageLayout>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Settings Page Layout in dark mode.',
      },
    },
    backgrounds: { default: 'dark' },
  },
}

// =============================================================================
// Stories - All Max Widths Comparison
// =============================================================================

/**
 * All max width variants comparison
 */
export const AllMaxWidths: Story = {
  render: () => {
    const widths = ['sm', 'md', 'lg', 'xl', '2xl', '4xl', '6xl', 'full'] as const

    return (
      <div className="space-y-8">
        {widths.map((width) => (
          <div key={width}>
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-zinc-500">
              max-w-{width}
            </h3>
            <SettingsPageLayout
              title="Settings"
              maxWidth={width}
            >
              <div className="rounded-lg border border-dashed border-zinc-300 p-4 text-center text-zinc-500 dark:border-zinc-600 dark:text-zinc-400">
                Content area with max-w-{width}
              </div>
            </SettingsPageLayout>
          </div>
        ))}
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Visual comparison of all max width variants.',
      },
    },
  },
}

/**
 * All padding variants comparison
 */
export const AllPaddings: Story = {
  render: () => {
    const paddings = ['none', 'sm', 'md', 'lg'] as const

    return (
      <div className="space-y-8">
        {paddings.map((padding) => (
          <div key={padding}>
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-zinc-500">
              padding: {padding}
            </h3>
            <div className="rounded-lg border border-zinc-300 dark:border-zinc-600">
              <SettingsPageLayout
                title="Settings"
                padding={padding}
              >
                <div className="rounded-lg border border-dashed border-blue-300 bg-blue-50 p-4 text-center text-blue-600 dark:border-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                  Content area with {padding} padding
                </div>
              </SettingsPageLayout>
            </div>
          </div>
        ))}
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Visual comparison of all padding variants.',
      },
    },
  },
}
