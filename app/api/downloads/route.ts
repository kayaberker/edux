import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/backend/auth'
import { canAccessCourse } from '@/backend/modules/ai/ai.service'
import fs from 'fs'
import path from 'path'
import { lookup as mimeLookup } from 'mime-types'

export async function GET(req: NextRequest) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Giriş gerekli' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const courseIdStr = searchParams.get('course_id')
  const fileName = searchParams.get('file')

  if (!courseIdStr || !fileName) {
    return NextResponse.json({ error: 'course_id ve file gerekli' }, { status: 400 })
  }

  const courseId = BigInt(courseIdStr)
  const userId = BigInt(session.user.id)

  const hasAccess = await canAccessCourse(userId, courseId)
  if (!hasAccess) return NextResponse.json({ error: 'Erişim izni yok' }, { status: 403 })

  // Path traversal koruması
  const safeName = path.basename(fileName)
  const uploadsBase = path.resolve(process.cwd(), 'uploads', `course_${courseId}`)
  const filePath = path.resolve(uploadsBase, safeName)

  if (!filePath.startsWith(uploadsBase)) {
    return NextResponse.json({ error: 'Geçersiz dosya yolu' }, { status: 400 })
  }

  if (!fs.existsSync(filePath)) {
    return NextResponse.json({ error: 'Dosya bulunamadı' }, { status: 404 })
  }

  const buffer = fs.readFileSync(filePath)
  const mimeType = (mimeLookup(safeName) as string) || 'application/octet-stream'

  return new NextResponse(buffer, {
    headers: {
      'Content-Type': mimeType,
      'Content-Disposition': `attachment; filename="${encodeURIComponent(safeName)}"`,
    },
  })
}
