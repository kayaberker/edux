'use client'
import { useActionState } from 'react'
import { saveSiteSettings } from '../actions'
import { Input } from '@/frontend/components/ui/input'
import { Button } from '@/frontend/components/ui/button'
import { Card } from '@/frontend/components/ui/card'

export function SiteForm({ settings }: { settings: Record<string, string> }) {
  const [state, formAction] = useActionState(saveSiteSettings, null)
  return (
    <Card>
      <form action={formAction} className="space-y-4">
        {state?.ok && (
          <div className="font-mono text-xs text-cyber-green border border-cyber-green/30 bg-cyber-green/5 rounded-cyber px-3 py-2">
            Ayarlar kaydedildi.
          </div>
        )}
        <Input label="Site Adı" name="site_name" defaultValue={settings.site_name ?? ''} />
        <Input label="Site URL" name="site_url" defaultValue={settings.site_url ?? ''} placeholder="https://edux.com" />
        <Input label="Destek E-postası" name="support_email" type="email" defaultValue={settings.support_email ?? ''} />
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            name="maintenance_mode"
            value="1"
            defaultChecked={settings.maintenance_mode === '1'}
            className="accent-cyber-green"
            id="maintenance_mode"
          />
          <label htmlFor="maintenance_mode" className="font-mono text-xs text-cyber-muted">
            Bakım Modu
          </label>
        </div>
        <Button type="submit">KAYDET</Button>
      </form>
    </Card>
  )
}
