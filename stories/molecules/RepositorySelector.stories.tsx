import type { Meta, StoryObj } from '@storybook/react'
import {
  RepositorySelector,
  RepositorySelectorSkeleton,
  type RepositorySelectorRepository,
} from '@/src/components/molecules/repository-selector'

const meta: Meta<typeof RepositorySelector> = {
  title: 'Molecules/RepositorySelector',
  component: RepositorySelector,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Dropdown selector for switching between connected GitHub repositories.

**Features:**
- Shows current repository as \`owner/repo-name\`
- Dropdown lists all connected repositories
- Optional issue count badges
- "Connect repository" action button
- Skeleton loading state
- Full dark mode support
- Accessible with keyboard navigation

**Per wireframe WF-1 (Dashboard):**
The repository selector appears in the navigation header, allowing users to switch between different repositories they've connected to sxtnt.
        `,
      },
    },
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Selector size',
    },
    anchor: {
      control: 'select',
      options: ['bottom end', 'bottom start', 'top end', 'top start'],
      description: 'Dropdown menu anchor position',
    },
    showIssueCount: {
      control: 'boolean',
      description: 'Show issue count badges',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the selector',
    },
  },
}

export default meta
type Story = StoryObj<typeof RepositorySelector>

const sampleRepositories: RepositorySelectorRepository[] = [
  {
    id: '1',
    owner: 'acme',
    name: 'frontend',
    openIssuesCount: 42,
    avatarUrl: 'https://github.com/github.png',
  },
  {
    id: '2',
    owner: 'acme',
    name: 'backend-api',
    openIssuesCount: 18,
    avatarUrl: 'https://github.com/github.png',
  },
  {
    id: '3',
    owner: 'acme',
    name: 'shared-components',
    openIssuesCount: 7,
    avatarUrl: 'https://github.com/github.png',
  },
  {
    id: '4',
    owner: 'personal',
    name: 'side-project',
    openIssuesCount: 3,
  },
]

export const Default: Story = {
  args: {
    repositories: sampleRepositories,
    selectedId: '1',
    onSelect: (repo) => console.log('Selected:', repo),
    onConnectRepository: () => console.log('Connect repository clicked'),
  },
}

export const NoSelection: Story = {
  name: 'No Selection (Placeholder)',
  args: {
    repositories: sampleRepositories,
    selectedId: undefined,
    placeholder: 'Select a repository',
    onSelect: (repo) => console.log('Selected:', repo),
    onConnectRepository: () => console.log('Connect repository clicked'),
  },
  parameters: {
    docs: {
      description: {
        story:
          'When no repository is selected, a placeholder text is shown instead.',
      },
    },
  },
}

export const EmptyRepositories: Story = {
  name: 'No Connected Repositories',
  args: {
    repositories: [],
    placeholder: 'No repositories',
    onConnectRepository: () => console.log('Connect repository clicked'),
  },
  parameters: {
    docs: {
      description: {
        story:
          'When no repositories are connected, the dropdown shows a helpful message and the "Connect repository" action.',
      },
    },
  },
}

export const Sizes: Story = {
  name: 'Size Variants',
  render: () => (
    <div className="flex flex-col items-start gap-4">
      <div className="flex items-center gap-4">
        <span className="w-12 text-xs text-zinc-500">sm</span>
        <RepositorySelector
          repositories={sampleRepositories}
          selectedId="1"
          size="sm"
          onSelect={(repo) => console.log('Selected:', repo)}
        />
      </div>

      <div className="flex items-center gap-4">
        <span className="w-12 text-xs text-zinc-500">md</span>
        <RepositorySelector
          repositories={sampleRepositories}
          selectedId="1"
          size="md"
          onSelect={(repo) => console.log('Selected:', repo)}
        />
      </div>

      <div className="flex items-center gap-4">
        <span className="w-12 text-xs text-zinc-500">lg</span>
        <RepositorySelector
          repositories={sampleRepositories}
          selectedId="1"
          size="lg"
          onSelect={(repo) => console.log('Selected:', repo)}
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'The selector comes in three sizes: sm, md (default), and lg.',
      },
    },
  },
}

export const WithoutIssueCount: Story = {
  name: 'Without Issue Count',
  args: {
    repositories: sampleRepositories,
    selectedId: '1',
    showIssueCount: false,
    onSelect: (repo) => console.log('Selected:', repo),
    onConnectRepository: () => console.log('Connect repository clicked'),
  },
  parameters: {
    docs: {
      description: {
        story:
          'Issue count badges can be hidden by setting `showIssueCount={false}`.',
      },
    },
  },
}

export const WithoutConnectAction: Story = {
  name: 'Without Connect Repository Action',
  args: {
    repositories: sampleRepositories,
    selectedId: '1',
    onSelect: (repo) => console.log('Selected:', repo),
    // No onConnectRepository - hides the action
  },
  parameters: {
    docs: {
      description: {
        story:
          'The "Connect repository" action is hidden when `onConnectRepository` is not provided.',
      },
    },
  },
}

export const Disabled: Story = {
  args: {
    repositories: sampleRepositories,
    selectedId: '1',
    disabled: true,
    onSelect: (repo) => console.log('Selected:', repo),
  },
  parameters: {
    docs: {
      description: {
        story: 'The selector can be disabled to prevent interaction.',
      },
    },
  },
}

export const WithoutAvatars: Story = {
  name: 'Without Owner Avatars',
  args: {
    repositories: [
      { id: '1', owner: 'acme', name: 'frontend', openIssuesCount: 42 },
      { id: '2', owner: 'acme', name: 'backend-api', openIssuesCount: 18 },
      { id: '3', owner: 'personal', name: 'side-project', openIssuesCount: 3 },
    ],
    selectedId: '1',
    onSelect: (repo) => console.log('Selected:', repo),
    onConnectRepository: () => console.log('Connect repository clicked'),
  },
  parameters: {
    docs: {
      description: {
        story:
          'When no avatar URL is provided, a folder icon is shown as a fallback.',
      },
    },
  },
}

export const AnchorPositions: Story = {
  name: 'Anchor Positions',
  render: () => (
    <div className="grid grid-cols-2 gap-8 p-8">
      <div className="flex flex-col items-start gap-2">
        <span className="text-xs text-zinc-500">bottom start (default)</span>
        <RepositorySelector
          repositories={sampleRepositories.slice(0, 2)}
          selectedId="1"
          anchor="bottom start"
          onSelect={(repo) => console.log('Selected:', repo)}
        />
      </div>

      <div className="flex flex-col items-end gap-2">
        <span className="text-xs text-zinc-500">bottom end</span>
        <RepositorySelector
          repositories={sampleRepositories.slice(0, 2)}
          selectedId="1"
          anchor="bottom end"
          onSelect={(repo) => console.log('Selected:', repo)}
        />
      </div>

      <div className="flex flex-col items-start gap-2">
        <RepositorySelector
          repositories={sampleRepositories.slice(0, 2)}
          selectedId="1"
          anchor="top start"
          onSelect={(repo) => console.log('Selected:', repo)}
        />
        <span className="text-xs text-zinc-500">top start</span>
      </div>

      <div className="flex flex-col items-end gap-2">
        <RepositorySelector
          repositories={sampleRepositories.slice(0, 2)}
          selectedId="1"
          anchor="top end"
          onSelect={(repo) => console.log('Selected:', repo)}
        />
        <span className="text-xs text-zinc-500">top end</span>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'The dropdown can be anchored to different positions relative to the button.',
      },
    },
  },
}

export const Skeleton: Story = {
  name: 'Loading Skeleton',
  render: () => (
    <div className="flex flex-col items-start gap-4">
      <div className="flex items-center gap-4">
        <span className="w-12 text-xs text-zinc-500">sm</span>
        <RepositorySelectorSkeleton size="sm" />
      </div>

      <div className="flex items-center gap-4">
        <span className="w-12 text-xs text-zinc-500">md</span>
        <RepositorySelectorSkeleton size="md" />
      </div>

      <div className="flex items-center gap-4">
        <span className="w-12 text-xs text-zinc-500">lg</span>
        <RepositorySelectorSkeleton size="lg" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Skeleton loading state shown while repository data is being fetched.',
      },
    },
  },
}

export const ManyRepositories: Story = {
  name: 'Many Repositories',
  args: {
    repositories: [
      { id: '1', owner: 'acme', name: 'frontend', openIssuesCount: 42 },
      { id: '2', owner: 'acme', name: 'backend-api', openIssuesCount: 18 },
      { id: '3', owner: 'acme', name: 'shared-components', openIssuesCount: 7 },
      { id: '4', owner: 'acme', name: 'mobile-app', openIssuesCount: 23 },
      { id: '5', owner: 'acme', name: 'design-system', openIssuesCount: 5 },
      { id: '6', owner: 'acme', name: 'infrastructure', openIssuesCount: 12 },
      { id: '7', owner: 'acme', name: 'documentation', openIssuesCount: 8 },
      { id: '8', owner: 'personal', name: 'blog', openIssuesCount: 2 },
      { id: '9', owner: 'personal', name: 'dotfiles', openIssuesCount: 0 },
      { id: '10', owner: 'opensource', name: 'cool-library', openIssuesCount: 156 },
    ],
    selectedId: '1',
    onSelect: (repo) => console.log('Selected:', repo),
    onConnectRepository: () => console.log('Connect repository clicked'),
  },
  parameters: {
    docs: {
      description: {
        story:
          'When many repositories are connected, the dropdown becomes scrollable.',
      },
    },
  },
}

// Real-world sxtnt examples
export const SxtntHeaderExample: Story = {
  name: 'sxtnt: Dashboard Header',
  render: () => (
    <div className="flex items-center gap-4 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900">
      {/* Logo placeholder */}
      <div className="size-8 rounded-lg bg-blue-500" />

      {/* Repository selector */}
      <RepositorySelector
        repositories={[
          {
            id: '1',
            owner: 'facebook',
            name: 'react',
            openIssuesCount: 847,
            avatarUrl: 'https://github.com/facebook.png',
          },
          {
            id: '2',
            owner: 'vercel',
            name: 'next.js',
            openIssuesCount: 2341,
            avatarUrl: 'https://github.com/vercel.png',
          },
          {
            id: '3',
            owner: 'tailwindlabs',
            name: 'tailwindcss',
            openIssuesCount: 423,
            avatarUrl: 'https://github.com/tailwindlabs.png',
          },
        ]}
        selectedId="1"
        onSelect={(repo) => console.log('Selected:', repo)}
        onConnectRepository={() => console.log('Connect repository clicked')}
      />

      {/* Simulated nav items */}
      <nav className="ml-4 flex items-center gap-4">
        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Dashboard
        </span>
        <span className="text-sm text-zinc-500 dark:text-zinc-400">Themes</span>
        <span className="text-sm text-zinc-500 dark:text-zinc-400">Issues</span>
        <span className="text-sm text-zinc-500 dark:text-zinc-400">
          Roadmap
        </span>
      </nav>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Real-world example showing the RepositorySelector in the sxtnt dashboard header, per wireframe WF-1.',
      },
    },
  },
}

export const SxtntTriageViewExample: Story = {
  name: 'sxtnt: Triage View Header',
  render: () => (
    <div className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900">
      <div className="flex items-center gap-4">
        {/* Logo placeholder */}
        <div className="size-8 rounded-lg bg-blue-500" />

        {/* Repository selector */}
        <RepositorySelector
          repositories={[
            {
              id: '1',
              owner: 'myorg',
              name: 'main-product',
              openIssuesCount: 156,
              avatarUrl: 'https://github.com/github.png',
            },
          ]}
          selectedId="1"
          size="sm"
          onSelect={(repo) => console.log('Selected:', repo)}
        />

        {/* Nav breadcrumb style */}
        <span className="text-sm text-zinc-400">/</span>
        <span className="text-sm font-medium text-zinc-900 dark:text-white">
          Triage Queue
        </span>
        <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
          34 issues
        </span>
      </div>

      <div className="text-sm text-zinc-500 dark:text-zinc-400">
        12 of 34 done
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Example showing the RepositorySelector in a more compact triage view header context.',
      },
    },
  },
}

export const SxtntFirstTimeUser: Story = {
  name: 'sxtnt: First-Time User',
  render: () => (
    <div className="flex flex-col items-center gap-6 rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-8 dark:border-zinc-600 dark:bg-zinc-800/50">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
          Welcome to sxtnt!
        </h3>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Connect a GitHub repository to get started
        </p>
      </div>

      <RepositorySelector
        repositories={[]}
        placeholder="No repositories connected"
        size="lg"
        onConnectRepository={() => console.log('Connect repository clicked')}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Example showing the RepositorySelector in a first-time user onboarding context with no connected repositories.',
      },
    },
  },
}

export const Accessibility: Story = {
  name: 'Accessibility Features',
  args: {
    repositories: sampleRepositories,
    selectedId: '1',
    onSelect: (repo) => console.log('Selected:', repo),
    onConnectRepository: () => console.log('Connect repository clicked'),
  },
  parameters: {
    docs: {
      description: {
        story: `
**Accessibility features:**
- Button has descriptive \`aria-label\` including current repository name
- Dropdown menu uses Headless UI Menu for proper ARIA roles
- Full keyboard navigation (Tab, Enter, Arrow keys, Escape)
- Focus trap when menu is open
- Selected repository indicated with checkmark icon
- Loading skeleton has \`aria-busy\` and \`aria-label\`
- Supports reduced motion preferences
        `,
      },
    },
  },
}
