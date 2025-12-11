/**
 * Client Wrapper for ApplicationShell
 * Handles client-side state and interactions
 */

'use client'

import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { useRepository } from '@/lib/contexts/repository-context'
import { setCurrentRepository } from '@/app/actions/repository'
import {
  ApplicationShell,
  type Repository,
  type UserInfo,
} from '@/src/components/organisms/application-shell'
import type { SearchResult } from '@/src/components/organisms/search-command-palette'

interface Props {
  children: React.ReactNode
  repositories: Repository[]
  currentRepository?: Repository
  user: UserInfo
  signOutAction: () => Promise<void>
}

export function ApplicationShellWrapper({
  children,
  repositories,
  currentRepository: initialRepo,
  user,
  signOutAction,
}: Props) {
  const router = useRouter()
  const { setCurrentRepository: setLocalRepo } = useRepository()
  const [, startTransition] = useTransition()
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])

  const handleRepositoryChange = (repo: Repository) => {
    setLocalRepo({
      id: repo.id,
      owner: repo.owner,
      name: repo.name,
      fullName: repo.fullName,
    })
    startTransition(async () => {
      await setCurrentRepository(repo.fullName)
      router.refresh()
    })
  }

  const handleSearchQueryChange = (query: string) => {
    setSearchQuery(query)
    // TODO: Implement actual search
    if (query.length > 2) {
      setSearchResults([
        {
          id: '1',
          type: 'issue',
          title: `Search results for "${query}"`,
          subtitle: 'Coming soon...',
        },
      ])
    } else {
      setSearchResults([])
    }
  }

  const handleSearchResultSelect = (result: SearchResult) => {
    if (result.type === 'issue') {
      router.push(`/issues/${result.id}`)
    } else if (result.type === 'theme') {
      router.push(`/themes/${result.id}`)
    } else if (result.type === 'goal') {
      router.push(`/roadmap?goal=${result.id}`)
    }
  }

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
      onSettingsClick={() => router.push('/settings')}
      onHelpClick={() => {
        // TODO: Implement help modal
      }}
    >
      {children}
    </ApplicationShell>
  )
}
