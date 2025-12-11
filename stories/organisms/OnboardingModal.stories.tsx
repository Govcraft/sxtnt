import type { Meta, StoryObj } from '@storybook/react'
import { useState, useCallback } from 'react'
import {
  OnboardingModal,
  OnboardingModalSkeleton,
  type OnboardingCompletionData,
  type RepositoryConnectionData,
} from '@/src/components/organisms/onboarding-modal'
import { Button } from '@/src/components/atoms/button'

const meta: Meta<typeof OnboardingModal> = {
  title: 'Organisms/OnboardingModal',
  component: OnboardingModal,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'First-Run/Onboarding Modal provides a guided wizard experience for new users. Per wireframes WF-10, includes welcome screen, repository connection, API key configuration, and completion summary with progress indicators.',
      },
    },
  },
  argTypes: {
    open: { control: 'boolean' },
    showCloseButton: { control: 'boolean' },
    initialStep: {
      control: { type: 'number', min: 0, max: 3 },
    },
    loading: { control: 'boolean' },
    validatingApiKey: { control: 'boolean' },
    apiKeyValid: { control: 'boolean' },
    searchingRepositories: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof OnboardingModal>

// =============================================================================
// Sample Data
// =============================================================================

const sampleRepositories: RepositoryConnectionData[] = [
  { owner: 'acme', name: 'frontend', fullName: 'acme/frontend' },
  { owner: 'acme', name: 'backend', fullName: 'acme/backend' },
  { owner: 'acme', name: 'mobile-app', fullName: 'acme/mobile-app' },
  { owner: 'acme', name: 'design-system', fullName: 'acme/design-system' },
  { owner: 'acme', name: 'documentation', fullName: 'acme/documentation' },
]

// =============================================================================
// Interactive Wrapper
// =============================================================================

interface WrapperProps {
  defaultOpen?: boolean
  initialStep?: number
  showCloseButton?: boolean
  defaultApiKey?: string
  loading?: boolean
  simulateApiKeyValidation?: boolean
  simulateRepoSearch?: boolean
}

function OnboardingModalWrapper({
  defaultOpen = true,
  initialStep = 0,
  showCloseButton = false,
  defaultApiKey = '',
  loading = false,
  simulateApiKeyValidation = true,
  simulateRepoSearch = true,
}: WrapperProps) {
  const [open, setOpen] = useState(defaultOpen)
  const [validatingApiKey, setValidatingApiKey] = useState(false)
  const [apiKeyValid, setApiKeyValid] = useState<boolean | undefined>()
  const [searchingRepositories, setSearchingRepositories] = useState(false)
  const [repositorySearchResults, setRepositorySearchResults] = useState<RepositoryConnectionData[]>([])
  const [completionData, setCompletionData] = useState<OnboardingCompletionData | null>(null)

  const handleOpen = () => {
    setOpen(true)
    setApiKeyValid(undefined)
    setRepositorySearchResults([])
    setCompletionData(null)
  }

  const handleClose = () => {
    setOpen(false)
  }

  const handleValidateApiKey = useCallback((key: string) => {
    if (!simulateApiKeyValidation) return

    setValidatingApiKey(true)
    // Simulate API validation
    setTimeout(() => {
      setValidatingApiKey(false)
      // Valid if starts with sk- and is long enough
      setApiKeyValid(key.startsWith('sk-') && key.length > 20)
    }, 1500)
  }, [simulateApiKeyValidation])

  const handleSearchRepositories = useCallback((query: string) => {
    if (!simulateRepoSearch) return

    setSearchingRepositories(true)
    // Simulate search
    setTimeout(() => {
      setSearchingRepositories(false)
      if (query.trim()) {
        const filtered = sampleRepositories.filter((repo) =>
          repo.fullName.toLowerCase().includes(query.toLowerCase())
        )
        setRepositorySearchResults(filtered)
      } else {
        setRepositorySearchResults([])
      }
    }, 800)
  }, [simulateRepoSearch])

  const handleComplete = (data: OnboardingCompletionData) => {
    setCompletionData(data)
    console.log('Onboarding complete:', data)
  }

  const handleSkip = () => {
    console.log('Onboarding skipped')
  }

  return (
    <div className="space-y-4 text-center">
      <Button onClick={handleOpen}>Open Onboarding Modal</Button>

      {completionData && (
        <div className="mt-4 rounded-lg border border-green-200 bg-green-50 p-4 text-left dark:border-green-800 dark:bg-green-900/20">
          <p className="font-medium text-green-800 dark:text-green-200">Onboarding Complete!</p>
          <pre className="mt-2 text-xs text-green-700 dark:text-green-300">
            {JSON.stringify(completionData, null, 2)}
          </pre>
        </div>
      )}

      <OnboardingModal
        open={open}
        onClose={handleClose}
        onComplete={handleComplete}
        onSkip={handleSkip}
        initialStep={initialStep}
        showCloseButton={showCloseButton}
        defaultApiKey={defaultApiKey}
        loading={loading}
        validatingApiKey={validatingApiKey}
        apiKeyValid={apiKeyValid}
        onValidateApiKey={handleValidateApiKey}
        repositorySearchResults={repositorySearchResults}
        searchingRepositories={searchingRepositories}
        onSearchRepositories={handleSearchRepositories}
      />
    </div>
  )
}

// =============================================================================
// Stories: Default & Complete Wizard
// =============================================================================

/**
 * Default onboarding modal with full wizard functionality
 */
export const Default: Story = {
  render: () => <OnboardingModalWrapper />,
  parameters: {
    docs: {
      description: {
        story: 'Full onboarding wizard with all steps: Welcome, Connect Repository, Configure API Key, and Completion.',
      },
    },
  },
}

/**
 * Interactive wizard - click through the full onboarding flow
 */
export const InteractiveWizard: Story = {
  render: () => <OnboardingModalWrapper />,
  parameters: {
    docs: {
      description: {
        story: 'Fully interactive onboarding wizard. Try searching for "acme" to see repository results, and enter an API key starting with "sk-" (at least 20 characters) to see validation.',
      },
    },
  },
}

// =============================================================================
// Stories: Individual Steps
// =============================================================================

/**
 * Welcome step - the first screen users see
 */
export const WelcomeStep: Story = {
  render: () => <OnboardingModalWrapper initialStep={0} />,
  parameters: {
    docs: {
      description: {
        story: 'Welcome step introducing sxtnt features and value proposition.',
      },
    },
  },
}

/**
 * Connect Repository step
 */
export const ConnectRepoStep: Story = {
  render: () => <OnboardingModalWrapper initialStep={1} />,
  parameters: {
    docs: {
      description: {
        story: 'Repository connection step with search functionality. Try searching for "acme" to see results.',
      },
    },
  },
}

/**
 * API Key Configuration step
 */
export const APIKeyStep: Story = {
  render: () => <OnboardingModalWrapper initialStep={2} />,
  parameters: {
    docs: {
      description: {
        story: 'API key configuration step. Enter a key starting with "sk-" (at least 20 characters) and click Validate to see the validation flow.',
      },
    },
  },
}

/**
 * Completion step - shows summary of what was configured
 */
export const CompletionStep: Story = {
  render: () => <OnboardingModalWrapper initialStep={3} />,
  parameters: {
    docs: {
      description: {
        story: 'Final completion step showing a summary of the configuration. Note: this story starts at the completion step directly, so repository and API key will appear unconfigured.',
      },
    },
  },
}

// =============================================================================
// Stories: States
// =============================================================================

/**
 * Loading state while onboarding data is being fetched
 */
export const Loading: Story = {
  render: () => <OnboardingModalWrapper loading />,
  parameters: {
    docs: {
      description: {
        story: 'Loading skeleton shown while initial onboarding data is being prepared.',
      },
    },
  },
}

/**
 * With close button enabled
 */
export const WithCloseButton: Story = {
  render: () => <OnboardingModalWrapper showCloseButton />,
  parameters: {
    docs: {
      description: {
        story: 'Onboarding modal with a close button for users who want to dismiss it immediately.',
      },
    },
  },
}

/**
 * Pre-filled API key
 */
export const WithPrefilledApiKey: Story = {
  render: () => (
    <OnboardingModalWrapper initialStep={2} defaultApiKey="sk-proj-abc123xyz789" />
  ),
  parameters: {
    docs: {
      description: {
        story: 'API key step with a pre-filled value. Useful when migrating settings or restoring from backup.',
      },
    },
  },
}

// =============================================================================
// Stories: Repository Search States
// =============================================================================

/**
 * Repository search with results
 */
export const RepoSearchWithResults: Story = {
  render: () => {
    function RepoSearchDemo() {
      const [open, setOpen] = useState(true)

      return (
        <>
          <Button onClick={() => setOpen(true)}>Open Modal</Button>
          <OnboardingModal
            open={open}
            onClose={() => setOpen(false)}
            initialStep={1}
            repositorySearchResults={sampleRepositories}
            searchingRepositories={false}
          />
        </>
      )
    }
    return <RepoSearchDemo />
  },
  parameters: {
    docs: {
      description: {
        story: 'Repository search showing populated results.',
      },
    },
  },
}

/**
 * Repository search in progress
 */
export const RepoSearchLoading: Story = {
  render: () => {
    function RepoSearchLoadingDemo() {
      const [open, setOpen] = useState(true)

      return (
        <>
          <Button onClick={() => setOpen(true)}>Open Modal</Button>
          <OnboardingModal
            open={open}
            onClose={() => setOpen(false)}
            initialStep={1}
            searchingRepositories
          />
        </>
      )
    }
    return <RepoSearchLoadingDemo />
  },
  parameters: {
    docs: {
      description: {
        story: 'Repository search with loading indicator.',
      },
    },
  },
}

// =============================================================================
// Stories: API Key Validation States
// =============================================================================

/**
 * API key being validated
 */
export const APIKeyValidating: Story = {
  render: () => {
    function APIKeyValidatingDemo() {
      const [open, setOpen] = useState(true)

      return (
        <>
          <Button onClick={() => setOpen(true)}>Open Modal</Button>
          <OnboardingModal
            open={open}
            onClose={() => setOpen(false)}
            initialStep={2}
            defaultApiKey="sk-proj-abc123xyz789example"
            validatingApiKey
          />
        </>
      )
    }
    return <APIKeyValidatingDemo />
  },
  parameters: {
    docs: {
      description: {
        story: 'API key validation in progress.',
      },
    },
  },
}

/**
 * API key validated successfully
 */
export const APIKeyValid: Story = {
  render: () => {
    function APIKeyValidDemo() {
      const [open, setOpen] = useState(true)

      return (
        <>
          <Button onClick={() => setOpen(true)}>Open Modal</Button>
          <OnboardingModal
            open={open}
            onClose={() => setOpen(false)}
            initialStep={2}
            defaultApiKey="sk-proj-abc123xyz789example"
            apiKeyValid
          />
        </>
      )
    }
    return <APIKeyValidDemo />
  },
  parameters: {
    docs: {
      description: {
        story: 'API key that has been validated successfully.',
      },
    },
  },
}

/**
 * API key validation failed
 */
export const APIKeyInvalid: Story = {
  render: () => {
    function APIKeyInvalidDemo() {
      const [open, setOpen] = useState(true)

      return (
        <>
          <Button onClick={() => setOpen(true)}>Open Modal</Button>
          <OnboardingModal
            open={open}
            onClose={() => setOpen(false)}
            initialStep={2}
            defaultApiKey="invalid-key"
            apiKeyValid={false}
          />
        </>
      )
    }
    return <APIKeyInvalidDemo />
  },
  parameters: {
    docs: {
      description: {
        story: 'API key that failed validation.',
      },
    },
  },
}

// =============================================================================
// Stories: Completion Variants
// =============================================================================

/**
 * Completion with everything configured
 */
export const CompletionFullyConfigured: Story = {
  render: () => {
    function FullyConfiguredDemo() {
      const [open, setOpen] = useState(true)

      // Need to use the wrapper to properly maintain state through steps
      return (
        <div className="space-y-4 text-center">
          <Button onClick={() => setOpen(true)}>Open Modal</Button>
          <p className="text-sm text-zinc-500">
            This demonstrates the completion step with both repository and API key configured.
            To see this state properly, use the InteractiveWizard story and complete all steps.
          </p>
          <OnboardingModal
            open={open}
            onClose={() => setOpen(false)}
            initialStep={3}
          />
        </div>
      )
    }
    return <FullyConfiguredDemo />
  },
  parameters: {
    docs: {
      description: {
        story: 'Completion step showing both repository and API key configured. Note: For a realistic view, use the InteractiveWizard story and complete all steps.',
      },
    },
  },
}

// =============================================================================
// Stories: Dark Mode
// =============================================================================

/**
 * Dark mode appearance
 */
export const DarkMode: Story = {
  render: () => <OnboardingModalWrapper />,
  parameters: {
    backgrounds: { default: 'dark' },
    docs: {
      description: {
        story: 'Onboarding modal in dark mode.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="dark bg-zinc-900 p-8">
        <Story />
      </div>
    ),
  ],
}

// =============================================================================
// Stories: Skeleton
// =============================================================================

/**
 * Skeleton loading state component
 */
export const Skeleton: Story = {
  render: () => (
    <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-lg ring-1 ring-zinc-950/10 dark:bg-zinc-900 dark:ring-white/10">
      <OnboardingModalSkeleton />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Skeleton loading state for the onboarding modal.',
      },
    },
  },
}

/**
 * Skeleton without step indicator
 */
export const SkeletonNoIndicator: Story = {
  render: () => (
    <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-lg ring-1 ring-zinc-950/10 dark:bg-zinc-900 dark:ring-white/10">
      <OnboardingModalSkeleton showStepIndicator={false} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Skeleton loading state without the step indicator.',
      },
    },
  },
}

// =============================================================================
// Stories: Real World Examples
// =============================================================================

/**
 * New user first-time experience
 */
export const NewUserFirstTime: Story = {
  render: () => <OnboardingModalWrapper />,
  name: 'Real World: New User First Visit',
  parameters: {
    docs: {
      description: {
        story: 'Simulates a new user visiting sxtnt for the first time. The full wizard walks them through connecting a repository and configuring AI features.',
      },
    },
  },
}

/**
 * Returning user who skipped onboarding
 */
export const ReturningUserSetup: Story = {
  render: () => (
    <OnboardingModalWrapper
      initialStep={1}
      showCloseButton
    />
  ),
  name: 'Real World: Returning User Setup',
  parameters: {
    docs: {
      description: {
        story: 'A returning user who previously skipped onboarding and now wants to complete setup. Starts at repository connection with a close button available.',
      },
    },
  },
}

/**
 * Team onboarding with pre-configured API key
 */
export const TeamOnboarding: Story = {
  render: () => (
    <OnboardingModalWrapper
      initialStep={1}
      defaultApiKey="sk-proj-team-shared-key-123"
    />
  ),
  name: 'Real World: Team Onboarding',
  parameters: {
    docs: {
      description: {
        story: 'Team onboarding scenario where the API key is pre-configured (shared team key), so the user only needs to connect their repository.',
      },
    },
  },
}

// =============================================================================
// Stories: Accessibility
// =============================================================================

/**
 * Keyboard navigation focus
 */
export const KeyboardNavigation: Story = {
  render: () => <OnboardingModalWrapper />,
  name: 'Accessibility: Keyboard Navigation',
  parameters: {
    docs: {
      description: {
        story: 'Test keyboard navigation through the wizard. Tab moves between interactive elements, Enter activates buttons, and Escape closes the modal.',
      },
    },
    a11y: {
      config: {
        rules: [
          { id: 'focus-order-semantics', enabled: true },
          { id: 'keyboard', enabled: true },
        ],
      },
    },
  },
}

/**
 * Screen reader friendly
 */
export const ScreenReaderFriendly: Story = {
  render: () => <OnboardingModalWrapper />,
  name: 'Accessibility: Screen Reader',
  parameters: {
    docs: {
      description: {
        story: 'The modal uses proper ARIA labels, roles, and live regions to ensure screen reader compatibility. Step indicators have descriptive labels.',
      },
    },
  },
}
