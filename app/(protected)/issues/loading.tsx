/**
 * Issues Loading State
 * Displays TriageView skeleton while data is being fetched
 */

import { TriageViewSkeleton } from '@/src/components/organisms/triage-view'

export default function IssuesLoading() {
  return <TriageViewSkeleton className="h-full" />
}
