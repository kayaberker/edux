import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { NextRequest, NextResponse } from 'next/server'
import { serialize } from '@/backend/lib/bigint'
import { awardXP, XP_VALUES } from '@/backend/lib/xp'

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

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })
  }

  const body = await req.json().catch(() => null)
  if (!body) return NextResponse.json({ error: 'Geçersiz istek' }, { status: 400 })

  const { userId, courseId, accessStatus } = body
  if (!userId || !courseId) {
    return NextResponse.json({ error: 'userId ve courseId gerekli' }, { status: 400 })
  }

  const enrollment = await prisma.courseEnrollment.create({
    data: {
      userId: BigInt(userId),
      courseId: BigInt(courseId),
      accessStatus: accessStatus ?? 'ACTIVE',
    },
  })

  await awardXP(BigInt(userId), XP_VALUES.COURSE_ENROLLED)

  return NextResponse.json(serialize(enrollment), { status: 201 })
}
