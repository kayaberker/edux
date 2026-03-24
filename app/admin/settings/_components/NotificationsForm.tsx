'use client'
import { useActionState } from 'react'
import { saveNotificationSettings } from '../actions'
import { Select } from '@/frontend/components/ui/input'
import { Button } from '@/frontend/components/ui/button'
import { Card } from '@/frontend/components/ui/card'

export function NotificationsForm({ settings }: { settings: Record<string, string> }) {
  const [state, formAction] = useActionState(saveNotificationSettings, null)
  return (
    <Card>
      <form action={formAction} className="space-y-4">
        {state?.ok && (
          <div className="font-mono text-xs text-cyber-green border border-cyber-green/30 bg-cyber-green/5 rounded-cyber px-3 py-2">
            Ayarlar kaydedildi.
          </div>
        )}
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            name="smtp_notifications_enabled"
            value="1"
            defaultChecked={settings.smtp_notifications_enabled !== '0'}
            className="accent-cyber-green"
            id="smtp_notif"
          />
          <label htmlFor="smtp_notif" className="font-mono text-xs text-cyber-muted">
            E-posta Bildirimleri
          </label>
        </div>
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            name="sms_notifications_enabled"
            value="1"
            defaultChecked={settings.sms_notifications_enabled === '1'}
            className="accent-cyber-green"
            id="sms_notif"
          />
          <label htmlFor="sms_notif" className="font-mono text-xs text-cyber-muted">
            SMS Bildirimleri
          </label>
        </div>
        <Select label="SMS Sağlayıcı" name="sms_provider" defaultValue={settings.sms_provider ?? 'twilio'}>
          <option value="twilio">Twilio</option>
          <option value="netgsm">NetGSM</option>
          <option value="none">Devre Dışı</option>
        </Select>
        <Button type="submit">KAYDET</Button>
      </form>
    </Card>
  )
}
