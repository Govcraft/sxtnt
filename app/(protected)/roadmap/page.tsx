/**
 * Roadmap Page
 * Server component that displays goals and releases
 */

import '@/types/session'

import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { getCurrentRepository } from '@/app/actions/repository'
import { RoadmapWrapper, type GoalData } from './roadmap-wrapper'
import { GoalsEmpty } from '@/src/components/molecules/empty-state'
import type { GoalStatus } from '@/src/components/molecules/goal-card'

// Mock goals for demonstration
function generateMockGoals(repoName: string): GoalData[] {
  const statuses: GoalStatus[] = ['planned', 'in_progress', 'completed', 'deferred']
  const goalTemplates = [
    {
      title: 'Improve Performance',
      description: 'Optimize application performance by reducing load times and improving responsiveness.',
      targetRelease: 'v1.2',
    },
    {
      title: 'Mobile Responsiveness',
      description: 'Ensure all pages and components work properly on mobile devices.',
      targetRelease: 'v1.1',
    },
    {
      title: 'API Documentation',
      description: 'Create comprehensive API documentation for all public endpoints.',
    },
    {
      title: 'User Authentication Improvements',
      description: 'Add support for OAuth providers and improve session management.',
      targetRelease: 'v2.0',
    },
    {
      title: 'Dark Mode Support',
      description: 'Implement dark mode theme across all application components.',
      targetRelease: 'v1.3',
    },
    {
      title: 'Accessibility Audit',
      description: 'Review and fix accessibility issues to meet WCAG 2.1 AA standards.',
    },
  ]

  return goalTemplates.map((template, index) => ({
    id: `goal-${index + 1}`,
    title: template.title,
    description: template.description,
    status: statuses[index % statuses.length],
    progress: Math.floor(Math.random() * 100),
    linkedIssueCount: Math.floor(Math.random() * 10) + 1,
    linkedPrCount: Math.floor(Math.random() * 5),
    blockerMessage: index === 1 ? 'Waiting for design review' : undefined,
    targetRelease: template.targetRelease,
  }))
}

export default async function RoadmapPage() {
  const session = await auth()
  if (!session?.accessToken) redirect('/')

  const currentRepo = await getCurrentRepository()
  if (!currentRepo) {
    return (
      <div className="flex h-full items-center justify-center p-6 lg:p-8">
        <GoalsEmpty />
      </div>
    )
  }

  const [owner, repo] = currentRepo.split('/')

  // Generate mock goals (in real app, would fetch from database)
  const goals = generateMockGoals(repo)

  return (
    <RoadmapWrapper
      goals={goals}
      repositoryOwner={owner}
      repositoryName={repo}
    />
  )
}
