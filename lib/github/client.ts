/**
 * GitHub API Client Factory
 * Creates authenticated Octokit instances
 */

import { Octokit } from '@octokit/rest'

export function getGitHubClient(accessToken: string): Octokit {
  return new Octokit({
    auth: accessToken,
    userAgent: 'sxtnt-app/1.0.0',
  })
}

export type GitHubClient = ReturnType<typeof getGitHubClient>
