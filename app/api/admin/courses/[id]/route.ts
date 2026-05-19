import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { serialize } from '@/backend/lib/bigint'

const updateSchema = z.object({
  title:       z.string().min(3).max(180).optional(),
  description: z.string().optional(),
  price:       z.number().positive().optional(),
  level:       z.string().optional(),
  isPublished: z.boolean().optional(),
  maxStudents: z.number().int().positive().optional(),
  duration:    z.number().int().positive().optional(),
})

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })
  }

  const { id } = await params
  const body = await req.json().catch(() => null)
  const parsed = updateSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  try {
    const course = await prisma.course.update({
      where: { id: BigInt(id) },
      data: parsed.data,
    })
    return NextResponse.json(serialize(course))
  } catch {
    return NextResponse.json({ error: 'Kurs bulunamadı' }, { status: 404 })
  }
}

export async function DELETE(
  _: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })
  }

  const { id } = await params
  try {
    await prisma.course.delete({ where: { id: BigInt(id) } })
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Kurs bulunamadı veya silinemedi' }, { status: 404 })
  }
}
