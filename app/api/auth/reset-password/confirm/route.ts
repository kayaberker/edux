import { prisma } from '@/backend/db'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { createHash } from 'crypto'
import bcrypt from 'bcryptjs'

const schema = z.object({
  token:       z.string().min(64).max(64),
  newPassword: z.string().min(8),
})

export async function POST(req: NextRequest) {
  const parsed = schema.safeParse(await req.json())
  if (!parsed.success) return NextResponse.json({ error: 'Geçersiz istek.' }, { status: 400 })

  const { token, newPassword } = parsed.data
  const tokenHash = createHash('sha256').update(token).digest('hex')

  const record = await prisma.passwordResetToken.findFirst({
    where: { tokenHash, usedAt: null },
    include: { user: true },
  })

  if (!record) return NextResponse.json({ error: 'Geçersiz veya süresi dolmuş bağlantı.' }, { status: 400 })
  if (record.expiresAt < new Date()) return NextResponse.json({ error: 'Bu bağlantının süresi dolmuş. Lütfen tekrar talep edin.' }, { status: 400 })

  const passwordHash = await bcrypt.hash(newPassword, 12)

  await prisma.$transaction([
    prisma.user.update({ where: { id: record.userId }, data: { passwordHash } }),
    prisma.passwordResetToken.update({ where: { id: record.id }, data: { usedAt: new Date() } }),
  ])

  return NextResponse.json({ ok: true })
}
