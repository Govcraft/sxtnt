/**
 * Repository Data Fetching
 */

import type { GitHubClient } from './client'
import type { Repository } from '@/types/app'

export async function getUserRepositories(
  client: GitHubClient
): Promise<Repository[]> {
  const { data: repos } = await client.repos.listForAuthenticatedUser({
    sort: 'pushed',
    per_page: 100,
    visibility: 'all',
  })

  return repos
    .filter((repo) => repo.has_issues)
    .map((repo) => ({
      id: repo.id.toString(),
      owner: repo.owner.login,
      name: repo.name,
      fullName: repo.full_name,
    }))
}

export async function getRepositoryStats(
  client: GitHubClient,
  owner: string,
  repo: string
) {
  const { data } = await client.repos.get({ owner, repo })

  return {
    openIssuesCount: data.open_issues_count,
    stargazersCount: data.stargazers_count,
    forksCount: data.forks_count,
    watchersCount: data.watchers_count,
  }
}

export async function getRepositoryLabels(
  client: GitHubClient,
  owner: string,
  repo: string
): Promise<string[]> {
  const { data: labels } = await client.issues.listLabelsForRepo({
    owner,
    repo,
    per_page: 100,
  })

  return labels.map((label) => label.name)
}

export async function getRepositoryCollaborators(
  client: GitHubClient,
  owner: string,
  repo: string
): Promise<Array<{ username: string; name?: string }>> {
  try {
    const { data: collaborators } = await client.repos.listCollaborators({
      owner,
      repo,
      per_page: 100,
    })

    return collaborators.map((collab) => ({
      username: collab.login,
      name: collab.name ?? undefined,
    }))
  } catch {
    // If we don't have permission to list collaborators, return empty array
    // This can happen for repos where the user is not an admin
    return []
  }
}
