'use client'

import * as React from 'react'
import * as Headless from '@headlessui/react'
import clsx from 'clsx'
import {
  SparklesIcon,
  FolderIcon,
  Cog6ToothIcon,
  ShieldCheckIcon,
  UserCircleIcon,
  KeyIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  EyeIcon,
  EyeSlashIcon,
  ArrowPathIcon,
} from '@heroicons/react/20/solid'
import { Button } from '@/src/components/atoms/button'
import { Badge } from '@/src/components/atoms/badge'
import { Heading } from '@/src/components/atoms/heading'
import { Text } from '@/src/components/atoms/text'
import { Divider } from '@/src/components/atoms/divider'
import { Skeleton } from '@/src/components/atoms/skeleton'
import { Input, InputGroup } from '@/src/components/atoms/input'
import { Switch, SwitchField } from '@/src/components/atoms/switch'

// =============================================================================
// Types
// =============================================================================

/**
 * Settings navigation sections
 */
export type SettingsSection =
  | 'ai-configuration'
  | 'repository'
  | 'preferences'
  | 'privacy'
  | 'account'

/**
 * AI feature toggle configuration
 */
export interface AIFeature {
  /** Unique identifier */
  id: string
  /** Feature name */
  name: string
  /** Feature description */
  description: string
  /** Whether feature is enabled */
  enabled: boolean
}

/**
 * API connection status
 */
export type APIConnectionStatus = 'connected' | 'error' | 'unconfigured'

/**
 * Usage statistics
 */
export interface UsageStats {
  /** API calls this month */
  apiCalls: number
  /** Maximum API calls (Infinity for unlimited) */
  maxCalls?: number
  /** Estimated cost in dollars */
  estimatedCost: number
}

/**
 * Repository configuration
 */
export interface RepositoryConfig {
  /** Repository full name (owner/repo) */
  fullName: string
  /** Whether syncing is enabled */
  syncEnabled: boolean
  /** Last sync timestamp */
  lastSync?: Date
  /** Sync interval in minutes */
  syncInterval: number
}

/**
 * Preferences configuration
 */
export interface PreferencesConfig {
  /** Theme preference */
  theme: 'light' | 'dark' | 'system'
  /** Compact mode enabled */
  compactMode: boolean
  /** Show keyboard shortcuts in UI */
  showKeyboardShortcuts: boolean
  /** Default triage sort order */
  defaultSort: 'priority' | 'date' | 'demand'
}

/**
 * Privacy configuration
 */
export interface PrivacyConfig {
  /** Share anonymous usage data */
  shareUsageData: boolean
  /** Allow crash reporting */
  allowCrashReporting: boolean
}

export interface SettingsPageProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Active section */
  activeSection?: SettingsSection
  /** Section change handler */
  onSectionChange?: (section: SettingsSection) => void
  /** Loading state */
  loading?: boolean
  /** Saving state */
  saving?: boolean

  // AI Configuration props
  /** OpenAI API key (masked) */
  apiKey?: string
  /** API connection status */
  apiStatus?: APIConnectionStatus
  /** AI features configuration */
  aiFeatures?: AIFeature[]
  /** Usage statistics */
  usageStats?: UsageStats
  /** API key change handler */
  onApiKeyChange?: (key: string) => void
  /** AI feature toggle handler */
  onAIFeatureToggle?: (featureId: string, enabled: boolean) => void

  // Repository props
  /** Connected repositories */
  repositories?: RepositoryConfig[]
  /** Sync now handler */
  onSyncNow?: (repoFullName: string) => void
  /** Repository settings change handler */
  onRepositoryChange?: (repoFullName: string, config: Partial<RepositoryConfig>) => void
  /** Connect new repository handler */
  onConnectRepository?: () => void
  /** Disconnect repository handler */
  onDisconnectRepository?: (repoFullName: string) => void

  // Preferences props
  /** Current preferences */
  preferences?: PreferencesConfig
  /** Preferences change handler */
  onPreferencesChange?: (preferences: Partial<PreferencesConfig>) => void

  // Privacy props
  /** Current privacy settings */
  privacy?: PrivacyConfig
  /** Privacy change handler */
  onPrivacyChange?: (privacy: Partial<PrivacyConfig>) => void

  // Account props
  /** User display name */
  userName?: string
  /** User email */
  userEmail?: string
  /** User avatar URL */
  userAvatar?: string
  /** Sign out handler */
  onSignOut?: () => void
  /** Delete account handler */
  onDeleteAccount?: () => void

  // General handlers
  /** Save changes handler */
  onSaveChanges?: () => void
  /** Has unsaved changes */
  hasUnsavedChanges?: boolean
}

// =============================================================================
// Navigation Items Configuration
// =============================================================================

const navigationItems: Array<{
  id: SettingsSection
  label: string
  icon: typeof SparklesIcon
}> = [
  { id: 'ai-configuration', label: 'AI Configuration', icon: SparklesIcon },
  { id: 'repository', label: 'Repository', icon: FolderIcon },
  { id: 'preferences', label: 'Preferences', icon: Cog6ToothIcon },
  { id: 'privacy', label: 'Privacy', icon: ShieldCheckIcon },
  { id: 'account', label: 'Account', icon: UserCircleIcon },
]

// =============================================================================
// Default AI Features
// =============================================================================

const defaultAIFeatures: AIFeature[] = [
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
    enabled: true,
  },
]

// =============================================================================
// API Key Input Component
// =============================================================================

interface APIKeyInputProps {
  value: string
  status: APIConnectionStatus
  onChange: (value: string) => void
  disabled?: boolean
}

function APIKeyInput({ value, status, onChange, disabled }: APIKeyInputProps) {
  const [showKey, setShowKey] = React.useState(false)
  const [isEditing, setIsEditing] = React.useState(!value)
  const [editValue, setEditValue] = React.useState('')

  const handleChange = () => {
    if (isEditing) {
      setIsEditing(false)
      setEditValue('')
    } else {
      setIsEditing(true)
    }
  }

  const handleSave = () => {
    if (editValue.trim()) {
      onChange(editValue.trim())
      setIsEditing(false)
      setEditValue('')
    }
  }

  const displayValue = React.useMemo(() => {
    if (!value) return ''
    if (showKey) return value
    // Show first 3 and last 4 characters
    if (value.length > 10) {
      return `${value.slice(0, 3)}...${value.slice(-4)}`
    }
    return '•'.repeat(value.length)
  }, [value, showKey])

  return (
    <Headless.Field className="space-y-3">
      <Headless.Label className="block text-sm font-medium text-zinc-900 dark:text-white">
        OpenAI API Key
      </Headless.Label>

      {isEditing ? (
        <div className="flex gap-2">
          <InputGroup className="flex-1">
            <KeyIcon data-slot="icon" />
            <Input
              type={showKey ? 'text' : 'password'}
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              placeholder="sk-..."
              disabled={disabled}
              autoFocus
            />
          </InputGroup>
          <Button onClick={handleSave} disabled={disabled || !editValue.trim()}>
            Save
          </Button>
          {value && (
            <Button outline onClick={() => setIsEditing(false)} disabled={disabled}>
              Cancel
            </Button>
          )}
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <div className="flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-sm dark:border-zinc-700 dark:bg-zinc-800">
            {displayValue || 'Not configured'}
          </div>
          {value && (
            <Button
              outline
              onClick={() => setShowKey(!showKey)}
              aria-label={showKey ? 'Hide API key' : 'Show API key'}
            >
              {showKey ? (
                <EyeSlashIcon className="size-4" />
              ) : (
                <EyeIcon className="size-4" />
              )}
            </Button>
          )}
          <Button outline onClick={handleChange} disabled={disabled}>
            {value ? 'Change' : 'Add Key'}
          </Button>
        </div>
      )}

      {/* Status indicator */}
      <div className="flex items-center gap-2">
        {status === 'connected' && (
          <>
            <CheckCircleIcon className="size-4 text-green-500" />
            <span className="text-sm text-green-600 dark:text-green-400">
              Connected and working
            </span>
          </>
        )}
        {status === 'error' && (
          <>
            <ExclamationCircleIcon className="size-4 text-red-500" />
            <span className="text-sm text-red-600 dark:text-red-400">
              Connection error - please check your key
            </span>
          </>
        )}
        {status === 'unconfigured' && (
          <span className="text-sm text-zinc-500 dark:text-zinc-400">
            Add your API key to enable AI features
          </span>
        )}
      </div>

      <Text className="text-xs text-zinc-500">
        Your key is encrypted and only used for API calls. We never see or store your key
        contents.
      </Text>
    </Headless.Field>
  )
}

// =============================================================================
// AI Feature Toggle Component
// =============================================================================

interface AIFeatureToggleProps {
  feature: AIFeature
  onToggle: (enabled: boolean) => void
  disabled?: boolean
}

function AIFeatureToggle({ feature, onToggle, disabled }: AIFeatureToggleProps) {
  return (
    <SwitchField>
      <Headless.Label className="text-sm font-medium text-zinc-900 dark:text-white">
        {feature.name}
      </Headless.Label>
      <Headless.Description className="text-sm text-zinc-500 dark:text-zinc-400">
        {feature.description}
      </Headless.Description>
      <Switch
        color="blue"
        checked={feature.enabled}
        onChange={onToggle}
        disabled={disabled}
      />
    </SwitchField>
  )
}

// =============================================================================
// Repository Item Component
// =============================================================================

interface RepositoryItemProps {
  repository: RepositoryConfig
  onSyncNow?: () => void
  onChange?: (config: Partial<RepositoryConfig>) => void
  onDisconnect?: () => void
  disabled?: boolean
}

function RepositoryItem({
  repository,
  onSyncNow,
  onChange,
  onDisconnect,
  disabled,
}: RepositoryItemProps) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <FolderIcon className="size-5 text-zinc-400" />
          <div>
            <p className="font-medium text-zinc-900 dark:text-white">
              {repository.fullName}
            </p>
            {repository.lastSync && (
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Last sync:{' '}
                {repository.lastSync.toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  hour: 'numeric',
                  minute: '2-digit',
                })}
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {onSyncNow && (
            <Button outline onClick={onSyncNow} disabled={disabled}>
              <ArrowPathIcon className="size-4" data-slot="icon" />
              Sync Now
            </Button>
          )}
        </div>
      </div>

      <Divider className="my-4" />

      <div className="space-y-4">
        <SwitchField>
          <Headless.Label className="text-sm font-medium text-zinc-900 dark:text-white">
            Auto-sync enabled
          </Headless.Label>
          <Headless.Description className="text-sm text-zinc-500 dark:text-zinc-400">
            Automatically sync issues every {repository.syncInterval} minutes
          </Headless.Description>
          <Switch
            color="blue"
            checked={repository.syncEnabled}
            onChange={(enabled) => onChange?.({ syncEnabled: enabled })}
            disabled={disabled}
          />
        </SwitchField>

        {onDisconnect && (
          <div className="pt-2">
            <Button
              outline
              onClick={onDisconnect}
              disabled={disabled}
              className="text-sm text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
            >
              Disconnect Repository
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

// =============================================================================
// Settings Page Component
// =============================================================================

/**
 * Settings Page organism component
 *
 * Per wireframes WF-9:
 * - Sidebar navigation with sections: AI Configuration, Repository, Preferences, Privacy, Account
 * - Main content area with section-specific settings
 * - Save Changes button for persisting changes
 *
 * @example
 * ```tsx
 * <SettingsPage
 *   activeSection="ai-configuration"
 *   apiKey="sk-...Hx7j"
 *   apiStatus="connected"
 *   aiFeatures={features}
 *   usageStats={{ apiCalls: 1234, estimatedCost: 2.34 }}
 *   onApiKeyChange={(key) => updateApiKey(key)}
 *   onAIFeatureToggle={(id, enabled) => toggleFeature(id, enabled)}
 *   onSaveChanges={() => saveSettings()}
 * />
 * ```
 */
export function SettingsPage({
  className,
  activeSection,
  onSectionChange,
  loading = false,
  saving = false,
  apiKey = '',
  apiStatus = 'unconfigured',
  aiFeatures = defaultAIFeatures,
  usageStats,
  onApiKeyChange,
  onAIFeatureToggle,
  repositories = [],
  onSyncNow,
  onRepositoryChange,
  onConnectRepository,
  onDisconnectRepository,
  preferences = {
    theme: 'system',
    compactMode: false,
    showKeyboardShortcuts: true,
    defaultSort: 'priority',
  },
  onPreferencesChange,
  privacy = {
    shareUsageData: false,
    allowCrashReporting: true,
  },
  onPrivacyChange,
  userName,
  userEmail,
  userAvatar,
  onSignOut,
  onDeleteAccount,
  onSaveChanges,
  hasUnsavedChanges = false,
  ...props
}: SettingsPageProps) {
  // Internal state for section (uncontrolled mode)
  const [internalSection, setInternalSection] =
    React.useState<SettingsSection>('ai-configuration')
  const currentSection = activeSection ?? internalSection

  const handleSectionChange = React.useCallback(
    (section: SettingsSection) => {
      if (onSectionChange) {
        onSectionChange(section)
      } else {
        setInternalSection(section)
      }
    },
    [onSectionChange]
  )

  if (loading) {
    return <SettingsPageSkeleton />
  }

  return (
    <div className={clsx('space-y-6', className)} {...props}>
      {/* Header */}
      <div>
        <Heading level={1}>Settings</Heading>
      </div>

      {/* Main content */}
      <div className="grid gap-6 lg:grid-cols-4">
        {/* Sidebar Navigation */}
        <nav
          className="space-y-1 lg:col-span-1"
          aria-label="Settings navigation"
        >
          {navigationItems.map((item) => {
            const isActive = currentSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSectionChange(item.id)}
                className={clsx(
                  'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors',
                  isActive
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
                    : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800'
                )}
                aria-current={isActive ? 'page' : undefined}
              >
                <item.icon
                  className={clsx(
                    'size-5',
                    isActive
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-zinc-400'
                  )}
                />
                {item.label}
              </button>
            )
          })}
        </nav>

        {/* Content Area */}
        <div className="lg:col-span-3 space-y-6">
          {/* AI Configuration Section */}
          {currentSection === 'ai-configuration' && (
            <div className="space-y-6">
              <div>
                <Heading level={2} className="text-lg">
                  AI Configuration
                </Heading>
              </div>

              {/* API Key */}
              <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
                <APIKeyInput
                  value={apiKey}
                  status={apiStatus}
                  onChange={onApiKeyChange ?? (() => {})}
                  disabled={saving}
                />
              </div>

              <Divider />

              {/* AI Features */}
              <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  AI Features
                </h3>

                <div className="space-y-6">
                  {aiFeatures.map((feature) => (
                    <AIFeatureToggle
                      key={feature.id}
                      feature={feature}
                      onToggle={(enabled) =>
                        onAIFeatureToggle?.(feature.id, enabled)
                      }
                      disabled={saving || apiStatus !== 'connected'}
                    />
                  ))}
                </div>
              </div>

              <Divider />

              {/* Usage Stats */}
              {usageStats && (
                <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
                  <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Usage This Month
                  </h3>

                  <dl className="space-y-3">
                    <div className="flex items-center justify-between">
                      <dt className="text-sm text-zinc-600 dark:text-zinc-400">
                        API calls
                      </dt>
                      <dd className="text-sm font-medium text-zinc-900 dark:text-white">
                        {usageStats.apiCalls.toLocaleString()} of{' '}
                        {usageStats.maxCalls === undefined ||
                        usageStats.maxCalls === Infinity
                          ? '∞'
                          : usageStats.maxCalls.toLocaleString()}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-sm text-zinc-600 dark:text-zinc-400">
                        Estimated cost
                      </dt>
                      <dd className="text-sm font-medium text-zinc-900 dark:text-white">
                        ${usageStats.estimatedCost.toFixed(2)}
                      </dd>
                    </div>
                  </dl>
                </div>
              )}
            </div>
          )}

          {/* Repository Section */}
          {currentSection === 'repository' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <Heading level={2} className="text-lg">
                  Repository
                </Heading>
                {onConnectRepository && (
                  <Button onClick={onConnectRepository} disabled={saving}>
                    Connect Repository
                  </Button>
                )}
              </div>

              {repositories.length > 0 ? (
                <div className="space-y-4">
                  {repositories.map((repo) => (
                    <RepositoryItem
                      key={repo.fullName}
                      repository={repo}
                      onSyncNow={
                        onSyncNow ? () => onSyncNow(repo.fullName) : undefined
                      }
                      onChange={
                        onRepositoryChange
                          ? (config) => onRepositoryChange(repo.fullName, config)
                          : undefined
                      }
                      onDisconnect={
                        onDisconnectRepository
                          ? () => onDisconnectRepository(repo.fullName)
                          : undefined
                      }
                      disabled={saving}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-8 text-center dark:border-zinc-600 dark:bg-zinc-800/50">
                  <FolderIcon className="mx-auto size-12 text-zinc-400" />
                  <Heading level={3} className="mt-4 text-base">
                    No repositories connected
                  </Heading>
                  <Text className="mt-2 text-sm text-zinc-500">
                    Connect a GitHub repository to start analyzing issues.
                  </Text>
                  {onConnectRepository && (
                    <Button
                      onClick={onConnectRepository}
                      className="mt-4"
                      disabled={saving}
                    >
                      Connect Repository
                    </Button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Preferences Section */}
          {currentSection === 'preferences' && (
            <div className="space-y-6">
              <div>
                <Heading level={2} className="text-lg">
                  Preferences
                </Heading>
              </div>

              <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
                <div className="space-y-6">
                  {/* Theme */}
                  <div>
                    <Headless.Label className="block text-sm font-medium text-zinc-900 dark:text-white">
                      Theme
                    </Headless.Label>
                    <div className="mt-2 flex gap-2">
                      {(['light', 'dark', 'system'] as const).map((theme) => (
                        <button
                          key={theme}
                          type="button"
                          onClick={() =>
                            onPreferencesChange?.({ theme })
                          }
                          className={clsx(
                            'rounded-lg border px-4 py-2 text-sm capitalize transition-colors',
                            preferences.theme === theme
                              ? 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
                              : 'border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800'
                          )}
                          disabled={saving}
                        >
                          {theme}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Divider />

                  {/* Compact Mode */}
                  <SwitchField>
                    <Headless.Label className="text-sm font-medium text-zinc-900 dark:text-white">
                      Compact mode
                    </Headless.Label>
                    <Headless.Description className="text-sm text-zinc-500 dark:text-zinc-400">
                      Reduce spacing for more content density
                    </Headless.Description>
                    <Switch
                      color="blue"
                      checked={preferences.compactMode}
                      onChange={(compactMode) =>
                        onPreferencesChange?.({ compactMode })
                      }
                      disabled={saving}
                    />
                  </SwitchField>

                  {/* Keyboard Shortcuts */}
                  <SwitchField>
                    <Headless.Label className="text-sm font-medium text-zinc-900 dark:text-white">
                      Show keyboard shortcuts
                    </Headless.Label>
                    <Headless.Description className="text-sm text-zinc-500 dark:text-zinc-400">
                      Display shortcut hints in the UI
                    </Headless.Description>
                    <Switch
                      color="blue"
                      checked={preferences.showKeyboardShortcuts}
                      onChange={(showKeyboardShortcuts) =>
                        onPreferencesChange?.({ showKeyboardShortcuts })
                      }
                      disabled={saving}
                    />
                  </SwitchField>

                  <Divider />

                  {/* Default Sort */}
                  <div>
                    <Headless.Label className="block text-sm font-medium text-zinc-900 dark:text-white">
                      Default triage sort
                    </Headless.Label>
                    <div className="mt-2 flex gap-2">
                      {(
                        [
                          { id: 'priority', label: 'Priority' },
                          { id: 'date', label: 'Date' },
                          { id: 'demand', label: 'Demand' },
                        ] as const
                      ).map((sort) => (
                        <button
                          key={sort.id}
                          type="button"
                          onClick={() =>
                            onPreferencesChange?.({ defaultSort: sort.id })
                          }
                          className={clsx(
                            'rounded-lg border px-4 py-2 text-sm transition-colors',
                            preferences.defaultSort === sort.id
                              ? 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
                              : 'border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800'
                          )}
                          disabled={saving}
                        >
                          {sort.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Privacy Section */}
          {currentSection === 'privacy' && (
            <div className="space-y-6">
              <div>
                <Heading level={2} className="text-lg">
                  Privacy
                </Heading>
              </div>

              <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
                <div className="space-y-6">
                  <SwitchField>
                    <Headless.Label className="text-sm font-medium text-zinc-900 dark:text-white">
                      Share anonymous usage data
                    </Headless.Label>
                    <Headless.Description className="text-sm text-zinc-500 dark:text-zinc-400">
                      Help us improve by sharing anonymous feature usage
                      statistics
                    </Headless.Description>
                    <Switch
                      color="blue"
                      checked={privacy.shareUsageData}
                      onChange={(shareUsageData) =>
                        onPrivacyChange?.({ shareUsageData })
                      }
                      disabled={saving}
                    />
                  </SwitchField>

                  <SwitchField>
                    <Headless.Label className="text-sm font-medium text-zinc-900 dark:text-white">
                      Allow crash reporting
                    </Headless.Label>
                    <Headless.Description className="text-sm text-zinc-500 dark:text-zinc-400">
                      Automatically send crash reports to help fix issues
                    </Headless.Description>
                    <Switch
                      color="blue"
                      checked={privacy.allowCrashReporting}
                      onChange={(allowCrashReporting) =>
                        onPrivacyChange?.({ allowCrashReporting })
                      }
                      disabled={saving}
                    />
                  </SwitchField>
                </div>
              </div>

              <Text className="text-xs text-zinc-500">
                Your issue data is never shared. Only anonymized usage
                statistics are collected if you opt in.
              </Text>
            </div>
          )}

          {/* Account Section */}
          {currentSection === 'account' && (
            <div className="space-y-6">
              <div>
                <Heading level={2} className="text-lg">
                  Account
                </Heading>
              </div>

              {/* User Info */}
              <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
                <div className="flex items-center gap-4">
                  {userAvatar ? (
                    <img
                      src={userAvatar}
                      alt=""
                      className="size-16 rounded-full"
                    />
                  ) : (
                    <div className="flex size-16 items-center justify-center rounded-full bg-zinc-200 dark:bg-zinc-700">
                      <UserCircleIcon className="size-8 text-zinc-400" />
                    </div>
                  )}
                  <div>
                    {userName && (
                      <p className="text-lg font-medium text-zinc-900 dark:text-white">
                        {userName}
                      </p>
                    )}
                    {userEmail && (
                      <p className="text-sm text-zinc-500 dark:text-zinc-400">
                        {userEmail}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Account Actions */}
              <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Account Actions
                </h3>

                <div className="space-y-3">
                  {onSignOut && (
                    <Button outline onClick={onSignOut} disabled={saving}>
                      Sign Out
                    </Button>
                  )}
                </div>
              </div>

              {/* Danger Zone */}
              {onDeleteAccount && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-6 dark:border-red-500/20 dark:bg-red-500/10">
                  <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-red-600 dark:text-red-400">
                    Danger Zone
                  </h3>
                  <Text className="mb-4 text-sm text-red-600 dark:text-red-400">
                    Deleting your account is permanent and cannot be undone. All
                    your data will be lost.
                  </Text>
                  <Button
                    color="red"
                    onClick={onDeleteAccount}
                    disabled={saving}
                  >
                    Delete Account
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* Save Changes Button */}
          {onSaveChanges && (
            <>
              <Divider />
              <div className="flex items-center justify-end gap-3">
                {hasUnsavedChanges && (
                  <Badge color="amber">Unsaved changes</Badge>
                )}
                <Button
                  color="blue"
                  onClick={onSaveChanges}
                  disabled={saving || !hasUnsavedChanges}
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

// =============================================================================
// Skeleton Loading Component
// =============================================================================

export interface SettingsPageSkeletonProps {
  /** Show all sections or just AI config */
  showAllSections?: boolean
}

/**
 * Skeleton loading state for Settings Page
 */
export function SettingsPageSkeleton({
  showAllSections = true,
}: SettingsPageSkeletonProps) {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading settings">
      {/* Header skeleton */}
      <Skeleton variant="text" width={120} height={32} />

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Sidebar skeleton */}
        <div className="space-y-1 lg:col-span-1">
          {Array.from({ length: showAllSections ? 5 : 3 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 px-3 py-2">
              <Skeleton variant="circular" width={20} height={20} />
              <Skeleton variant="text" width={100} height={16} />
            </div>
          ))}
        </div>

        {/* Content skeleton */}
        <div className="lg:col-span-3 space-y-6">
          <Skeleton variant="text" width={140} height={24} />

          {/* API Key section skeleton */}
          <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
            <Skeleton variant="text" width={120} height={16} className="mb-3" />
            <Skeleton variant="rounded" width="100%" height={40} />
            <Skeleton variant="text" width={180} height={14} className="mt-3" />
          </div>

          <div className="h-px w-full bg-zinc-200 dark:bg-zinc-700" />

          {/* AI Features skeleton */}
          <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
            <Skeleton variant="text" width={100} height={16} className="mb-4" />
            <div className="space-y-6">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between gap-4"
                >
                  <div className="flex-1">
                    <Skeleton variant="text" width={140} height={16} />
                    <Skeleton
                      variant="text"
                      width={200}
                      height={14}
                      className="mt-1"
                    />
                  </div>
                  <Skeleton variant="rounded" width={40} height={24} />
                </div>
              ))}
            </div>
          </div>

          <div className="h-px w-full bg-zinc-200 dark:bg-zinc-700" />

          {/* Usage stats skeleton */}
          <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-900">
            <Skeleton variant="text" width={140} height={16} className="mb-4" />
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Skeleton variant="text" width={80} height={14} />
                <Skeleton variant="text" width={100} height={14} />
              </div>
              <div className="flex items-center justify-between">
                <Skeleton variant="text" width={100} height={14} />
                <Skeleton variant="text" width={60} height={14} />
              </div>
            </div>
          </div>

          <div className="h-px w-full bg-zinc-200 dark:bg-zinc-700" />

          {/* Save button skeleton */}
          <div className="flex justify-end">
            <Skeleton variant="rounded" width={120} height={40} />
          </div>
        </div>
      </div>
    </div>
  )
}
