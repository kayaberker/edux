import { prisma } from '@/backend/db'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { randomBytes, createHash } from 'crypto'
import { sendResetPasswordEmail } from './email-helper'

const schema = z.object({ email: z.string().email() })

export async function POST(req: NextRequest) {
  const parsed = schema.safeParse(await req.json())
  if (!parsed.success) return NextResponse.json({ ok: true }) // silent

  const { email } = parsed.data
  const user = await prisma.user.findUnique({ where: { email } })

  // Always return ok (email enumeration protection)
  if (!user) return NextResponse.json({ ok: true })

  const token = randomBytes(32).toString('hex')
  const tokenHash = createHash('sha256').update(token).digest('hex')
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours

  await prisma.passwordResetToken.create({
    data: { userId: user.id, tokenHash, expiresAt },
  })

  // Send email with reset link
  const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/reset-password/confirm?token=${token}`
  try {
    await sendResetPasswordEmail(user.email, user.name, resetUrl)
  } catch (err) {
    console.error('Reset password email error:', err)
  }

  return NextResponse.json({ ok: true })
}
