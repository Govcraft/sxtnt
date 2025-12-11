/**
 * Protected Routes Layout
 * Wraps all authenticated pages with ApplicationShell
 */

// Import session type augmentation
import '@/types/session'

import { cookies } from 'next/headers'
import { auth, signOut } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { getGitHubClient } from '@/lib/github/client'
import { getUserRepositories } from '@/lib/github/repositories'
import { api } from '@/lib/api'
import { ApplicationShellWrapper } from './application-shell-wrapper'
import type {
  Repository,
  UserInfo,
} from '@/src/components/organisms/application-shell'

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  if (!session?.accessToken || !session.user) {
    redirect('/')
  }

  const client = getGitHubClient(session.accessToken)

  // Fetch GitHub repos and tracked repos in parallel
  const [githubRepositories, trackedRepos] = await Promise.all([
    getUserRepositories(client),
    api.listRepositories().catch(() => []), // Fallback to empty if backend unavailable
  ])

  // Create a set of tracked repo full names for quick lookup
  const trackedRepoNames = new Set(trackedRepos.map((r) => r.full_name))

  // Get current repository from cookie (read-only during render)
  const cookieStore = await cookies()
  let currentRepoName = cookieStore.get('sxtnt_repo')?.value ?? null

  // If no repo is set, default to first one (the cookie will be set on first interaction)
  const needsInitialRepo = !currentRepoName && githubRepositories.length > 0
  if (needsInitialRepo) {
    currentRepoName = githubRepositories[0].fullName
  }

  const currentRepository = githubRepositories.find(
    (r) => r.fullName === currentRepoName
  )

  // Check if current repo is tracked, if not we'll need to show sync UI
  const isCurrentRepoTracked = currentRepoName ? trackedRepoNames.has(currentRepoName) : false

  const user: UserInfo = {
    name: session.user.name ?? session.user.username,
    email: session.user.email ?? '',
    avatarUrl: session.user.image ?? undefined,
    username: session.user.username,
  }

  const repoList: Repository[] = githubRepositories.map((r) => ({
    id: r.id,
    owner: r.owner,
    name: r.name,
    fullName: r.fullName,
    current: r.fullName === currentRepoName,
  }))

  return (
    <ApplicationShellWrapper
      repositories={repoList}
      currentRepository={
        currentRepository
          ? {
              id: currentRepository.id,
              owner: currentRepository.owner,
              name: currentRepository.name,
              fullName: currentRepository.fullName,
              current: true,
            }
          : undefined
      }
      user={user}
      needsInitialRepo={needsInitialRepo}
      initialRepoFullName={needsInitialRepo ? currentRepoName : undefined}
      isCurrentRepoTracked={isCurrentRepoTracked}
      signOutAction={async () => {
        'use server'
        await signOut({ redirectTo: '/' })
      }}
    >
      {children}
    </ApplicationShellWrapper>
  )
}
