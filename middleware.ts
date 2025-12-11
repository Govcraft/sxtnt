/**
 * Route Protection Middleware
 * Redirects unauthenticated users to sign-in
 */

import { auth } from '@/lib/auth'
import { NextResponse } from 'next/server'

export default auth((req) => {
  const isAuthenticated = !!req.auth
  const isProtectedRoute =
    req.nextUrl.pathname.startsWith('/dashboard') ||
    req.nextUrl.pathname.startsWith('/themes') ||
    req.nextUrl.pathname.startsWith('/issues') ||
    req.nextUrl.pathname.startsWith('/roadmap') ||
    req.nextUrl.pathname.startsWith('/settings') ||
    req.nextUrl.pathname.startsWith('/profile')

  if (isProtectedRoute && !isAuthenticated) {
    return NextResponse.redirect(new URL('/', req.url))
  }

  // Redirect authenticated users from landing to dashboard
  if (req.nextUrl.pathname === '/' && isAuthenticated) {
    return NextResponse.redirect(new URL('/dashboard', req.url))
  }

  return NextResponse.next()
})

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\.svg).*)'],
}
