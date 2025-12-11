/**
 * Theme Detail Page
 * Server component that fetches theme data and renders the detail view
 */

import '@/types/session'

import { auth } from '@/lib/auth'
import { redirect, notFound } from 'next/navigation'
import { getGitHubClient } from '@/lib/github/client'
import { getRepositoryIssues } from '@/lib/github/issues'
import { getCurrentRepository } from '@/app/actions/repository'
import { mockThemes } from '@/lib/github/mock-ai'
import {
  ThemeDetailWrapper,
  type ThemeDetailData,
  type IssueForTheme,
} from './theme-detail-wrapper'

interface Props {
  params: Promise<{ id: string }>
}

export default async function ThemeDetailPage({ params }: Props) {
  const { id } = await params
  const session = await auth()
  if (!session?.accessToken) redirect('/')

  const currentRepo = await getCurrentRepository()
  if (!currentRepo) {
    redirect('/dashboard')
  }

  const [owner, repo] = currentRepo.split('/')
  const client = getGitHubClient(session.accessToken)
  const issues = await getRepositoryIssues(client, owner, repo)

  // Generate mock themes from issues
  const rawThemes = mockThemes(issues)

  // Find the specific theme
  const theme = rawThemes.find((t) => t.id === id)
  if (!theme) {
    notFound()
  }

  // Get issues for this theme
  const themeIssues: IssueForTheme[] = issues
    .filter((issue) => theme.issueIds.includes(issue.id.toString()))
    .map((issue) => ({
      number: issue.number,
      title: issue.title,
      reactions: issue.reactions.total_count,
      status: issue.state,
    }))

  // Get related themes (excluding current)
  const relatedThemes: ThemeDetailData[] = rawThemes
    .filter((t) => t.id !== id)
    .slice(0, 3)
    .map((t) => ({
      id: t.id,
      name: t.name,
      description: t.description,
      issueCount: t.issueCount,
      trend: t.trend,
      confidence: t.confidence,
      keywords: t.keywords,
      issueIds: t.issueIds,
    }))

  const themeData: ThemeDetailData = {
    id: theme.id,
    name: theme.name,
    description: theme.description,
    issueCount: theme.issueCount,
    trend: theme.trend,
    confidence: theme.confidence,
    keywords: theme.keywords,
    issueIds: theme.issueIds,
  }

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
