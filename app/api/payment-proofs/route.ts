import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { ALLOWED_PROOF_EXTENSIONS, MAX_PROOF_SIZE } from '@/backend/modules/security/security.schema'
import { randomBytes } from 'crypto'
import fs from 'fs'
import path from 'path'

export async function GET() {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 403 })
  }

  const proofs = await prisma.paymentProof.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      paymentRequest: {
        include: {
          application: { select: { applicantName: true, applicantEmail: true } },
        },
      },
    },
  })

  return NextResponse.json(proofs)
}

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Giriş gerekli' }, { status: 401 })

  const formData = await req.formData().catch(() => null)
  if (!formData) return NextResponse.json({ error: 'Geçersiz istek' }, { status: 400 })

  const paymentRequestId = BigInt(formData.get('paymentRequestId')?.toString() || '0')
  const note = (formData.get('note')?.toString() || '').slice(0, 1000)
  const file = formData.get('proof') as File | null

  if (!file || !paymentRequestId) {
    return NextResponse.json({ error: 'paymentRequestId ve dosya gerekli' }, { status: 400 })
  }

  // Dosya boyutu
  if (file.size > MAX_PROOF_SIZE) {
    return NextResponse.json({ error: "Dosya 8MB'den büyük olamaz" }, { status: 422 })
  }

  // Uzanti kontrolu
  const originalName = file.name
  const ext = path.extname(originalName).toLowerCase().replace('.', '')
  if (!ALLOWED_PROOF_EXTENSIONS.includes(ext)) {
    return NextResponse.json({ error: 'Sadece jpg, png, pdf kabul edilir' }, { status: 422 })
  }

  // Odeme talebinin kullaniciya ait oldugunu dogrula
  const userId = BigInt(session.user.id)
  const paymentRequest = await prisma.paymentRequest.findFirst({
    where: {
      id: paymentRequestId,
      application: {
        OR: [
          { userId },
          { applicantEmail: session.user.email },
        ],
      },
    },
  })

  if (!paymentRequest) {
    return NextResponse.json({ error: 'Ödeme talebi bulunamadı' }, { status: 404 })
  }

  // Dosyayi kaydet
  const safeFilename = `proof_${paymentRequestId}_${randomBytes(8).toString('hex')}.${ext}`
  const storageDir = path.join(process.cwd(), 'storage', 'proofs')
  fs.mkdirSync(storageDir, { recursive: true })
  const filePath = path.join(storageDir, safeFilename)

  const buffer = Buffer.from(await file.arrayBuffer())
  fs.writeFileSync(filePath, buffer)

  const proof = await prisma.paymentProof.create({
    data: {
      paymentRequestId,
      proofFile: safeFilename,
      originalFilename: originalName,
      note: note || null,
      status: 'PENDING',
    },
  })

  return NextResponse.json({ ok: true, id: proof.id.toString() }, { status: 201 })
}
