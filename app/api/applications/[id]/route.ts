import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { issueRegistrationCode, } from '@/backend/modules/verification/verification.service'
import { sendPaymentRequestEmail, sendRegistrationCodeEmail, sendRegistrationCodeSms } from '@/backend/modules/mailer/mailer.service'
import { awardXP } from '@/backend/lib/xp'
import { randomBytes } from 'crypto'
import { z } from 'zod'

const patchSchema = z.object({
  status: z.enum(['PENDING', 'APPROVED', 'REJECTED']),
  notes: z.string().max(2000).optional(),
})

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 403 })
  }

  const { id } = await params
  const applicationId = BigInt(id)

  const body = await req.json().catch(() => null)
  if (!body) return NextResponse.json({ error: 'Geçersiz istek' }, { status: 400 })

  const parsed = patchSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Geçersiz veri' }, { status: 422 })
  }

  const application = await prisma.application.findUnique({
    where: { id: applicationId },
    include: { course: true },
  })
  if (!application) return NextResponse.json({ error: 'Başvuru bulunamadı' }, { status: 404 })

  await prisma.application.update({
    where: { id: applicationId },
    data: { status: parsed.data.status, notes: parsed.data.notes },
  })

  if (parsed.data.status === 'APPROVED') {
    // Payment request olustur (yoksa)
    const existing = await prisma.paymentRequest.findFirst({
      where: { applicationId },
    })

    if (!existing) {
      const year = new Date().getFullYear()
      const hex = randomBytes(4).toString('hex').toUpperCase()
      const referenceCode = `EDUX-${year}-${hex}`

      await prisma.paymentRequest.create({
        data: {
          applicationId,
          referenceCode,
          amount: application.course.price,
          currency: 'TRY',
          paymentChannel: 'BANK_TRANSFER',
          status: 'SENT',
          sentAt: new Date(),
        },
      })

      // Odeme email gonder
      await sendPaymentRequestEmail({
        to: application.applicantEmail,
        name: application.applicantName,
        courseTitle: application.course.title,
        amount: application.course.price.toString(),
        referenceCode,
      })
    }

    // Kayit kodu olustur ve gonder
    const code = await issueRegistrationCode(applicationId, application.applicantEmail, 'EMAIL')

    await sendRegistrationCodeEmail({
      to: application.applicantEmail,
      name: application.applicantName,
      code,
    })

    // SMS de gonder (varsa)
    if (application.applicantPhone) {
      await sendRegistrationCodeSms({ to: application.applicantPhone, code })
    }

    // Referral XP ödülü: bu başvuruya bağlı referral varsa +100 XP ver
    const referral = await prisma.referral.findFirst({
      where: { applicationId, xpAwarded: false },
    })
    if (referral) {
      await awardXP(referral.referrerId, 100)
      await prisma.referral.update({ where: { id: referral.id }, data: { xpAwarded: true } })
    }
  }

  return NextResponse.json({ ok: true })
}
