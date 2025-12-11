import type { Meta, StoryObj } from '@storybook/react'
import { PlayIcon, ChatBubbleLeftEllipsisIcon, VideoCameraIcon } from '@heroicons/react/20/solid'
import { HelpMenu, HelpMenuSkeleton } from '@/src/components/molecules'

const meta: Meta<typeof HelpMenu> = {
  title: 'Molecules/HelpMenu',
  component: HelpMenu,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Pre-composed dropdown menu for self-service documentation access.

**Features:**
- [?] icon button trigger (or with text variant)
- Organized sections: Documentation, Support, Legal
- Default items: Getting Started, Glossary, Keyboard Shortcuts, FAQs, What's New, Contact Support, Privacy Policy
- Support for both callbacks and link navigation
- Custom items can be prepended or appended
- Optional keyboard shortcuts display
- App version display in footer
- Skeleton loading state
- Full dark mode support
- Accessible with keyboard navigation

**Per wireframes WF-11:**
The help menu appears in the navigation header, triggered by clicking the [?] icon. It provides quick access to documentation, support, and legal information.
        `,
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['icon', 'text'],
      description: 'Button variant: icon-only or with text',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Button size',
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
    appVersion: {
      control: 'text',
      description: 'App version to display in footer',
    },
  },
}

export default meta
type Story = StoryObj<typeof HelpMenu>

export const Default: Story = {
  args: {
    callbacks: {
      onGettingStarted: () => console.log('Getting Started clicked'),
      onGlossary: () => console.log('Glossary clicked'),
      onKeyboardShortcuts: () => console.log('Keyboard Shortcuts clicked'),
      onFAQs: () => console.log('FAQs clicked'),
      onWhatsNew: () => console.log("What's New clicked"),
      onContactSupport: () => console.log('Contact Support clicked'),
      onPrivacyPolicy: () => console.log('Privacy Policy clicked'),
    },
  },
}

export const WithLinks: Story = {
  name: 'With Link Navigation',
  args: {
    links: {
      gettingStartedHref: '/docs/getting-started',
      glossaryHref: '/docs/glossary',
      keyboardShortcutsHref: '/docs/shortcuts',
      faqsHref: '/docs/faq',
      whatsNewHref: '/changelog',
      contactSupportHref: 'mailto:support@sxtnt.app',
      privacyPolicyHref: '/privacy',
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          'Uses href links instead of callbacks for navigation. Useful for static routing.',
      },
    },
  },
}

export const WithVersion: Story = {
  name: 'With App Version',
  args: {
    appVersion: '2.1.0',
    callbacks: {
      onGettingStarted: () => console.log('Getting Started'),
      onKeyboardShortcuts: () => console.log('Keyboard Shortcuts'),
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          'Displays the app version in the dropdown footer. Useful for debugging and support.',
      },
    },
  },
}

export const TextVariant: Story = {
  name: 'Text Variant',
  args: {
    variant: 'text',
    callbacks: {
      onGettingStarted: () => console.log('Getting Started'),
      onContactSupport: () => console.log('Contact Support'),
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          'Shows "Help" text alongside the icon. Useful when more explicit labeling is needed.',
      },
    },
  },
}

export const Sizes: Story = {
  name: 'Button Sizes',
  render: () => (
    <div className="flex items-center gap-8">
      <div className="flex flex-col items-center gap-2">
        <HelpMenu
          size="sm"
          callbacks={{
            onGettingStarted: () => console.log('Getting Started'),
          }}
        />
        <span className="text-xs text-zinc-500">sm</span>
      </div>

      <div className="flex flex-col items-center gap-2">
        <HelpMenu
          size="md"
          callbacks={{
            onGettingStarted: () => console.log('Getting Started'),
          }}
        />
        <span className="text-xs text-zinc-500">md (default)</span>
      </div>

      <div className="flex flex-col items-center gap-2">
        <HelpMenu
          size="lg"
          callbacks={{
            onGettingStarted: () => console.log('Getting Started'),
          }}
        />
        <span className="text-xs text-zinc-500">lg</span>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'The help menu button comes in three sizes: sm, md, and lg.',
      },
    },
  },
}

export const WithoutShortcuts: Story = {
  name: 'Without Keyboard Shortcuts',
  args: {
    showShortcuts: false,
    callbacks: {
      onGettingStarted: () => console.log('Getting Started'),
      onKeyboardShortcuts: () => console.log('Keyboard Shortcuts'),
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          'Keyboard shortcuts can be hidden by setting `showShortcuts={false}`.',
      },
    },
  },
}

export const WithCustomPrependItems: Story = {
  name: 'With Custom Prepend Items',
  args: {
    prependItems: [
      {
        id: 'video-tutorials',
        label: 'Video Tutorials',
        icon: VideoCameraIcon,
        externalHref: 'https://youtube.com/playlist?list=example',
      },
      {
        id: 'interactive-demo',
        label: 'Interactive Demo',
        icon: PlayIcon,
        onClick: () => console.log('Demo clicked'),
      },
    ],
    callbacks: {
      onGettingStarted: () => console.log('Getting Started'),
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          'Custom items can be prepended before the default documentation section.',
      },
    },
  },
}

export const WithCustomAppendItems: Story = {
  name: 'With Custom Append Items',
  args: {
    appendItems: [
      {
        id: 'community',
        label: 'Community Discord',
        icon: ChatBubbleLeftEllipsisIcon,
        externalHref: 'https://discord.gg/example',
      },
      {
        id: 'github',
        label: 'GitHub Repository',
        href: 'https://github.com/example/sxtnt',
      },
    ],
    callbacks: {
      onGettingStarted: () => console.log('Getting Started'),
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          'Custom items can be appended after the legal section.',
      },
    },
  },
}

export const FullyCustomized: Story = {
  name: 'Fully Customized',
  args: {
    variant: 'icon',
    size: 'md',
    showShortcuts: true,
    appVersion: '2.1.0-beta.3',
    prependItems: [
      {
        id: 'quick-start-video',
        label: 'Quick Start Video',
        icon: VideoCameraIcon,
        externalHref: 'https://youtube.com/watch?v=example',
      },
    ],
    appendItems: [
      {
        id: 'discord',
        label: 'Join Discord',
        icon: ChatBubbleLeftEllipsisIcon,
        externalHref: 'https://discord.gg/example',
      },
    ],
    callbacks: {
      onGettingStarted: () => console.log('Getting Started'),
      onGlossary: () => console.log('Glossary'),
      onKeyboardShortcuts: () => console.log('Keyboard Shortcuts'),
      onFAQs: () => console.log('FAQs'),
      onWhatsNew: () => console.log("What's New"),
      onContactSupport: () => console.log('Contact Support'),
      onPrivacyPolicy: () => console.log('Privacy Policy'),
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          'Example showing all customization options together: custom items, version, and callbacks.',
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
        <HelpMenu
          anchor="bottom start"
          callbacks={{ onGettingStarted: () => console.log('Getting Started') }}
        />
      </div>

      <div className="flex flex-col items-end gap-2">
        <span className="text-xs text-zinc-500">bottom end (default)</span>
        <HelpMenu
          anchor="bottom end"
          callbacks={{ onGettingStarted: () => console.log('Getting Started') }}
        />
      </div>

      <div className="flex flex-col items-start gap-2">
        <HelpMenu
          anchor="top start"
          callbacks={{ onGettingStarted: () => console.log('Getting Started') }}
        />
        <span className="text-xs text-zinc-500">top start</span>
      </div>

      <div className="flex flex-col items-end gap-2">
        <HelpMenu
          anchor="top end"
          callbacks={{ onGettingStarted: () => console.log('Getting Started') }}
        />
        <span className="text-xs text-zinc-500">top end</span>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'The dropdown can be anchored to different positions relative to the trigger button.',
      },
    },
  },
}

export const Skeleton: Story = {
  name: 'Loading Skeleton',
  render: () => (
    <div className="flex items-center gap-8">
      <div className="flex flex-col items-center gap-2">
        <HelpMenuSkeleton size="sm" />
        <span className="text-xs text-zinc-500">sm</span>
      </div>

      <div className="flex flex-col items-center gap-2">
        <HelpMenuSkeleton size="md" />
        <span className="text-xs text-zinc-500">md</span>
      </div>

      <div className="flex flex-col items-center gap-2">
        <HelpMenuSkeleton size="lg" />
        <span className="text-xs text-zinc-500">lg</span>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Skeleton loading state shown while help content is being prepared.',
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
        <span className="text-sm text-zinc-500 dark:text-zinc-400">Themes</span>
        <span className="text-sm text-zinc-500 dark:text-zinc-400">Issues</span>
        <span className="text-sm text-zinc-500 dark:text-zinc-400">Roadmap</span>
      </div>

      {/* Header right side */}
      <div className="flex items-center gap-3">
        <button
          className="p-2 text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
          aria-label="Search"
        >
          <svg
            className="size-5"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
        </button>
        <HelpMenu
          appVersion="2.1.0"
          links={{
            gettingStartedHref: '/docs/getting-started',
            glossaryHref: '/docs/glossary',
            keyboardShortcutsHref: '/docs/shortcuts',
            faqsHref: '/docs/faq',
            whatsNewHref: '/changelog',
            contactSupportHref: 'mailto:support@sxtnt.app',
            privacyPolicyHref: '/privacy',
          }}
        />
        <button
          className="p-2 text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
          aria-label="Settings"
        >
          <svg
            className="size-5"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
            />
          </svg>
        </button>
        <div className="size-8 rounded-full bg-zinc-300 dark:bg-zinc-600" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Real-world example showing the HelpMenu in the sxtnt header navigation context alongside search, settings, and user avatar.',
      },
    },
  },
}

export const SxtntTriageKeyboardHelp: Story = {
  name: 'sxtnt: Triage Keyboard Help',
  render: () => (
    <div className="flex flex-col gap-4 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900">
      <div className="flex items-center justify-between border-b border-zinc-200 pb-2 dark:border-zinc-700">
        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          TRIAGE QUEUE (34)
        </span>
        <HelpMenu
          size="sm"
          callbacks={{
            onKeyboardShortcuts: () => console.log('Show keyboard shortcuts modal'),
          }}
        />
      </div>

      <div className="space-y-2 text-xs text-zinc-500 dark:text-zinc-400">
        <p>
          Quick tip: Press <kbd className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">?</kbd> for
          keyboard shortcuts
        </p>
        <p>
          <kbd className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">j</kbd>/<kbd className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">k</kbd> navigate •{' '}
          <kbd className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">l</kbd> label •{' '}
          <kbd className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">a</kbd> assign
        </p>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Example showing the HelpMenu in triage context where keyboard shortcuts are particularly useful.',
      },
    },
  },
}

export const SxtntNewUserOnboarding: Story = {
  name: 'sxtnt: New User Tooltip',
  render: () => (
    <div className="relative flex items-center gap-4 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900">
      <div className="flex flex-1 items-center gap-2">
        <span className="text-sm text-zinc-700 dark:text-zinc-300">
          Need help getting started?
        </span>
      </div>

      <div className="relative">
        <HelpMenu
          variant="text"
          callbacks={{
            onGettingStarted: () => console.log('Getting Started'),
          }}
        />
        {/* Simulated tooltip pointer */}
        <div className="absolute -top-2 right-1/2 translate-x-1/2">
          <div className="animate-bounce">
            <svg
              className="size-6 text-blue-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Example showing how the text variant might be highlighted for new users during onboarding.',
      },
    },
  },
}

export const Accessibility: Story = {
  name: 'Accessibility Features',
  args: {
    callbacks: {
      onGettingStarted: () => console.log('Getting Started'),
      onKeyboardShortcuts: () => console.log('Keyboard Shortcuts'),
      onContactSupport: () => console.log('Contact Support'),
    },
    appVersion: '2.1.0',
  },
  parameters: {
    docs: {
      description: {
        story: `
**Accessibility features:**
- Button has descriptive \`aria-label="Help menu"\`
- Dropdown menu uses Headless UI Menu for proper ARIA roles
- Full keyboard navigation (Tab, Enter, Arrow keys, Escape)
- Focus trap when menu is open
- Menu sections have semantic headings via \`DropdownHeading\`
- External links open in new tab with \`rel="noopener noreferrer"\`
- Skeleton loading state has \`aria-busy\` and \`aria-label\`
- Supports reduced motion preferences
        `,
      },
    },
  },
}
