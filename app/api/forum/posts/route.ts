import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { serialize } from '@/backend/lib/bigint'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const courseId = searchParams.get('courseId')

  const posts = await prisma.forumPost.findMany({
    where: courseId ? { courseId: BigInt(courseId) } : {},
    include: {
      user: { select: { id: true, name: true } },
      course: { select: { id: true, title: true } },
      _count: { select: { replies: true } },
    },
    orderBy: [{ isPinned: 'desc' }, { createdAt: 'desc' }],
    take: 50,
  })

  return NextResponse.json(serialize(posts))
}

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  const { title, body, courseId } = await req.json().catch(() => ({}))
  if (!title?.trim() || !body?.trim()) {
    return NextResponse.json({ error: 'Başlık ve içerik zorunludur.' }, { status: 400 })
  }

  const post = await prisma.forumPost.create({
    data: {
      userId: BigInt(session.user.id),
      title: title.trim(),
      body: body.trim(),
      courseId: courseId ? BigInt(courseId) : null,
    },
  })

  return NextResponse.json(serialize(post), { status: 201 })
}
