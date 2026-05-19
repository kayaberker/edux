import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { NextResponse } from 'next/server'
import { serialize, bigIntId } from '@/backend/lib/bigint'

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })
  }

  const { id } = await params
  const body = await req.json().catch(() => null)
  const { accessStatus } = body ?? {}

  if (!['ACTIVE', 'PAUSED', 'REVOKED'].includes(accessStatus)) {
    return NextResponse.json({ error: 'Geçersiz durum' }, { status: 400 })
  }

  const enrollment = await prisma.courseEnrollment.update({
    where: { id: bigIntId(id) },
    data: { accessStatus },
  })

  return NextResponse.json(serialize(enrollment))
}
