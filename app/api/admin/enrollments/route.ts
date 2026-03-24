import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { NextResponse } from 'next/server'
import { serialize } from '@/backend/lib/bigint'

export async function GET() {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })
  }

  const enrollments = await prisma.courseEnrollment.findMany({
    orderBy: { enrolledAt: 'desc' },
    include: {
      user: { select: { name: true, email: true } },
      course: { select: { title: true } },
    },
  })

  return NextResponse.json(serialize(enrollments))
}
