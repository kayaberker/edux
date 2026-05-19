import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { NextResponse } from 'next/server'
import { serialize, bigIntId } from '@/backend/lib/bigint'
import { randomBytes } from 'crypto'
import { sendPaymentRequestEmail } from '@/backend/modules/mailer/mailer.service'

export async function GET() {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })
  }

  const paymentRequests = await prisma.paymentRequest.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      application: {
        select: {
          applicantName: true,
          applicantEmail: true,
          course: { select: { title: true } },
        },
      },
    },
  })

  return NextResponse.json(serialize(paymentRequests))
}

export async function POST(req: Request) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })
  }

  const body = await req.json().catch(() => null)
  const { applicationId, amount, paymentChannel = 'BANK_TRANSFER', dueDate } = body ?? {}

  const referenceCode = 'EDX-' + randomBytes(4).toString('hex').toUpperCase()

  const application = await prisma.application.findUnique({
    where: { id: bigIntId(applicationId) },
    include: { course: { select: { title: true } } },
  })

  if (!application) {
    return NextResponse.json({ error: 'Başvuru bulunamadı' }, { status: 404 })
  }

  const paymentRequest = await prisma.paymentRequest.create({
    data: {
      applicationId: bigIntId(applicationId),
      referenceCode,
      amount,
      paymentChannel,
      status: 'SENT',
      sentAt: new Date(),
      ...(dueDate ? { dueDate: new Date(dueDate) } : {}),
    },
  })

  try {
    await sendPaymentRequestEmail({
      to: application.applicantEmail,
      name: application.applicantName,
      courseTitle: application.course.title,
      amount: Number(amount).toLocaleString('tr-TR') + ' TRY',
      referenceCode,
    })
  } catch (err) {
    console.error('Payment request email error:', err)
  }

  return NextResponse.json(serialize(paymentRequest), { status: 201 })
}
