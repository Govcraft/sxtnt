/**
 * Issues Triage Page
 * Server component that fetches issues and renders the triage view
 */

import '@/types/session'

import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { getGitHubClient } from '@/lib/github/client'
import { getRepositoryIssues } from '@/lib/github/issues'
import { getCurrentRepository } from '@/app/actions/repository'
import { mockAIAnalysis } from '@/lib/github/mock-ai'
import { TriageViewWrapper, type AIAnalysis } from './triage-view-wrapper'
import { TriageEmpty } from '@/src/components/molecules/empty-state'
import type { PriorityLevel } from '@/src/components/molecules/priority-signal-panel'
import type { DemandLevel } from '@/src/components/atoms/demand-badge'

export default async function IssuesPage() {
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
  const issues = await getRepositoryIssues(client, owner, repo)

  // Map app PriorityLevel to TriageView PriorityLevel
  // (TriageView doesn't have 'critical', so map it to 'high')
  function mapPriority(priority: string): PriorityLevel {
    if (priority === 'critical') return 'high'
    return priority as PriorityLevel
  }

  // Generate mock AI analysis for each issue
  const analysisMap = new Map<number, AIAnalysis>()
  for (const issue of issues) {
    const mockAnalysis = mockAIAnalysis(issue)
    analysisMap.set(issue.number, {
      priority: mapPriority(mockAnalysis.priority),
      priorityScore: mockAnalysis.priorityScore,
      priorityConfidence: mockAnalysis.confidence,
      demandSignal: mockAnalysis.demandSignal as DemandLevel,
      summary: mockAnalysis.summary,
      blockers: mockAnalysis.blockers,
      relatedIssues: mockAnalysis.relatedIssues.map((r) => ({
        number: r.number,
        title: r.title,
        status: r.status as 'open' | 'closed',
        matchPercentage: r.matchPercentage,
      })),
      themeName: mockAnalysis.themeName,
      themeId: mockAnalysis.themeId,
    })
  }

  // Mock available labels (in real app, fetch from GitHub)
  const availableLabels = [
    'bug',
    'enhancement',
    'documentation',
    'good first issue',
    'help wanted',
    'priority: high',
    'priority: medium',
    'priority: low',
    'triaged',
  ]

  // Mock available assignees (in real app, fetch from GitHub)
  const availableAssignees = [
    { username: session.user.username, name: session.user.name ?? undefined },
  ]

  return (
    <TriageViewWrapper
      issues={issues}
      analysis={analysisMap}
      repositoryOwner={owner}
      repositoryName={repo}
      availableLabels={availableLabels}
      availableAssignees={availableAssignees}
    />
  )
}
