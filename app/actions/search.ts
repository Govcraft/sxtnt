/**
 * Search Server Actions
 * Search across issues and themes
 */

'use server'

import { auth } from '@/lib/auth'
import { getGitHubClient } from '@/lib/github/client'
import { getCurrentRepository } from './repository'
import type { DemandLevel } from '@/src/components/atoms/demand-badge'

export interface SearchResultItem {
  id: string
  type: 'issue' | 'theme' | 'goal'
  title: string
  subtitle?: string
  demandSignal?: DemandLevel
  matchScore?: number
}

interface SearchResponse {
  results: SearchResultItem[]
  error?: string
}

/**
 * Search issues and themes for the current repository
 */
export async function searchIssuesAndThemes(
  query: string
): Promise<SearchResponse> {
  if (!query || query.length < 2) {
    return { results: [] }
  }

  const session = await auth()
  if (!session?.accessToken) {
    return { results: [], error: 'Not authenticated' }
  }

  const currentRepo = await getCurrentRepository()
  if (!currentRepo) {
    return { results: [], error: 'No repository selected' }
  }

  const [owner, repo] = currentRepo.split('/')
  const client = getGitHubClient(session.accessToken)

  try {
    // Search issues using GitHub search API
    const searchQuery = `${query} repo:${owner}/${repo} is:issue`
    const { data } = await client.search.issuesAndPullRequests({
      q: searchQuery,
      per_page: 15,
      sort: 'updated',
      order: 'desc',
    })

    // Filter out PRs and map to search results
    const issueResults: SearchResultItem[] = data.items
      .filter((item) => !item.pull_request)
      .slice(0, 10)
      .map((issue) => {
        // Determine demand signal based on reactions and comments
        const reactionCount = issue.reactions?.total_count ?? 0
        const commentCount = issue.comments ?? 0
        let demandSignal: DemandLevel = 'low'
        if (reactionCount > 20 || commentCount > 10) {
          demandSignal = 'high'
        } else if (reactionCount > 5 || commentCount > 3) {
          demandSignal = 'medium'
        }

        return {
          id: issue.id.toString(),
          type: 'issue' as const,
          title: issue.title,
          subtitle: `#${issue.number} · ${issue.state}`,
          demandSignal,
          matchScore: issue.score,
        }
      })

    // Get themes from labels (search for matching labels)
    const { data: labels } = await client.issues.listLabelsForRepo({
      owner,
      repo,
      per_page: 100,
    })

    const themeResults: SearchResultItem[] = labels
      .filter(
        (label) =>
          label.name.toLowerCase().includes(query.toLowerCase()) ||
          label.description?.toLowerCase().includes(query.toLowerCase())
      )
      .slice(0, 5)
      .map((label) => ({
        id: label.name,
        type: 'theme' as const,
        title: label.name,
        subtitle: label.description || 'No description',
      }))

    // Combine results, issues first
    return {
      results: [...issueResults, ...themeResults],
    }
  } catch (error) {
    console.error('Search error:', error)
    return {
      results: [],
      error: 'Search failed. Please try again.',
    }
  }
}
