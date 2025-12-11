/**
 * Client Wrapper for ThemeDetailPage
 * Handles client-side state and interactions for theme detail view
 */

'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import {
  ThemeDetailPage,
  type ThemeIssue,
  type EnterpriseUser,
  type RelatedTheme,
  type Goal,
  type TrendDataPoint,
} from '@/src/components/organisms/theme-detail-page'
import type { TrendDirection } from '@/src/components/atoms/trend-badge'
import type { BreadcrumbItem } from '@/src/components/molecules/breadcrumb'

// =============================================================================
// Types
// =============================================================================

export interface ThemeDetailData {
  id: string
  name: string
  description: string
  issueCount: number
  trend: 'growing' | 'stable' | 'declining'
  confidence: number
  keywords: string[]
  issueIds: string[]
}

export interface IssueForTheme {
  number: number
  title: string
  reactions: number
  status: 'open' | 'closed'
}

interface Props {
  theme: ThemeDetailData
  issues: IssueForTheme[]
  relatedThemes: ThemeDetailData[]
  repositoryOwner: string
  repositoryName: string
}

// =============================================================================
// Component
// =============================================================================

export function ThemeDetailWrapper({
  theme,
  issues,
  relatedThemes,
  repositoryOwner,
  repositoryName,
}: Props) {
  const router = useRouter()

  // State
  const [activeTab, setActiveTab] = useState<'overview' | 'issues' | 'demand' | 'related'>('overview')

  // Transform issues to ThemeIssue format
  const topIssues: ThemeIssue[] = issues
    .sort((a, b) => b.reactions - a.reactions)
    .slice(0, 5)
    .map((issue) => ({
      number: issue.number,
      title: issue.title,
      demand: issue.reactions,
      status: issue.status,
    }))

  // Calculate metrics
  const totalDemand = issues.reduce((sum, issue) => sum + issue.reactions, 0)
  const uniqueCommenters = Math.ceil(issues.length * 1.5) // Mock approximation
  const totalReactions = totalDemand

  // Map trend to TrendDirection type
  const trendDirection: TrendDirection = theme.trend

  // Generate mock trend data (30 days)
  const trendData: TrendDataPoint[] = Array.from({ length: 30 }, (_, i) => ({
    label: `Day ${i + 1}`,
    value: Math.floor(Math.random() * 10) + theme.issueCount - 5,
  }))

  // Transform related themes
  const relatedThemeData: RelatedTheme[] = relatedThemes.slice(0, 3).map((t) => ({
    id: t.id,
    name: t.name,
    sharedIssueCount: Math.floor(Math.random() * 3) + 1,
  }))

  // Mock enterprise users (would come from analysis)
  const enterpriseUsers: EnterpriseUser[] = [
    { name: 'Acme Corp', type: 'Enterprise Customer', issueCount: 3 },
    { name: 'TechStart', type: 'Startup User', issueCount: 2 },
  ].filter(() => issues.length > 5)

  // Mock available goals
  const availableGoals: Goal[] = [
    { id: 'goal-1', name: 'Q1 Release', targetRelease: 'v1.0' },
    { id: 'goal-2', name: 'Performance Improvements', targetRelease: 'v1.1' },
    { id: 'goal-3', name: 'User Experience Enhancements' },
  ]

  // Breadcrumb items
  const breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Themes', href: '/themes' },
    { label: theme.name },
  ]

  // Handlers
  const handleTabChange = useCallback((tab: 'overview' | 'issues' | 'demand' | 'related') => {
    setActiveTab(tab)
  }, [])

  const handleIssueClick = useCallback((issueNumber: number) => {
    router.push(`/issues/${issueNumber}`)
  }, [router])

  const handleViewAllIssues = useCallback(() => {
    // Navigate to issues page filtered by theme
    router.push(`/issues?theme=${theme.id}`)
  }, [router, theme.id])

  const handleRelatedThemeClick = useCallback((themeId: string) => {
    router.push(`/themes/${themeId}`)
  }, [router])

  const handleLinkToGoal = useCallback((goalId: string) => {
    // TODO: Implement goal linking
    console.log(`Linking theme ${theme.id} to goal ${goalId}`)
  }, [theme.id])

  const handleExportTheme = useCallback(() => {
    // TODO: Implement theme export
    console.log(`Exporting theme ${theme.id}`)
  }, [theme.id])

  const handleArchiveTheme = useCallback(() => {
    // TODO: Implement theme archiving
    console.log(`Archiving theme ${theme.id}`)
    router.push('/themes')
  }, [theme.id, router])

  const handleExplainConfidence = useCallback(() => {
    // TODO: Show confidence explanation modal
    console.log('Explain confidence clicked')
  }, [])

  return (
    <ThemeDetailPage
      id={theme.id}
      name={theme.name}
      description={theme.description}
      issueCount={theme.issueCount}
      totalDemand={totalDemand}
      confidence={theme.confidence}
      trend={trendDirection}
      trendPercentage={theme.trend === 'growing' ? 15 : theme.trend === 'declining' ? -10 : 0}
      keywords={theme.keywords}
      trendData={trendData}
      topIssues={topIssues}
      maxTopIssues={5}
      enterpriseUsers={enterpriseUsers}
      relatedThemes={relatedThemeData}
      uniqueCommenters={uniqueCommenters}
      enterpriseIndicatorCount={enterpriseUsers.length}
      totalReactions={totalReactions}
      availableGoals={availableGoals}
      activeTab={activeTab}
      onTabChange={handleTabChange}
      onIssueClick={handleIssueClick}
      onViewAllIssues={handleViewAllIssues}
      onRelatedThemeClick={handleRelatedThemeClick}
      onLinkToGoal={handleLinkToGoal}
      onExportTheme={handleExportTheme}
      onArchiveTheme={handleArchiveTheme}
      onExplainConfidence={handleExplainConfidence}
      breadcrumbItems={breadcrumbItems}
    />
  )
}
