/**
 * Issue Detail Page
 * Redirects to the issues list with the specific issue selected
 */

import { redirect } from 'next/navigation'

interface PageProps {
  params: Promise<{ number: string }>
}

export default async function IssueDetailPage({ params }: PageProps) {
  const { number } = await params

  // Redirect to the issues page with this issue selected
  // The triage view will handle showing the issue detail in the side panel
  redirect(`/issues?selected=${number}`)
}
