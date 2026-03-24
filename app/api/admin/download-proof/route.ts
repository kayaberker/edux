import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import fs from 'fs'
import path from 'path'
import { lookup as mimeLookup } from 'mime-types'

export async function GET(req: NextRequest) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 403 })
  }

  const { searchParams } = new URL(req.url)
  const idStr = searchParams.get('id')
  if (!idStr) return NextResponse.json({ error: 'id gerekli' }, { status: 400 })

  const proof = await prisma.paymentProof.findUnique({
    where: { id: BigInt(idStr) },
    select: { proofFile: true, originalFilename: true },
  })

  if (!proof) return NextResponse.json({ error: 'Dekont bulunamadı' }, { status: 404 })

  const safeName = path.basename(proof.proofFile)
  const proofsBase = path.resolve(process.cwd(), 'storage', 'proofs')
  const filePath = path.resolve(proofsBase, safeName)

  if (!filePath.startsWith(proofsBase) || !fs.existsSync(filePath)) {
    return NextResponse.json({ error: 'Dosya bulunamadı' }, { status: 404 })
  }

  const buffer = fs.readFileSync(filePath)
  const downloadName = proof.originalFilename
    ? path.basename(proof.originalFilename)
    : safeName
  const mimeType = (mimeLookup(safeName) as string) || 'application/octet-stream'

  return new NextResponse(buffer, {
    headers: {
      'Content-Type': mimeType,
      'Content-Disposition': `attachment; filename="${encodeURIComponent(downloadName)}"`,
    },
  })
}
