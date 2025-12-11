/**
 * Not Found Page for Protected Routes
 * Displayed when a protected route is not found
 */

import { Button } from '@/src/components/atoms/button'
import { Heading } from '@/src/components/atoms/heading'
import { Text } from '@/src/components/atoms/text'

export default function ProtectedNotFound() {
  return (
    <div className="flex h-full flex-col items-center justify-center p-6 lg:p-8">
      <div className="text-center">
        <div className="mb-6 text-6xl font-bold text-zinc-200 dark:text-zinc-700">
          404
        </div>
        <Heading level={1} className="mb-2">
          Page Not Found
        </Heading>
        <Text className="mb-8 text-zinc-500">
          The page you are looking for does not exist or has been moved.
        </Text>
        <div className="flex justify-center gap-4">
          <Button href="/dashboard">Go to Dashboard</Button>
          <Button href="/issues" outline>
            View Issues
          </Button>
        </div>
      </div>
    </div>
  )
}
