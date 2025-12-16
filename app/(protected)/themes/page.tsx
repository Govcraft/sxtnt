/**
 * Themes List Page
 * Server component that fetches themes from the backend and renders the theme list
 */

import '@/types/session'

import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { getCurrentRepository, getTrackedRepositories } from '@/app/actions/repository'
import { api, type ThemeInfo } from '@/lib/api'
import { ThemesListWrapper, type ThemeData } from './themes-list-wrapper'
import { ThemesEmpty } from '@/src/components/molecules/empty-state'

/**
 * Transform backend ThemeInfo to ThemeData format for the UI
 */
function toThemeData(theme: ThemeInfo): ThemeData {
  // Map trend string to typed trend value
  let trend: 'growing' | 'stable' | 'declining' = 'stable'
  if (theme.trend === 'growing') {
    trend = 'growing'
  } else if (theme.trend === 'declining') {
    trend = 'declining'
  }

  return {
    id: theme.theme_id,
    name: theme.name,
    description: theme.description || '',
    issueCount: theme.issue_count,
    trend,
    confidence: theme.confidence || 50,
    keywords: theme.keywords,
    issueIds: [], // Will be populated from theme detail endpoint if needed
  }
}

export default async function ThemesPage() {
  const session = await auth()
  if (!session?.accessToken) redirect('/')

  const currentRepo = await getCurrentRepository()
  if (!currentRepo) {
    return (
      <div className="flex h-full items-center justify-center p-6 lg:p-8">
        <ThemesEmpty isFirstTime />
      </div>
    )
  }

  // Get tracked repositories to find the backend repo ID
  const trackedRepos = await getTrackedRepositories()
  const trackedRepo = trackedRepos.find((r) => r.full_name === currentRepo)

  // If the repo isn't tracked in the backend yet, show empty state
  if (!trackedRepo) {
    return (
      <div className="flex h-full items-center justify-center p-6 lg:p-8">
        <div className="text-center">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Repository not synced
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            This repository needs to be synced before viewing themes.
          </p>
        </div>
      </div>
    )
  }

  // Fetch themes and issues from backend
  const [backendThemes, backendIssues] = await Promise.all([
    api.listThemes(trackedRepo.id),
    api.listIssues(trackedRepo.id), // Defaults to 'open' issues
  ])

  // Transform to ThemeData format
  const themes = backendThemes.map(toThemeData)

  // Check if repo has no open issues (all caught up!)
  const hasNoOpenIssues = backendIssues.length === 0 && themes.length === 0

  return (
    <ThemesListWrapper
      themes={themes}
      hasNoOpenIssues={hasNoOpenIssues}
    />
  )
}
