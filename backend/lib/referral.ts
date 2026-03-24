import { prisma } from '@/backend/db'
import { randomBytes } from 'crypto'

function generateCode(): string {
  return 'EDX-' + randomBytes(3).toString('hex').toUpperCase()
}

export async function getOrCreateReferralCode(userId: bigint): Promise<string> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { referralCode: true },
  })
  if (user?.referralCode) return user.referralCode

  // Generate unique code
  let code: string
  let attempts = 0
  do {
    code = generateCode()
    attempts++
    if (attempts > 10) throw new Error('Could not generate unique referral code')
  } while (await prisma.user.findUnique({ where: { referralCode: code } }))

  await prisma.user.update({ where: { id: userId }, data: { referralCode: code } })
  return code
}
