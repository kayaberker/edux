import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { sanitizeText, isVimeoUrl } from '@/backend/modules/security/security.schema'
import { z } from 'zod'

const updateSchema = z.object({
  courseId: z.coerce.bigint().positive().optional(),
  title: z.string().min(1).max(180).optional(),
  videoUrl: z.string().url().optional(),
  orderNo: z.coerce.number().int().positive().optional(),
  transcript: z.string().optional(),
})

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 403 })
  }

  const { id } = await params
  const body = await req.json().catch(() => null)
  if (!body) return NextResponse.json({ error: 'Geçersiz istek' }, { status: 400 })

  const parsed = updateSchema.safeParse({
    courseId: body.courseId,
    title: body.title ? sanitizeText(body.title, 180) : undefined,
    videoUrl: body.videoUrl,
    orderNo: body.orderNo,
    transcript: body.transcript ? sanitizeText(body.transcript, 50000) : undefined,
  })

  if (!parsed.success) {
    return NextResponse.json({ error: 'Geçersiz veri' }, { status: 422 })
  }

  if (parsed.data.videoUrl && !isVimeoUrl(parsed.data.videoUrl)) {
    return NextResponse.json({ error: 'Sadece Vimeo URL kabul edilir' }, { status: 422 })
  }

  const lesson = await prisma.lesson.update({
    where: { id: BigInt(id) },
    data: parsed.data,
  })

  return NextResponse.json({ ok: true, id: lesson.id.toString() })
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 403 })
  }

  const { id } = await params
  await prisma.lesson.delete({ where: { id: BigInt(id) } })

  return NextResponse.json({ ok: true })
}
