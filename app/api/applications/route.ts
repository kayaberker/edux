import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { sanitizeText, sanitizeEmail, sanitizePhone, validateBudgetRange } from '@/backend/modules/security/security.schema'
import { z } from 'zod'

const applySchema = z.object({
  applicantName: z.string().min(2).max(120),
  applicantEmail: z.string().email(),
  applicantPhone: z.string().optional(),
  courseId: z.coerce.bigint().positive(),
  experienceLevel: z.string().max(80).optional(),
  budgetRange: z.string().optional(),
  goalText: z.string().max(4000).optional(),
  referralCode: z.string().max(20).optional(),
})

export async function GET() {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 403 })
  }

  const applications = await prisma.application.findMany({
    orderBy: { createdAt: 'desc' },
    include: { course: { select: { title: true } } },
  })

  return NextResponse.json(applications)
}

export async function POST(req: NextRequest) {
  const session = await auth()
  const body = await req.json().catch(() => null)
  if (!body) return NextResponse.json({ error: 'Geçersiz istek' }, { status: 400 })

  const parsed = applySchema.safeParse({
    applicantName: sanitizeText(body.applicantName, 120),
    applicantEmail: sanitizeEmail(body.applicantEmail),
    applicantPhone: sanitizePhone(body.applicantPhone),
    courseId: body.courseId,
    experienceLevel: sanitizeText(body.experienceLevel, 80),
    budgetRange: validateBudgetRange(body.budgetRange),
    goalText: sanitizeText(body.goalText, 4000),
    referralCode: typeof body.referralCode === 'string' ? body.referralCode.trim() : undefined,
  })

  if (!parsed.success) {
    return NextResponse.json({ error: 'Geçersiz veri', details: parsed.error.flatten() }, { status: 422 })
  }

  const course = await prisma.course.findUnique({ where: { id: parsed.data.courseId } })
  if (!course) return NextResponse.json({ error: 'Kurs bulunamadı' }, { status: 404 })

  const application = await prisma.application.create({
    data: {
      userId: session ? BigInt(session.user.id) : null,
      applicantName: parsed.data.applicantName,
      applicantEmail: parsed.data.applicantEmail,
      applicantPhone: parsed.data.applicantPhone || null,
      courseId: parsed.data.courseId,
      experienceLevel: parsed.data.experienceLevel || null,
      budgetRange: parsed.data.budgetRange || null,
      goalText: parsed.data.goalText || null,
    },
  })

  // Referral kodu varsa kaydı oluştur
  if (parsed.data.referralCode) {
    const referrer = await prisma.user.findUnique({ where: { referralCode: parsed.data.referralCode } })
    if (referrer) {
      await prisma.referral.create({
        data: {
          referrerId: referrer.id,
          referredEmail: parsed.data.applicantEmail,
          applicationId: application.id,
        },
      })
    }
  }

  return NextResponse.json({ ok: true, id: application.id.toString() }, { status: 201 })
}
