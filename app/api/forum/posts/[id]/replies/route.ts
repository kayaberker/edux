import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { serialize } from '@/backend/lib/bigint'

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  const { id } = await params
  const { body } = await req.json().catch(() => ({}))
  if (!body?.trim()) return NextResponse.json({ error: 'İçerik zorunludur.' }, { status: 400 })

  const post = await prisma.forumPost.findUnique({ where: { id: BigInt(id) } })
  if (!post) return NextResponse.json({ error: 'Bulunamadı' }, { status: 404 })
  if (post.isLocked && session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Bu konu kilitli.' }, { status: 403 })
  }

  const reply = await prisma.forumReply.create({
    data: {
      postId: BigInt(id),
      userId: BigInt(session.user.id),
      body: body.trim(),
    },
    include: { user: { select: { id: true, name: true, role: true } } },
  })

  return NextResponse.json(serialize(reply), { status: 201 })
}
