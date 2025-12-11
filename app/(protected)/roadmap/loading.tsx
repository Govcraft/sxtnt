/**
 * Roadmap Loading State
 * Displays RoadmapPage skeleton while data is being fetched
 */

import { RoadmapPageSkeleton } from '@/src/components/organisms/roadmap-page'

export default function RoadmapLoading() {
  return (
    <div className="h-full">
      <RoadmapPageSkeleton />
    </div>
  )
}
