"use client";

import * as React from "react";
import * as Headless from "@headlessui/react";
import clsx from "clsx";
import { usePathname } from "next/navigation";
import {
  HomeIcon,
  HashtagIcon,
  DocumentTextIcon,
  FlagIcon,
  Cog6ToothIcon,
  MagnifyingGlassIcon,
  QuestionMarkCircleIcon,
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon,
  ArrowRightOnRectangleIcon,
  UserIcon,
  LinkIcon,
} from "@heroicons/react/20/solid";
import { Avatar } from "@/src/components/atoms/avatar";
import { Button } from "@/src/components/atoms/button";
import {
  Navbar,
  NavbarSection,
  NavbarSpacer,
  NavbarItem,
  NavbarLabel,
  NavbarDivider,
} from "@/src/components/atoms/navbar";
import {
  Sidebar,
  SidebarHeader,
  SidebarBody,
  SidebarFooter,
  SidebarSection,
  SidebarItem,
  SidebarLabel,
  SidebarHeading,
  SidebarDivider,
  SidebarSpacer,
  Dropdown,
  DropdownButton,
  DropdownMenu,
  DropdownItem,
  DropdownLabel,
  DropdownDivider,
} from "@/src/components/atoms";
import {
  SearchCommandPalette,
  type SearchResult,
  type QuickAction,
} from "./search-command-palette";

export interface Repository {
  /** Repository ID */
  id: string;
  /** Owner/org name */
  owner: string;
  /** Repository name */
  name: string;
  /** Full name (owner/name) */
  fullName: string;
  /** Whether this is the current repo */
  current?: boolean;
}

export interface UserInfo {
  /** User display name */
  name: string;
  /** User email */
  email: string;
  /** Avatar URL */
  avatarUrl?: string;
  /** GitHub username */
  username: string;
}

export interface ApplicationShellProps {
  /** Child content */
  children: React.ReactNode;
  /** Available repositories */
  repositories: Repository[];
  /** Current repository */
  currentRepository?: Repository;
  /** Repository change handler */
  onRepositoryChange: (repo: Repository) => void;
  /** Current user info */
  user: UserInfo;
  /** Sign out handler */
  onSignOut: () => void;
  /** Search query */
  searchQuery?: string;
  /** Search query change handler */
  onSearchQueryChange?: (query: string) => void;
  /** Search results */
  searchResults?: SearchResult[];
  /** Search result selection handler */
  onSearchResultSelect?: (result: SearchResult) => void;
  /** Recent searches */
  recentSearches?: string[];
  /** Recent search selection handler */
  onRecentSearchSelect?: (search: string) => void;
  /** Clear individual recent search handler */
  onClearRecentSearch?: (search: string) => void;
  /** Clear all recent searches handler */
  onClearAllRecentSearches?: () => void;
  /** Quick actions for search palette */
  searchQuickActions?: QuickAction[];
  /** Whether search is loading */
  searchLoading?: boolean;
  /** Connect repository handler */
  onConnectRepository?: () => void;
  /** Help click handler */
  onHelpClick?: () => void;
  /** Settings click handler */
  onSettingsClick?: () => void;
}

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: HomeIcon },
  { name: "Themes", href: "/themes", icon: HashtagIcon },
  { name: "Issues", href: "/issues", icon: DocumentTextIcon },
  { name: "Roadmap", href: "/roadmap", icon: FlagIcon },
];

/**
 * Application Shell component using Catalyst SidebarLayout patterns
 *
 * Provides the main application layout with:
 * - Collapsible sidebar navigation
 * - Repository selector dropdown
 * - Global search (Cmd+K)
 * - User menu
 * - Responsive mobile drawer
 *
 * Per design specs from visual-design-sxtnt.md:
 * - Navigation height: 64px
 * - Sidebar width: 256px (collapsed: 64px)
 * - Dark mode support via data-theme attribute
 *
 * @example
 * ```tsx
 * <ApplicationShell
 *   repositories={repos}
 *   currentRepository={currentRepo}
 *   onRepositoryChange={setCurrentRepo}
 *   user={user}
 *   onSignOut={handleSignOut}
 * >
 *   <DashboardContent />
 * </ApplicationShell>
 * ```
 */
export function ApplicationShell({
  children,
  repositories,
  currentRepository,
  onRepositoryChange,
  user,
  onSignOut,
  searchQuery = "",
  onSearchQueryChange,
  searchResults = [],
  onSearchResultSelect,
  recentSearches = [],
  onRecentSearchSelect,
  onClearRecentSearch,
  onClearAllRecentSearches,
  searchQuickActions = [],
  searchLoading = false,
  onConnectRepository,
  onHelpClick,
  onSettingsClick,
}: ApplicationShellProps) {
  // usePathname returns null in Storybook/non-Next.js environments
  const pathname = usePathname() ?? "/dashboard";
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);

  // Keyboard shortcut for search
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Default quick actions
  const defaultQuickActions: QuickAction[] = [
    {
      id: "dashboard",
      label: "Go to Dashboard",
      shortcut: "⌘D",
      onAction: () => {
        window.location.href = "/dashboard";
      },
    },
    {
      id: "themes",
      label: "Go to Themes",
      shortcut: "⌘T",
      onAction: () => {
        window.location.href = "/themes";
      },
    },
    {
      id: "issues",
      label: "Go to Issues",
      shortcut: "⌘I",
      onAction: () => {
        window.location.href = "/issues";
      },
    },
    {
      id: "roadmap",
      label: "Go to Roadmap",
      shortcut: "⌘R",
      onAction: () => {
        window.location.href = "/roadmap";
      },
    },
    ...searchQuickActions,
  ];

  return (
    <>
      {/* Search command palette */}
      <SearchCommandPalette
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        query={searchQuery}
        onQueryChange={onSearchQueryChange ?? (() => {})}
        results={searchResults}
        recentSearches={recentSearches}
        quickActions={defaultQuickActions}
        onResultSelect={(result) => {
          onSearchResultSelect?.(result);
          setSearchOpen(false);
        }}
        onRecentSearchSelect={onRecentSearchSelect}
        onClearRecentSearch={onClearRecentSearch}
        onClearAllRecentSearches={onClearAllRecentSearches}
        loading={searchLoading}
      />

      {/* Mobile sidebar backdrop */}
      <Headless.Dialog
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        className="relative z-40 lg:hidden"
      >
        <Headless.DialogBackdrop
          transition
          className="fixed inset-0 bg-zinc-950/25 transition duration-300 data-closed:opacity-0"
        />
        <div className="fixed inset-0 flex">
          <Headless.DialogPanel
            transition
            className="relative mr-16 flex w-full max-w-xs flex-1 transition duration-300 data-closed:-translate-x-full"
          >
            <div className="absolute left-full top-0 flex w-16 justify-center pt-5">
              <button
                type="button"
                className="-m-2.5 p-2.5"
                onClick={() => setSidebarOpen(false)}
              >
                <span className="sr-only">Close sidebar</span>
                <XMarkIcon className="size-6 text-white" />
              </button>
            </div>
            <MobileSidebar
              pathname={pathname}
              repositories={repositories}
              currentRepository={currentRepository}
              onRepositoryChange={onRepositoryChange}
              user={user}
              onSignOut={onSignOut}
              onConnectRepository={onConnectRepository}
              onHelpClick={onHelpClick}
              onSettingsClick={onSettingsClick}
            />
          </Headless.DialogPanel>
        </div>
      </Headless.Dialog>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-40 lg:flex lg:w-64 lg:flex-col">
        <DesktopSidebar
          pathname={pathname}
          repositories={repositories}
          currentRepository={currentRepository}
          onRepositoryChange={onRepositoryChange}
          user={user}
          onSignOut={onSignOut}
          onConnectRepository={onConnectRepository}
          onHelpClick={onHelpClick}
          onSettingsClick={onSettingsClick}
        />
      </div>

      {/* Main content area */}
      <div className="lg:pl-64">
        {/* Top navbar (mobile & desktop) */}
        <div className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-x-4 border-b border-zinc-200 bg-white px-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:gap-x-6 sm:px-6 lg:px-8">
          {/* Mobile menu button */}
          <button
            type="button"
            className="-m-2.5 p-2.5 text-zinc-700 dark:text-zinc-300 lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <span className="sr-only">Open sidebar</span>
            <Bars3Icon className="size-6" />
          </button>

          {/* Divider (mobile) */}
          <div className="h-6 w-px bg-zinc-200 dark:bg-zinc-700 lg:hidden" />

          {/* Navbar content */}
          <Navbar className="flex-1">
            <NavbarSpacer />

            <NavbarSection>
              {/* Search button */}
              <NavbarItem onClick={() => setSearchOpen(true)}>
                <MagnifyingGlassIcon data-slot="icon" className="size-5" />
                <NavbarLabel className="hidden sm:inline">Search</NavbarLabel>
                <kbd className="ml-2 hidden rounded bg-zinc-100 px-1.5 py-0.5 text-xs text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400 sm:inline">
                  ⌘K
                </kbd>
              </NavbarItem>

              <NavbarDivider />

              {/* Help */}
              <NavbarItem onClick={onHelpClick}>
                <QuestionMarkCircleIcon data-slot="icon" className="size-5" />
                <NavbarLabel className="sr-only">Help</NavbarLabel>
              </NavbarItem>

              {/* Settings */}
              <NavbarItem onClick={onSettingsClick}>
                <Cog6ToothIcon data-slot="icon" className="size-5" />
                <NavbarLabel className="sr-only">Settings</NavbarLabel>
              </NavbarItem>

              <NavbarDivider />

              {/* User menu (desktop - shown in navbar) */}
              <Dropdown>
                <DropdownButton as={NavbarItem}>
                  <Avatar
                    src={user.avatarUrl}
                    initials={user.name.slice(0, 2).toUpperCase()}
                    alt={user.name}
                    className="size-8"
                  />
                </DropdownButton>
                <DropdownMenu anchor="bottom end">
                  <DropdownItem href={`/profile/${user.username}`}>
                    <UserIcon data-slot="icon" className="size-4" />
                    <DropdownLabel>My profile</DropdownLabel>
                  </DropdownItem>
                  <DropdownItem href="/settings">
                    <Cog6ToothIcon data-slot="icon" className="size-4" />
                    <DropdownLabel>Settings</DropdownLabel>
                  </DropdownItem>
                  <DropdownDivider />
                  <DropdownItem onClick={onSignOut}>
                    <ArrowRightOnRectangleIcon data-slot="icon" className="size-4" />
                    <DropdownLabel>Sign out</DropdownLabel>
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </NavbarSection>
          </Navbar>
        </div>

        {/* Page content */}
        <main className="p-6 lg:p-8">{children}</main>
      </div>
    </>
  );
}

// Desktop sidebar component
function DesktopSidebar({
  pathname,
  repositories,
  currentRepository,
  onRepositoryChange,
  user,
  onSignOut,
  onConnectRepository,
  onHelpClick,
  onSettingsClick,
}: {
  pathname: string;
  repositories: Repository[];
  currentRepository?: Repository;
  onRepositoryChange: (repo: Repository) => void;
  user: UserInfo;
  onSignOut: () => void;
  onConnectRepository?: () => void;
  onHelpClick?: () => void;
  onSettingsClick?: () => void;
}) {
  return (
    <Sidebar className="flex grow flex-col gap-y-5 overflow-y-auto border-r border-zinc-200 bg-white px-6 pb-4 dark:border-zinc-800 dark:bg-zinc-900">
      <SidebarHeader>
        {/* Logo and brand */}
        <div className="flex h-16 shrink-0 items-center gap-3">
          <div className="flex size-8 items-center justify-center rounded-lg bg-blue-500 text-white">
            <LinkIcon className="size-5" />
          </div>
          <span className="text-lg font-semibold text-zinc-900 dark:text-white">
            sxtnt
          </span>
        </div>

        {/* Repository selector */}
        <SidebarSection>
          <Dropdown>
            <DropdownButton
              as="button"
              className={clsx(
                "flex w-full items-center gap-3 rounded-lg px-2 py-2",
                "text-left text-sm font-medium text-zinc-900 dark:text-white",
                "hover:bg-zinc-50 dark:hover:bg-zinc-800",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
              )}
            >
              <span className="flex-1 truncate">
                {currentRepository?.fullName ?? "Select repository"}
              </span>
              <ChevronDownIcon className="size-4 text-zinc-400" />
            </DropdownButton>
            <DropdownMenu anchor="bottom start" className="w-64">
              {repositories.map((repo) => (
                <DropdownItem
                  key={repo.id}
                  onClick={() => onRepositoryChange(repo)}
                >
                  <DropdownLabel
                    className={
                      repo.id === currentRepository?.id ? "font-semibold" : ""
                    }
                  >
                    {repo.fullName}
                  </DropdownLabel>
                  {repo.id === currentRepository?.id && (
                    <span className="ml-auto text-xs text-zinc-400">
                      Current
                    </span>
                  )}
                </DropdownItem>
              ))}
              {repositories.length > 0 && <DropdownDivider />}
              {onConnectRepository && (
                <DropdownItem onClick={onConnectRepository}>
                  <DropdownLabel className="text-blue-600 dark:text-blue-400">
                    + Connect repository
                  </DropdownLabel>
                </DropdownItem>
              )}
            </DropdownMenu>
          </Dropdown>
        </SidebarSection>
      </SidebarHeader>

      <SidebarBody>
        {/* Main navigation */}
        <SidebarSection>
          <SidebarHeading>Navigation</SidebarHeading>
          {navItems.map((item) => (
            <SidebarItem
              key={item.name}
              href={item.href}
              current={
                pathname === item.href || pathname.startsWith(`${item.href}/`)
              }
            >
              <item.icon data-slot="icon" className="size-5" />
              <SidebarLabel>{item.name}</SidebarLabel>
            </SidebarItem>
          ))}
        </SidebarSection>

        <SidebarSpacer />

        {/* Bottom section */}
        <SidebarSection>
          <SidebarItem onClick={onHelpClick}>
            <QuestionMarkCircleIcon data-slot="icon" className="size-5" />
            <SidebarLabel>Help</SidebarLabel>
          </SidebarItem>
          <SidebarItem onClick={onSettingsClick}>
            <Cog6ToothIcon data-slot="icon" className="size-5" />
            <SidebarLabel>Settings</SidebarLabel>
          </SidebarItem>
        </SidebarSection>
      </SidebarBody>

      <SidebarFooter>
        <SidebarDivider />
        <Dropdown>
          <DropdownButton as={SidebarItem}>
            <Avatar
              src={user.avatarUrl}
              initials={user.name.slice(0, 2).toUpperCase()}
              alt={user.name}
              className="size-10"
            />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-zinc-900 dark:text-white">
                {user.name}
              </span>
              <span className="block truncate text-xs text-zinc-500 dark:text-zinc-400">
                @{user.username}
              </span>
            </span>
            <ChevronDownIcon className="size-4 text-zinc-400" />
          </DropdownButton>
          <DropdownMenu anchor="top start">
            <DropdownItem href={`/profile/${user.username}`}>
              <UserIcon data-slot="icon" className="size-4" />
              <DropdownLabel>My profile</DropdownLabel>
            </DropdownItem>
            <DropdownItem href="/settings">
              <Cog6ToothIcon data-slot="icon" className="size-4" />
              <DropdownLabel>Settings</DropdownLabel>
            </DropdownItem>
            <DropdownDivider />
            <DropdownItem onClick={onSignOut}>
              <ArrowRightOnRectangleIcon data-slot="icon" className="size-4" />
              <DropdownLabel>Sign out</DropdownLabel>
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </SidebarFooter>
    </Sidebar>
  );
}

// Mobile sidebar component (same content, different container)
function MobileSidebar(props: Parameters<typeof DesktopSidebar>[0]) {
  return (
    <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white px-6 pb-4 dark:bg-zinc-900">
      <DesktopSidebar {...props} />
    </div>
  );
}
