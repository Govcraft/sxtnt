/**
 * Mock AI Functions
 * Temporary implementations until real AI integration
 */

import type { GitHubIssue, GitHubComment } from '@/types/github'
import type { PriorityLevel, DemandLevel } from '@/types/app'

export function mockPriorityScore(issue: GitHubIssue): PriorityLevel {
  const reactions = issue.reactions.total_count
  const comments = issue.comments
  const daysOld = Math.floor(
    (Date.now() - new Date(issue.created_at).getTime()) / (1000 * 60 * 60 * 24)
  )

  // Simple heuristic: high reactions + comments = high priority
  const score = reactions * 2 + comments * 1.5 + (daysOld > 30 ? 10 : 0)

  if (score > 50) return 'critical'
  if (score > 25) return 'high'
  if (score > 10) return 'medium'
  return 'low'
}

export function mockDemandSignal(
  reactionCount: number,
  commentCount: number
): DemandLevel {
  const engagement = reactionCount + commentCount
  if (engagement > 20) return 'high'
  if (engagement > 5) return 'medium'
  return 'low'
}

export function mockLivingSummary(
  issue: GitHubIssue,
  comments: GitHubComment[]
): {
  currentState: string
  blockers: string[]
  keyDecisions: Array<{ text: string; commentNumber?: number }>
} {
  // Generate a mock summary from the issue body
  const bodyPreview = issue.body?.slice(0, 200) ?? 'No description provided.'

  return {
    currentState: `Issue reported: ${bodyPreview}${issue.body && issue.body.length > 200 ? '...' : ''}`,
    blockers:
      comments.length > 10
        ? ['Waiting on additional information from reporter']
        : [],
    keyDecisions: comments.slice(0, 2).map((c, i) => ({
      text: c.body.slice(0, 100) + '...',
      commentNumber: i + 1,
    })),
  }
}

export function mockAIAnalysis(issue: GitHubIssue): {
  priority: PriorityLevel
  priorityScore: number
  confidence: number
  demandSignal: DemandLevel
  summary: string
  blockers: string[]
  relatedIssues: Array<{
    number: number
    title: string
    status: 'open' | 'closed'
    matchPercentage: number
  }>
  themeName?: string
  themeId?: string
} {
  const priorityLevel = mockPriorityScore(issue)
  const demandSignal = mockDemandSignal(
    issue.reactions.total_count,
    issue.comments
  )

  // Map priority level to numeric score
  const priorityScores: Record<PriorityLevel, number> = {
    critical: 95,
    high: 75,
    medium: 50,
    low: 25,
  }

  // Get first label as mock theme
  const firstLabel = issue.labels[0]

  return {
    priority: priorityLevel,
    priorityScore: priorityScores[priorityLevel],
    confidence: 70 + Math.floor(Math.random() * 20),
    demandSignal,
    summary: issue.body?.slice(0, 500) ?? 'No description provided.',
    blockers: issue.comments > 10 ? ['Waiting for additional information'] : [],
    relatedIssues: [], // Would be populated by real AI
    themeName: firstLabel?.name,
    themeId: firstLabel ? `theme-${firstLabel.name}` : undefined,
  }
}

export function mockThemes(
  issues: GitHubIssue[]
): Array<{
  id: string
  name: string
  description: string
  issueCount: number
  trend: 'growing' | 'stable' | 'declining'
  confidence: number
  keywords: string[]
  issueIds: string[]
}> {
  // Group by labels for mock theme detection
  const labelGroups = new Map<string, GitHubIssue[]>()

  issues.forEach((issue) => {
    issue.labels.forEach((label) => {
      const existing = labelGroups.get(label.name) ?? []
      existing.push(issue)
      labelGroups.set(label.name, existing)
    })
  })

  return Array.from(labelGroups.entries())
    .filter(([, groupIssues]) => groupIssues.length >= 2)
    .slice(0, 5)
    .map(([name, groupIssues], i) => ({
      id: `theme-${i}`,
      name: name.charAt(0).toUpperCase() + name.slice(1),
      description: `Issues labeled with "${name}"`,
      issueCount: groupIssues.length,
      trend: groupIssues.length > 3 ? 'growing' : 'stable',
      confidence: 70 + Math.random() * 20,
      keywords: [name],
      issueIds: groupIssues.map((issue) => issue.id.toString()),
    }))
}
