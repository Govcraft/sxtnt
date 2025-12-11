/**
 * Client Wrapper for TriageView
 * Handles client-side state and interactions for issue triage
 */

'use client'

import { useState, useCallback, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import {
  TriageView,
  type TriageViewIssue,
  type TriageViewIssueDetail,
  type TriageViewFilter,
  type TriageViewSort,
} from '@/src/components/organisms/triage-view'
import type { PriorityLevel } from '@/src/components/molecules/priority-signal-panel'
import type { DemandLevel } from '@/src/components/atoms/demand-badge'

// =============================================================================
// Types
// =============================================================================

import type { GitHubIssue } from '@/types/github'

export type { GitHubIssue }

export interface AIAnalysis {
  priority: PriorityLevel
  priorityScore: number
  priorityConfidence: number
  demandSignal: DemandLevel
  summary: string
  blockers: string[]
  relatedIssues: Array<{
    number: number
    title: string
    status: 'open' | 'closed'
    matchPercentage: number
  }>
  themeName?: string
  themeId?: string
}

interface Props {
  issues: GitHubIssue[]
  analysis: Map<number, AIAnalysis>
  repositoryOwner: string
  repositoryName: string
  availableLabels: string[]
  availableAssignees: Array<{ username: string; name?: string }>
}

// =============================================================================
// Helper Functions
// =============================================================================

function calculateDaysOld(createdAt: string): number {
  const now = new Date()
  const created = new Date(createdAt)
  return Math.floor((now.getTime() - created.getTime()) / (1000 * 60 * 60 * 24))
}

function formatTimestamp(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

// =============================================================================
// Component
// =============================================================================

export function TriageViewWrapper({
  issues,
  analysis,
  repositoryOwner,
  repositoryName,
  availableLabels,
  availableAssignees,
}: Props) {
  const router = useRouter()

  // State
  const [selectedIssueId, setSelectedIssueId] = useState<string | undefined>(
    issues.length > 0 ? String(issues[0].id) : undefined
  )
  const [checkedIssueIds, setCheckedIssueIds] = useState<string[]>([])
  const [currentFilter, setCurrentFilter] = useState<string>('all')
  const [currentSort, setCurrentSort] = useState<string>('priority')
  const [loadingDetail, setLoadingDetail] = useState(false)

  // Filter options
  const filters: TriageViewFilter[] = [
    { id: 'all', label: 'All' },
    { id: 'high', label: 'High Priority' },
    { id: 'medium', label: 'Medium Priority' },
    { id: 'low', label: 'Low Priority' },
    { id: 'untriaged', label: 'Untriaged' },
  ]

  // Sort options
  const sorts: TriageViewSort[] = [
    { id: 'priority', label: 'Priority' },
    { id: 'newest', label: 'Newest' },
    { id: 'oldest', label: 'Oldest' },
    { id: 'reactions', label: 'Most Reactions' },
  ]

  // Transform GitHub issues to TriageViewIssue format
  const triageIssues: TriageViewIssue[] = useMemo(() => {
    let filteredIssues = issues.map((issue) => {
      const issueAnalysis = analysis.get(issue.number)
      return {
        id: String(issue.id),
        issueNumber: issue.number,
        title: issue.title,
        priority: issueAnalysis?.priority ?? 'medium' as PriorityLevel,
        priorityScore: issueAnalysis?.priorityScore,
        demandSignal: issueAnalysis?.demandSignal,
        daysOld: calculateDaysOld(issue.created_at),
        reactionCount: issue.reactions.total_count,
        checked: checkedIssueIds.includes(String(issue.id)),
      }
    })

    // Apply filter
    if (currentFilter !== 'all') {
      if (currentFilter === 'untriaged') {
        filteredIssues = filteredIssues.filter(
          (i) => !issues.find((gi) => gi.id === Number(i.id))?.labels.some((l) => l.name === 'triaged')
        )
      } else {
        filteredIssues = filteredIssues.filter((i) => i.priority === currentFilter)
      }
    }

    // Apply sort
    switch (currentSort) {
      case 'priority':
        const priorityOrder = { high: 0, medium: 1, low: 2 }
        filteredIssues.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority])
        break
      case 'newest':
        filteredIssues.sort((a, b) => (a.daysOld ?? 0) - (b.daysOld ?? 0))
        break
      case 'oldest':
        filteredIssues.sort((a, b) => (b.daysOld ?? 0) - (a.daysOld ?? 0))
        break
      case 'reactions':
        filteredIssues.sort((a, b) => (b.reactionCount ?? 0) - (a.reactionCount ?? 0))
        break
    }

    return filteredIssues
  }, [issues, analysis, checkedIssueIds, currentFilter, currentSort])

  // Get detail for selected issue
  const selectedIssueDetail: TriageViewIssueDetail | undefined = useMemo(() => {
    if (!selectedIssueId) return undefined

    const issue = issues.find((i) => String(i.id) === selectedIssueId)
    if (!issue) return undefined

    const issueAnalysis = analysis.get(issue.number)

    return {
      issueNumber: issue.number,
      title: issue.title,
      priority: issueAnalysis?.priority ?? 'medium',
      priorityScore: issueAnalysis?.priorityScore ?? 50,
      priorityConfidence: issueAnalysis?.priorityConfidence,
      summary: issueAnalysis?.summary ?? (issue.body?.slice(0, 500) ?? 'No description provided.'),
      blockers: issueAnalysis?.blockers,
      keyDecisions: [],
      summaryUpdatedAt: formatTimestamp(issue.updated_at),
      summaryConfidence: issueAnalysis?.priorityConfidence,
      relatedIssues: issueAnalysis?.relatedIssues,
      themeName: issueAnalysis?.themeName,
      reporterUsername: issue.user.login,
      githubUrl: issue.html_url,
      availableLabels,
      availableAssignees,
      availableGoals: [],
    }
  }, [selectedIssueId, issues, analysis, availableLabels, availableAssignees])

  // Calculate progress
  const progress = useMemo(() => {
    const triagedCount = issues.filter((i) =>
      i.labels.some((l) => l.name === 'triaged')
    ).length
    return {
      done: triagedCount,
      total: issues.length,
    }
  }, [issues])

  // Handlers
  const handleIssueSelect = useCallback((issueId: string) => {
    setSelectedIssueId(issueId)
    setLoadingDetail(true)
    // Simulate loading for smooth UX
    setTimeout(() => setLoadingDetail(false), 100)
  }, [])

  const handleIssueCheck = useCallback((issueId: string, checked: boolean) => {
    setCheckedIssueIds((prev) =>
      checked ? [...prev, issueId] : prev.filter((id) => id !== issueId)
    )
  }, [])

  const handleSelectAllToggle = useCallback((checked: boolean) => {
    if (checked) {
      setCheckedIssueIds(triageIssues.map((i) => i.id))
    } else {
      setCheckedIssueIds([])
    }
  }, [triageIssues])

  const handleFilterChange = useCallback((filterId: string) => {
    setCurrentFilter(filterId)
  }, [])

  const handleSortChange = useCallback((sortId: string) => {
    setCurrentSort(sortId)
  }, [])

  const handleBack = useCallback(() => {
    router.push('/dashboard')
  }, [router])

  const handleRelatedIssueClick = useCallback((issueNumber: number) => {
    const relatedIssue = issues.find((i) => i.number === issueNumber)
    if (relatedIssue) {
      setSelectedIssueId(String(relatedIssue.id))
    }
  }, [issues])

  const handleThemeClick = useCallback(() => {
    const issueAnalysis = selectedIssueId
      ? analysis.get(issues.find((i) => String(i.id) === selectedIssueId)?.number ?? 0)
      : undefined
    if (issueAnalysis?.themeId) {
      router.push(`/themes/${issueAnalysis.themeId}`)
    }
  }, [selectedIssueId, issues, analysis, router])

  const handleLabelAction = useCallback(async (label: string) => {
    if (!selectedIssueId) return
    const issue = issues.find((i) => String(i.id) === selectedIssueId)
    if (!issue) return

    // TODO: Call server action to add label
    console.log(`Adding label "${label}" to issue #${issue.number}`)
  }, [selectedIssueId, issues])

  const handleAssignAction = useCallback(async (username: string) => {
    if (!selectedIssueId) return
    const issue = issues.find((i) => String(i.id) === selectedIssueId)
    if (!issue) return

    // TODO: Call server action to assign
    console.log(`Assigning @${username} to issue #${issue.number}`)
  }, [selectedIssueId, issues])

  const handleCloseAction = useCallback(async () => {
    if (!selectedIssueId) return
    const issue = issues.find((i) => String(i.id) === selectedIssueId)
    if (!issue) return

    // TODO: Call server action to close issue
    console.log(`Closing issue #${issue.number}`)
  }, [selectedIssueId, issues])

  const handleViewOnGitHub = useCallback(() => {
    // The link is handled by the href on the button
  }, [])

  return (
    <TriageView
      className="h-full"
      issues={triageIssues}
      selectedIssueId={selectedIssueId}
      selectedIssueDetail={selectedIssueDetail}
      progress={progress}
      checkedIssueIds={checkedIssueIds}
      filters={filters}
      currentFilter={currentFilter}
      sorts={sorts}
      currentSort={currentSort}
      loadingQueue={false}
      loadingDetail={loadingDetail}
      onIssueSelect={handleIssueSelect}
      onIssueCheck={handleIssueCheck}
      onSelectAllToggle={handleSelectAllToggle}
      onFilterChange={handleFilterChange}
      onSortChange={handleSortChange}
      onBack={handleBack}
      onRelatedIssueClick={handleRelatedIssueClick}
      onThemeClick={handleThemeClick}
      onLabelAction={handleLabelAction}
      onAssignAction={handleAssignAction}
      onCloseAction={handleCloseAction}
      onViewOnGitHub={handleViewOnGitHub}
    />
  )
}
