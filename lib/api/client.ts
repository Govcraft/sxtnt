/**
 * Backend API Client
 * Communicates with the Rust backend service
 */

const API_BASE_URL = process.env.BACKEND_URL || 'http://localhost:8080'

export class APIError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message)
    this.name = 'APIError'
  }
}

async function fetchAPI<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`

  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Unknown error' }))
    throw new APIError(response.status, error.error || 'API request failed')
  }

  // Handle empty responses (204 No Content, etc.)
  const text = await response.text()
  if (!text) {
    return undefined as T
  }

  return JSON.parse(text) as T
}

// Types matching the backend API responses
export interface UserInfo {
  id: number
  github_id: number
  username: string
  email: string | null
  avatar_url: string | null
}

export interface RepositoryInfo {
  id: number
  github_repo_id: number
  owner: string
  name: string
  full_name: string
  is_active: boolean
  last_synced_at: string | null
  sync_status: string | null
}

export interface IssueInfo {
  id: number
  issue_number: number
  title: string
  body: string | null
  state: string
  author_username: string | null
  author_avatar_url: string | null
  labels: string[]
  assignees: string[]
  reactions_total: number
  comment_count: number
  github_created_at: string
  github_updated_at: string
  html_url: string
  ai_priority: string | null
  ai_priority_score: number | null
  ai_demand_signal: string | null
  ai_summary: string | null
  ai_analyzed_at: string | null
}

export interface IssueDetail extends IssueInfo {
  ai_priority_confidence: number | null
  ai_blockers: string[]
  ai_suggested_labels: string[]
  ai_sentiment: string | null
}

export interface ThemeInfo {
  id: number
  theme_id: string
  name: string
  description: string | null
  keywords: string[]
  issue_count: number
  trend: string | null
  confidence: number | null
}

export interface ThemeDetail {
  id: number
  theme_id: string
  name: string
  description: string | null
  keywords: string[]
  issue_count: number
  trend: string | null
  confidence: number | null
  issue_ids: number[]
}

export interface SyncStatus {
  repo_id: number
  full_name: string
  sync_status: string
  last_synced_at: string | null
  sync_error: string | null
  issue_count: number
  analyzed_count: number
}

export interface LivingSummary {
  issue_id: number
  current_state: string
  blockers: string[]
  key_decisions: { text: string; comment_number: number | null }[]
  next_steps: string[]
  confidence: number | null
  generated_at: string
}

export interface GoalInfo {
  id: number
  title: string
  description: string | null
  status: 'planned' | 'in_progress' | 'completed' | 'deferred'
  target_release: string | null
  linked_issue_count: number
  linked_pr_count: number
  progress: number
  created_at: string
  updated_at: string
}

export interface CreateGoalRequest {
  title: string
  description?: string
  status?: 'planned' | 'in_progress' | 'completed' | 'deferred'
  target_release?: string
}

export interface UpdateGoalRequest {
  title?: string
  description?: string
  status?: 'planned' | 'in_progress' | 'completed' | 'deferred'
  target_release?: string
}

// API Client
export const api = {
  // Auth
  async syncUser(data: {
    github_id: number
    username: string
    email: string | null
    avatar_url: string | null
    access_token: string | null
  }): Promise<UserInfo> {
    return fetchAPI('/api/v1/auth/sync', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  },

  async refreshToken(data: {
    github_id: number
    access_token: string
  }): Promise<void> {
    return fetchAPI('/api/v1/auth/refresh', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  },

  async getCurrentUser(): Promise<UserInfo> {
    return fetchAPI('/api/v1/me')
  },

  // Repositories
  async listRepositories(): Promise<RepositoryInfo[]> {
    return fetchAPI('/api/v1/repositories')
  },

  async addRepository(data: {
    github_repo_id: number
    owner: string
    name: string
  }): Promise<RepositoryInfo> {
    return fetchAPI('/api/v1/repositories', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  },

  async removeRepository(repoId: number): Promise<void> {
    return fetchAPI(`/api/v1/repositories/${repoId}`, {
      method: 'DELETE',
    })
  },

  async toggleRepository(repoId: number): Promise<RepositoryInfo> {
    return fetchAPI(`/api/v1/repositories/${repoId}/toggle`, {
      method: 'POST',
    })
  },

  // Issues
  async listIssues(
    repoId: number,
    options?: { limit?: number; offset?: number }
  ): Promise<IssueInfo[]> {
    const params = new URLSearchParams()
    if (options?.limit) params.set('limit', options.limit.toString())
    if (options?.offset) params.set('offset', options.offset.toString())
    const query = params.toString() ? `?${params.toString()}` : ''
    return fetchAPI(`/api/v1/repositories/${repoId}/issues${query}`)
  },

  async getIssue(issueId: number): Promise<IssueDetail> {
    return fetchAPI(`/api/v1/issues/${issueId}`)
  },

  async getIssueSummary(issueId: number): Promise<LivingSummary> {
    return fetchAPI(`/api/v1/issues/${issueId}/summary`)
  },

  async searchIssues(query: string, limit?: number): Promise<IssueInfo[]> {
    return fetchAPI('/api/v1/issues/search', {
      method: 'POST',
      body: JSON.stringify({ q: query, limit }),
    })
  },

  // Themes
  async listThemes(repoId: number): Promise<ThemeInfo[]> {
    return fetchAPI(`/api/v1/repositories/${repoId}/themes`)
  },

  async getTheme(themeId: number): Promise<ThemeDetail> {
    return fetchAPI(`/api/v1/themes/${themeId}`)
  },

  async getThemeIssues(themeId: number): Promise<IssueInfo[]> {
    return fetchAPI(`/api/v1/themes/${themeId}/issues`)
  },

  // Sync
  async getSyncStatus(): Promise<SyncStatus[]> {
    return fetchAPI('/api/v1/sync/status')
  },

  async triggerSyncAll(): Promise<void> {
    return fetchAPI('/api/v1/sync/trigger', { method: 'POST' })
  },

  async triggerSyncRepo(repoId: number): Promise<void> {
    return fetchAPI(`/api/v1/sync/repositories/${repoId}`, { method: 'POST' })
  },

  // Analysis
  async triggerIssueAnalysis(issueId: number): Promise<void> {
    return fetchAPI(`/api/v1/issues/${issueId}/analyze`, { method: 'POST' })
  },

  async triggerRepoAnalysis(
    repoId: number
  ): Promise<{ issues_queued: number }> {
    return fetchAPI(`/api/v1/repositories/${repoId}/analyze`, { method: 'POST' })
  },

  // Goals (Roadmap)
  async listGoals(repoId: number): Promise<GoalInfo[]> {
    return fetchAPI(`/api/v1/repositories/${repoId}/goals`)
  },

  async getGoal(goalId: number): Promise<GoalInfo> {
    return fetchAPI(`/api/v1/goals/${goalId}`)
  },

  async createGoal(repoId: number, data: CreateGoalRequest): Promise<GoalInfo> {
    return fetchAPI(`/api/v1/repositories/${repoId}/goals`, {
      method: 'POST',
      body: JSON.stringify(data),
    })
  },

  async updateGoal(goalId: number, data: UpdateGoalRequest): Promise<GoalInfo> {
    return fetchAPI(`/api/v1/goals/${goalId}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    })
  },

  async deleteGoal(goalId: number): Promise<void> {
    return fetchAPI(`/api/v1/goals/${goalId}`, { method: 'DELETE' })
  },

  async getGoalIssues(goalId: number): Promise<IssueInfo[]> {
    return fetchAPI(`/api/v1/goals/${goalId}/issues`)
  },

  async linkIssuesToGoal(goalId: number, issueIds: number[]): Promise<void> {
    return fetchAPI(`/api/v1/goals/${goalId}/issues`, {
      method: 'POST',
      body: JSON.stringify({ issue_ids: issueIds }),
    })
  },

  async unlinkIssueFromGoal(goalId: number, issueId: number): Promise<void> {
    return fetchAPI(`/api/v1/goals/${goalId}/issues/${issueId}`, {
      method: 'DELETE',
    })
  },
}
