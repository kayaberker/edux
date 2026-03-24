import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { z } from 'zod'
import { awardXP, XP_VALUES } from '@/backend/lib/xp'

const decisionSchema = z.object({
  decision: z.enum(['APPROVED', 'REJECTED']),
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
  const body = await req.json().catch(() => null)
  if (!body) return NextResponse.json({ error: 'Geçersiz istek' }, { status: 400 })

  const parsed = decisionSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: 'Geçersiz karar' }, { status: 422 })

  const proofId = BigInt(id)
  const adminId = BigInt(session.user.id)

  const proof = await prisma.paymentProof.findUnique({
    where: { id: proofId },
    include: {
      paymentRequest: {
        include: {
          application: true,
        },
      },
    },
  })

  if (!proof) return NextResponse.json({ error: 'Dekont bulunamadı' }, { status: 404 })

  // Transaction ile guncelle
  await prisma.$transaction(async (tx) => {
    await tx.paymentProof.update({
      where: { id: proofId },
      data: {
        status: parsed.data.decision,
        reviewedBy: adminId,
        reviewedAt: new Date(),
      },
    })

    if (parsed.data.decision === 'APPROVED') {
      // Odeme talebini odendi olarak isaretle
      await tx.paymentRequest.update({
        where: { id: proof.paymentRequestId },
        data: { status: 'PAID' },
      })

      const application = proof.paymentRequest.application

      // Kullanici bul veya olustur
      let user = await tx.user.findUnique({
        where: { email: application.applicantEmail },
      })

      if (!user && application.userId) {
        user = await tx.user.findUnique({ where: { id: application.userId } })
      }

      if (user) {
        // Kayit olustur (yoksa)
        const existingEnrollment = await tx.courseEnrollment.findUnique({
          where: { userId_courseId: { userId: user.id, courseId: application.courseId } },
          select: { id: true },
        })
        await tx.courseEnrollment.upsert({
          where: {
            userId_courseId: { userId: user.id, courseId: application.courseId },
          },
          update: { accessStatus: 'ACTIVE' },
          create: {
            userId: user.id,
            courseId: application.courseId,
            sourceApplicationId: application.id,
            accessStatus: 'ACTIVE',
          },
        })
        // Award XP only for new enrollments
        if (!existingEnrollment) {
          await awardXP(user.id, XP_VALUES.COURSE_ENROLLED)
        }
      }
    } else {
      // Reddedildiyse odeme talebini tekrar "sent" yap
      await tx.paymentRequest.update({
        where: { id: proof.paymentRequestId },
        data: { status: 'SENT' },
      })
    }
  })

  return NextResponse.json({ ok: true })
}
