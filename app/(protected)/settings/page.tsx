/**
 * Settings Page
 * Server component that fetches user data and renders settings
 */

import '@/types/session'

import { auth, signOut } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { getGitHubClient } from '@/lib/github/client'
import { getUserRepositories } from '@/lib/github/repositories'
import { getSettings } from '@/app/actions/settings'
import { api } from '@/lib/api'
import { SettingsWrapper, type UserData, type RepositoryData } from './settings-wrapper'

export default async function SettingsPage() {
  const session = await auth()
  if (!session?.accessToken || !session.user) {
    redirect('/')
  }

  const client = getGitHubClient(session.accessToken)
  const [repositories, settings, trackedRepos, syncStatus] = await Promise.all([
    getUserRepositories(client),
    getSettings(),
    api.listRepositories().catch(() => []),
    api.getSyncStatus().catch(() => []),
  ])

  // Create a map of tracked repo status
  const trackedRepoMap = new Map(trackedRepos.map((r) => [r.full_name, r]))
  const syncStatusMap = new Map(syncStatus.map((s) => [s.full_name, s]))

  const user: UserData = {
    name: session.user.name ?? session.user.username,
    email: session.user.email ?? '',
    avatar: session.user.image ?? undefined,
  }

  const repoData: RepositoryData[] = repositories.map((repo) => {
    const tracked = trackedRepoMap.get(repo.fullName)
    const status = syncStatusMap.get(repo.fullName)
    return {
      id: tracked?.id,
      githubId: parseInt(repo.id, 10),
      owner: repo.owner,
      name: repo.name,
      fullName: repo.fullName,
      lastSync: tracked?.last_synced_at ? new Date(tracked.last_synced_at) : undefined,
      syncStatus: status?.sync_status || tracked?.sync_status || undefined,
      issueCount: status?.issue_count,
      analyzedCount: status?.analyzed_count,
      isTracked: !!tracked,
    }
  })

  return (
    <SettingsWrapper
      user={user}
      repositories={repoData}
      initialSettings={settings}
      signOutAction={async () => {
        'use server'
        await signOut({ redirectTo: '/' })
      }}
    />
  )
}
