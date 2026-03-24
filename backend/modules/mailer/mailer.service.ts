import nodemailer from 'nodemailer'
import fs from 'fs'
import path from 'path'

// ─── Transporter ─────────────────────────────────────────────────────────────

function getTransporter() {
  const host = process.env.SMTP_HOST
  const port = parseInt(process.env.SMTP_PORT || '465')
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  const secure = (process.env.SMTP_SECURE || 'ssl') === 'ssl'

  if (host && user && pass) {
    return nodemailer.createTransport({ host, port, secure, auth: { user, pass } })
  }
  // Dev fallback: log to file
  return null
}

function logFallback(to: string, subject: string, text: string) {
  const logDir = path.join(process.cwd(), 'storage', 'logs')
  fs.mkdirSync(logDir, { recursive: true })
  const entry = `[${new Date().toISOString()}] TO: ${to} | SUBJECT: ${subject}\n${text}\n---\n`
  fs.appendFileSync(path.join(logDir, 'mail_fallback.log'), entry)
}

async function sendMail(to: string, subject: string, html: string, text: string) {
  const from = `"${process.env.MAIL_FROM_NAME || 'EDU-X Academy'}" <${process.env.MAIL_FROM_EMAIL || 'no-reply@edux.local'}>`
  const transporter = getTransporter()
  if (transporter) {
    try {
      await transporter.sendMail({ from, to, subject, html, text })
      return
    } catch (err) {
      console.error('[Mailer] SMTP error:', err)
    }
  }
  logFallback(to, subject, text)
}

// ─── HTML Base Template ───────────────────────────────────────────────────────

function buildHtml(title: string, bodyHtml: string): string {
  return `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>${title}</title>
</head>
<body style="margin:0;padding:0;background-color:#0a0a0f;font-family:'Courier New',Courier,monospace;color:#e2e8f0;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0a0a0f;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="background:#0f0f1a;border:1px solid #1a2035;border-radius:4px;overflow:hidden;">

          <!-- Header -->
          <tr>
            <td style="background:#0a0a0f;padding:24px 32px;border-bottom:1px solid #1a2035;">
              <span style="font-family:'Courier New',monospace;font-size:20px;font-weight:700;color:#00ff9d;letter-spacing:3px;">EDU-X</span>
              <span style="font-family:'Courier New',monospace;font-size:10px;color:#4a5568;letter-spacing:5px;margin-left:8px;">ACADEMY</span>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:32px;">
              ${bodyHtml}
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#0a0a0f;padding:16px 32px;border-top:1px solid #1a2035;">
              <p style="margin:0;font-size:10px;color:#4a5568;letter-spacing:1px;">
                EDU-X Academy · Bu e-postayı siz talep etmediyseniz görmezden gelebilirsiniz.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

// ─── Email Builders ───────────────────────────────────────────────────────────

export async function sendRegistrationCodeEmail(payload: {
  to: string
  name: string
  code: string
}) {
  const subject = 'EDU-X — Kayıt Doğrulama Kodunuz'

  const html = buildHtml('Kayıt Doğrulama', `
    <p style="margin:0 0 8px;font-size:11px;color:#4a5568;letter-spacing:2px;text-transform:uppercase;">// KAYIT DOĞRULAMA</p>
    <h1 style="margin:0 0 24px;font-size:20px;font-weight:700;color:#e2e8f0;">Merhaba, ${payload.name}</h1>
    <p style="margin:0 0 24px;font-size:13px;color:#a0aec0;line-height:1.7;">
      EDU-X Academy başvurunuzu tamamlamak için aşağıdaki doğrulama kodunu kullanın.
    </p>
    <div style="background:#0a0a0f;border:1px solid #00ff9d33;border-radius:4px;padding:24px;text-align:center;margin-bottom:24px;">
      <span style="font-family:'Courier New',monospace;font-size:36px;font-weight:700;color:#00ff9d;letter-spacing:12px;">${payload.code}</span>
    </div>
    <p style="margin:0;font-size:11px;color:#4a5568;">Bu kod <strong style="color:#a0aec0;">48 saat</strong> geçerlidir.</p>
  `)

  const text = `Merhaba ${payload.name},\n\nKayıt doğrulama kodunuz: ${payload.code}\n\nBu kod 48 saat geçerlidir.\n\nEDU-X Ekibi`
  await sendMail(payload.to, subject, html, text)
}

export async function sendPaymentRequestEmail(payload: {
  to: string
  name: string
  courseTitle: string
  amount: string
  referenceCode: string
}) {
  const subject = `EDU-X — Ödeme Talebi · ${payload.referenceCode}`
  const bankName = process.env.BANK_NAME || 'Halkbank'
  const bankIban = process.env.BANK_IBAN || 'TR00 0000 0000 0000 0000 0000 00'

  const html = buildHtml('Ödeme Talebi', `
    <p style="margin:0 0 8px;font-size:11px;color:#4a5568;letter-spacing:2px;text-transform:uppercase;">// ÖDEME TALİMATLARI</p>
    <h1 style="margin:0 0 24px;font-size:20px;font-weight:700;color:#e2e8f0;">Başvurunuz Onaylandı!</h1>
    <p style="margin:0 0 24px;font-size:13px;color:#a0aec0;line-height:1.7;">
      Merhaba <strong style="color:#e2e8f0;">${payload.name}</strong>,<br/>
      <strong style="color:#00ff9d;">${payload.courseTitle}</strong> başvurunuz onaylandı.
      Aşağıdaki banka bilgileriyle ödemenizi gerçekleştirebilirsiniz.
    </p>

    <table width="100%" cellpadding="0" cellspacing="0" style="background:#0a0a0f;border:1px solid #1a2035;border-radius:4px;margin-bottom:24px;">
      <tr>
        <td style="padding:12px 16px;border-bottom:1px solid #1a2035;">
          <span style="font-size:10px;color:#4a5568;text-transform:uppercase;letter-spacing:1px;">Kurs</span><br/>
          <span style="font-size:13px;color:#00d4ff;">${payload.courseTitle}</span>
        </td>
      </tr>
      <tr>
        <td style="padding:12px 16px;border-bottom:1px solid #1a2035;">
          <span style="font-size:10px;color:#4a5568;text-transform:uppercase;letter-spacing:1px;">Tutar</span><br/>
          <span style="font-size:18px;font-weight:700;color:#00ff9d;">${payload.amount} TRY</span>
        </td>
      </tr>
      <tr>
        <td style="padding:12px 16px;border-bottom:1px solid #1a2035;">
          <span style="font-size:10px;color:#4a5568;text-transform:uppercase;letter-spacing:1px;">Referans Kodu</span><br/>
          <span style="font-size:16px;font-weight:700;color:#e2e8f0;letter-spacing:3px;">${payload.referenceCode}</span>
        </td>
      </tr>
      <tr>
        <td style="padding:12px 16px;border-bottom:1px solid #1a2035;">
          <span style="font-size:10px;color:#4a5568;text-transform:uppercase;letter-spacing:1px;">Banka</span><br/>
          <span style="font-size:13px;color:#a0aec0;">${bankName}</span>
        </td>
      </tr>
      <tr>
        <td style="padding:12px 16px;">
          <span style="font-size:10px;color:#4a5568;text-transform:uppercase;letter-spacing:1px;">IBAN</span><br/>
          <span style="font-size:13px;color:#a0aec0;letter-spacing:1px;">${bankIban}</span>
        </td>
      </tr>
    </table>

    <div style="background:#ff003c11;border:1px solid #ff003c44;border-radius:4px;padding:12px 16px;">
      <p style="margin:0;font-size:12px;color:#ff003c;">
        ⚠ Havale/EFT açıklamasına mutlaka referans kodunu (<strong>${payload.referenceCode}</strong>) yazınız.
      </p>
    </div>
  `)

  const text = `Merhaba ${payload.name},\n\nBaşvurunuz onaylandı.\n\nKurs: ${payload.courseTitle}\nTutar: ${payload.amount} TRY\nReferans Kodu: ${payload.referenceCode}\nBanka: ${bankName}\nIBAN: ${bankIban}\n\nÖNEMLİ: Havale açıklamasına referans kodunu yazınız.\n\nEDU-X Ekibi`
  await sendMail(payload.to, subject, html, text)
}

export async function sendPasswordResetEmail(payload: {
  to: string
  name: string
  resetUrl: string
}) {
  const subject = 'EDU-X — Şifre Sıfırlama'

  const html = buildHtml('Şifre Sıfırlama', `
    <p style="margin:0 0 8px;font-size:11px;color:#4a5568;letter-spacing:2px;text-transform:uppercase;">// ŞİFRE SIFIRLAMA</p>
    <h1 style="margin:0 0 24px;font-size:20px;font-weight:700;color:#e2e8f0;">Merhaba, ${payload.name}</h1>
    <p style="margin:0 0 24px;font-size:13px;color:#a0aec0;line-height:1.7;">
      Şifre sıfırlama talebinde bulundunuz. Aşağıdaki butona tıklayarak yeni şifrenizi belirleyebilirsiniz.
    </p>
    <div style="text-align:center;margin-bottom:24px;">
      <a href="${payload.resetUrl}"
         style="display:inline-block;background:#00ff9d;color:#0a0a0f;font-family:'Courier New',monospace;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;padding:14px 32px;text-decoration:none;border-radius:2px;">
        ŞİFREMİ SIFIRLA →
      </a>
    </div>
    <p style="margin:0 0 8px;font-size:11px;color:#4a5568;">
      Buton çalışmıyorsa aşağıdaki linki tarayıcınıza yapıştırın:
    </p>
    <p style="margin:0 0 24px;font-size:11px;color:#4a5568;word-break:break-all;">
      ${payload.resetUrl}
    </p>
    <p style="margin:0;font-size:11px;color:#4a5568;">
      Bu link <strong style="color:#a0aec0;">24 saat</strong> geçerlidir.
      Bu talebi siz yapmadıysanız bu e-postayı görmezden gelebilirsiniz.
    </p>
  `)

  const text = `Merhaba ${payload.name},\n\nŞifrenizi sıfırlamak için:\n${payload.resetUrl}\n\nBu link 24 saat geçerlidir.\n\nEDU-X Ekibi`
  await sendMail(payload.to, subject, html, text)
}

export async function sendRegistrationCodeSms(payload: { to: string; code: string }) {
  const message = `EDU-X kayıt kodunuz: ${payload.code} (48 saat geçerli)`
  const provider = process.env.SMS_PROVIDER

  if (provider === 'twilio') {
    const { TWILIO_SID: sid, TWILIO_TOKEN: token, TWILIO_FROM: from } = process.env
    if (sid && token && from) {
      const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, {
        method: 'POST',
        headers: {
          Authorization: `Basic ${Buffer.from(`${sid}:${token}`).toString('base64')}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({ To: payload.to, From: from, Body: message }),
      })
      if (res.ok) return
    }
  } else if (provider === 'netgsm') {
    const { NETGSM_USER: user, NETGSM_PASS: pass, NETGSM_HEADER: header = 'EDUX' } = process.env
    if (user && pass) {
      const url = new URL('https://api.netgsm.com.tr/sms/send/get/')
      url.searchParams.set('usercode', user)
      url.searchParams.set('password', pass)
      url.searchParams.set('gsmno', payload.to)
      url.searchParams.set('message', message)
      url.searchParams.set('msgheader', header)
      const res = await fetch(url.toString())
      if (res.ok) return
    }
  }

  logFallback(payload.to, 'SMS', message)
}
