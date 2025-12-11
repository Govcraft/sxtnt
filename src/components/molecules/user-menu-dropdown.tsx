'use client'

import * as React from 'react'
import {
  ArrowRightOnRectangleIcon,
  Cog6ToothIcon,
  QuestionMarkCircleIcon,
  UserIcon,
} from '@heroicons/react/20/solid'
import clsx from 'clsx'
import { Avatar } from '@/src/components/atoms/avatar'
import {
  Dropdown,
  DropdownButton,
  DropdownMenu,
  DropdownItem,
  DropdownHeader,
  DropdownDivider,
  DropdownLabel,
  DropdownShortcut,
} from '@/src/components/atoms/dropdown'

/**
 * User data for the menu header
 */
export interface UserMenuUser {
  /** GitHub username (without @) */
  username: string
  /** User's display name */
  displayName?: string
  /** Email address */
  email?: string
  /** Avatar image URL (defaults to GitHub avatar) */
  avatarUrl?: string
}

/**
 * Callback functions for menu actions
 */
export interface UserMenuCallbacks {
  /** Called when profile is clicked */
  onProfile?: () => void
  /** Called when settings is clicked */
  onSettings?: () => void
  /** Called when help is clicked */
  onHelp?: () => void
  /** Called when sign out is clicked */
  onSignOut?: () => void
}

/**
 * Link hrefs for menu items (alternative to callbacks for routing)
 */
export interface UserMenuLinks {
  /** Profile page link */
  profileHref?: string
  /** Settings page link */
  settingsHref?: string
  /** Help page link */
  helpHref?: string
  /** Sign out link (for non-JS sign out) */
  signOutHref?: string
}

export interface UserMenuDropdownProps {
  /** User data to display */
  user: UserMenuUser
  /** Callback functions for menu actions */
  callbacks?: UserMenuCallbacks
  /** Link hrefs for navigation */
  links?: UserMenuLinks
  /** Size of the avatar button */
  size?: 'sm' | 'md' | 'lg'
  /** Dropdown anchor position */
  anchor?: 'bottom end' | 'bottom start' | 'top end' | 'top start'
  /** Additional class name for the root dropdown */
  className?: string
  /** Show keyboard shortcuts */
  showShortcuts?: boolean
}

const sizeClasses = {
  sm: 'size-7',
  md: 'size-8',
  lg: 'size-10',
}

/**
 * User Menu Dropdown component
 *
 * A pre-composed dropdown menu for user account actions including
 * profile, settings, help, and sign out. Typically used in the
 * application header/navbar.
 *
 * Per screen-mockups-sxtnt.md §1.1:
 * - Avatar button triggers dropdown
 * - Header shows @username and email
 * - Profile, Settings (with ⌘, shortcut), Help, Sign out items
 *
 * @example Basic usage
 * ```tsx
 * <UserMenuDropdown
 *   user={{
 *     username: 'johndoe',
 *     email: 'john@example.com',
 *   }}
 *   callbacks={{
 *     onProfile: () => router.push('/profile'),
 *     onSettings: () => router.push('/settings'),
 *     onSignOut: () => signOut(),
 *   }}
 * />
 * ```
 *
 * @example With links (for static routing)
 * ```tsx
 * <UserMenuDropdown
 *   user={{
 *     username: 'johndoe',
 *     email: 'john@example.com',
 *   }}
 *   links={{
 *     profileHref: '/profile',
 *     settingsHref: '/settings',
 *     helpHref: '/help',
 *     signOutHref: '/api/auth/signout',
 *   }}
 * />
 * ```
 */
export function UserMenuDropdown({
  user,
  callbacks = {},
  links = {},
  size = 'md',
  anchor = 'bottom end',
  className,
  showShortcuts = true,
}: UserMenuDropdownProps) {
  const avatarUrl =
    user.avatarUrl ?? `https://github.com/${user.username}.png`

  return (
    <Dropdown>
      <DropdownButton
        plain
        className={clsx('p-1 rounded-full', className)}
        aria-label={`Account menu for @${user.username}`}
      >
        <Avatar
          src={avatarUrl}
          className={sizeClasses[size]}
          alt={`${user.displayName ?? user.username}'s avatar`}
          initials={(user.displayName ?? user.username).slice(0, 2).toUpperCase()}
        />
      </DropdownButton>

      <DropdownMenu anchor={anchor}>
        {/* User header */}
        <DropdownHeader>
          <div className="py-1">
            <p className="text-sm font-medium text-zinc-900 dark:text-white">
              @{user.username}
            </p>
            {user.email && (
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {user.email}
              </p>
            )}
          </div>
        </DropdownHeader>

        <DropdownDivider />

        {/* Profile */}
        <DropdownItem
          href={links.profileHref}
          onClick={callbacks.onProfile}
        >
          <UserIcon className="size-4" data-slot="icon" />
          <DropdownLabel>Your profile</DropdownLabel>
        </DropdownItem>

        {/* Settings */}
        <DropdownItem
          href={links.settingsHref}
          onClick={callbacks.onSettings}
        >
          <Cog6ToothIcon className="size-4" data-slot="icon" />
          <DropdownLabel>Settings</DropdownLabel>
          {showShortcuts && <DropdownShortcut keys="⌘," />}
        </DropdownItem>

        <DropdownDivider />

        {/* Help */}
        <DropdownItem href={links.helpHref} onClick={callbacks.onHelp}>
          <QuestionMarkCircleIcon className="size-4" data-slot="icon" />
          <DropdownLabel>Help &amp; Documentation</DropdownLabel>
        </DropdownItem>

        <DropdownDivider />

        {/* Sign out */}
        <DropdownItem href={links.signOutHref} onClick={callbacks.onSignOut}>
          <ArrowRightOnRectangleIcon className="size-4" data-slot="icon" />
          <DropdownLabel>Sign out</DropdownLabel>
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  )
}

/**
 * Skeleton loader for UserMenuDropdown
 *
 * Displays a loading placeholder while user data is being fetched.
 */
export function UserMenuDropdownSkeleton({
  size = 'md',
  className,
}: {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}) {
  return (
    <div
      className={clsx(
        'animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-700',
        sizeClasses[size],
        className
      )}
      aria-busy="true"
      aria-label="Loading user menu"
    />
  )
}
