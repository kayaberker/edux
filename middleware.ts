import NextAuth from 'next-auth'
import { authConfig } from '@/backend/auth.config'
import { NextResponse, NextRequest } from 'next/server'
import { loginRateLimit, applyRateLimit, generalRateLimit } from '@/backend/lib/rate-limit'

const { auth } = NextAuth(authConfig)

export default auth((req: NextRequest & { auth: unknown }) => {
  const { nextUrl } = req
  const path = nextUrl.pathname
  const session = (req as { auth?: { user?: { role?: string } } }).auth

  // Health endpoint — rate limit ve auth dışı tut
  if (path === '/api/health') return NextResponse.next()

  // Rate limiting for API routes
  if (path.startsWith('/api/')) {
    let limited: NextResponse | null = null
    if (path.includes('/auth/')) {
      limited = loginRateLimit(req)
    } else if (path === '/api/applications' && req.method === 'POST') {
      limited = applyRateLimit(req)
    } else {
      limited = generalRateLimit(req)
    }
    if (limited) return limited
  }

  // Auth protection
  if (path.startsWith('/student')) {
    if (!session) return NextResponse.redirect(new URL('/login', nextUrl))
  }

  if (path.startsWith('/admin')) {
    if (!session) return NextResponse.redirect(new URL('/login', nextUrl))
    if (session?.user?.role !== 'ADMIN') return NextResponse.redirect(new URL('/', nextUrl))
  }

  return NextResponse.next()
})

export const config = {
  matcher: ['/student/:path*', '/admin/:path*', '/api/:path*'],
}
