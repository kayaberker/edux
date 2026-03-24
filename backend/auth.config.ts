import type { NextAuthConfig } from 'next-auth'

// Edge Runtime uyumlu NextAuth config (bcrypt/Prisma içermez)
export const authConfig: NextAuthConfig = {
  pages: {
    signIn: '/login',
    error: '/login',
  },
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.role = (user as { role: string }).role
      }
      return token
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
        session.user.role = token.role as string
      }
      return session
    },
  },
  providers: [],
  session: { strategy: 'jwt', maxAge: 7 * 24 * 60 * 60 },
}
