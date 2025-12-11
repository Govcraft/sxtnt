/**
 * Issues Triage Page
 * Server component that fetches issues and renders the triage view
 */

import '@/types/session'

import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { getGitHubClient } from '@/lib/github/client'
import { getRepositoryIssues } from '@/lib/github/issues'
import { getRepositoryLabels, getRepositoryCollaborators } from '@/lib/github/repositories'
import { getCurrentRepository } from '@/app/actions/repository'
import { analyzeIssuesBatch } from '@/lib/ai'
import { TriageViewWrapper, type AIAnalysis } from './triage-view-wrapper'
import { TriageEmpty } from '@/src/components/molecules/empty-state'
import type { PriorityLevel } from '@/src/components/molecules/priority-signal-panel'

interface PageProps {
  searchParams: Promise<{ selected?: string; theme?: string }>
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
  const client = getGitHubClient(session.accessToken)

  // Fetch data in parallel
  const [issues, availableLabels, collaborators] = await Promise.all([
    getRepositoryIssues(client, owner, repo),
    getRepositoryLabels(client, owner, repo),
    getRepositoryCollaborators(client, owner, repo),
  ])

  // Run AI analysis on all issues
  const aiAnalysisMap = await analyzeIssuesBatch(issues, availableLabels)

  // Map app PriorityLevel to TriageView PriorityLevel
  // (TriageView doesn't have 'critical', so map it to 'high')
  function mapPriority(priority: string): PriorityLevel {
    if (priority === 'critical') return 'high'
    return priority as PriorityLevel
  }

  // Transform AI analysis to the format expected by TriageViewWrapper
  const analysisMap = new Map<number, AIAnalysis>()
  for (const issue of issues) {
    const aiAnalysis = aiAnalysisMap.get(issue.number)
    if (aiAnalysis) {
      analysisMap.set(issue.number, {
        priority: mapPriority(aiAnalysis.priority),
        priorityScore: aiAnalysis.priorityScore,
        priorityConfidence: aiAnalysis.confidence,
        demandSignal: aiAnalysis.demandSignal,
        summary: aiAnalysis.summary,
        blockers: aiAnalysis.blockers,
        relatedIssues: [], // Related issues require separate lookup
        themeName: aiAnalysis.suggestedLabels[0],
        themeId: aiAnalysis.suggestedLabels[0] ? `theme-${aiAnalysis.suggestedLabels[0]}` : undefined,
      })
    }
  }

  // Add current user to assignees if not already present
  const availableAssignees = collaborators.some(c => c.username === session.user.username)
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
