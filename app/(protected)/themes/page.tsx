/**
 * Themes List Page
 * Server component that fetches themes and renders the theme list
 */

import '@/types/session'

import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { getGitHubClient } from '@/lib/github/client'
import { getRepositoryIssues } from '@/lib/github/issues'
import { getCurrentRepository } from '@/app/actions/repository'
import { mockThemes } from '@/lib/github/mock-ai'
import { ThemesListWrapper, type ThemeData } from './themes-list-wrapper'
import { ThemesEmpty } from '@/src/components/molecules/empty-state'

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

  const [owner, repo] = currentRepo.split('/')
  const client = getGitHubClient(session.accessToken)
  const issues = await getRepositoryIssues(client, owner, repo)

  // Generate mock themes from issues
  const rawThemes = mockThemes(issues)

  // Transform to ThemeData format
  const themes: ThemeData[] = rawThemes.map((theme) => ({
    id: theme.id,
    name: theme.name,
    description: theme.description,
    issueCount: theme.issueCount,
    trend: theme.trend,
    confidence: theme.confidence,
    keywords: theme.keywords,
    issueIds: theme.issueIds,
  }))

  return (
    <ThemesListWrapper
      themes={themes}
      repositoryOwner={owner}
      repositoryName={repo}
    />
  )
}
