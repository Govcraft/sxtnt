/**
 * Issues Triage Page
 * Server component that fetches issues from the backend and renders the triage view
 */

import '@/types/session'

import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { getGitHubClient } from '@/lib/github/client'
import { getRepositoryLabels, getRepositoryCollaborators } from '@/lib/github/repositories'
import { getCurrentRepository, getTrackedRepositories } from '@/app/actions/repository'
import { api, type IssueInfo } from '@/lib/api'
import { TriageViewWrapper, type AIAnalysis } from './triage-view-wrapper'
import { TriageEmpty } from '@/src/components/molecules/empty-state'
import type { PriorityLevel } from '@/src/components/molecules/priority-signal-panel'
import type { DemandLevel } from '@/src/components/atoms/demand-badge'
import type { GitHubIssue } from '@/types/github'

interface PageProps {
  searchParams: Promise<{ selected?: string; theme?: string }>
}

/**
 * Transform backend IssueInfo to GitHubIssue format for compatibility
 */
function toGitHubIssue(issue: IssueInfo): GitHubIssue {
  return {
    id: issue.id,
    number: issue.issue_number,
    title: issue.title,
    body: issue.body,
    state: issue.state as 'open' | 'closed',
    html_url: issue.html_url,
    created_at: issue.github_created_at,
    updated_at: issue.github_updated_at,
    comments: issue.comment_count,
    user: {
      id: 0,
      login: issue.author_username || 'unknown',
      name: null,
      email: null,
      avatar_url: issue.author_avatar_url || '',
    },
    labels: issue.labels.map((name, idx) => ({
      id: idx,
      name,
      color: '000000',
      description: null,
    })),
    assignees: issue.assignees.map((login, idx) => ({
      id: idx,
      login,
      name: null,
      email: null,
      avatar_url: '',
    })),
    reactions: {
      total_count: issue.reactions_total,
      '+1': 0,
      '-1': 0,
      laugh: 0,
      confused: 0,
      heart: 0,
      hooray: 0,
      rocket: 0,
      eyes: 0,
    },
    milestone: null,
    closed_at: issue.state === 'closed' ? issue.github_updated_at : null,
  }
}

/**
 * Extract AI analysis from backend issue data
 */
function extractAnalysis(issue: IssueInfo): AIAnalysis | undefined {
  if (!issue.ai_analyzed_at) {
    return undefined
  }

  // Map priority, treating 'critical' as 'high' for the UI
  let priority: PriorityLevel = 'medium'
  if (issue.ai_priority === 'critical' || issue.ai_priority === 'high') {
    priority = 'high'
  } else if (issue.ai_priority === 'medium') {
    priority = 'medium'
  } else if (issue.ai_priority === 'low') {
    priority = 'low'
  }

  return {
    priority,
    priorityScore: issue.ai_priority_score || 50,
    priorityConfidence: 80, // Default confidence
    demandSignal: (issue.ai_demand_signal || 'medium') as DemandLevel,
    summary: issue.ai_summary || '',
    blockers: [],
    relatedIssues: [],
    themeName: undefined,
    themeId: undefined,
  }
}

export default async function IssuesPage({ searchParams }: PageProps) {
  const { selected: selectedIssueNumber } = await searchParams
  const session = await auth()
  if (!session?.accessToken) redirect('/')

  const currentRepo = await getCurrentRepository()
  if (!currentRepo) {
    return (
      <div className="flex h-full items-center justify-center p-6 lg:p-8">
        <TriageEmpty />
      </div>
    )
  }

  const [owner, repo] = currentRepo.split('/')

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
            This repository needs to be synced before viewing issues.
          </p>
        </div>
      </div>
    )
  }

  const client = getGitHubClient(session.accessToken)

  // Fetch issues from backend and labels/collaborators from GitHub in parallel
  const [backendIssues, availableLabels, collaborators] = await Promise.all([
    api.listIssues(trackedRepo.id),
    getRepositoryLabels(client, owner, repo),
    getRepositoryCollaborators(client, owner, repo),
  ])

  // Transform backend issues to GitHubIssue format
  const issues = backendIssues.map(toGitHubIssue)

  // Build analysis map from backend data
  const analysisMap = new Map<number, AIAnalysis>()
  for (const issue of backendIssues) {
    const analysis = extractAnalysis(issue)
    if (analysis) {
      analysisMap.set(issue.issue_number, analysis)
    }
  }

  // Add current user to assignees if not already present
  const availableAssignees = collaborators.some((c) => c.username === session.user.username)
    ? collaborators
    : [{ username: session.user.username, name: session.user.name ?? undefined }, ...collaborators]

  // Find initial selected issue by number if provided
  const initialSelectedId = selectedIssueNumber
    ? issues.find((i) => i.number === Number(selectedIssueNumber))?.id?.toString()
    : undefined

  return (
    <TriageViewWrapper
      issues={issues}
      analysis={analysisMap}
      repositoryOwner={owner}
      repositoryName={repo}
      availableLabels={availableLabels}
      availableAssignees={availableAssignees}
      initialSelectedId={initialSelectedId}
    />
  )
}
