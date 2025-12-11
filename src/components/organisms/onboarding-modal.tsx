'use client'

import * as React from 'react'
import * as Headless from '@headlessui/react'
import clsx from 'clsx'
import {
  ChartBarIcon,
  BoltIcon,
  MagnifyingGlassIcon,
  FolderIcon,
  KeyIcon,
  CheckCircleIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import {
  FireIcon,
  SparklesIcon,
} from '@heroicons/react/24/solid'
import { Button } from '@/src/components/atoms/button'
import { Heading } from '@/src/components/atoms/heading'
import { Text } from '@/src/components/atoms/text'
import { Input, InputGroup } from '@/src/components/atoms/input'
import { Skeleton } from '@/src/components/atoms/skeleton'
import {
  Dialog,
  DialogTitle,
  DialogDescription,
  DialogBody,
  DialogActions,
} from '@/src/components/atoms/dialog'

// =============================================================================
// Types
// =============================================================================

/**
 * Onboarding step definition
 */
export interface OnboardingStep {
  /** Step ID */
  id: string
  /** Step title */
  title: string
  /** Step description */
  description?: string
  /** Whether this step is skippable */
  skippable?: boolean
}

/**
 * Repository connection data
 */
export interface RepositoryConnectionData {
  /** Repository owner */
  owner: string
  /** Repository name */
  name: string
  /** Full name (owner/name) */
  fullName: string
}

/**
 * API key configuration data
 */
export interface APIKeyData {
  /** OpenAI API key */
  apiKey: string
  /** Whether the key is valid */
  isValid?: boolean
}

/**
 * Onboarding completion data
 */
export interface OnboardingCompletionData {
  /** Connected repository (if any) */
  repository?: RepositoryConnectionData
  /** API key (if configured) */
  apiKey?: string
  /** Steps that were skipped */
  skippedSteps: string[]
  /** Whether onboarding was fully completed */
  completed: boolean
}

export interface OnboardingModalProps {
  /** Whether the modal is open */
  open: boolean
  /** Called when the modal should close */
  onClose: () => void
  /** Called when onboarding is complete */
  onComplete?: (data: OnboardingCompletionData) => void
  /** Called when user skips onboarding entirely */
  onSkip?: () => void
  /** Initial step to start on (default: 0) */
  initialStep?: number
  /** Whether to show the close button */
  showCloseButton?: boolean
  /** Custom steps (overrides default steps) */
  customSteps?: OnboardingStep[]
  /** Pre-filled API key */
  defaultApiKey?: string
  /** Loading state */
  loading?: boolean
  /** Validating API key state */
  validatingApiKey?: boolean
  /** API key validation result */
  apiKeyValid?: boolean
  /** Called when API key needs validation */
  onValidateApiKey?: (key: string) => void
  /** Repository search results */
  repositorySearchResults?: RepositoryConnectionData[]
  /** Searching repositories state */
  searchingRepositories?: boolean
  /** Called when searching for repositories */
  onSearchRepositories?: (query: string) => void
  /** Called when connecting a repository */
  onConnectRepository?: (repo: RepositoryConnectionData) => void
}

// =============================================================================
// Default Steps Configuration
// =============================================================================

const defaultSteps: OnboardingStep[] = [
  {
    id: 'welcome',
    title: 'Welcome',
    description: 'Get started with sxtnt',
    skippable: false,
  },
  {
    id: 'connect-repo',
    title: 'Connect Repository',
    description: 'Link your GitHub repository',
    skippable: true,
  },
  {
    id: 'api-key',
    title: 'API Configuration',
    description: 'Configure AI features',
    skippable: true,
  },
  {
    id: 'complete',
    title: 'Ready',
    description: 'Start exploring',
    skippable: false,
  },
]

// =============================================================================
// Feature Items for Welcome Step
// =============================================================================

const featureItems = [
  {
    icon: ChartBarIcon,
    label: 'Themes',
    description: 'Patterns discovered across your issues',
    color: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-100 dark:bg-blue-900/30',
  },
  {
    icon: FireIcon,
    label: 'Demand Signals',
    description: 'See what users care about',
    color: 'text-orange-600 dark:text-orange-400',
    bgColor: 'bg-orange-100 dark:bg-orange-900/30',
  },
  {
    icon: BoltIcon,
    label: 'Priority Suggestions',
    description: 'Focus on what matters',
    color: 'text-purple-600 dark:text-purple-400',
    bgColor: 'bg-purple-100 dark:bg-purple-900/30',
  },
  {
    icon: MagnifyingGlassIcon,
    label: 'Smart Search',
    description: 'Find issues with natural language',
    color: 'text-emerald-600 dark:text-emerald-400',
    bgColor: 'bg-emerald-100 dark:bg-emerald-900/30',
  },
]

// =============================================================================
// Step Indicator Component
// =============================================================================

interface StepIndicatorProps {
  steps: OnboardingStep[]
  currentStep: number
  onStepClick?: (step: number) => void
  clickable?: boolean
}

function StepIndicator({ steps, currentStep, onStepClick, clickable = false }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-2" role="tablist" aria-label="Onboarding progress">
      {steps.map((step, index) => {
        const isActive = index === currentStep
        const isCompleted = index < currentStep
        const canClick = clickable && (isCompleted || index === currentStep)

        return (
          <button
            key={step.id}
            type="button"
            onClick={() => canClick && onStepClick?.(index)}
            disabled={!canClick}
            role="tab"
            aria-selected={isActive}
            aria-label={`Step ${index + 1}: ${step.title}${isCompleted ? ' (completed)' : ''}`}
            className={clsx(
              'size-2.5 rounded-full transition-all duration-200',
              isActive
                ? 'bg-blue-600 dark:bg-blue-400 scale-125'
                : isCompleted
                  ? 'bg-blue-400 dark:bg-blue-600'
                  : 'bg-zinc-300 dark:bg-zinc-600',
              canClick && 'cursor-pointer hover:scale-110',
              !canClick && 'cursor-default'
            )}
          />
        )
      })}
    </div>
  )
}

// =============================================================================
// Welcome Step Component
// =============================================================================

interface WelcomeStepProps {
  onGetStarted: () => void
  onSkip: () => void
}

function WelcomeStep({ onGetStarted, onSkip }: WelcomeStepProps) {
  return (
    <div className="text-center">
      {/* Logo/Compass Icon */}
      <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
        <SparklesIcon className="size-8 text-blue-600 dark:text-blue-400" aria-hidden="true" />
      </div>

      <DialogTitle className="text-2xl">Welcome to sxtnt!</DialogTitle>
      <DialogDescription className="mt-3">
        sxtnt helps you see patterns across your GitHub issues so you can focus on what matters
        most. We'll get you set up in about 2 minutes.
      </DialogDescription>

      <div className="my-8 border-t border-zinc-200 dark:border-zinc-700" />

      {/* Feature List */}
      <div className="text-left">
        <Text className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          What you'll get
        </Text>
        <div className="space-y-4">
          {featureItems.map((feature) => (
            <div key={feature.label} className="flex items-start gap-4">
              <div
                className={clsx(
                  'flex size-10 shrink-0 items-center justify-center rounded-lg',
                  feature.bgColor
                )}
              >
                <feature.icon className={clsx('size-5', feature.color)} aria-hidden="true" />
              </div>
              <div>
                <Text className="font-medium text-zinc-900 dark:text-white">{feature.label}</Text>
                <Text className="text-sm text-zinc-500 dark:text-zinc-400">
                  {feature.description}
                </Text>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="my-8 border-t border-zinc-200 dark:border-zinc-700" />

      <Text className="text-sm text-zinc-500 dark:text-zinc-400">
        You're always in control. Override any suggestion.
      </Text>

      <DialogActions className="mt-6">
        <Button plain onClick={onSkip}>
          Skip for now
        </Button>
        <Button color="blue" onClick={onGetStarted}>
          Get Started
        </Button>
      </DialogActions>
    </div>
  )
}

// =============================================================================
// Connect Repository Step Component
// =============================================================================

interface ConnectRepoStepProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  searchResults?: RepositoryConnectionData[]
  searching?: boolean
  onConnect: (repo: RepositoryConnectionData) => void
  selectedRepo?: RepositoryConnectionData
  onBack: () => void
  onNext: () => void
  onSkip: () => void
}

function ConnectRepoStep({
  searchQuery,
  onSearchChange,
  searchResults = [],
  searching = false,
  onConnect,
  selectedRepo,
  onBack,
  onNext,
  onSkip,
}: ConnectRepoStepProps) {
  return (
    <div>
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
          <FolderIcon className="size-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
        </div>
        <div>
          <DialogTitle>Connect a Repository</DialogTitle>
          <DialogDescription>
            Link your GitHub repository to start analyzing issues. You can add more repositories
            later in settings.
          </DialogDescription>
        </div>
      </div>

      <DialogBody>
        {/* Search Input */}
        <div className="mb-4">
          <Headless.Label className="mb-2 block text-sm font-medium text-zinc-900 dark:text-white">
            Search for a repository
          </Headless.Label>
          <InputGroup>
            <MagnifyingGlassIcon data-slot="icon" className="size-4" />
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="owner/repository"
              autoFocus
            />
          </InputGroup>
        </div>

        {/* Search Results */}
        <div className="max-h-48 overflow-y-auto rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800/50">
          {searching ? (
            <div className="flex items-center justify-center py-8">
              <LoadingSpinner className="size-5 text-zinc-400" />
              <Text className="ml-2 text-sm text-zinc-500">Searching...</Text>
            </div>
          ) : searchResults.length > 0 ? (
            <div className="divide-y divide-zinc-200 dark:divide-zinc-700">
              {searchResults.map((repo) => {
                const isSelected = selectedRepo?.fullName === repo.fullName
                return (
                  <button
                    key={repo.fullName}
                    type="button"
                    onClick={() => onConnect(repo)}
                    className={clsx(
                      'flex w-full items-center gap-3 px-4 py-3 text-left transition-colors',
                      isSelected
                        ? 'bg-blue-50 dark:bg-blue-900/20'
                        : 'hover:bg-zinc-100 dark:hover:bg-zinc-700/50'
                    )}
                  >
                    <FolderIcon
                      className={clsx(
                        'size-5',
                        isSelected
                          ? 'text-blue-600 dark:text-blue-400'
                          : 'text-zinc-400 dark:text-zinc-500'
                      )}
                    />
                    <div className="min-w-0 flex-1">
                      <Text
                        className={clsx(
                          'truncate font-medium',
                          isSelected
                            ? 'text-blue-700 dark:text-blue-300'
                            : 'text-zinc-900 dark:text-white'
                        )}
                      >
                        {repo.fullName}
                      </Text>
                    </div>
                    {isSelected && (
                      <CheckCircleIcon className="size-5 text-blue-600 dark:text-blue-400" />
                    )}
                  </button>
                )
              })}
            </div>
          ) : searchQuery ? (
            <div className="py-8 text-center">
              <Text className="text-sm text-zinc-500 dark:text-zinc-400">
                No repositories found. Try a different search.
              </Text>
            </div>
          ) : (
            <div className="py-8 text-center">
              <FolderIcon className="mx-auto size-8 text-zinc-300 dark:text-zinc-600" />
              <Text className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                Search for a repository to connect
              </Text>
            </div>
          )}
        </div>

        {/* Selected Repository */}
        {selectedRepo && (
          <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-3 dark:border-blue-800 dark:bg-blue-900/20">
            <div className="flex items-center gap-2">
              <CheckCircleIcon className="size-5 text-blue-600 dark:text-blue-400" />
              <Text className="font-medium text-blue-700 dark:text-blue-300">
                {selectedRepo.fullName} selected
              </Text>
            </div>
          </div>
        )}
      </DialogBody>

      <DialogActions>
        <Button plain onClick={onBack}>
          <ArrowLeftIcon className="size-4" data-slot="icon" />
          Back
        </Button>
        <div className="flex-1" />
        <Button plain onClick={onSkip}>
          Skip
        </Button>
        <Button color="blue" onClick={onNext} disabled={!selectedRepo}>
          <span>Continue</span>
          <ArrowRightIcon className="size-4" data-slot="icon" />
        </Button>
      </DialogActions>
    </div>
  )
}

// =============================================================================
// API Key Step Component
// =============================================================================

interface APIKeyStepProps {
  apiKey: string
  onApiKeyChange: (key: string) => void
  validating?: boolean
  isValid?: boolean
  onValidate: () => void
  onBack: () => void
  onNext: () => void
  onSkip: () => void
}

function APIKeyStep({
  apiKey,
  onApiKeyChange,
  validating = false,
  isValid,
  onValidate,
  onBack,
  onNext,
  onSkip,
}: APIKeyStepProps) {
  const [showKey, setShowKey] = React.useState(false)

  return (
    <div>
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900/30">
          <KeyIcon className="size-5 text-purple-600 dark:text-purple-400" aria-hidden="true" />
        </div>
        <div>
          <DialogTitle>Configure AI Features</DialogTitle>
          <DialogDescription>
            Add your OpenAI API key to enable AI-powered features like priority scoring, theme
            detection, and smart search.
          </DialogDescription>
        </div>
      </div>

      <DialogBody>
        <div className="space-y-4">
          {/* API Key Input */}
          <div>
            <Headless.Label className="mb-2 block text-sm font-medium text-zinc-900 dark:text-white">
              OpenAI API Key
            </Headless.Label>
            <div className="flex gap-2">
              <InputGroup className="flex-1">
                <KeyIcon data-slot="icon" className="size-4" />
                <Input
                  type={showKey ? 'text' : 'password'}
                  value={apiKey}
                  onChange={(e) => onApiKeyChange(e.target.value)}
                  placeholder="sk-..."
                />
              </InputGroup>
              <Button outline onClick={() => setShowKey(!showKey)} aria-label={showKey ? 'Hide key' : 'Show key'}>
                {showKey ? 'Hide' : 'Show'}
              </Button>
            </div>
          </div>

          {/* Validation Status */}
          {validating && (
            <div className="flex items-center gap-2 text-zinc-500">
              <LoadingSpinner className="size-4" />
              <Text className="text-sm">Validating API key...</Text>
            </div>
          )}
          {!validating && isValid === true && (
            <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
              <CheckCircleIcon className="size-5" />
              <Text className="text-sm font-medium">API key is valid</Text>
            </div>
          )}
          {!validating && isValid === false && (
            <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
              <XMarkIcon className="size-5" />
              <Text className="text-sm font-medium">Invalid API key. Please check and try again.</Text>
            </div>
          )}

          {/* Validate Button */}
          {apiKey && isValid === undefined && (
            <Button outline onClick={onValidate} disabled={validating || !apiKey}>
              Validate Key
            </Button>
          )}

          {/* Security Note */}
          <div className="rounded-lg bg-zinc-100 p-4 dark:bg-zinc-800">
            <Text className="text-xs text-zinc-600 dark:text-zinc-400">
              <strong>Security note:</strong> Your API key is encrypted and only used for API
              calls. We never see or store your key contents. You can also configure this later in
              settings.
            </Text>
          </div>
        </div>
      </DialogBody>

      <DialogActions>
        <Button plain onClick={onBack}>
          <ArrowLeftIcon className="size-4" data-slot="icon" />
          Back
        </Button>
        <div className="flex-1" />
        <Button plain onClick={onSkip}>
          Skip
        </Button>
        <Button color="blue" onClick={onNext} disabled={apiKey !== '' && isValid !== true}>
          <span>{apiKey && isValid === true ? 'Continue' : 'Continue without AI'}</span>
          <ArrowRightIcon className="size-4" data-slot="icon" />
        </Button>
      </DialogActions>
    </div>
  )
}

// =============================================================================
// Complete Step Component
// =============================================================================

interface CompleteStepProps {
  repository?: RepositoryConnectionData
  hasApiKey: boolean
  onFinish: () => void
  onBack: () => void
}

function CompleteStep({ repository, hasApiKey, onFinish, onBack }: CompleteStepProps) {
  return (
    <div className="text-center">
      {/* Success Icon */}
      <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
        <CheckCircleIcon className="size-8 text-green-600 dark:text-green-400" aria-hidden="true" />
      </div>

      <DialogTitle className="text-2xl">You're all set!</DialogTitle>
      <DialogDescription className="mt-3">
        sxtnt is ready to help you manage your issues more effectively.
      </DialogDescription>

      <DialogBody>
        {/* Summary */}
        <div className="mt-6 space-y-3 text-left">
          {repository ? (
            <div className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-700 dark:bg-zinc-800">
              <FolderIcon className="size-5 text-blue-600 dark:text-blue-400" />
              <div className="flex-1">
                <Text className="text-sm font-medium text-zinc-900 dark:text-white">
                  Repository connected
                </Text>
                <Text className="text-xs text-zinc-500">{repository.fullName}</Text>
              </div>
              <CheckCircleIcon className="size-5 text-green-500" />
            </div>
          ) : (
            <div className="flex items-center gap-3 rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-3 dark:border-zinc-600 dark:bg-zinc-800/50">
              <FolderIcon className="size-5 text-zinc-400" />
              <div className="flex-1">
                <Text className="text-sm text-zinc-500">No repository connected</Text>
                <Text className="text-xs text-zinc-400">You can connect one in settings</Text>
              </div>
            </div>
          )}

          {hasApiKey ? (
            <div className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-700 dark:bg-zinc-800">
              <SparklesIcon className="size-5 text-purple-600 dark:text-purple-400" />
              <div className="flex-1">
                <Text className="text-sm font-medium text-zinc-900 dark:text-white">
                  AI features enabled
                </Text>
                <Text className="text-xs text-zinc-500">Priority scoring, themes, and more</Text>
              </div>
              <CheckCircleIcon className="size-5 text-green-500" />
            </div>
          ) : (
            <div className="flex items-center gap-3 rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-3 dark:border-zinc-600 dark:bg-zinc-800/50">
              <SparklesIcon className="size-5 text-zinc-400" />
              <div className="flex-1">
                <Text className="text-sm text-zinc-500">AI features not configured</Text>
                <Text className="text-xs text-zinc-400">Add an API key in settings to enable</Text>
              </div>
            </div>
          )}
        </div>

        {/* Next Steps */}
        <div className="mt-6 rounded-lg bg-blue-50 p-4 dark:bg-blue-900/20">
          <Text className="text-sm text-blue-800 dark:text-blue-200">
            <strong>What's next?</strong> Start exploring your dashboard to see themes, priority
            suggestions, and triage your issues.
          </Text>
        </div>
      </DialogBody>

      <DialogActions>
        <Button plain onClick={onBack}>
          <ArrowLeftIcon className="size-4" data-slot="icon" />
          Back
        </Button>
        <Button color="blue" onClick={onFinish}>
          Start Exploring
        </Button>
      </DialogActions>
    </div>
  )
}

// =============================================================================
// OnboardingModal Component
// =============================================================================

/**
 * First-Run/Onboarding Modal organism component
 *
 * Per wireframes WF-10:
 * - Multi-step wizard for new users
 * - Welcome screen with feature overview
 * - Repository connection step
 * - API key configuration step
 * - Completion summary
 * - Progress indicators
 * - Skip functionality
 *
 * @example
 * ```tsx
 * <OnboardingModal
 *   open={showOnboarding}
 *   onClose={() => setShowOnboarding(false)}
 *   onComplete={(data) => console.log('Onboarding complete:', data)}
 *   onSkip={() => console.log('Onboarding skipped')}
 * />
 * ```
 */
export function OnboardingModal({
  open,
  onClose,
  onComplete,
  onSkip,
  initialStep = 0,
  showCloseButton = false,
  customSteps,
  defaultApiKey = '',
  loading = false,
  validatingApiKey = false,
  apiKeyValid,
  onValidateApiKey,
  repositorySearchResults = [],
  searchingRepositories = false,
  onSearchRepositories,
  onConnectRepository,
}: OnboardingModalProps) {
  const steps = customSteps ?? defaultSteps
  const [currentStep, setCurrentStep] = React.useState(initialStep)
  const [skippedSteps, setSkippedSteps] = React.useState<string[]>([])

  // Repository state
  const [repoSearchQuery, setRepoSearchQuery] = React.useState('')
  const [selectedRepo, setSelectedRepo] = React.useState<RepositoryConnectionData | undefined>()

  // API key state
  const [apiKey, setApiKey] = React.useState(defaultApiKey)
  const [internalApiKeyValid, setInternalApiKeyValid] = React.useState<boolean | undefined>()
  const effectiveApiKeyValid = apiKeyValid ?? internalApiKeyValid

  // Reset state when modal opens
  React.useEffect(() => {
    if (open) {
      setCurrentStep(initialStep)
      setSkippedSteps([])
      setRepoSearchQuery('')
      setSelectedRepo(undefined)
      setApiKey(defaultApiKey)
      setInternalApiKeyValid(undefined)
    }
  }, [open, initialStep, defaultApiKey])

  // Handle repo search
  const handleRepoSearch = React.useCallback(
    (query: string) => {
      setRepoSearchQuery(query)
      onSearchRepositories?.(query)
    },
    [onSearchRepositories]
  )

  // Handle repo selection
  const handleRepoSelect = React.useCallback(
    (repo: RepositoryConnectionData) => {
      setSelectedRepo(repo)
      onConnectRepository?.(repo)
    },
    [onConnectRepository]
  )

  // Handle API key validation
  const handleValidateApiKey = React.useCallback(() => {
    if (onValidateApiKey) {
      onValidateApiKey(apiKey)
    } else {
      // Default validation: just check format
      const isValid = apiKey.startsWith('sk-') && apiKey.length > 20
      setInternalApiKeyValid(isValid)
    }
  }, [apiKey, onValidateApiKey])

  // Navigation handlers
  const goToStep = (step: number) => {
    if (step >= 0 && step < steps.length) {
      setCurrentStep(step)
    }
  }

  const goNext = () => goToStep(currentStep + 1)
  const goBack = () => goToStep(currentStep - 1)

  const skipStep = () => {
    const currentStepId = steps[currentStep]?.id
    if (currentStepId) {
      setSkippedSteps((prev) => [...prev, currentStepId])
    }
    goNext()
  }

  const skipAll = () => {
    onSkip?.()
    onClose()
  }

  const finish = () => {
    const completionData: OnboardingCompletionData = {
      repository: selectedRepo,
      apiKey: effectiveApiKeyValid ? apiKey : undefined,
      skippedSteps,
      completed: true,
    }
    onComplete?.(completionData)
    onClose()
  }

  if (loading) {
    return (
      <Dialog open={open} onClose={onClose} size="lg">
        <OnboardingModalSkeleton />
      </Dialog>
    )
  }

  const currentStepId = steps[currentStep]?.id

  return (
    <Dialog open={open} onClose={onClose} size="lg">
      {/* Close Button */}
      {showCloseButton && (
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-300"
          aria-label="Close"
        >
          <XMarkIcon className="size-5" />
        </button>
      )}

      {/* Step Content */}
      {currentStepId === 'welcome' && (
        <WelcomeStep onGetStarted={goNext} onSkip={skipAll} />
      )}

      {currentStepId === 'connect-repo' && (
        <ConnectRepoStep
          searchQuery={repoSearchQuery}
          onSearchChange={handleRepoSearch}
          searchResults={repositorySearchResults}
          searching={searchingRepositories}
          onConnect={handleRepoSelect}
          selectedRepo={selectedRepo}
          onBack={goBack}
          onNext={goNext}
          onSkip={skipStep}
        />
      )}

      {currentStepId === 'api-key' && (
        <APIKeyStep
          apiKey={apiKey}
          onApiKeyChange={(key) => {
            setApiKey(key)
            setInternalApiKeyValid(undefined)
          }}
          validating={validatingApiKey}
          isValid={effectiveApiKeyValid}
          onValidate={handleValidateApiKey}
          onBack={goBack}
          onNext={goNext}
          onSkip={skipStep}
        />
      )}

      {currentStepId === 'complete' && (
        <CompleteStep
          repository={selectedRepo}
          hasApiKey={!!apiKey && effectiveApiKeyValid === true}
          onFinish={finish}
          onBack={goBack}
        />
      )}

      {/* Step Indicator */}
      <div className="mt-6">
        <StepIndicator
          steps={steps}
          currentStep={currentStep}
          onStepClick={goToStep}
          clickable={currentStep > 0}
        />
      </div>
    </Dialog>
  )
}

// =============================================================================
// Loading Spinner Helper
// =============================================================================

function LoadingSpinner({ className }: { className?: string }) {
  return (
    <svg
      className={clsx('animate-spin', className)}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  )
}

// =============================================================================
// Skeleton Loading Component
// =============================================================================

export interface OnboardingModalSkeletonProps {
  /** Show step indicator */
  showStepIndicator?: boolean
}

/**
 * Skeleton loading state for OnboardingModal
 */
export function OnboardingModalSkeleton({ showStepIndicator = true }: OnboardingModalSkeletonProps) {
  return (
    <div className="animate-pulse" aria-busy="true" aria-label="Loading onboarding">
      {/* Icon skeleton */}
      <div className="mx-auto mb-6 flex size-16 items-center justify-center">
        <Skeleton variant="circular" width={64} height={64} />
      </div>

      {/* Title skeleton */}
      <div className="flex justify-center">
        <Skeleton variant="text" width={200} height={32} />
      </div>

      {/* Description skeleton */}
      <div className="mt-3 flex flex-col items-center gap-2">
        <Skeleton variant="text" width="80%" height={16} />
        <Skeleton variant="text" width="60%" height={16} />
      </div>

      {/* Divider */}
      <div className="my-8 h-px w-full bg-zinc-200 dark:bg-zinc-700" />

      {/* Content skeleton */}
      <div className="space-y-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex items-start gap-4">
            <Skeleton variant="rounded" width={40} height={40} />
            <div className="flex-1 space-y-2">
              <Skeleton variant="text" width={120} height={16} />
              <Skeleton variant="text" width={180} height={14} />
            </div>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="my-8 h-px w-full bg-zinc-200 dark:bg-zinc-700" />

      {/* Actions skeleton */}
      <div className="flex justify-center gap-3">
        <Skeleton variant="rounded" width={100} height={40} />
        <Skeleton variant="rounded" width={120} height={40} />
      </div>

      {/* Step indicator skeleton */}
      {showStepIndicator && (
        <div className="mt-6 flex justify-center gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} variant="circular" width={10} height={10} />
          ))}
        </div>
      )}
    </div>
  )
}
