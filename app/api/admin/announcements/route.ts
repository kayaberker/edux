import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { serialize } from '@/backend/lib/bigint'

const createSchema = z.object({
  title:      z.string().min(2).max(255),
  body:       z.string().min(10),
  targetRole: z.enum(['ALL', 'STUDENT', 'INSTRUCTOR']).default('ALL'),
  courseId:   z.number().int().positive().optional(),
})

export async function GET() {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  const announcements = await prisma.announcement.findMany({
    orderBy: { createdAt: 'desc' },
    include: { course: { select: { title: true } } },
  })
  return NextResponse.json(serialize(announcements))
}

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  const parsed = createSchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })

  const { title, body, targetRole, courseId } = parsed.data
  const announcement = await prisma.announcement.create({
    data: {
      title,
      body,
      targetRole,
      courseId: courseId ? BigInt(courseId) : undefined,
      sentAt: new Date(),
    },
  })
  return NextResponse.json(serialize(announcement), { status: 201 })
}
