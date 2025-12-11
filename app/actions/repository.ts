/**
 * Repository Server Actions
 */

'use server'

import { auth } from '@/lib/auth'
import { cookies } from 'next/headers'
import { revalidatePath } from 'next/cache'

export async function setCurrentRepository(repoFullName: string) {
  const session = await auth()
  if (!session?.accessToken) {
    throw new Error('Unauthorized')
  }

  const cookieStore = await cookies()
  cookieStore.set('sxtnt_repo', repoFullName, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 30, // 30 days
  })

  revalidatePath('/dashboard')
  revalidatePath('/issues')
  revalidatePath('/themes')
  revalidatePath('/roadmap')
}

export async function getCurrentRepository(): Promise<string | null> {
  const cookieStore = await cookies()
  return cookieStore.get('sxtnt_repo')?.value ?? null
}
