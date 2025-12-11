/**
 * Issue Data Fetching
 */

import type { GitHubClient } from './client'
import type { GitHubIssue, GitHubComment } from '@/types/github'
import type { TriageIssue, IssueDetail } from '@/types/app'
import { mockPriorityScore, mockDemandSignal, mockLivingSummary } from './mock-ai'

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

  return issues.map((issue) => {
    const daysOld = Math.floor(
      (Date.now() - new Date(issue.created_at).getTime()) / (1000 * 60 * 60 * 24)
    )
    const reactionCount = issue.reactions.total_count

    const priority = mockPriorityScore(issue)

    return {
      id: issue.id.toString(),
      issueNumber: issue.number,
      title: issue.title,
      priority,
      priorityScore:
        priority === 'critical'
          ? 95
          : priority === 'high'
            ? 75
            : priority === 'medium'
              ? 50
              : 25,
      demandSignal: mockDemandSignal(reactionCount, issue.comments),
      daysOld,
      reactionCount,
      commentCount: issue.comments,
    }
  })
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
  const summary = mockLivingSummary(
    ghIssue,
    comments as unknown as GitHubComment[]
  )
  const reactionCount = ghIssue.reactions.total_count

  return {
    issueNumber: ghIssue.number,
    title: ghIssue.title,
    body: ghIssue.body ?? '',
    priority: mockPriorityScore(ghIssue),
    priorityScore: 75,
    priorityConfidence: 85,
    demandSignal: mockDemandSignal(reactionCount, ghIssue.comments),
    summary: summary.currentState,
    blockers: summary.blockers,
    keyDecisions: summary.keyDecisions,
    summaryUpdatedAt: new Date().toISOString(),
    summaryConfidence: 87,
    relatedIssues: [], // Would be populated by semantic search
    themeName: undefined, // Would be populated by theme detection
    reporterUsername: ghIssue.user.login,
    reporterIssueCount: 5, // Would need additional API call
    reporterPrCount: 2, // Would need additional API call
    githubUrl: ghIssue.html_url,
    labels: ghIssue.labels.map((l) => l.name),
    assignees: ghIssue.assignees.map((a) => a.login),
  }
}
