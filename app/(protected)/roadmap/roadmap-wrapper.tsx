/**
 * Client Wrapper for RoadmapPage
 * Handles client-side state and interactions for roadmap view
 */

'use client'

import { useState, useCallback, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import {
  RoadmapPage,
  type Goal,
  type GoalSortOption,
  type GoalFilterOption,
  type RoadmapViewMode,
} from '@/src/components/organisms/roadmap-page'
import type { GoalStatus } from '@/src/components/molecules/goal-card'

// =============================================================================
// Types
// =============================================================================

export interface GoalData {
  id: string
  title: string
  description: string
  status: GoalStatus
  progress: number
  linkedIssueCount: number
  linkedPrCount: number
  blockerMessage?: string
  targetRelease?: string
}

interface Props {
  goals: GoalData[]
  repositoryOwner: string
  repositoryName: string
}

// =============================================================================
// Component
// =============================================================================

export function RoadmapWrapper({
  goals: rawGoals,
  repositoryOwner,
  repositoryName,
}: Props) {
  const router = useRouter()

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
        description: goal.description,
        status: goal.status,
        progress: goal.progress,
        linkedIssueCount: goal.linkedIssueCount,
        linkedPrCount: goal.linkedPrCount,
        blockerMessage: goal.blockerMessage,
        targetRelease: goal.targetRelease,
        createdAt: new Date(), // Mock
        lastActivityAt: new Date(), // Mock
      }))
  }, [rawGoals, showArchived])

  // Handlers
  const handleTabChange = useCallback((tab: 'goals' | 'releases') => {
    setActiveTab(tab)
  }, [])

  const handleGoalClick = useCallback((goal: Goal) => {
    // TODO: Navigate to goal detail page
    console.log(`Goal clicked: ${goal.id}`)
  }, [])

  const handleNewGoal = useCallback(() => {
    // TODO: Implement new goal creation
    console.log('New goal creation not implemented yet')
  }, [])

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
    // TODO: Implement learn more modal/page
    console.log('Learn more not implemented yet')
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
