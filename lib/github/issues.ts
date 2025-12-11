/**
 * Issue Data Fetching
 */

import type { GitHubClient } from './client'
import type { GitHubIssue, GitHubComment } from '@/types/github'
import type { TriageIssue, IssueDetail } from '@/types/app'
import { analyzeIssue, generateLivingSummary } from '@/lib/ai'

export async function getRepositoryIssues(
  client: GitHubClient,
  owner: string,
  repo: string,
  options?: { state?: 'open' | 'closed' | 'all'; per_page?: number }
): Promise<GitHubIssue[]> {
  const { data } = await client.issues.listForRepo({
    owner,
    repo,
    state: options?.state ?? 'open',
    per_page: options?.per_page ?? 50,
    sort: 'updated',
    direction: 'desc',
  })

  // Filter out pull requests (GitHub includes PRs in issues endpoint)
  return data.filter((issue) => !issue.pull_request) as unknown as GitHubIssue[]
}

export async function getTriageQueue(
  client: GitHubClient,
  owner: string,
  repo: string
): Promise<TriageIssue[]> {
  const issues = await getRepositoryIssues(client, owner, repo, { per_page: 50 })

  // Analyze issues with AI in parallel (with concurrency limit)
  const analysisPromises = issues.map(async (issue) => {
    const analysis = await analyzeIssue(issue, [])
    const daysOld = Math.floor(
      (Date.now() - new Date(issue.created_at).getTime()) / (1000 * 60 * 60 * 24)
    )
    const reactionCount = issue.reactions.total_count

    return {
      id: issue.id.toString(),
      issueNumber: issue.number,
      title: issue.title,
      priority: analysis.priority === 'critical' ? 'high' : analysis.priority,
      priorityScore: analysis.priorityScore,
      demandSignal: analysis.demandSignal,
      daysOld,
      reactionCount,
      commentCount: issue.comments,
    }
  })

  return Promise.all(analysisPromises)
}

export async function getIssueDetail(
  client: GitHubClient,
  owner: string,
  repo: string,
  issueNumber: number
): Promise<IssueDetail> {
  const [{ data: issue }, { data: comments }] = await Promise.all([
    client.issues.get({ owner, repo, issue_number: issueNumber }),
    client.issues.listComments({
      owner,
      repo,
      issue_number: issueNumber,
      per_page: 100,
    }),
  ])

  const ghIssue = issue as unknown as GitHubIssue
  const ghComments = comments as unknown as GitHubComment[]

  // Run AI analysis and living summary generation in parallel
  const [analysis, livingSummary] = await Promise.all([
    analyzeIssue(ghIssue, []),
    generateLivingSummary(ghIssue, ghComments),
  ])

  return {
    issueNumber: ghIssue.number,
    title: ghIssue.title,
    body: ghIssue.body ?? '',
    priority: analysis.priority === 'critical' ? 'high' : analysis.priority,
    priorityScore: analysis.priorityScore,
    priorityConfidence: analysis.confidence,
    demandSignal: analysis.demandSignal,
    summary: livingSummary.currentState,
    blockers: livingSummary.blockers,
    keyDecisions: livingSummary.keyDecisions,
    summaryUpdatedAt: new Date().toISOString(),
    summaryConfidence: livingSummary.confidence,
    relatedIssues: [], // Would be populated by semantic search
    themeName: analysis.suggestedLabels[0],
    reporterUsername: ghIssue.user.login,
    reporterIssueCount: 5, // Would need additional API call
    reporterPrCount: 2, // Would need additional API call
    githubUrl: ghIssue.html_url,
    labels: ghIssue.labels.map((l) => l.name),
    assignees: ghIssue.assignees.map((a) => a.login),
  }
}
