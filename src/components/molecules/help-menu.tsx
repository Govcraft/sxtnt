'use client'

import * as React from 'react'
import clsx from 'clsx'
import {
  QuestionMarkCircleIcon,
  BookOpenIcon,
  SparklesIcon,
  ChatBubbleLeftRightIcon,
  ShieldCheckIcon,
  AcademicCapIcon,
  CommandLineIcon,
  RocketLaunchIcon,
} from '@heroicons/react/20/solid'
import {
  Dropdown,
  DropdownButton,
  DropdownMenu,
  DropdownItem,
  DropdownDivider,
  DropdownLabel,
  DropdownShortcut,
  DropdownSection,
  DropdownHeading,
} from '@/src/components/atoms/dropdown'
import { Button } from '@/src/components/atoms/button'

// =============================================================================
// Types
// =============================================================================

/**
 * Help menu item configuration
 */
export interface HelpMenuItem {
  /** Unique identifier */
  id: string
  /** Display label */
  label: string
  /** Optional description */
  description?: string
  /** Icon component */
  icon?: typeof BookOpenIcon
  /** External link (opens in new tab) */
  externalHref?: string
  /** Internal link */
  href?: string
  /** Click handler */
  onClick?: () => void
  /** Keyboard shortcut */
  shortcut?: string
}

/**
 * Help menu callbacks
 */
export interface HelpMenuCallbacks {
  /** Called when Getting Started is clicked */
  onGettingStarted?: () => void
  /** Called when Glossary is clicked */
  onGlossary?: () => void
  /** Called when Keyboard Shortcuts is clicked */
  onKeyboardShortcuts?: () => void
  /** Called when FAQs is clicked */
  onFAQs?: () => void
  /** Called when What's New is clicked */
  onWhatsNew?: () => void
  /** Called when Contact Support is clicked */
  onContactSupport?: () => void
  /** Called when Privacy Policy is clicked */
  onPrivacyPolicy?: () => void
}

/**
 * Help menu links (alternative to callbacks)
 */
export interface HelpMenuLinks {
  /** Getting Started documentation URL */
  gettingStartedHref?: string
  /** Glossary page URL */
  glossaryHref?: string
  /** Keyboard shortcuts reference URL */
  keyboardShortcutsHref?: string
  /** FAQs page URL */
  faqsHref?: string
  /** Release notes/changelog URL */
  whatsNewHref?: string
  /** Support contact URL */
  contactSupportHref?: string
  /** Privacy policy URL */
  privacyPolicyHref?: string
}

export interface HelpMenuProps {
  /** Callback functions for menu actions */
  callbacks?: HelpMenuCallbacks
  /** Link hrefs for navigation (alternative to callbacks) */
  links?: HelpMenuLinks
  /** Custom menu items to prepend */
  prependItems?: HelpMenuItem[]
  /** Custom menu items to append */
  appendItems?: HelpMenuItem[]
  /** Button variant: icon-only or with text */
  variant?: 'icon' | 'text'
  /** Button size */
  size?: 'sm' | 'md' | 'lg'
  /** Dropdown anchor position */
  anchor?: 'bottom end' | 'bottom start' | 'top end' | 'top start'
  /** Show keyboard shortcuts in menu */
  showShortcuts?: boolean
  /** Additional class name for the root dropdown */
  className?: string
  /** App version to display in footer */
  appVersion?: string
}

// =============================================================================
// Default Items Configuration
// =============================================================================

const defaultItems: Array<{
  id: string
  label: string
  description?: string
  icon: typeof BookOpenIcon
  callbackKey: keyof HelpMenuCallbacks
  linkKey: keyof HelpMenuLinks
  shortcut?: string
  section: 'documentation' | 'support' | 'legal'
}> = [
  {
    id: 'getting-started',
    label: 'Getting Started',
    description: 'Learn the basics of sxtnt',
    icon: RocketLaunchIcon,
    callbackKey: 'onGettingStarted',
    linkKey: 'gettingStartedHref',
    section: 'documentation',
  },
  {
    id: 'glossary',
    label: 'Glossary',
    description: 'Terms and definitions',
    icon: AcademicCapIcon,
    callbackKey: 'onGlossary',
    linkKey: 'glossaryHref',
    section: 'documentation',
  },
  {
    id: 'keyboard-shortcuts',
    label: 'Keyboard Shortcuts',
    description: 'Navigate faster with shortcuts',
    icon: CommandLineIcon,
    callbackKey: 'onKeyboardShortcuts',
    linkKey: 'keyboardShortcutsHref',
    shortcut: '?',
    section: 'documentation',
  },
  {
    id: 'faqs',
    label: 'FAQs',
    description: 'Frequently asked questions',
    icon: BookOpenIcon,
    callbackKey: 'onFAQs',
    linkKey: 'faqsHref',
    section: 'documentation',
  },
  {
    id: 'whats-new',
    label: "What's New",
    description: 'Latest features and updates',
    icon: SparklesIcon,
    callbackKey: 'onWhatsNew',
    linkKey: 'whatsNewHref',
    section: 'documentation',
  },
  {
    id: 'contact-support',
    label: 'Contact Support',
    description: 'Get help from our team',
    icon: ChatBubbleLeftRightIcon,
    callbackKey: 'onContactSupport',
    linkKey: 'contactSupportHref',
    section: 'support',
  },
  {
    id: 'privacy-policy',
    label: 'Privacy Policy',
    description: 'How we handle your data',
    icon: ShieldCheckIcon,
    callbackKey: 'onPrivacyPolicy',
    linkKey: 'privacyPolicyHref',
    section: 'legal',
  },
]

// =============================================================================
// Size Classes
// =============================================================================

const sizeClasses = {
  sm: 'size-4',
  md: 'size-5',
  lg: 'size-6',
}

const buttonSizeClasses = {
  sm: 'p-1.5',
  md: 'p-2',
  lg: 'p-2.5',
}

// =============================================================================
// Help Menu Component
// =============================================================================

/**
 * Help Menu dropdown component
 *
 * A pre-composed dropdown menu for self-service documentation access.
 * Typically placed in the application header/navbar.
 *
 * Per wireframes WF-11:
 * - [?] icon button triggers dropdown
 * - Documentation section: Getting Started, Glossary, Keyboard Shortcuts, FAQs, What's New
 * - Support section: Contact Support
 * - Legal section: Privacy Policy
 *
 * @example Basic usage with callbacks
 * ```tsx
 * <HelpMenu
 *   callbacks={{
 *     onGettingStarted: () => router.push('/docs/getting-started'),
 *     onKeyboardShortcuts: () => openShortcutsModal(),
 *     onContactSupport: () => window.open('mailto:support@example.com'),
 *   }}
 * />
 * ```
 *
 * @example With links for static routing
 * ```tsx
 * <HelpMenu
 *   links={{
 *     gettingStartedHref: '/docs/getting-started',
 *     faqsHref: '/docs/faq',
 *     whatsNewHref: '/changelog',
 *     privacyPolicyHref: '/privacy',
 *   }}
 * />
 * ```
 *
 * @example With custom items
 * ```tsx
 * <HelpMenu
 *   prependItems={[
 *     {
 *       id: 'video-tutorials',
 *       label: 'Video Tutorials',
 *       icon: PlayIcon,
 *       externalHref: 'https://youtube.com/...',
 *     },
 *   ]}
 *   appendItems={[
 *     {
 *       id: 'community',
 *       label: 'Community Discord',
 *       icon: ChatBubbleIcon,
 *       externalHref: 'https://discord.gg/...',
 *     },
 *   ]}
 * />
 * ```
 */
export function HelpMenu({
  callbacks = {},
  links = {},
  prependItems = [],
  appendItems = [],
  variant = 'icon',
  size = 'md',
  anchor = 'bottom end',
  showShortcuts = true,
  className,
  appVersion,
}: HelpMenuProps) {
  // Group default items by section
  const documentationItems = defaultItems.filter(
    (item) => item.section === 'documentation'
  )
  const supportItems = defaultItems.filter((item) => item.section === 'support')
  const legalItems = defaultItems.filter((item) => item.section === 'legal')

  // Render a single menu item
  const renderMenuItem = (
    item: (typeof defaultItems)[0] | HelpMenuItem,
    index: number
  ) => {
    // Handle custom items (HelpMenuItem type)
    if ('externalHref' in item && item.externalHref) {
      return (
        <DropdownItem
          key={item.id}
          href={item.externalHref}
          target="_blank"
          rel="noopener noreferrer"
        >
          {item.icon && <item.icon className="size-4" data-slot="icon" />}
          <DropdownLabel>{item.label}</DropdownLabel>
        </DropdownItem>
      )
    }

    // Handle default items
    if ('callbackKey' in item) {
      const callback = callbacks[item.callbackKey]
      const href = links[item.linkKey]

      return (
        <DropdownItem
          key={item.id}
          href={href}
          onClick={callback}
        >
          <item.icon className="size-4" data-slot="icon" />
          <DropdownLabel>{item.label}</DropdownLabel>
          {showShortcuts && item.shortcut && (
            <DropdownShortcut keys={item.shortcut} />
          )}
        </DropdownItem>
      )
    }

    // Handle custom items without external href
    const customItem = item as HelpMenuItem
    return (
      <DropdownItem
        key={customItem.id}
        href={customItem.href}
        onClick={customItem.onClick}
      >
        {customItem.icon && (
          <customItem.icon className="size-4" data-slot="icon" />
        )}
        <DropdownLabel>{customItem.label}</DropdownLabel>
        {showShortcuts && customItem.shortcut && (
          <DropdownShortcut keys={customItem.shortcut} />
        )}
      </DropdownItem>
    )
  }

  return (
    <Dropdown>
      <DropdownButton
        as={Button}
        plain
        className={clsx(
          buttonSizeClasses[size],
          'rounded-full',
          className
        )}
        aria-label="Help menu"
      >
        <QuestionMarkCircleIcon
          className={clsx(sizeClasses[size], 'text-zinc-500 dark:text-zinc-400')}
        />
        {variant === 'text' && (
          <span className="ml-1.5 text-sm text-zinc-700 dark:text-zinc-300">
            Help
          </span>
        )}
      </DropdownButton>

      <DropdownMenu anchor={anchor} className="min-w-56">
        {/* Prepend custom items */}
        {prependItems.length > 0 && (
          <>
            <DropdownSection>
              {prependItems.map((item, index) => renderMenuItem(item, index))}
            </DropdownSection>
            <DropdownDivider />
          </>
        )}

        {/* Documentation section */}
        <DropdownSection>
          <DropdownHeading>Documentation</DropdownHeading>
          {documentationItems.map((item, index) => renderMenuItem(item, index))}
        </DropdownSection>

        <DropdownDivider />

        {/* Support section */}
        <DropdownSection>
          <DropdownHeading>Support</DropdownHeading>
          {supportItems.map((item, index) => renderMenuItem(item, index))}
        </DropdownSection>

        <DropdownDivider />

        {/* Legal section */}
        <DropdownSection>
          {legalItems.map((item, index) => renderMenuItem(item, index))}
        </DropdownSection>

        {/* Append custom items */}
        {appendItems.length > 0 && (
          <>
            <DropdownDivider />
            <DropdownSection>
              {appendItems.map((item, index) => renderMenuItem(item, index))}
            </DropdownSection>
          </>
        )}

        {/* Version footer */}
        {appVersion && (
          <>
            <DropdownDivider />
            <div className="px-3.5 py-2 text-xs text-zinc-400 dark:text-zinc-500 sm:px-3">
              Version {appVersion}
            </div>
          </>
        )}
      </DropdownMenu>
    </Dropdown>
  )
}

// =============================================================================
// Skeleton Loading Component
// =============================================================================

export interface HelpMenuSkeletonProps {
  /** Button size */
  size?: 'sm' | 'md' | 'lg'
  /** Additional class name */
  className?: string
}

/**
 * Skeleton loader for HelpMenu
 *
 * Displays a loading placeholder while help content is being prepared.
 */
export function HelpMenuSkeleton({
  size = 'md',
  className,
}: HelpMenuSkeletonProps) {
  const skeletonSizes = {
    sm: 'size-7',
    md: 'size-9',
    lg: 'size-11',
  }

  return (
    <div
      className={clsx(
        'animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-700',
        skeletonSizes[size],
        className
      )}
      aria-busy="true"
      aria-label="Loading help menu"
    />
  )
}
