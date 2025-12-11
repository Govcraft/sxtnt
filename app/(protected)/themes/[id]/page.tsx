/**
 * Theme Detail Page
 * Server component that fetches theme data from the backend and renders the detail view
 */

import '@/types/session'

import { auth } from '@/lib/auth'
import { redirect, notFound } from 'next/navigation'
import { getCurrentRepository, getTrackedRepositories } from '@/app/actions/repository'
import { api, type ThemeInfo, type ThemeDetail, type IssueInfo } from '@/lib/api'
import {
  ThemeDetailWrapper,
  type ThemeDetailData,
  type IssueForTheme,
} from './theme-detail-wrapper'

interface Props {
  params: Promise<{ id: string }>
}

/**
 * Transform backend ThemeInfo/ThemeDetail to ThemeDetailData format for the UI
 */
function toThemeDetailData(theme: ThemeInfo | ThemeDetail, issueIds: number[] = []): ThemeDetailData {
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
    issueIds: issueIds.map((n) => n.toString()),
  }
}

/**
 * Transform backend IssueInfo to IssueForTheme format for the UI
 */
function toIssueForTheme(issue: IssueInfo): IssueForTheme {
  return {
    number: issue.issue_number,
    title: issue.title,
    reactions: issue.reactions_total,
    status: issue.state as 'open' | 'closed',
  }
}

export default async function ThemeDetailPage({ params }: Props) {
  const { id: themeIdParam } = await params
  const session = await auth()
  if (!session?.accessToken) redirect('/')

  const currentRepo = await getCurrentRepository()
  if (!currentRepo) {
    redirect('/dashboard')
  }

  const [owner, repo] = currentRepo.split('/')

  // Get tracked repositories to find the backend repo ID
  const trackedRepos = await getTrackedRepositories()
  const trackedRepo = trackedRepos.find((r) => r.full_name === currentRepo)

  if (!trackedRepo) {
    redirect('/themes')
  }

  // Fetch all themes and the theme's issues from backend
  const [allThemes, themeIssuesResult] = await Promise.all([
    api.listThemes(trackedRepo.id),
    // Try to get theme issues - this may fail if theme doesn't exist
    api.getThemeIssues(parseInt(themeIdParam, 10)).catch(() => [] as IssueInfo[]),
  ])

  // Find the specific theme by theme_id (string ID)
  const theme = allThemes.find((t) => t.theme_id === themeIdParam)
  if (!theme) {
    notFound()
  }

  // Transform issues
  const themeIssues = themeIssuesResult.map(toIssueForTheme)

  // Get related themes (excluding current, take top 3)
  const relatedThemes = allThemes
    .filter((t) => t.theme_id !== themeIdParam)
    .slice(0, 3)
    .map((t) => toThemeDetailData(t))

  const themeData = toThemeDetailData(theme, themeIssuesResult.map((i) => i.issue_number))

  return (
    <ThemeDetailWrapper
      theme={themeData}
      issues={themeIssues}
      relatedThemes={relatedThemes}
      repositoryOwner={owner}
      repositoryName={repo}
    />
  )
}
