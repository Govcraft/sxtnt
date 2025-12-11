/**
 * Theme Server Actions
 * Actions for theme management
 */

'use server'

import { auth } from '@/lib/auth'
import { getGitHubClient } from '@/lib/github/client'
import { getCurrentRepository } from './repository'

export interface ExportedTheme {
  id: string
  name: string
  description: string
  issueCount: number
  exportedAt: string
  issues: Array<{
    number: number
    title: string
    state: string
    url: string
    labels: string[]
    createdAt: string
    reactions: number
  }>
}

/**
 * Export theme data as JSON
 */
export async function exportTheme(themeId: string, themeName: string, issueNumbers: number[]): Promise<ExportedTheme | null> {
  const session = await auth()
  if (!session?.accessToken) {
    return null
  }

  const currentRepo = await getCurrentRepository()
  if (!currentRepo) {
    return null
  }

  const [owner, repo] = currentRepo.split('/')
  const client = getGitHubClient(session.accessToken)

  try {
    // Fetch issue details
    const issuePromises = issueNumbers.map(async (number) => {
      const { data } = await client.issues.get({
        owner,
        repo,
        issue_number: number,
      })
      return {
        number: data.number,
        title: data.title,
        state: data.state,
        url: data.html_url,
        labels: data.labels.map((l) => (typeof l === 'string' ? l : l.name ?? '')),
        createdAt: data.created_at,
        reactions: data.reactions?.total_count ?? 0,
      }
    })

    const issues = await Promise.all(issuePromises)

    return {
      id: themeId,
      name: themeName,
      description: `Issues grouped under theme: ${themeName}`,
      issueCount: issues.length,
      exportedAt: new Date().toISOString(),
      issues,
    }
  } catch (error) {
    console.error('Error exporting theme:', error)
    return null
  }
}

/**
 * Archive a theme by adding 'archived' label to all issues
 * Returns the number of issues updated
 */
export async function archiveTheme(themeId: string, issueNumbers: number[]): Promise<{ success: boolean; updatedCount: number }> {
  const session = await auth()
  if (!session?.accessToken) {
    return { success: false, updatedCount: 0 }
  }

  const currentRepo = await getCurrentRepository()
  if (!currentRepo) {
    return { success: false, updatedCount: 0 }
  }

  const [owner, repo] = currentRepo.split('/')
  const client = getGitHubClient(session.accessToken)

  try {
    // First, ensure the 'archived' label exists
    try {
      await client.issues.getLabel({
        owner,
        repo,
        name: 'archived',
      })
    } catch {
      // Create the label if it doesn't exist
      await client.issues.createLabel({
        owner,
        repo,
        name: 'archived',
        color: '999999',
        description: 'Archived issues',
      })
    }

    // Add 'archived' label to all issues in the theme
    let updatedCount = 0
    for (const issueNumber of issueNumbers) {
      try {
        await client.issues.addLabels({
          owner,
          repo,
          issue_number: issueNumber,
          labels: ['archived'],
        })
        updatedCount++
      } catch (error) {
        console.error(`Error archiving issue ${issueNumber}:`, error)
      }
    }

    return { success: true, updatedCount }
  } catch (error) {
    console.error('Error archiving theme:', error)
    return { success: false, updatedCount: 0 }
  }
}
