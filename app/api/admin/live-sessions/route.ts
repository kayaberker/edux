import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { serialize } from '@/backend/lib/bigint'

export async function GET() {
  const sessions = await prisma.liveSession.findMany({
    include: { course: { select: { id: true, title: true } } },
    orderBy: { scheduledAt: 'asc' },
  })
  return NextResponse.json(serialize(sessions))
}

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 403 })
  }
  const body = await req.json().catch(() => null)
  const { title, description, courseId, hostName, meetingUrl, scheduledAt, durationMin, isPublished } = body ?? {}
  if (!title || !hostName || !meetingUrl || !scheduledAt) {
    return NextResponse.json({ error: 'Zorunlu alanlar eksik.' }, { status: 400 })
  }
  const ls = await prisma.liveSession.create({
    data: {
      title,
      description: description || null,
      courseId: courseId ? BigInt(courseId) : null,
      hostName,
      meetingUrl,
      scheduledAt: new Date(scheduledAt),
      durationMin: durationMin ? Number(durationMin) : 60,
      isPublished: Boolean(isPublished),
    },
  })
  return NextResponse.json(serialize(ls), { status: 201 })
}
