import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/backend/db'
import { consumeRegistrationCode } from '@/backend/modules/verification/verification.service'
import { sanitizeText, sanitizeEmail } from '@/backend/modules/security/security.schema'
import { checkRateLimit, getClientIp } from '@/backend/modules/security/rate-limit'
import bcrypt from 'bcryptjs'
import { z } from 'zod'

const registerSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email(),
  password: z.string().min(8).max(128),
  code: z.string().length(6),
})

export async function POST(req: NextRequest) {
  const ip = getClientIp(req)
  const rl = checkRateLimit(ip, 'register', { windowMs: 15 * 60 * 1000, max: 5 })
  if (!rl.ok) {
    return NextResponse.json(
      { error: 'Çok fazla deneme. 15 dakika sonra tekrar deneyin.' },
      { status: 429, headers: { 'Retry-After': String(Math.ceil((rl.resetAt - Date.now()) / 1000)) } }
    )
  }

  const body = await req.json().catch(() => null)
  if (!body) return NextResponse.json({ error: 'Geçersiz istek' }, { status: 400 })

  const parsed = registerSchema.safeParse({
    name: sanitizeText(body.name, 120),
    email: sanitizeEmail(body.email),
    password: body.password,
    code: body.code?.toString().trim(),
  })

  if (!parsed.success) {
    return NextResponse.json({ error: 'Geçersiz veri', details: parsed.error.flatten() }, { status: 422 })
  }

  const { name, email, password, code } = parsed.data

  // E-posta daha once kayitli mi?
  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) {
    return NextResponse.json({ error: 'Bu e-posta zaten kayıtlı.' }, { status: 409 })
  }

  // Dogrulama kodunu kontrol et
  const valid = await consumeRegistrationCode(email, code)
  if (!valid) {
    return NextResponse.json({ error: 'Geçersiz veya süresi dolmuş doğrulama kodu.' }, { status: 422 })
  }

  const passwordHash = await bcrypt.hash(password, 12)

  await prisma.user.create({
    data: { name, email, passwordHash, role: 'STUDENT' },
  })

  return NextResponse.json({ ok: true }, { status: 201 })
}
