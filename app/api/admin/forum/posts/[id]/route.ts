import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { serialize } from '@/backend/lib/bigint'

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 403 })
  }

  const { id } = await params
  const data = await req.json().catch(() => ({}))
  const allowed = ['isPinned', 'isLocked']
  const update: Record<string, boolean> = {}
  for (const key of allowed) {
    if (typeof data[key] === 'boolean') update[key] = data[key]
  }

  const post = await prisma.forumPost.update({
    where: { id: BigInt(id) },
    data: update,
  })
  return NextResponse.json(serialize(post))
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 403 })
  }

  const { id } = await params
  await prisma.forumPost.delete({ where: { id: BigInt(id) } })
  return NextResponse.json({ ok: true })
}
