/**
 * NextAuth.js Configuration
 * GitHub OAuth with extended session
 */

import NextAuth from 'next-auth'
import GitHub from 'next-auth/providers/github'
import type { NextAuthConfig } from 'next-auth'

// Import session types for module augmentation
import '@/types/session'

export const authConfig: NextAuthConfig = {
  providers: [
    GitHub({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
      authorization: {
        params: {
          scope: 'read:user user:email repo',
        },
      },
    }),
  ],
  callbacks: {
    async jwt({ token, account, profile }) {
      if (account && profile) {
        token.accessToken = account.access_token!
        token.refreshToken = account.refresh_token
        // GitHub profile returns id as number in the actual response
        const githubProfile = profile as unknown as { id: number; login: string }
        token.githubId = githubProfile.id
        token.username = githubProfile.login
      }
      return token
    },
    async session({ session, token }) {
      return {
        ...session,
        user: {
          ...session.user,
          githubId: token.githubId as number,
          username: token.username as string,
        },
        accessToken: token.accessToken as string,
      }
    },
  },
  pages: {
    signIn: '/',
    error: '/',
  },
}

export const { handlers, auth, signIn, signOut } = NextAuth(authConfig)
