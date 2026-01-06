/**
 * Client Wrapper for RoadmapPage
 * Handles client-side state and interactions for roadmap view
 */

'use client'

import { useState, useCallback, useMemo, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import {
  RoadmapPage,
  type Goal,
  type GoalSortOption,
  type GoalFilterOption,
  type RoadmapViewMode,
} from '@/src/components/organisms/roadmap-page'
import type { GoalStatus } from '@/src/components/molecules/goal-card'
import { api } from '@/lib/api'

// =============================================================================
// Types
// =============================================================================

export interface GoalData {
  id: string
  title: string
  description?: string
  status: GoalStatus
  progress: number
  linkedIssueCount: number
  linkedPrCount: number
  blockerMessage?: string
  targetRelease?: string
}

interface Props {
  goals: GoalData[]
  repoId: number
}

// =============================================================================
// Component
// =============================================================================

export function RoadmapWrapper({
  goals: rawGoals,
  repoId,
}: Props) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  // State
  const [activeTab, setActiveTab] = useState<'goals' | 'releases'>('goals')
  const [sortBy, setSortBy] = useState<GoalSortOption>('progress-desc')
  const [filterBy, setFilterBy] = useState<GoalFilterOption>('all')
  const [viewMode, setViewMode] = useState<RoadmapViewMode>('kanban')
  const [showArchived, setShowArchived] = useState(false)

  // Transform raw goals to RoadmapPage format
  const goals: Goal[] = useMemo(() => {
    return rawGoals
      .filter((goal) => showArchived || goal.status !== 'deferred')
      .map((goal) => ({
        id: goal.id,
        title: goal.title,
        description: goal.description || '',
        status: goal.status,
        progress: goal.progress,
        linkedIssueCount: goal.linkedIssueCount,
        linkedPrCount: goal.linkedPrCount,
        blockerMessage: goal.blockerMessage,
        targetRelease: goal.targetRelease,
        createdAt: new Date(),
        lastActivityAt: new Date(),
      }))
  }, [rawGoals, showArchived])

  // Handlers
  const handleTabChange = useCallback((tab: 'goals' | 'releases') => {
    setActiveTab(tab)
  }, [])

  const handleGoalClick = useCallback((goal: Goal) => {
    // TODO: Open goal detail modal or navigate to goal detail page
    // For now, show basic info
    alert(`Goal: ${goal.title}\n\nDescription: ${goal.description}\nProgress: ${goal.progress}%\nStatus: ${goal.status}\nLinked Issues: ${goal.linkedIssueCount}`)
  }, [])

  const handleNewGoal = useCallback(async () => {
    const title = prompt('Enter goal title:')
    if (!title) return

    const description = prompt('Enter goal description (optional):') || undefined
    const targetRelease = prompt('Enter target release (optional, e.g., v1.2):') || undefined

    try {
      await api.createGoal(repoId, {
        title,
        description,
        target_release: targetRelease,
        status: 'planned',
      })

      // Refresh the page to show the new goal
      startTransition(() => {
        router.refresh()
      })
    } catch (error) {
      console.error('Failed to create goal:', error)
      alert('Failed to create goal. Please try again.')
    }
  }, [repoId, router])

  const handleSortChange = useCallback((sort: GoalSortOption) => {
    setSortBy(sort)
  }, [])

  const handleFilterChange = useCallback((filter: GoalFilterOption) => {
    setFilterBy(filter)
  }, [])

  const handleViewModeChange = useCallback((mode: RoadmapViewMode) => {
    setViewMode(mode)
  }, [])

  const handleToggleArchived = useCallback(() => {
    setShowArchived((prev) => !prev)
  }, [])

  const handleLearnMore = useCallback(() => {
    window.open('https://github.com/rodzilla/sxtnt#roadmap', '_blank')
  }, [])

  return (
    <RoadmapPage
      className="h-full"
      goals={goals}
      activeTab={activeTab}
      sortBy={sortBy}
      filterBy={filterBy}
      viewMode={viewMode}
      showArchived={showArchived}
      loading={isPending}
      onTabChange={handleTabChange}
      onGoalClick={handleGoalClick}
      onNewGoal={handleNewGoal}
      onSortChange={handleSortChange}
      onFilterChange={handleFilterChange}
      onViewModeChange={handleViewModeChange}
      onToggleArchived={handleToggleArchived}
      onLearnMore={handleLearnMore}
    />
  )
}
