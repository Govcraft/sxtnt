/**
 * Protected Routes Layout
 * Wraps all authenticated pages with ApplicationShell
 */

// Import session type augmentation
import '@/types/session'

import { auth, signOut } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { getGitHubClient } from '@/lib/github/client'
import { getUserRepositories } from '@/lib/github/repositories'
import {
  getCurrentRepository,
  setCurrentRepository,
} from '@/app/actions/repository'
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
  const repositories = await getUserRepositories(client)

  // Get or set current repository
  let currentRepoName = await getCurrentRepository()
  if (!currentRepoName && repositories.length > 0) {
    currentRepoName = repositories[0].fullName
    await setCurrentRepository(currentRepoName)
  }

  const currentRepository = repositories.find(
    (r) => r.fullName === currentRepoName
  )

  const user: UserInfo = {
    name: session.user.name ?? session.user.username,
    email: session.user.email ?? '',
    avatarUrl: session.user.image ?? undefined,
    username: session.user.username,
  }

  const repoList: Repository[] = repositories.map((r) => ({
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
      signOutAction={async () => {
        'use server'
        await signOut({ redirectTo: '/' })
      }}
    >
      {children}
    </ApplicationShellWrapper>
  )
}
