/**
 * Dashboard Page
 * Uses existing atomic design components for displaying project health
 */

import '@/types/session'

import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { getCurrentRepository, getTrackedRepositories } from '@/app/actions/repository'
import { api, type IssueInfo, type ThemeInfo } from '@/lib/api'

import { Heading, Subheading } from '@/src/components/atoms/heading'
import { Text } from '@/src/components/atoms/text'
import { Button } from '@/src/components/atoms/button'
import { Badge } from '@/src/components/atoms/badge'
import { Divider } from '@/src/components/atoms/divider'
import { HealthIndicator } from '@/src/components/molecules/health-indicator'
import { ThemeCard } from '@/src/components/molecules/theme-card'
import { ActivityItem } from '@/src/components/molecules/activity-item'
import { DashboardEmpty } from '@/src/components/molecules/empty-state'
import Link from 'next/link'

function formatRelativeTime(date: string): string {
  const now = new Date()
  const then = new Date(date)
  const diffMs = now.getTime() - then.getTime()
  const diffMins = Math.floor(diffMs / (1000 * 60))
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  return `${diffDays}d ago`
}

/**
 * Map theme trend string to typed value
 */
function mapTrend(trend: string | null): 'growing' | 'stable' | 'declining' {
  if (trend === 'growing') return 'growing'
  if (trend === 'declining') return 'declining'
  return 'stable'
}

export default async function DashboardPage() {
  const session = await auth()
  if (!session?.accessToken) redirect('/')

  const currentRepo = await getCurrentRepository()
  if (!currentRepo) {
    return (
      <div className="p-6 lg:p-8">
        <DashboardEmpty />
      </div>
    )
  }

  const [owner, repo] = currentRepo.split('/')

  // Get tracked repositories to find the backend repo ID
  const trackedRepos = await getTrackedRepositories()
  const trackedRepo = trackedRepos.find((r) => r.full_name === currentRepo)

  // If the repo isn't tracked in the backend yet, show sync-needed state
  if (!trackedRepo) {
    return (
      <div className="p-6 lg:p-8">
        <div className="text-center">
          <Heading level={1}>Syncing Repository...</Heading>
          <Text className="mt-2">
            This repository is being synchronized. Please wait a moment and refresh the page.
          </Text>
        </div>
      </div>
    )
  }

  // Fetch issues and themes from backend in parallel
  const [issues, themes] = await Promise.all([
    api.listIssues(trackedRepo.id),
    api.listThemes(trackedRepo.id),
  ])

  // Calculate metrics
  const triageCount = issues.filter(
    (i) => !i.labels.includes('triaged')
  ).length
  const staleCount = issues.filter((i) => {
    const daysSinceUpdate = Math.floor(
      (Date.now() - new Date(i.github_updated_at).getTime()) / (1000 * 60 * 60 * 24)
    )
    return daysSinceUpdate > 90
  }).length

  return (
    <div className="space-y-8 p-6 lg:p-8">
      {/* Page Header */}
      <div>
        <Heading level={1}>Dashboard</Heading>
        <Text className="mt-1">
          Overview of {currentRepo}
        </Text>
      </div>

      {/* Health Metrics */}
      <section>
        <Subheading level={2} className="mb-4">
          Project Health
        </Subheading>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <HealthIndicator
            label="Triage Queue"
            value={triageCount}
            unit="issues"
            trend={triageCount > 10 ? 'up' : 'stable'}
            trendSentiment={triageCount > 10 ? 'negative' : 'neutral'}
            trendLabel={triageCount > 10 ? 'Needs attention' : 'On track'}
          />
          <HealthIndicator
            label="Open Issues"
            value={issues.length}
            unit="total"
            trend="stable"
            trendSentiment="neutral"
          />
          <HealthIndicator
            label="Stale Issues"
            value={staleCount}
            unit="issues"
            trend={staleCount > 5 ? 'up' : 'stable'}
            trendSentiment={staleCount > 5 ? 'negative' : 'neutral'}
            trendLabel={staleCount > 0 ? `${staleCount} over 90 days` : 'None stale'}
          />
          <HealthIndicator
            label="Active Themes"
            value={themes.length}
            unit="themes"
            trend={themes.length > 0 ? 'up' : 'stable'}
            trendSentiment="positive"
          />
        </div>
      </section>

      <Divider />

      {/* Quick Actions */}
      <section>
        <div className="flex items-center justify-between">
          <Subheading level={2}>Quick Actions</Subheading>
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button href="/issues" outline>
            Start Triage Session
            {triageCount > 0 && (
              <Badge color="blue" className="ml-2">
                {triageCount}
              </Badge>
            )}
          </Button>
          <Button href="/themes" outline>
            View Themes
          </Button>
          <Button href="/roadmap" outline>
            Manage Roadmap
          </Button>
        </div>
      </section>

      <Divider />

      {/* Top Themes */}
      <section>
        <div className="flex items-center justify-between">
          <Subheading level={2}>Top Themes</Subheading>
          <Link
            href="/themes"
            className="text-sm font-medium text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300"
          >
            View all
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {themes.slice(0, 3).map((theme) => (
            <ThemeCard
              key={theme.id}
              name={theme.name}
              description={theme.description || ''}
              issueCount={theme.issue_count}
              trend={mapTrend(theme.trend)}
              confidence={theme.confidence || 50}
              keywords={theme.keywords}
            />
          ))}
          {themes.length === 0 && (
            <Text className="col-span-full text-center py-8">
              No themes detected yet. Themes emerge as issues are analyzed.
            </Text>
          )}
        </div>
      </section>

      <Divider />

      {/* Recent Activity */}
      <section>
        <div className="flex items-center justify-between">
          <Subheading level={2}>Recent Activity</Subheading>
        </div>
        <div className="mt-4 space-y-1">
          {issues.slice(0, 5).map((issue) => (
            <ActivityItem
              key={issue.id}
              type="issue_opened"
              username={issue.author_username || 'unknown'}
              displayName={issue.author_username || 'Unknown'}
              description={`opened #${issue.issue_number}`}
              detail={issue.title}
              timestamp={formatRelativeTime(issue.github_created_at)}
              href={`/issues?selected=${issue.issue_number}`}
            />
          ))}
          {issues.length === 0 && (
            <Text className="text-center py-8">
              No recent activity. Issues will appear here as they are opened.
            </Text>
          )}
        </div>
      </section>
    </div>
  )
}
