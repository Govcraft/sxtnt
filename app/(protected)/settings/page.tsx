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
import { SettingsWrapper, type UserData, type RepositoryData } from './settings-wrapper'

export default async function SettingsPage() {
  const session = await auth()
  if (!session?.accessToken || !session.user) {
    redirect('/')
  }

  const client = getGitHubClient(session.accessToken)
  const [repositories, settings] = await Promise.all([
    getUserRepositories(client),
    getSettings(),
  ])

  const user: UserData = {
    name: session.user.name ?? session.user.username,
    email: session.user.email ?? '',
    avatar: session.user.image ?? undefined,
  }

  const repoData: RepositoryData[] = repositories.map((repo) => ({
    fullName: repo.fullName,
    lastSync: undefined,
  }))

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
