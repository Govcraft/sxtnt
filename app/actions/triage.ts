/**
 * Issue Triage Server Actions
 */

'use server'

import { auth } from '@/lib/auth'
import { getGitHubClient } from '@/lib/github/client'
import { revalidatePath } from 'next/cache'

export async function addIssueLabel(
  owner: string,
  repo: string,
  issueNumber: number,
  label: string
) {
  const session = await auth()
  if (!session?.accessToken) {
    throw new Error('Unauthorized')
  }

  const client = getGitHubClient(session.accessToken)

  await client.issues.addLabels({
    owner,
    repo,
    issue_number: issueNumber,
    labels: [label],
  })

  revalidatePath(`/issues/${issueNumber}`)
  revalidatePath('/issues')
}

export async function assignIssue(
  owner: string,
  repo: string,
  issueNumber: number,
  assignee: string
) {
  const session = await auth()
  if (!session?.accessToken) {
    throw new Error('Unauthorized')
  }

  const client = getGitHubClient(session.accessToken)

  await client.issues.addAssignees({
    owner,
    repo,
    issue_number: issueNumber,
    assignees: [assignee],
  })

  revalidatePath(`/issues/${issueNumber}`)
  revalidatePath('/issues')
}

export async function closeIssue(
  owner: string,
  repo: string,
  issueNumber: number
) {
  const session = await auth()
  if (!session?.accessToken) {
    throw new Error('Unauthorized')
  }

  const client = getGitHubClient(session.accessToken)

  await client.issues.update({
    owner,
    repo,
    issue_number: issueNumber,
    state: 'closed',
  })

  revalidatePath(`/issues/${issueNumber}`)
  revalidatePath('/issues')
}

export async function bulkLabel(
  owner: string,
  repo: string,
  issueNumbers: number[],
  label: string
) {
  const session = await auth()
  if (!session?.accessToken) {
    throw new Error('Unauthorized')
  }

  const client = getGitHubClient(session.accessToken)

  await Promise.all(
    issueNumbers.map((issueNumber) =>
      client.issues.addLabels({
        owner,
        repo,
        issue_number: issueNumber,
        labels: [label],
      })
    )
  )

  revalidatePath('/issues')
}
