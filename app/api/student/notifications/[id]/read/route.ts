import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { NextRequest, NextResponse } from 'next/server'

export async function PATCH(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  const { id } = await params
  const notification = await prisma.notification.findUnique({
    where: { id: BigInt(id) },
  })

  if (!notification || notification.userId !== BigInt(session.user.id)) {
    return NextResponse.json({ error: 'Bulunamadı' }, { status: 404 })
  }

  await prisma.notification.update({
    where: { id: BigInt(id) },
    data: { isRead: true, readAt: new Date() },
  })

  return NextResponse.json({ ok: true })
}
