'use client'
import { useActionState, useState } from 'react'
import { saveSmtpSettings } from '../actions'
import { Input } from '@/frontend/components/ui/input'
import { Button } from '@/frontend/components/ui/button'
import { Card } from '@/frontend/components/ui/card'

export function SmtpForm({ settings }: { settings: Record<string, string> }) {
  const [state, formAction] = useActionState(saveSmtpSettings, null)
  const [testing, setTesting] = useState(false)
  const [testMsg, setTestMsg] = useState('')

  async function sendTest() {
    setTesting(true)
    setTestMsg('')
    const res = await fetch('/api/admin/settings/smtp-test', { method: 'POST' })
    const d = await res.json()
    setTesting(false)
    setTestMsg(res.ok ? d.message : (d.error ?? 'Hata'))
  }

  return (
    <Card>
      <form action={formAction} className="space-y-4">
        {state?.ok && (
          <div className="font-mono text-xs text-cyber-green border border-cyber-green/30 bg-cyber-green/5 rounded-cyber px-3 py-2">
            Ayarlar kaydedildi.
          </div>
        )}
        <Input label="SMTP Host" name="host" defaultValue={settings.host ?? ''} placeholder="smtp.gmail.com" />
        <Input label="Port" name="port" type="number" defaultValue={settings.port ?? '465'} />
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            name="secure"
            value="true"
            defaultChecked={settings.secure !== 'false'}
            className="accent-cyber-green"
            id="smtp_secure"
          />
          <label htmlFor="smtp_secure" className="font-mono text-xs text-cyber-muted">
            SSL/TLS
          </label>
        </div>
        <Input label="Kullanıcı Adı" name="user" defaultValue={settings.user ?? ''} />
        <Input label="Şifre" name="pass" type="password" placeholder="Değiştirmek için girin" />
        <Input label="Gönderen Adı" name="from_name" defaultValue={settings.from_name ?? 'EDU-X'} />
        <Input label="Gönderen E-posta" name="from_email" type="email" defaultValue={settings.from_email ?? ''} />
        <div className="flex gap-3">
          <Button type="submit">KAYDET</Button>
          <Button type="button" variant="secondary" onClick={sendTest} disabled={testing}>
            {testing ? 'GÖNDERİLİYOR...' : 'TEST E-POSTASI'}
          </Button>
        </div>
        {testMsg && (
          <div className="font-mono text-xs text-cyber-blue border border-cyber-blue/30 bg-cyber-blue/5 rounded-cyber px-3 py-2">
            {testMsg}
          </div>
        )}
      </form>
    </Card>
  )
}
