/**
 * Session Type Definitions
 * Extends NextAuth types with GitHub-specific fields
 */

// Import types to trigger module resolution for augmentation
import 'next-auth'
import '@auth/core/jwt'

export interface SessionUser {
  id: string
  name?: string | null
  email?: string | null
  image?: string | null
  githubId: number
  username: string
}

declare module 'next-auth' {
  interface Session {
    user: SessionUser
    accessToken: string
    refreshToken?: string
    expiresAt?: number
  }
}

declare module '@auth/core/jwt' {
  interface JWT {
    accessToken: string
    refreshToken?: string
    githubId: number
    username: string
  }
}
