import { prisma } from '@/backend/db'
import bcrypt from 'bcryptjs'
import { randomInt } from 'crypto'

export function generateNumericCode(digits = 6): string {
  const max = Math.pow(10, digits)
  return randomInt(0, max).toString().padStart(digits, '0')
}

export async function issueRegistrationCode(
  applicationId: bigint,
  email: string,
  channel: 'EMAIL' | 'SMS' = 'EMAIL'
): Promise<string> {
  const code = generateNumericCode(6)
  const codeHash = await bcrypt.hash(code, 10)

  const expiresAt = new Date()
  expiresAt.setDate(expiresAt.getDate() + 2) // 2 gunluk gecerlilik

  // Onceki kodlari gecersiz kilmak icin (used_at guncelle)
  await prisma.registrationVerificationCode.updateMany({
    where: { email, usedAt: null },
    data: { usedAt: new Date() },
  })

  await prisma.registrationVerificationCode.create({
    data: {
      applicationId,
      email,
      channel,
      codeHash,
      expiresAt,
    },
  })

  return code
}

export async function consumeRegistrationCode(
  email: string,
  code: string
): Promise<boolean> {
  const record = await prisma.registrationVerificationCode.findFirst({
    where: {
      email,
      usedAt: null,
      expiresAt: { gt: new Date() },
    },
    orderBy: { createdAt: 'desc' },
  })

  if (!record) return false

  const valid = await bcrypt.compare(code, record.codeHash)
  if (!valid) return false

  await prisma.registrationVerificationCode.update({
    where: { id: record.id },
    data: { usedAt: new Date() },
  })

  return true
}
