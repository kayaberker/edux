import { prisma } from '@/backend/db'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { randomBytes, createHash } from 'crypto'
import { sendPasswordResetEmail } from '@/backend/modules/mailer/mailer.service'
import { checkRateLimit, getClientIp } from '@/backend/modules/security/rate-limit'

const schema = z.object({ email: z.string().email() })

function hashToken(token: string): string {
  return createHash('sha256').update(token).digest('hex')
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req)
  const rl = checkRateLimit(ip, 'reset-password', { windowMs: 15 * 60 * 1000, max: 3 })
  if (!rl.ok) {
    return NextResponse.json(
      { error: 'Çok fazla deneme. 15 dakika sonra tekrar deneyin.' },
      { status: 429, headers: { 'Retry-After': String(Math.ceil((rl.resetAt - Date.now()) / 1000)) } }
    )
  }

  const parsed = schema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return NextResponse.json({ ok: true })

  const { email } = parsed.data
  const user = await prisma.user.findUnique({ where: { email } })

  if (user) {
    const token = randomBytes(32).toString('hex')
    const tokenHash = hashToken(token)
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000)

    await prisma.passwordResetToken.create({
      data: { userId: user.id, tokenHash, expiresAt },
    })

    const origin = req.headers.get('origin') || process.env.NEXTAUTH_URL || 'http://localhost:3000'
    const resetUrl = `${origin}/reset-password/confirm?token=${token}`

    await sendPasswordResetEmail({ to: email, name: user.name, resetUrl })
  }

  return NextResponse.json({ ok: true })
}
