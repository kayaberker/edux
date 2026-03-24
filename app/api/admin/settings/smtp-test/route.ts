import { auth } from '@/backend/auth'
import { NextResponse } from 'next/server'
import { getSettings } from '@/backend/modules/settings/settings.service'
import nodemailer from 'nodemailer'

export async function POST() {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })
  }

  const smtp = await getSettings('smtp')

  if (!smtp.host || !smtp.user) {
    return NextResponse.json({ error: 'SMTP ayarları eksik. Önce kaydedin.' }, { status: 400 })
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtp.host,
      port: parseInt(smtp.port ?? '465'),
      secure: smtp.secure !== 'false',
      auth: { user: smtp.user, pass: smtp.pass ?? '' },
    })

    await transporter.sendMail({
      from: `${smtp.from_name ?? 'EDU-X'} <${smtp.from_email ?? smtp.user}>`,
      to: session.user.email ?? smtp.user,
      subject: 'EDU-X SMTP Test',
      text: 'Bu bir test e-postasıdır. SMTP ayarlarınız çalışıyor.',
    })

    return NextResponse.json({
      ok: true,
      message: 'Test e-postası gönderildi: ' + (session.user.email ?? smtp.user),
    })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Bilinmeyen hata'
    return NextResponse.json({ error: 'SMTP hatası: ' + msg }, { status: 500 })
  }
}
