/**
 * Repository Server Actions
 */

'use server'

import { auth } from '@/lib/auth'
import { cookies } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { api, type RepositoryInfo } from '@/lib/api'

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
