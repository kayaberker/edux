import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { serialize } from '@/backend/lib/bigint'

const createSchema = z.object({
  title:       z.string().min(3).max(180),
  description: z.string().optional(),
  category:    z.enum(['VR', 'AI', 'CODE']),
  price:       z.number().positive(),
  slug:        z.string().min(3).max(200).regex(/^[a-z0-9-]+$/, 'Slug sadece küçük harf, rakam ve tire içerebilir'),
  level:       z.string().optional(),
  maxStudents: z.number().int().positive().optional(),
  duration:    z.number().int().positive().optional(),
  isPublished: z.boolean().default(false),
})

export async function GET() {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })
  }

  const courses = await prisma.course.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      instructor: { select: { name: true } },
      _count: { select: { lessons: true, enrollments: true } },
    },
  })
  return NextResponse.json(serialize(courses))
}

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })
  }

  const body = await req.json().catch(() => null)
  const parsed = createSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  try {
    const course = await prisma.course.create({ data: parsed.data })
    return NextResponse.json(serialize(course), { status: 201 })
  } catch (err: unknown) {
    if (err instanceof Error && err.message.includes('Unique constraint')) {
      return NextResponse.json({ error: 'Bu slug zaten kullanılıyor' }, { status: 409 })
    }
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}
