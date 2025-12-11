/**
 * Application-Specific Type Definitions
 * Extends GitHub types with AI-enriched fields
 */

export type PriorityLevel = 'critical' | 'high' | 'medium' | 'low'
export type DemandLevel = 'high' | 'medium' | 'low'
export type TrendDirection = 'growing' | 'stable' | 'declining'
export type GoalStatus = 'planned' | 'in-progress' | 'completed' | 'deferred'

export interface Repository {
  id: string
  owner: string
  name: string
  fullName: string
  current?: boolean
}

export interface TriageIssue {
  id: string
  issueNumber: number
  title: string
  priority: PriorityLevel
  priorityScore: number
  demandSignal: DemandLevel
  daysOld: number
  reactionCount: number
  commentCount: number
  checked?: boolean
}

export interface IssueDetail {
  issueNumber: number
  title: string
  body: string
  priority: PriorityLevel
  priorityScore: number
  priorityConfidence: number
  demandSignal: DemandLevel
  summary: string
  blockers: string[]
  keyDecisions: Array<{ text: string; commentNumber?: number }>
  summaryUpdatedAt: string
  summaryConfidence: number
  relatedIssues: Array<{
    issueNumber: number
    title: string
    matchPercentage: number
  }>
  themeName?: string
  themeIssueCount?: number
  themeTrend?: TrendDirection
  reporterUsername: string
  reporterIssueCount: number
  reporterPrCount: number
  reporterContributorSince?: string
  githubUrl: string
  labels: string[]
  assignees: string[]
}

export interface Theme {
  id: string
  name: string
  description: string
  issueCount: number
  trend: TrendDirection
  confidence: number
  keywords: string[]
  issues: TriageIssue[]
}

export interface Goal {
  id: string
  title: string
  description: string
  status: GoalStatus
  progress: number
  linkedIssueCount: number
  linkedPrCount: number
  blockerMessage?: string
  targetRelease?: string
  createdAt: string
  updatedAt: string
}

export interface DashboardStats {
  totalOpenIssues: number
  triageQueueCount: number
  averageResponseTime: number
  staleIssueCount: number
  topThemes: Array<{
    name: string
    count: number
    trend: TrendDirection
  }>
  recentActivity: Array<{
    type: 'issue_opened' | 'comment' | 'pr_merged' | 'issue_closed'
    title: string
    actor: string
    timestamp: string
    issueNumber?: number
  }>
}
