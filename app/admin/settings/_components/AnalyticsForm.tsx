'use client'
import { useActionState } from 'react'
import { saveAnalyticsSettings } from '../actions'
import { Input } from '@/frontend/components/ui/input'
import { Button } from '@/frontend/components/ui/button'
import { Card } from '@/frontend/components/ui/card'

export function AnalyticsForm({ settings }: { settings: Record<string, string> }) {
  const [state, formAction] = useActionState(saveAnalyticsSettings, null)
  return (
    <Card>
      <form action={formAction} className="space-y-4">
        {state?.ok && (
          <div className="font-mono text-xs text-cyber-green border border-cyber-green/30 bg-cyber-green/5 rounded-cyber px-3 py-2">
            Ayarlar kaydedildi.
          </div>
        )}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              name="ga4_enabled"
              value="1"
              defaultChecked={settings.ga4_enabled === '1'}
              className="accent-cyber-green"
              id="ga4_enabled"
            />
            <label htmlFor="ga4_enabled" className="font-mono text-xs text-cyber-muted">
              Google Analytics 4
            </label>
          </div>
          <Input label="GA4 Measurement ID" name="ga4_id" defaultValue={settings.ga4_id ?? ''} placeholder="G-XXXXXXXXXX" />
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              name="meta_pixel_enabled"
              value="1"
              defaultChecked={settings.meta_pixel_enabled === '1'}
              className="accent-cyber-green"
              id="meta_pixel_enabled"
            />
            <label htmlFor="meta_pixel_enabled" className="font-mono text-xs text-cyber-muted">
              Meta Pixel
            </label>
          </div>
          <Input label="Meta Pixel ID" name="meta_pixel_id" defaultValue={settings.meta_pixel_id ?? ''} />
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              name="hotjar_enabled"
              value="1"
              defaultChecked={settings.hotjar_enabled === '1'}
              className="accent-cyber-green"
              id="hotjar_enabled"
            />
            <label htmlFor="hotjar_enabled" className="font-mono text-xs text-cyber-muted">
              Hotjar
            </label>
          </div>
          <Input label="Hotjar Site ID" name="hotjar_id" defaultValue={settings.hotjar_id ?? ''} />
        </div>
        <Button type="submit">KAYDET</Button>
      </form>
    </Card>
  )
}
