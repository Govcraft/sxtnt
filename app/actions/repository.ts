/**
 * Repository Server Actions
 */

'use server'

import { auth } from '@/lib/auth'
import { cookies } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { api, type RepositoryInfo } from '@/lib/api'
import type { Session } from 'next-auth'
import '@/types/session'

export async function setCurrentRepository(repoFullName: string) {
  const session = await auth()
  if (!session?.accessToken) {
    throw new Error('Unauthorized')
  }

  const cookieStore = await cookies()
  cookieStore.set('sxtnt_repo', repoFullName, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 30, // 30 days
  })

  revalidatePath('/dashboard')
  revalidatePath('/issues')
  revalidatePath('/themes')
  revalidatePath('/roadmap')
}

export async function getCurrentRepository(): Promise<string | null> {
  const cookieStore = await cookies()
  return cookieStore.get('sxtnt_repo')?.value ?? null
}

/**
 * Get tracked repositories from the backend
 */
export async function getTrackedRepositories(): Promise<RepositoryInfo[]> {
  const session = await auth()
  if (!session?.accessToken) {
    throw new Error('Unauthorized')
  }

  return api.listRepositories()
}

/**
 * Refresh the user's access token in the backend
 * This ensures the backend has the latest token with updated OAuth scopes
 */
async function refreshBackendToken(session: Session | null) {
  if (!session?.user?.githubId || !session?.accessToken) {
    return
  }

  try {
    await api.refreshToken({
      github_id: session.user.githubId,
      access_token: session.accessToken,
    })
  } catch (error) {
    console.error('Failed to refresh backend token:', error)
  }
}

/**
 * Add a repository to track in the backend
 */
export async function trackRepository(
  githubRepoId: number,
  owner: string,
  name: string
): Promise<RepositoryInfo> {
  const session = await auth()
  if (!session?.accessToken) {
    throw new Error('Unauthorized')
  }

  // Refresh the backend token to ensure it has latest OAuth scopes
  await refreshBackendToken(session)

  const repo = await api.addRepository({
    github_repo_id: githubRepoId,
    owner,
    name,
  })

  // Trigger initial sync for this repository
  try {
    await api.triggerSyncRepo(repo.id)
  } catch (error) {
    console.error('Failed to trigger initial sync:', error)
  }

  revalidatePath('/dashboard')
  revalidatePath('/issues')
  revalidatePath('/themes')

  return repo
}

/**
 * Remove a repository from tracking
 */
export async function untrackRepository(repoId: number): Promise<void> {
  const session = await auth()
  if (!session?.accessToken) {
    throw new Error('Unauthorized')
  }

  await api.removeRepository(repoId)

  revalidatePath('/dashboard')
  revalidatePath('/issues')
  revalidatePath('/themes')
}

/**
 * Trigger a sync for a specific repository
 */
export async function syncRepository(repoId: number): Promise<void> {
  const session = await auth()
  if (!session?.accessToken) {
    throw new Error('Unauthorized')
  }

  // Refresh the backend token to ensure it has latest OAuth scopes
  await refreshBackendToken(session)

  await api.triggerSyncRepo(repoId)

  revalidatePath('/dashboard')
  revalidatePath('/issues')
  revalidatePath('/themes')
}

/**
 * Get sync status for all tracked repositories
 */
export async function getSyncStatus() {
  const session = await auth()
  if (!session?.accessToken) {
    throw new Error('Unauthorized')
  }

  return api.getSyncStatus()
}
