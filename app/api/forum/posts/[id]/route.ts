import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { serialize } from '@/backend/lib/bigint'

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const post = await prisma.forumPost.findUnique({
    where: { id: BigInt(id) },
    include: {
      user: { select: { id: true, name: true, role: true } },
      course: { select: { id: true, title: true } },
      replies: {
        include: { user: { select: { id: true, name: true, role: true } } },
        orderBy: [{ isAnswer: 'desc' }, { createdAt: 'asc' }],
      },
    },
  })

  if (!post) return NextResponse.json({ error: 'Bulunamadı' }, { status: 404 })
  return NextResponse.json(serialize(post))
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  const post = await prisma.forumPost.findUnique({ where: { id: BigInt(id) } })
  if (!post) return NextResponse.json({ error: 'Bulunamadı' }, { status: 404 })

  const isOwner = post.userId.toString() === session.user.id
  const isAdmin = session.user.role === 'ADMIN'
  if (!isOwner && !isAdmin) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  await prisma.forumPost.delete({ where: { id: BigInt(id) } })
  return NextResponse.json({ ok: true })
}
