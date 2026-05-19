import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { serialize } from '@/backend/lib/bigint'

const updateSchema = z.object({
  role: z.enum(['ADMIN', 'INSTRUCTOR', 'STUDENT']).optional(),
})

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })
  }

  const { id } = await params

  // Prevent admin from changing their own role
  if (id === session.user.id) {
    return NextResponse.json(
      { error: 'Kendi rolünüzü değiştiremezsiniz' },
      { status: 400 }
    )
  }

  const parsed = updateSchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  try {
    const user = await prisma.user.update({
      where: { id: BigInt(id) },
      data:  parsed.data,
    })
    return NextResponse.json(serialize(user))
  } catch {
    return NextResponse.json({ error: 'Kullanıcı bulunamadı' }, { status: 404 })
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })
  }

  const { id } = await params

  if (id === session.user.id) {
    return NextResponse.json(
      { error: 'Kendinizi silemezsiniz' },
      { status: 400 }
    )
  }

  try {
    await prisma.user.delete({ where: { id: BigInt(id) } })
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Kullanıcı bulunamadı veya silinemedi' }, { status: 404 })
  }
}
