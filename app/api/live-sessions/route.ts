import { NextResponse } from 'next/server'
import { prisma } from '@/backend/db'
import { serialize } from '@/backend/lib/bigint'

export async function GET() {
  const sessions = await prisma.liveSession.findMany({
    where: { isPublished: true, scheduledAt: { gte: new Date(Date.now() - 1000 * 60 * 60 * 2) } },
    include: { course: { select: { id: true, title: true } } },
    orderBy: { scheduledAt: 'asc' },
    take: 30,
  })
  return NextResponse.json(serialize(sessions))
}
