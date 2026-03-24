import { prisma } from '@/backend/db'

export const XP_VALUES = {
  LESSON_COMPLETE:    10,
  COURSE_ENROLLED:    50,
  CERTIFICATE_EARNED: 200,
}

const BADGE_DEFS = [
  { xpRequired: 10,   name: 'İlk Adım',    icon: '🚀', description: 'İlk dersi tamamladın.' },
  { xpRequired: 100,  name: 'Azimli',      icon: '⚡', description: '100 XP kazandın.' },
  { xpRequired: 300,  name: 'Kararlı',     icon: '🔥', description: '300 XP kazandın.' },
  { xpRequired: 500,  name: 'Uzman Aday',  icon: '💎', description: '500 XP kazandın.' },
  { xpRequired: 1000, name: 'EDU-X Elite', icon: '👑', description: '1000 XP kazandın.' },
]

export async function awardXP(userId: bigint, amount: number): Promise<void> {
  const user = await prisma.user.update({
    where: { id: userId },
    data: { xp: { increment: amount } },
    select: { xp: true },
  })

  // Auto-award badges whose threshold is now met
  for (const def of BADGE_DEFS) {
    if (user.xp >= def.xpRequired) {
      // Find or create the badge definition
      let badge = await prisma.badge.findFirst({ where: { xpRequired: def.xpRequired } })
      if (!badge) {
        badge = await prisma.badge.create({ data: def })
      }
      // Award to user if not already earned
      await prisma.userBadge.upsert({
        where: { userId_badgeId: { userId, badgeId: badge.id } },
        update: {},
        create: { userId, badgeId: badge.id },
      })
    }
  }
}
