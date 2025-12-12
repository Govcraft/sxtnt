/**
 * Client Wrapper for ApplicationShell
 * Handles client-side state and interactions
 */

'use client'

import { useRouter } from 'next/navigation'
import { useState, useTransition, useCallback, useRef, useEffect } from 'react'
import { useRepository } from '@/lib/contexts/repository-context'
import { setCurrentRepository, trackRepository } from '@/app/actions/repository'
import { searchIssuesAndThemes } from '@/app/actions/search'
import {
  ApplicationShell,
  type Repository,
  type UserInfo,
} from '@/src/components/organisms/application-shell'
import type { SearchResult } from '@/src/components/organisms/search-command-palette'

// Exponential backoff configuration
const INITIAL_BACKOFF_MS = 1000
const MAX_BACKOFF_MS = 60000
const MAX_RETRY_ATTEMPTS = 5

interface Props {
  children: React.ReactNode
  repositories: Repository[]
  currentRepository?: Repository
  user: UserInfo
  needsInitialRepo?: boolean
  initialRepoFullName?: string | null
  isCurrentRepoTracked?: boolean
  signOutAction: () => Promise<void>
}

export function ApplicationShellWrapper({
  children,
  repositories,
  currentRepository: initialRepo,
  user,
  needsInitialRepo,
  initialRepoFullName,
  isCurrentRepoTracked = false,
  signOutAction,
}: Props) {
  const router = useRouter()
  const { setCurrentRepository: setLocalRepo } = useRepository()
  const [isPending, startTransition] = useTransition()
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])
  const [searchLoading, setSearchLoading] = useState(false)
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const [isSyncing, setIsSyncing] = useState(false)
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const initialRepoSetRef = useRef(false)
  const trackRetryCountRef = useRef(0)
  const trackRetryTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const trackAttemptedRef = useRef(false)

  // Set initial repository cookie on first load (only once)
  useEffect(() => {
    if (needsInitialRepo && initialRepoFullName && !initialRepoSetRef.current) {
      initialRepoSetRef.current = true
      startTransition(async () => {
        await setCurrentRepository(initialRepoFullName)
      })
    }
  }, [needsInitialRepo, initialRepoFullName])

  // Reset retry state when repo changes
  useEffect(() => {
    trackRetryCountRef.current = 0
    trackAttemptedRef.current = false
    if (trackRetryTimeoutRef.current) {
      clearTimeout(trackRetryTimeoutRef.current)
      trackRetryTimeoutRef.current = null
    }
  }, [initialRepo?.id])

  // Auto-track repository if not tracked (with exponential backoff)
  useEffect(() => {
    // Skip if already tracked, currently syncing, or already attempted for this repo
    if (!initialRepo || isCurrentRepoTracked || isSyncing || trackAttemptedRef.current) {
      return
    }

    // Skip if we've exceeded max retries
    if (trackRetryCountRef.current >= MAX_RETRY_ATTEMPTS) {
      console.warn(`Max retry attempts (${MAX_RETRY_ATTEMPTS}) reached for tracking repository`)
      return
    }

    trackAttemptedRef.current = true
    setIsSyncing(true)

    const attemptTrack = async () => {
      try {
        await trackRepository(
          parseInt(initialRepo.id, 10),
          initialRepo.owner,
          initialRepo.name
        )
        trackRetryCountRef.current = 0 // Reset on success
        router.refresh()
      } catch (error) {
        console.error('Failed to track repository:', error)
        trackRetryCountRef.current += 1

        // Schedule retry with exponential backoff
        if (trackRetryCountRef.current < MAX_RETRY_ATTEMPTS) {
          const backoffMs = Math.min(
            INITIAL_BACKOFF_MS * Math.pow(2, trackRetryCountRef.current - 1),
            MAX_BACKOFF_MS
          )
          console.log(`Retrying in ${backoffMs}ms (attempt ${trackRetryCountRef.current}/${MAX_RETRY_ATTEMPTS})`)
          trackRetryTimeoutRef.current = setTimeout(() => {
            trackAttemptedRef.current = false // Allow retry
            setIsSyncing(false)
          }, backoffMs)
          return // Don't set isSyncing to false yet
        }
      }
      setIsSyncing(false)
    }

    startTransition(() => {
      attemptTrack()
    })
  }, [initialRepo, isCurrentRepoTracked, isSyncing, router])

  // Cleanup retry timeout on unmount
  useEffect(() => {
    return () => {
      if (trackRetryTimeoutRef.current) {
        clearTimeout(trackRetryTimeoutRef.current)
      }
    }
  }, [])

  // Load recent searches from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('sxtnt-recent-searches')
    if (stored) {
      try {
        setRecentSearches(JSON.parse(stored))
      } catch {
        // Ignore invalid JSON
      }
    }
  }, [])

  // Save a search term to recent searches
  const saveRecentSearch = useCallback((term: string) => {
    setRecentSearches((prev) => {
      const filtered = prev.filter((s) => s !== term)
      const updated = [term, ...filtered].slice(0, 5)
      localStorage.setItem('sxtnt-recent-searches', JSON.stringify(updated))
      return updated
    })
  }, [])

  const handleRepositoryChange = (repo: Repository) => {
    setLocalRepo({
      id: repo.id,
      owner: repo.owner,
      name: repo.name,
      fullName: repo.fullName,
    })
    startTransition(async () => {
      await setCurrentRepository(repo.fullName)
      // Track repository in backend if needed
      try {
        await trackRepository(parseInt(repo.id, 10), repo.owner, repo.name)
      } catch (error) {
        console.error('Failed to track repository:', error)
      }
      router.refresh()
    })
  }

  const handleSearchQueryChange = useCallback((query: string) => {
    setSearchQuery(query)

    // Clear previous timeout
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current)
    }

    if (query.length < 2) {
      setSearchResults([])
      setSearchLoading(false)
      return
    }

    // Debounce search by 300ms
    setSearchLoading(true)
    searchTimeoutRef.current = setTimeout(async () => {
      const response = await searchIssuesAndThemes(query)
      setSearchResults(response.results)
      setSearchLoading(false)
    }, 300)
  }, [])

  const handleSearchResultSelect = useCallback((result: SearchResult) => {
    // Save search term
    if (searchQuery.length > 2) {
      saveRecentSearch(searchQuery)
    }

    if (result.type === 'issue') {
      // Navigate to issues page with the issue selected
      router.push(`/issues?selected=${result.id}`)
    } else if (result.type === 'theme') {
      router.push(`/themes/${result.id}`)
    } else if (result.type === 'goal') {
      router.push(`/roadmap?goal=${result.id}`)
    }
  }, [router, searchQuery, saveRecentSearch])

  const handleRecentSearchSelect = useCallback((search: string) => {
    setSearchQuery(search)
    handleSearchQueryChange(search)
  }, [handleSearchQueryChange])

  const handleClearRecentSearch = useCallback((search: string) => {
    setRecentSearches((prev) => {
      const updated = prev.filter((s) => s !== search)
      localStorage.setItem('sxtnt-recent-searches', JSON.stringify(updated))
      return updated
    })
  }, [])

  const handleClearAllRecentSearches = useCallback(() => {
    setRecentSearches([])
    localStorage.removeItem('sxtnt-recent-searches')
  }, [])

  return (
    <ApplicationShell
      repositories={repositories}
      currentRepository={initialRepo}
      onRepositoryChange={handleRepositoryChange}
      user={user}
      onSignOut={signOutAction}
      searchQuery={searchQuery}
      onSearchQueryChange={handleSearchQueryChange}
      searchResults={searchResults}
      onSearchResultSelect={handleSearchResultSelect}
      recentSearches={recentSearches}
      onRecentSearchSelect={handleRecentSearchSelect}
      searchLoading={searchLoading || isPending || isSyncing}
      onSettingsClick={() => router.push('/settings')}
      onHelpClick={() => {
        window.open('https://github.com/rodzilla/sxtnt', '_blank')
      }}
      onClearRecentSearch={handleClearRecentSearch}
      onClearAllRecentSearches={handleClearAllRecentSearches}
    >
      {children}
    </ApplicationShell>
  )
}
