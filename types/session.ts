/**
 * Session Type Definitions
 * Extends NextAuth types with GitHub-specific fields
 */

// Import types to trigger module resolution for augmentation
import 'next-auth'
import '@auth/core/jwt'

import type { DefaultSession } from 'next-auth'

export interface SessionUser {
  id: string
  name: string
  email: string
  image: string
  githubId: number
  username: string
}

export interface AppSession extends DefaultSession {
  user: SessionUser
  accessToken: string
  refreshToken?: string
  expiresAt?: number
}

declare module 'next-auth' {
  interface Session extends AppSession {}
}

declare module '@auth/core/jwt' {
  interface JWT {
    accessToken: string
    refreshToken?: string
    githubId: number
    username: string
  }
}
