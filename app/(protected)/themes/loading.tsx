/**
 * Themes Loading State
 * Displays ThemeListPage skeleton while data is being fetched
 */

import { ThemeListPageSkeleton } from '@/src/components/organisms/theme-list-page'

export default function ThemesLoading() {
  return (
    <div className="h-full">
      <ThemeListPageSkeleton />
    </div>
  )
}
