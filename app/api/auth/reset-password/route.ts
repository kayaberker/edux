import { prisma } from '@/backend/db'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { randomBytes, createHash } from 'crypto'
import nodemailer from 'nodemailer'

const schema = z.object({ email: z.string().email() })

function hashToken(token: string): string {
  return createHash('sha256').update(token).digest('hex')
}

async function sendResetEmail(to: string, name: string, token: string, origin: string) {
  const resetUrl = `${origin}/reset-password/confirm?token=${token}`
  const from = `${process.env.MAIL_FROM_NAME || 'EDU-X'} <${process.env.MAIL_FROM_EMAIL || 'no-reply@edux.local'}>`
  const subject = 'EDU-X Şifre Sıfırlama'
  const text = `Merhaba ${name},\n\nAşağıdaki linke tıklayarak şifrenizi sıfırlayabilirsiniz:\n${resetUrl}\n\nBu link 24 saat geçerlidir.\nLinki siz talep etmediyseniz bu e-postayı görmezden gelin.\n\nEDU-X Ekibi`

  const host = process.env.SMTP_HOST
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  const port = parseInt(process.env.SMTP_PORT || '465')
  const secure = (process.env.SMTP_SECURE || 'ssl') === 'ssl'

  try {
    const transporter = host && user && pass
      ? nodemailer.createTransport({ host, port, secure, auth: { user, pass } })
      : nodemailer.createTransport({ sendmail: true })
    await transporter.sendMail({ from, to, subject, text })
  } catch {
    // Log fallback
    const fs = await import('fs')
    const path = await import('path')
    const logDir = path.join(process.cwd(), 'storage', 'logs')
    fs.mkdirSync(logDir, { recursive: true })
    fs.appendFileSync(path.join(logDir, 'mail_fallback.log'),
      `[${new Date().toISOString()}] RESET LINK: ${resetUrl}\n`)
  }
}

export async function POST(req: NextRequest) {
  const parsed = schema.safeParse(await req.json())
  if (!parsed.success) return NextResponse.json({ ok: true }) // Always 200

  const { email } = parsed.data
  const user = await prisma.user.findUnique({ where: { email } })

  if (user) {
    const token = randomBytes(32).toString('hex')
    const tokenHash = hashToken(token)
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours

    await prisma.passwordResetToken.create({
      data: { userId: user.id, tokenHash, expiresAt },
    })

    const origin = req.headers.get('origin') || 'http://localhost:3000'
    await sendResetEmail(email, user.name, token, origin)
  }

  return NextResponse.json({ ok: true })
}
