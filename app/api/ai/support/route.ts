import { NextRequest, NextResponse } from 'next/server'
import { askSupport } from '@/backend/modules/ai/ai.service'
import { z } from 'zod'

const supportSchema = z.object({
  question: z.string().min(1).max(1200),
})

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)
  if (!body) return NextResponse.json({ error: 'Geçersiz istek' }, { status: 400 })

  const parsed = supportSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: 'Geçersiz veri' }, { status: 422 })

  if (!process.env.GEMINI_API_KEY) {
    return NextResponse.json({ ok: true, answer: 'AI servisi şu an aktif değil. Lütfen destek ekibimizle iletişime geçin.' })
  }

  try {
    const answer = await askSupport(parsed.data.question)
    return NextResponse.json({ ok: true, answer })
  } catch {
    return NextResponse.json({ error: 'Yanıt alınamadı' }, { status: 500 })
  }
}
