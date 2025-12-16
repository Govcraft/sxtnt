/**
 * Client Wrapper for ThemeListPage
 * Handles client-side state and interactions for themes list
 */

'use client'

import { useState, useCallback, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import {
  ThemeListPage,
  type Theme,
  type ThemeSortOption,
} from '@/src/components/organisms/theme-list-page'

// =============================================================================
// Types
// =============================================================================

export interface ThemeData {
  id: string
  name: string
  description: string
  issueCount: number
  trend: 'growing' | 'stable' | 'declining'
  confidence: number
  keywords: string[]
  issueIds: string[]
}

interface Props {
  themes: ThemeData[]
  /** Whether the repo has no open issues (all caught up) */
  hasNoOpenIssues?: boolean
}

// =============================================================================
// Component
// =============================================================================

export function ThemesListWrapper({
  themes: rawThemes,
  hasNoOpenIssues = false,
}: Props) {
  const router = useRouter()

  // State
  const [activeTab, setActiveTab] = useState<'active' | 'emerging' | 'archived'>('active')
  const [sortBy, setSortBy] = useState<ThemeSortOption>('issues-desc')
  const [searchQuery, setSearchQuery] = useState('')

  // Transform raw themes to ThemeListPage format
  const themes: Theme[] = useMemo(() => {
    return rawThemes.map((theme) => ({
      id: theme.id,
      name: theme.name,
      description: theme.description,
      issueCount: theme.issueCount,
      trend: theme.trend,
      confidence: theme.confidence,
      keywords: theme.keywords,
      // Determine status based on trend and issue count
      status: determineThemeStatus(theme),
      createdAt: new Date(), // Mock - would come from API
      lastActivityAt: new Date(), // Mock - would come from API
    }))
  }, [rawThemes])

  // Handlers
  const handleTabChange = useCallback((tab: 'active' | 'emerging' | 'archived') => {
    setActiveTab(tab)
  }, [])

  const handleThemeClick = useCallback((theme: Theme) => {
    router.push(`/themes/${theme.id}`)
  }, [router])

  const handleNewTheme = useCallback(() => {
    // Themes are auto-generated from labels - prompt user to add label in GitHub
    alert('Themes are automatically generated from GitHub labels.\n\nTo create a new theme, add a new label to your repository in GitHub and assign it to related issues.')
  }, [])

  const handleSortChange = useCallback((sort: ThemeSortOption) => {
    setSortBy(sort)
  }, [])

  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query)
  }, [])

  const handleConnectRepo = useCallback(() => {
    // Already connected if we're here
    router.push('/settings')
  }, [router])

  const handleLearnMore = useCallback(() => {
    window.open('https://github.com/rodzilla/sxtnt#themes', '_blank')
  }, [])

  const handleViewClosedIssues = useCallback(() => {
    router.push('/issues?state=closed')
  }, [router])

  return (
    <ThemeListPage
      className="h-full"
      themes={themes}
      activeTab={activeTab}
      sortBy={sortBy}
      searchQuery={searchQuery}
      onTabChange={handleTabChange}
      onThemeClick={handleThemeClick}
      onNewTheme={handleNewTheme}
      onSortChange={handleSortChange}
      onSearchChange={handleSearchChange}
      onConnectRepo={handleConnectRepo}
      onLearnMore={handleLearnMore}
      onViewClosedIssues={handleViewClosedIssues}
      isFirstTimeUser={rawThemes.length === 0 && !hasNoOpenIssues}
      hasNoOpenIssues={hasNoOpenIssues}
    />
  )
}

// =============================================================================
// Helper Functions
// =============================================================================

function determineThemeStatus(theme: ThemeData): 'active' | 'emerging' | 'archived' {
  // Active: High confidence, stable or growing, multiple issues
  // Emerging: Low-medium confidence, growing trend
  // Archived: Declining trend with few issues

  if (theme.trend === 'declining' && theme.issueCount <= 2) {
    return 'archived'
  }

  if (theme.confidence < 50 || (theme.trend === 'growing' && theme.issueCount < 5)) {
    return 'emerging'
  }

  return 'active'
}
