import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { sanitizeText, isVimeoUrl } from '@/backend/modules/security/security.schema'

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 403 })
  }

  const formData = await req.formData().catch(() => null)
  if (!formData) return NextResponse.json({ error: 'Geçersiz istek' }, { status: 400 })

  const file = formData.get('csv') as File | null
  if (!file) return NextResponse.json({ error: 'CSV dosyası bulunamadı' }, { status: 400 })

  const text = await file.text()
  const lines = text.split('\n').filter((l) => l.trim())
  const headers = lines[0].split(',').map((h) => h.trim().toLowerCase())

  const errors: string[] = []
  let imported = 0

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',').map((c) => c.trim())
    const row: Record<string, string> = {}
    headers.forEach((h, idx) => (row[h] = cols[idx] || ''))

    const courseId = BigInt(row['course_id'] || '0')
    const title = sanitizeText(row['title'], 180)
    const videoUrl = row['video_url'] || ''
    const orderNo = parseInt(row['order_no'] || '0')
    const transcript = sanitizeText(row['transcript'] || '', 50000)

    if (!courseId || !title || !isVimeoUrl(videoUrl) || !orderNo) {
      errors.push(`Satır ${i + 1}: Geçersiz veri (course_id, title, vimeo url, order_no gerekli)`)
      continue
    }

    try {
      await prisma.lesson.create({
        data: { courseId, title, videoUrl, orderNo, transcript: transcript || null },
      })
      imported++
    } catch {
      errors.push(`Satır ${i + 1}: Kayıt hatası (muhtemelen duplicate order_no)`)
    }
  }

  return NextResponse.json({ ok: true, imported, errors })
}
