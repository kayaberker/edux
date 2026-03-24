import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { NextResponse } from 'next/server'
import { serialize } from '@/backend/lib/bigint'

export async function GET() {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })
  }

  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
    select: {
      id:              true,
      name:            true,
      email:           true,
      role:            true,
      isEmailVerified: true,
      createdAt:       true,
      lastLoginAt:     true,
      _count: {
        select: {
          enrollments:  true,
          applications: true,
        },
      },
    },
  })

  return NextResponse.json(serialize(users))
}
