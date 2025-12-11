/**
 * Triage Context
 * Manages triage queue UI state
 */

'use client'

import * as React from 'react'

interface TriageContextValue {
  selectedIssueIds: string[]
  toggleIssueSelection: (id: string) => void
  selectAllIssues: (ids: string[]) => void
  clearSelection: () => void
  isSelected: (id: string) => boolean
}

const TriageContext = React.createContext<TriageContextValue | null>(null)

export function TriageProvider({ children }: { children: React.ReactNode }) {
  const [selectedIssueIds, setSelectedIssueIds] = React.useState<string[]>([])

  const toggleIssueSelection = React.useCallback((id: string) => {
    setSelectedIssueIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    )
  }, [])

  const selectAllIssues = React.useCallback((ids: string[]) => {
    setSelectedIssueIds(ids)
  }, [])

  const clearSelection = React.useCallback(() => {
    setSelectedIssueIds([])
  }, [])

  const isSelected = React.useCallback(
    (id: string) => selectedIssueIds.includes(id),
    [selectedIssueIds]
  )

  return (
    <TriageContext.Provider
      value={{
        selectedIssueIds,
        toggleIssueSelection,
        selectAllIssues,
        clearSelection,
        isSelected,
      }}
    >
      {children}
    </TriageContext.Provider>
  )
}

export function useTriage() {
  const context = React.useContext(TriageContext)
  if (!context) {
    throw new Error('useTriage must be used within a TriageProvider')
  }
  return context
}
