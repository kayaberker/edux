import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { sanitizeText, isVimeoUrl } from '@/backend/modules/security/security.schema'
import { z } from 'zod'

const lessonSchema = z.object({
  courseId: z.coerce.bigint().positive(),
  title: z.string().min(1).max(180),
  videoUrl: z.string().url(),
  orderNo: z.coerce.number().int().positive(),
  transcript: z.string().optional(),
})

export async function GET(req: NextRequest) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 403 })
  }

  const { searchParams } = new URL(req.url)
  const q = searchParams.get('q') || ''
  const page = parseInt(searchParams.get('page') || '1')
  const limit = 10
  const skip = (page - 1) * limit

  const where = q
    ? {
        OR: [
          { title: { contains: q, mode: 'insensitive' as const } },
          { course: { title: { contains: q, mode: 'insensitive' as const } } },
        ],
      }
    : {}

  const [lessons, total] = await Promise.all([
    prisma.lesson.findMany({
      where,
      skip,
      take: limit,
      orderBy: [{ courseId: 'asc' }, { orderNo: 'asc' }],
      include: { course: { select: { title: true } } },
    }),
    prisma.lesson.count({ where }),
  ])

  return NextResponse.json({ lessons, total, page, pages: Math.ceil(total / limit) })
}

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 403 })
  }

  const body = await req.json().catch(() => null)
  if (!body) return NextResponse.json({ error: 'Geçersiz istek' }, { status: 400 })

  const parsed = lessonSchema.safeParse({
    courseId: body.courseId,
    title: sanitizeText(body.title, 180),
    videoUrl: body.videoUrl,
    orderNo: body.orderNo,
    transcript: sanitizeText(body.transcript, 50000),
  })

  if (!parsed.success) {
    return NextResponse.json({ error: 'Geçersiz veri', details: parsed.error.flatten() }, { status: 422 })
  }

  if (!isVimeoUrl(parsed.data.videoUrl)) {
    return NextResponse.json({ error: 'Sadece Vimeo URL kabul edilir' }, { status: 422 })
  }

  const lesson = await prisma.lesson.create({
    data: {
      courseId: parsed.data.courseId,
      title: parsed.data.title,
      videoUrl: parsed.data.videoUrl,
      orderNo: parsed.data.orderNo,
      transcript: parsed.data.transcript || null,
    },
  })

  return NextResponse.json({ ok: true, id: lesson.id.toString() }, { status: 201 })
}
