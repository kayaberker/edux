import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'

function toCsv(rows: Record<string, unknown>[]): string {
  if (rows.length === 0) return ''
  const headers = Object.keys(rows[0])
  const escape = (v: unknown) => {
    const s = v == null ? '' : String(v).replace(/"/g, '""')
    return s.includes(',') || s.includes('"') || s.includes('\n') ? `"${s}"` : s
  }
  const lines = [
    headers.join(','),
    ...rows.map((r) => headers.map((h) => escape(r[h])).join(',')),
  ]
  return lines.join('\r\n')
}

export async function GET(req: NextRequest) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })
  }

  const { searchParams } = new URL(req.url)
  const type = searchParams.get('type')

  let csv = ''
  let filename = 'export.csv'

  if (type === 'applications') {
    const data = await prisma.application.findMany({
      orderBy: { createdAt: 'desc' },
      include: { course: { select: { title: true } } },
    })
    csv = toCsv(data.map((a) => ({
      id: a.id.toString(),
      ad_soyad: a.applicantName,
      eposta: a.applicantEmail,
      telefon: a.applicantPhone ?? '',
      kurs: a.course.title,
      durum: a.status,
      deneyim: a.experienceLevel ?? '',
      butce: a.budgetRange ?? '',
      hedef: (a.goalText ?? '').replace(/\r?\n/g, ' '),
      tarih: new Date(a.createdAt).toLocaleDateString('tr-TR'),
    })))
    filename = `basvurular_${Date.now()}.csv`

  } else if (type === 'payments') {
    const data = await prisma.paymentRequest.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        application: { select: { applicantName: true, applicantEmail: true } },
      },
    })
    csv = toCsv(data.map((p) => ({
      id: p.id.toString(),
      referans_kodu: p.referenceCode,
      ad_soyad: p.application.applicantName,
      eposta: p.application.applicantEmail,
      tutar: p.amount.toString(),
      para_birimi: p.currency,
      kanal: p.paymentChannel,
      durum: p.status,
      tarih: new Date(p.createdAt).toLocaleDateString('tr-TR'),
    })))
    filename = `odemeler_${Date.now()}.csv`

  } else if (type === 'users') {
    const data = await prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true, name: true, email: true, phone: true,
        role: true, isEmailVerified: true, xp: true, createdAt: true, lastLoginAt: true,
      },
    })
    csv = toCsv(data.map((u) => ({
      id: u.id.toString(),
      ad_soyad: u.name,
      eposta: u.email,
      telefon: u.phone ?? '',
      rol: u.role,
      email_dogrulandi: u.isEmailVerified ? 'Evet' : 'Hayır',
      xp: u.xp,
      kayit_tarihi: new Date(u.createdAt).toLocaleDateString('tr-TR'),
      son_giris: u.lastLoginAt ? new Date(u.lastLoginAt).toLocaleDateString('tr-TR') : '',
    })))
    filename = `kullanicilar_${Date.now()}.csv`

  } else {
    return NextResponse.json({ error: 'Geçersiz type. applications | payments | users' }, { status: 400 })
  }

  return new NextResponse(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${filename}"`,
    },
  })
}
