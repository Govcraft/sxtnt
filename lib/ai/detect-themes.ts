/**
 * AI Theme Detection
 * Uses OpenAI to identify patterns and themes across GitHub issues
 */

import { getOpenAIClient } from './client'
import type { GitHubIssue } from '@/types/github'

export interface DetectedTheme {
  id: string
  name: string
  description: string
  issueCount: number
  trend: 'growing' | 'stable' | 'declining'
  confidence: number
  keywords: string[]
  issueNumbers: number[]
}

const THEME_DETECTION_PROMPT = `You are an AI assistant helping open source maintainers identify patterns and themes in their GitHub issues.

Analyze the provided issues and identify common themes, patterns, or categories. Group related issues together.

Return a JSON response with the following structure:

{
  "themes": [
    {
      "name": "Short descriptive name for the theme",
      "description": "1-2 sentence description of what this theme encompasses",
      "keywords": ["keyword1", "keyword2", "keyword3"],
      "issueNumbers": [1, 2, 3],
      "confidence": 85,
      "trend": "growing" | "stable" | "declining"
    }
  ]
}

Guidelines:
- Identify 3-8 meaningful themes (not too granular, not too broad)
- Each theme should have at least 2 issues
- Base themes on actual content patterns, not just labels
- Consider: feature areas, user pain points, technical components, user types
- Trend should be based on issue creation dates (growing = more recent issues)
- Confidence reflects how strongly the issues relate to the theme
- An issue can belong to multiple themes if relevant`

export async function detectThemes(issues: GitHubIssue[]): Promise<DetectedTheme[]> {
  if (issues.length === 0) {
    return []
  }

  const client = getOpenAIClient()

  // Prepare issue summaries for analysis
  const issueSummaries = issues.map(issue => ({
    number: issue.number,
    title: issue.title,
    body: (issue.body || '').slice(0, 500), // Truncate for context limits
    labels: issue.labels.map(l => l.name),
    reactions: issue.reactions.total_count,
    comments: issue.comments,
    createdAt: issue.created_at,
    state: issue.state,
  }))

  const response = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: THEME_DETECTION_PROMPT },
      {
        role: 'user',
        content: `Analyze these ${issues.length} issues and identify themes:\n\n${JSON.stringify(issueSummaries, null, 2)}`
      }
    ],
    response_format: { type: 'json_object' },
    temperature: 0.3,
    max_tokens: 2000,
  })

  const content = response.choices[0]?.message?.content
  if (!content) {
    throw new Error('No response from OpenAI')
  }

  const result = JSON.parse(content) as { themes: Array<Omit<DetectedTheme, 'id' | 'issueCount'> & { issueNumbers: number[] }> }

  // Transform and validate the response
  return result.themes.map((theme, index) => ({
    id: `theme-${index}-${theme.name.toLowerCase().replace(/\s+/g, '-')}`,
    name: theme.name,
    description: theme.description,
    issueCount: theme.issueNumbers.length,
    trend: validateTrend(theme.trend),
    confidence: Math.min(100, Math.max(0, theme.confidence || 70)),
    keywords: Array.isArray(theme.keywords) ? theme.keywords : [],
    issueNumbers: Array.isArray(theme.issueNumbers) ? theme.issueNumbers : [],
  }))
}

export async function analyzeThemeDetail(
  theme: DetectedTheme,
  issues: GitHubIssue[]
): Promise<{
  enterpriseIndicators: string[]
  commonPatterns: string[]
  suggestedActions: string[]
  relatedThemes: string[]
}> {
  const client = getOpenAIClient()

  const themeIssues = issues.filter(i => theme.issueNumbers.includes(i.number))

  const issueSummaries = themeIssues.map(issue => ({
    number: issue.number,
    title: issue.title,
    body: (issue.body || '').slice(0, 300),
    labels: issue.labels.map(l => l.name),
    reactions: issue.reactions.total_count,
    userLogin: issue.user.login,
  }))

  const response = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: `Analyze this theme in detail and return JSON with:
{
  "enterpriseIndicators": ["Signs that enterprise users are affected"],
  "commonPatterns": ["Common patterns across these issues"],
  "suggestedActions": ["Recommended actions for maintainers"],
  "relatedThemes": ["Names of potentially related themes"]
}`
      },
      {
        role: 'user',
        content: `Theme: ${theme.name}\nDescription: ${theme.description}\n\nIssues:\n${JSON.stringify(issueSummaries, null, 2)}`
      }
    ],
    response_format: { type: 'json_object' },
    temperature: 0.3,
  })

  const content = response.choices[0]?.message?.content
  if (!content) {
    throw new Error('No response from OpenAI')
  }

  const result = JSON.parse(content)

  return {
    enterpriseIndicators: Array.isArray(result.enterpriseIndicators) ? result.enterpriseIndicators : [],
    commonPatterns: Array.isArray(result.commonPatterns) ? result.commonPatterns : [],
    suggestedActions: Array.isArray(result.suggestedActions) ? result.suggestedActions : [],
    relatedThemes: Array.isArray(result.relatedThemes) ? result.relatedThemes : [],
  }
}

function validateTrend(trend: string): 'growing' | 'stable' | 'declining' {
  const valid = ['growing', 'stable', 'declining']
  return valid.includes(trend) ? (trend as 'growing' | 'stable' | 'declining') : 'stable'
}
