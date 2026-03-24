import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/backend/auth'
import { askMentor, canAccessCourse } from '@/backend/modules/ai/ai.service'
import { z } from 'zod'

const mentorSchema = z.object({
  courseId: z.coerce.bigint().positive(),
  question: z.string().min(1).max(1000),
})

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Giriş gerekli' }, { status: 401 })

  const body = await req.json().catch(() => null)
  if (!body) return NextResponse.json({ error: 'Geçersiz istek' }, { status: 400 })

  const parsed = mentorSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: 'Geçersiz veri' }, { status: 422 })

  const userId = BigInt(session.user.id)
  const hasAccess = await canAccessCourse(userId, parsed.data.courseId)
  if (!hasAccess) return NextResponse.json({ error: 'Erişim izni yok' }, { status: 403 })

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({ error: 'AI servisi yapılandırılmamış' }, { status: 503 })
  }

  const answer = await askMentor(parsed.data.courseId, parsed.data.question)
  return NextResponse.json({ ok: true, answer })
}
