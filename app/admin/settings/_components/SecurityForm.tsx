'use client'
import { useActionState } from 'react'
import { saveSecuritySettings } from '../actions'
import { Input } from '@/frontend/components/ui/input'
import { Button } from '@/frontend/components/ui/button'
import { Card } from '@/frontend/components/ui/card'

export function SecurityForm({ settings }: { settings: Record<string, string> }) {
  const [state, formAction] = useActionState(saveSecuritySettings, null)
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
            name="rate_limit_enabled"
            value="1"
            defaultChecked={settings.rate_limit_enabled !== '0'}
            className="accent-cyber-green"
            id="rate_limit_enabled"
          />
          <label htmlFor="rate_limit_enabled" className="font-mono text-xs text-cyber-muted">
            Rate Limiting Aktif
          </label>
        </div>
        <Input label="Oturum Zaman Aşımı (dakika)" name="session_timeout_min" type="number" defaultValue={settings.session_timeout_min ?? '60'} />
        <Input label="Maks. Dosya Yükleme (MB)" name="max_upload_mb" type="number" defaultValue={settings.max_upload_mb ?? '10'} />
        <Button type="submit">KAYDET</Button>
      </form>
    </Card>
  )
}
