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
    type: 'owner',
  })

  return repos
    .filter((repo) => repo.has_issues && repo.open_issues_count > 0)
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
