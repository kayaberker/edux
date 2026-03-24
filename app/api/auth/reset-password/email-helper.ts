import nodemailer from 'nodemailer'

export async function sendResetPasswordEmail(to: string, name: string, resetUrl: string) {
  const host = process.env.SMTP_HOST
  const port = parseInt(process.env.SMTP_PORT || '465')
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  const secure = (process.env.SMTP_SECURE || 'ssl') === 'ssl'
  const from = `${process.env.MAIL_FROM_NAME || 'EDU-X'} <${process.env.MAIL_FROM_EMAIL || 'no-reply@edux.local'}>`

  const subject = 'EDU-X Şifre Sıfırlama'
  const text = `Merhaba ${name},\n\nŞifrenizi sıfırlamak için aşağıdaki linke tıklayın:\n${resetUrl}\n\nBu link 24 saat geçerlidir.\n\nEğer bu talebi siz yapmadıysanız, bu e-postayı görmezden gelin.\n\nEDU-X Ekibi`

  if (host && user && pass) {
    const transporter = nodemailer.createTransport({ host, port, secure, auth: { user, pass } })
    await transporter.sendMail({ from, to, subject, text })
  } else {
    // Fallback: log to file
    const fs = await import('fs')
    const path = await import('path')
    const logDir = path.join(process.cwd(), 'storage', 'logs')
    fs.mkdirSync(logDir, { recursive: true })
    const entry = `[${new Date().toISOString()}] TO: ${to} | SUBJECT: ${subject}\n${text}\n---\n`
    fs.appendFileSync(path.join(logDir, 'mail_fallback.log'), entry)
  }
}
