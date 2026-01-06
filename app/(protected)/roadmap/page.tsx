/**
 * Roadmap Page
 * Server component that fetches goals from the backend and displays them
 */

import '@/types/session'

import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { getCurrentRepository, getTrackedRepositories } from '@/app/actions/repository'
import { api, type GoalInfo } from '@/lib/api'
import { RoadmapWrapper, type GoalData } from './roadmap-wrapper'
import { GoalsEmpty } from '@/src/components/molecules/empty-state'

/**
 * Transform backend GoalInfo to GoalData format for the UI
 */
function toGoalData(goal: GoalInfo): GoalData {
  return {
    id: goal.id.toString(),
    title: goal.title,
    description: goal.description || undefined,
    status: goal.status,
    progress: goal.progress,
    linkedIssueCount: goal.linked_issue_count,
    linkedPrCount: goal.linked_pr_count,
    targetRelease: goal.target_release || undefined,
    // blockerMessage would come from AI analysis in the future
  }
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

  // Get tracked repositories to find the backend repo ID
  const trackedRepos = await getTrackedRepositories()
  const trackedRepo = trackedRepos.find((r) => r.full_name === currentRepo)

  // If the repo isn't tracked in the backend yet, show empty state
  if (!trackedRepo) {
    return (
      <div className="flex h-full items-center justify-center p-6 lg:p-8">
        <div className="text-center">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Repository not synced
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            This repository needs to be synced before viewing the roadmap.
          </p>
        </div>
      </div>
    )
  }

  // Fetch goals from backend
  const backendGoals = await api.listGoals(trackedRepo.id)

  // Transform to GoalData format
  const goals = backendGoals.map(toGoalData)

  return (
    <RoadmapWrapper
      goals={goals}
      repoId={trackedRepo.id}
    />
  )
}
