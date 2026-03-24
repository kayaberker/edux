import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { canAccessCourse } from '@/backend/modules/ai/ai.service'
import { z } from 'zod'
import { awardXP, XP_VALUES } from '@/backend/lib/xp'

const progressSchema = z.object({
  lessonId: z.coerce.bigint().positive(),
  isCompleted: z.coerce.boolean(),
})

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Giris gerekli' }, { status: 401 })

  const body = await req.json().catch(() => null)
  if (!body) return NextResponse.json({ error: 'Gecersiz istek' }, { status: 400 })

  const parsed = progressSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: 'Gecersiz veri' }, { status: 422 })

  const userId = BigInt(session.user.id)
  const { lessonId, isCompleted } = parsed.data

  // Dersin var oldugunu ve kullanicinin erisim hakki oldugunu kontrol et
  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    select: { courseId: true },
  })

  if (!lesson) return NextResponse.json({ error: 'Ders bulunamadi' }, { status: 404 })

  const hasAccess = await canAccessCourse(userId, lesson.courseId)
  if (!hasAccess) return NextResponse.json({ error: 'Erisim izni yok' }, { status: 403 })

  // Check existing progress to detect incomplete → complete transition
  const existing = await prisma.userProgress.findUnique({
    where: { userId_lessonId: { userId, lessonId } },
    select: { isCompleted: true },
  })

  await prisma.userProgress.upsert({
    where: { userId_lessonId: { userId, lessonId } },
    update: {
      isCompleted,
      completedAt: isCompleted ? new Date() : null,
    },
    create: {
      userId,
      lessonId,
      isCompleted,
      completedAt: isCompleted ? new Date() : null,
    },
  })

  // Award XP only when transitioning from incomplete to complete
  if (isCompleted && !existing?.isCompleted) {
    await awardXP(userId, XP_VALUES.LESSON_COMPLETE)
  }

  return NextResponse.json({ ok: true })
}
