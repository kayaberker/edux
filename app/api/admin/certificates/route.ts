import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { serialize } from '@/backend/lib/bigint'
import { randomBytes } from 'crypto'

const createSchema = z.object({
  userId:   z.number().int().positive(),
  courseId: z.number().int().positive(),
})

export async function GET() {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  const certs = await prisma.certificate.findMany({
    orderBy: { issuedAt: 'desc' },
    include: {
      user:   { select: { name: true, email: true } },
      course: { select: { title: true } },
    },
  })
  return NextResponse.json(serialize(certs))
}

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  const parsed = createSchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })

  const { userId, courseId } = parsed.data
  const verificationCode = randomBytes(16).toString('hex')

  try {
    const cert = await prisma.certificate.create({
      data: {
        userId:   BigInt(userId),
        courseId: BigInt(courseId),
        verificationCode,
      },
    })
    return NextResponse.json(serialize(cert), { status: 201 })
  } catch (e: unknown) {
    if (e && typeof e === 'object' && 'code' in e && (e as { code: string }).code === 'P2002') {
      return NextResponse.json({ error: 'Bu öğrenci bu kurs için zaten sertifikaya sahip.' }, { status: 409 })
    }
    throw e
  }
}
