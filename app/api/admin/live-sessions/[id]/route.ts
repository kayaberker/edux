import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { serialize } from '@/backend/lib/bigint'

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') return NextResponse.json({ error: 'Yetkisiz' }, { status: 403 })
  const { id } = await params
  const body = await req.json().catch(() => null)
  const { title, description, courseId, hostName, meetingUrl, scheduledAt, durationMin, isPublished } = body ?? {}
  const ls = await prisma.liveSession.update({
    where: { id: BigInt(id) },
    data: {
      ...(title && { title }),
      ...(description !== undefined && { description }),
      ...(courseId !== undefined && { courseId: courseId ? BigInt(courseId) : null }),
      ...(hostName && { hostName }),
      ...(meetingUrl && { meetingUrl }),
      ...(scheduledAt && { scheduledAt: new Date(scheduledAt) }),
      ...(durationMin !== undefined && { durationMin: Number(durationMin) }),
      ...(isPublished !== undefined && { isPublished: Boolean(isPublished) }),
    },
  })
  return NextResponse.json(serialize(ls))
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') return NextResponse.json({ error: 'Yetkisiz' }, { status: 403 })
  const { id } = await params
  await prisma.liveSession.delete({ where: { id: BigInt(id) } })
  return NextResponse.json({ ok: true })
}
