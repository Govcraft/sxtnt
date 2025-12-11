import type { Meta, StoryObj } from '@storybook/react'
import {
  UserMenuDropdown,
  UserMenuDropdownSkeleton,
} from '@/src/components/molecules'

const meta: Meta<typeof UserMenuDropdown> = {
  title: 'Molecules/UserMenuDropdown',
  component: UserMenuDropdown,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Pre-composed dropdown menu for user account actions.

**Features:**
- Avatar button trigger with configurable sizes
- User header with @username and email
- Profile, Settings, Help, and Sign out menu items
- Optional keyboard shortcuts display
- Support for both callbacks and link navigation
- Skeleton loading state
- Full dark mode support
- Accessible with keyboard navigation

**Per screen-mockups-sxtnt.md §1.1:**
The user menu appears in the navigation header (right side), triggered by clicking the user avatar.
        `,
      },
    },
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Avatar button size',
    },
    anchor: {
      control: 'select',
      options: ['bottom end', 'bottom start', 'top end', 'top start'],
      description: 'Dropdown menu anchor position',
    },
    showShortcuts: {
      control: 'boolean',
      description: 'Show keyboard shortcuts in menu items',
    },
  },
}

export default meta
type Story = StoryObj<typeof UserMenuDropdown>

const defaultUser = {
  username: 'johndoe',
  displayName: 'John Doe',
  email: 'john@example.com',
}

export const Default: Story = {
  args: {
    user: defaultUser,
    callbacks: {
      onProfile: () => console.log('Profile clicked'),
      onSettings: () => console.log('Settings clicked'),
      onHelp: () => console.log('Help clicked'),
      onSignOut: () => console.log('Sign out clicked'),
    },
  },
}

export const WithLinks: Story = {
  name: 'With Link Navigation',
  args: {
    user: defaultUser,
    links: {
      profileHref: '/profile',
      settingsHref: '/settings',
      helpHref: '/help',
      signOutHref: '/api/auth/signout',
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'Uses href links instead of callbacks for navigation. Useful for static routing or server-side sign out.',
      },
    },
  },
}

export const Sizes: Story = {
  name: 'Avatar Sizes',
  render: () => (
    <div className="flex items-center gap-8">
      <div className="flex flex-col items-center gap-2">
        <UserMenuDropdown
          user={defaultUser}
          size="sm"
          callbacks={{
            onProfile: () => console.log('Profile'),
            onSignOut: () => console.log('Sign out'),
          }}
        />
        <span className="text-xs text-zinc-500">sm (28px)</span>
      </div>

      <div className="flex flex-col items-center gap-2">
        <UserMenuDropdown
          user={defaultUser}
          size="md"
          callbacks={{
            onProfile: () => console.log('Profile'),
            onSignOut: () => console.log('Sign out'),
          }}
        />
        <span className="text-xs text-zinc-500">md (32px)</span>
      </div>

      <div className="flex flex-col items-center gap-2">
        <UserMenuDropdown
          user={defaultUser}
          size="lg"
          callbacks={{
            onProfile: () => console.log('Profile'),
            onSignOut: () => console.log('Sign out'),
          }}
        />
        <span className="text-xs text-zinc-500">lg (40px)</span>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'The avatar button comes in three sizes: sm (28px), md (32px), and lg (40px).',
      },
    },
  },
}

export const WithoutShortcuts: Story = {
  name: 'Without Keyboard Shortcuts',
  args: {
    user: defaultUser,
    showShortcuts: false,
    callbacks: {
      onProfile: () => console.log('Profile'),
      onSignOut: () => console.log('Sign out'),
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'Keyboard shortcuts can be hidden by setting `showShortcuts={false}`.',
      },
    },
  },
}

export const WithInitials: Story = {
  name: 'Fallback to Initials',
  args: {
    user: {
      username: 'newuser',
      displayName: 'New User',
      email: 'new@example.com',
      avatarUrl: undefined, // Force GitHub avatar which may not exist
    },
    callbacks: {
      onProfile: () => console.log('Profile'),
      onSignOut: () => console.log('Sign out'),
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'When avatar image fails to load, falls back to initials derived from display name or username.',
      },
    },
  },
}

export const CustomAvatarUrl: Story = {
  name: 'Custom Avatar URL',
  args: {
    user: {
      username: 'customuser',
      displayName: 'Custom User',
      email: 'custom@example.com',
      avatarUrl: 'https://github.com/shadcn.png',
    },
    callbacks: {
      onProfile: () => console.log('Profile'),
      onSignOut: () => console.log('Sign out'),
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'Custom avatar URL can be provided instead of using the default GitHub avatar.',
      },
    },
  },
}

export const MinimalUser: Story = {
  name: 'Minimal User Data',
  args: {
    user: {
      username: 'minuser',
    },
    callbacks: {
      onSignOut: () => console.log('Sign out'),
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'Only username is required. Display name defaults to username, email is optional.',
      },
    },
  },
}

export const AnchorPositions: Story = {
  name: 'Anchor Positions',
  render: () => (
    <div className="grid grid-cols-2 gap-8 p-8">
      <div className="flex flex-col items-start gap-2">
        <span className="text-xs text-zinc-500">bottom start</span>
        <UserMenuDropdown
          user={defaultUser}
          anchor="bottom start"
          callbacks={{ onSignOut: () => console.log('Sign out') }}
        />
      </div>

      <div className="flex flex-col items-end gap-2">
        <span className="text-xs text-zinc-500">bottom end (default)</span>
        <UserMenuDropdown
          user={defaultUser}
          anchor="bottom end"
          callbacks={{ onSignOut: () => console.log('Sign out') }}
        />
      </div>

      <div className="flex flex-col items-start gap-2">
        <UserMenuDropdown
          user={defaultUser}
          anchor="top start"
          callbacks={{ onSignOut: () => console.log('Sign out') }}
        />
        <span className="text-xs text-zinc-500">top start</span>
      </div>

      <div className="flex flex-col items-end gap-2">
        <UserMenuDropdown
          user={defaultUser}
          anchor="top end"
          callbacks={{ onSignOut: () => console.log('Sign out') }}
        />
        <span className="text-xs text-zinc-500">top end</span>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'The dropdown can be anchored to different positions relative to the avatar button.',
      },
    },
  },
}

export const Skeleton: Story = {
  name: 'Loading Skeleton',
  render: () => (
    <div className="flex items-center gap-8">
      <div className="flex flex-col items-center gap-2">
        <UserMenuDropdownSkeleton size="sm" />
        <span className="text-xs text-zinc-500">sm</span>
      </div>

      <div className="flex flex-col items-center gap-2">
        <UserMenuDropdownSkeleton size="md" />
        <span className="text-xs text-zinc-500">md</span>
      </div>

      <div className="flex flex-col items-center gap-2">
        <UserMenuDropdownSkeleton size="lg" />
        <span className="text-xs text-zinc-500">lg</span>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Skeleton loading state shown while user data is being fetched.',
      },
    },
  },
}

// Real-world sxtnt examples
export const SxtntHeaderExample: Story = {
  name: 'sxtnt: Header Navigation',
  render: () => (
    <div className="flex items-center gap-4 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900">
      {/* Simulated header content */}
      <div className="flex flex-1 items-center gap-4">
        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Dashboard
        </span>
        <span className="text-sm text-zinc-500 dark:text-zinc-400">
          Themes
        </span>
        <span className="text-sm text-zinc-500 dark:text-zinc-400">
          Issues
        </span>
        <span className="text-sm text-zinc-500 dark:text-zinc-400">
          Roadmap
        </span>
      </div>

      {/* Header right side */}
      <div className="flex items-center gap-3">
        <button className="p-2 text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200">
          <svg className="size-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
        </button>
        <button className="p-2 text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200">
          <svg className="size-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z" />
          </svg>
        </button>
        <UserMenuDropdown
          user={{
            username: 'maintainer',
            displayName: 'Project Maintainer',
            email: 'maintainer@example.com',
          }}
          links={{
            profileHref: '/profile',
            settingsHref: '/settings',
            helpHref: '/help',
          }}
          callbacks={{
            onSignOut: () => console.log('Sign out'),
          }}
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Real-world example showing the UserMenuDropdown in the sxtnt header navigation context.',
      },
    },
  },
}

export const SxtntOrgSwitcher: Story = {
  name: 'sxtnt: With Organization Context',
  render: () => (
    <div className="flex items-center gap-4 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900">
      <div className="flex flex-1 items-center gap-2">
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          Organization:
        </span>
        <span className="rounded bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
          acme-corp
        </span>
      </div>

      <UserMenuDropdown
        user={{
          username: 'developer',
          displayName: 'Developer User',
          email: 'dev@acme-corp.com',
          avatarUrl: 'https://github.com/shadcn.png',
        }}
        size="md"
        callbacks={{
          onProfile: () => console.log('Profile'),
          onSettings: () => console.log('Settings'),
          onHelp: () => console.log('Help'),
          onSignOut: () => console.log('Sign out'),
        }}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Example showing user menu alongside organization context in the header.',
      },
    },
  },
}

export const Accessibility: Story = {
  name: 'Accessibility Features',
  args: {
    user: defaultUser,
    callbacks: {
      onProfile: () => console.log('Profile'),
      onSettings: () => console.log('Settings'),
      onHelp: () => console.log('Help'),
      onSignOut: () => console.log('Sign out'),
    },
  },
  parameters: {
    docs: {
      description: {
        story: `
**Accessibility features:**
- Button has descriptive \`aria-label\` including username
- Dropdown menu uses Headless UI Menu for proper ARIA roles
- Full keyboard navigation (Tab, Enter, Arrow keys, Escape)
- Focus trap when menu is open
- Menu items announced by screen readers
- Supports reduced motion preferences
        `,
      },
    },
  },
}
