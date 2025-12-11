/**
 * Repository Context
 * Manages current repository selection
 */

'use client'

import * as React from 'react'
import type { Repository } from '@/types/app'

interface RepositoryContextValue {
  currentRepository: Repository | null
  setCurrentRepository: (repo: Repository) => void
}

const RepositoryContext = React.createContext<RepositoryContextValue | null>(null)

export function RepositoryProvider({ children }: { children: React.ReactNode }) {
  const [currentRepository, setCurrentRepository] = React.useState<Repository | null>(() => {
    if (typeof window === 'undefined') return null
    const saved = localStorage.getItem('sxtnt_current_repo')
    return saved ? JSON.parse(saved) : null
  })

  const handleSetRepository = React.useCallback((repo: Repository) => {
    setCurrentRepository(repo)
    localStorage.setItem('sxtnt_current_repo', JSON.stringify(repo))
  }, [])

  return (
    <RepositoryContext.Provider
      value={{ currentRepository, setCurrentRepository: handleSetRepository }}
    >
      {children}
    </RepositoryContext.Provider>
  )
}

export function useRepository() {
  const context = React.useContext(RepositoryContext)
  if (!context) {
    throw new Error('useRepository must be used within a RepositoryProvider')
  }
  return context
}
