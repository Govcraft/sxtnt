/**
 * AI Issue Analysis
 * Uses OpenAI to analyze GitHub issues for priority, summary, and insights
 */

import { getOpenAIClient } from './client'
import type { GitHubIssue, GitHubComment } from '@/types/github'
import type { PriorityLevel, DemandLevel } from '@/types/app'

export interface IssueAnalysis {
  priority: PriorityLevel
  priorityScore: number
  confidence: number
  demandSignal: DemandLevel
  summary: string
  blockers: string[]
  relatedIssueNumbers: number[]
  suggestedLabels: string[]
  sentiment: 'positive' | 'neutral' | 'negative' | 'frustrated'
}

export interface LivingSummary {
  currentState: string
  blockers: string[]
  keyDecisions: Array<{ text: string; commentNumber?: number }>
  nextSteps: string[]
  confidence: number
}

const ANALYSIS_SYSTEM_PROMPT = `You are an AI assistant helping open source maintainers triage GitHub issues.
Analyze the provided issue and return a JSON response with the following structure:

{
  "priority": "critical" | "high" | "medium" | "low",
  "priorityScore": number (0-100),
  "confidence": number (0-100),
  "demandSignal": "high" | "medium" | "low",
  "summary": "A concise 1-2 sentence summary of the issue",
  "blockers": ["Array of identified blockers or missing information"],
  "relatedIssueNumbers": [Array of issue numbers mentioned that might be related],
  "suggestedLabels": ["Array of suggested labels based on content"],
  "sentiment": "positive" | "neutral" | "negative" | "frustrated"
}

Priority Guidelines:
- critical: Security vulnerabilities, data loss, complete feature breakage affecting many users
- high: Significant bugs, performance issues, or highly requested features with strong community demand
- medium: Standard bugs, feature requests with moderate demand, or improvements
- low: Minor issues, nice-to-haves, or low-impact changes

Demand Signal Guidelines:
- high: Many reactions (10+), multiple commenters, enterprise users mentioned, or urgent language
- medium: Some reactions (3-10), a few engaged commenters
- low: Few or no reactions, single commenter

Be objective and base your analysis on the actual content, reactions, and context provided.`

const SUMMARY_SYSTEM_PROMPT = `You are an AI assistant helping open source maintainers understand the current state of GitHub issues.
Generate a living summary of the issue based on the original issue and its comments.

Return a JSON response with the following structure:

{
  "currentState": "A paragraph describing the current state of this issue - what's been tried, what's working, what's not",
  "blockers": ["Array of things blocking progress on this issue"],
  "keyDecisions": [{"text": "Description of key decision made", "commentNumber": number}],
  "nextSteps": ["Array of suggested next steps to move this issue forward"],
  "confidence": number (0-100, how confident you are in this summary based on available information)
}

Focus on being helpful to a maintainer who needs to quickly understand:
1. What is this issue about?
2. What has been tried/discussed?
3. What's blocking progress?
4. What should happen next?`

export async function analyzeIssue(
  issue: GitHubIssue,
  existingLabels: string[] = []
): Promise<IssueAnalysis> {
  const client = getOpenAIClient()

  const issueContent = `
Title: ${issue.title}

Body:
${issue.body || 'No description provided.'}

Metadata:
- Created: ${issue.created_at}
- Comments: ${issue.comments}
- Reactions: ${issue.reactions.total_count} (${formatReactions(issue.reactions)})
- Labels: ${issue.labels.map(l => l.name).join(', ') || 'None'}
- State: ${issue.state}

Available labels in this repository: ${existingLabels.join(', ') || 'None specified'}
`

  const response = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: ANALYSIS_SYSTEM_PROMPT },
      { role: 'user', content: issueContent }
    ],
    response_format: { type: 'json_object' },
    temperature: 0.3,
  })

  const content = response.choices[0]?.message?.content
  if (!content) {
    throw new Error('No response from OpenAI')
  }

  const analysis = JSON.parse(content) as IssueAnalysis

  // Validate and normalize the response
  return {
    priority: validatePriority(analysis.priority),
    priorityScore: clamp(analysis.priorityScore, 0, 100),
    confidence: clamp(analysis.confidence, 0, 100),
    demandSignal: validateDemandSignal(analysis.demandSignal),
    summary: analysis.summary || 'Unable to generate summary.',
    blockers: Array.isArray(analysis.blockers) ? analysis.blockers : [],
    relatedIssueNumbers: Array.isArray(analysis.relatedIssueNumbers) ? analysis.relatedIssueNumbers : [],
    suggestedLabels: Array.isArray(analysis.suggestedLabels) ? analysis.suggestedLabels : [],
    sentiment: validateSentiment(analysis.sentiment),
  }
}

export async function generateLivingSummary(
  issue: GitHubIssue,
  comments: GitHubComment[]
): Promise<LivingSummary> {
  const client = getOpenAIClient()

  const commentsSummary = comments
    .slice(0, 20) // Limit to most recent 20 comments to stay within context
    .map((c, i) => `Comment #${i + 1} by @${c.user.login} (${c.created_at}):\n${c.body}`)
    .join('\n\n---\n\n')

  const issueContent = `
Issue Title: ${issue.title}

Issue Body:
${issue.body || 'No description provided.'}

Issue Metadata:
- Created: ${issue.created_at}
- State: ${issue.state}
- Labels: ${issue.labels.map(l => l.name).join(', ') || 'None'}
- Total Comments: ${issue.comments}

Comments (${Math.min(comments.length, 20)} of ${comments.length}):
${commentsSummary || 'No comments yet.'}
`

  const response = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: SUMMARY_SYSTEM_PROMPT },
      { role: 'user', content: issueContent }
    ],
    response_format: { type: 'json_object' },
    temperature: 0.3,
  })

  const content = response.choices[0]?.message?.content
  if (!content) {
    throw new Error('No response from OpenAI')
  }

  const summary = JSON.parse(content) as LivingSummary

  return {
    currentState: summary.currentState || 'Unable to determine current state.',
    blockers: Array.isArray(summary.blockers) ? summary.blockers : [],
    keyDecisions: Array.isArray(summary.keyDecisions) ? summary.keyDecisions : [],
    nextSteps: Array.isArray(summary.nextSteps) ? summary.nextSteps : [],
    confidence: clamp(summary.confidence ?? 80, 0, 100),
  }
}

// Batch analyze multiple issues efficiently
export async function analyzeIssuesBatch(
  issues: GitHubIssue[],
  existingLabels: string[] = []
): Promise<Map<number, IssueAnalysis>> {
  const results = new Map<number, IssueAnalysis>()

  // Process in parallel with concurrency limit
  const concurrencyLimit = 5
  for (let i = 0; i < issues.length; i += concurrencyLimit) {
    const batch = issues.slice(i, i + concurrencyLimit)
    const analyses = await Promise.all(
      batch.map(issue =>
        analyzeIssue(issue, existingLabels)
          .catch(error => {
            console.error(`Failed to analyze issue #${issue.number}:`, error)
            return createFallbackAnalysis(issue)
          })
      )
    )

    batch.forEach((issue, index) => {
      results.set(issue.number, analyses[index])
    })
  }

  return results
}

// Helper functions
function formatReactions(reactions: GitHubIssue['reactions']): string {
  const parts: string[] = []
  if (reactions['+1'] > 0) parts.push(`+1: ${reactions['+1']}`)
  if (reactions['-1'] > 0) parts.push(`-1: ${reactions['-1']}`)
  if (reactions.heart > 0) parts.push(`heart: ${reactions.heart}`)
  if (reactions.hooray > 0) parts.push(`hooray: ${reactions.hooray}`)
  if (reactions.laugh > 0) parts.push(`laugh: ${reactions.laugh}`)
  if (reactions.confused > 0) parts.push(`confused: ${reactions.confused}`)
  if (reactions.rocket > 0) parts.push(`rocket: ${reactions.rocket}`)
  if (reactions.eyes > 0) parts.push(`eyes: ${reactions.eyes}`)
  return parts.join(', ') || 'none'
}

function validatePriority(priority: string): PriorityLevel {
  const valid: PriorityLevel[] = ['critical', 'high', 'medium', 'low']
  return valid.includes(priority as PriorityLevel) ? (priority as PriorityLevel) : 'medium'
}

function validateDemandSignal(signal: string): DemandLevel {
  const valid: DemandLevel[] = ['high', 'medium', 'low']
  return valid.includes(signal as DemandLevel) ? (signal as DemandLevel) : 'medium'
}

function validateSentiment(sentiment: string): 'positive' | 'neutral' | 'negative' | 'frustrated' {
  const valid = ['positive', 'neutral', 'negative', 'frustrated']
  return valid.includes(sentiment) ? (sentiment as 'positive' | 'neutral' | 'negative' | 'frustrated') : 'neutral'
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value))
}

function createFallbackAnalysis(issue: GitHubIssue): IssueAnalysis {
  // Fallback heuristic-based analysis if AI fails
  const reactions = issue.reactions.total_count
  const comments = issue.comments

  let priority: PriorityLevel = 'medium'
  let priorityScore = 50

  if (reactions > 20 || comments > 15) {
    priority = 'high'
    priorityScore = 75
  } else if (reactions > 50 || comments > 30) {
    priority = 'critical'
    priorityScore = 90
  } else if (reactions < 3 && comments < 3) {
    priority = 'low'
    priorityScore = 25
  }

  return {
    priority,
    priorityScore,
    confidence: 40, // Low confidence for fallback
    demandSignal: reactions > 10 ? 'high' : reactions > 3 ? 'medium' : 'low',
    summary: issue.body?.slice(0, 200) || 'No description provided.',
    blockers: [],
    relatedIssueNumbers: [],
    suggestedLabels: [],
    sentiment: 'neutral',
  }
}
