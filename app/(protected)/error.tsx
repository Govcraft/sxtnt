/**
 * Error Boundary for Protected Routes
 * Catches errors in protected pages and displays a user-friendly message
 */

'use client'

import { useEffect } from 'react'
import { ErrorEmpty } from '@/src/components/molecules/empty-state'
import { Button } from '@/src/components/atoms/button'

interface Props {
  error: Error & { digest?: string }
  reset: () => void
}

export default function ProtectedError({ error, reset }: Props) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Protected route error:', error)
  }, [error])

  return (
    <div className="flex h-full items-center justify-center p-6 lg:p-8">
      <div className="max-w-md text-center">
        <ErrorEmpty
          message={
            error.message === 'NEXT_NOT_FOUND'
              ? 'The page you are looking for could not be found.'
              : 'Something went wrong while loading this page.'
          }
          onRetry={reset}
          onGoBack={() => window.history.back()}
        />
        <div className="mt-6">
          <Button href="/dashboard">Return to Dashboard</Button>
        </div>
      </div>
    </div>
  )
}
