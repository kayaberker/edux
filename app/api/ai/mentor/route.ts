import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/backend/auth'
import { askMentor, canAccessCourse } from '@/backend/modules/ai/ai.service'
import { z } from 'zod'

const chatMessageSchema = z.object({
  role: z.enum(['user', 'model']),
  text: z.string().min(1).max(2000),
})

const mentorSchema = z.object({
  courseId: z.coerce.bigint().positive(),
  messages: z.array(chatMessageSchema).min(1).max(50),
})

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Giriş gerekli' }, { status: 401 })

  const body = await req.json().catch(() => null)
  if (!body) return NextResponse.json({ error: 'Geçersiz istek' }, { status: 400 })

  const parsed = mentorSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: 'Geçersiz veri' }, { status: 422 })

  if (!process.env.GEMINI_API_KEY) {
    return NextResponse.json({ error: 'AI servisi aktif değil' }, { status: 503 })
  }

  const userId = BigInt(session.user.id)
  const hasAccess = await canAccessCourse(userId, parsed.data.courseId)
  if (!hasAccess) return NextResponse.json({ error: 'Erişim izni yok' }, { status: 403 })

  try {
    const answer = await askMentor(parsed.data.courseId, parsed.data.messages)
    return NextResponse.json({ ok: true, answer })
  } catch {
    return NextResponse.json({ error: 'Yanıt alınamadı' }, { status: 500 })
  }
}
