'use client'
import { useActionState } from 'react'
import { saveSeoSettings } from '../actions'
import { Input, Textarea } from '@/frontend/components/ui/input'
import { Button } from '@/frontend/components/ui/button'
import { Card } from '@/frontend/components/ui/card'

export function SeoForm({ settings }: { settings: Record<string, string> }) {
  const [state, formAction] = useActionState(saveSeoSettings, null)
  return (
    <Card>
      <form action={formAction} className="space-y-4">
        {state?.ok && (
          <div className="font-mono text-xs text-cyber-green border border-cyber-green/30 bg-cyber-green/5 rounded-cyber px-3 py-2">
            Ayarlar kaydedildi.
          </div>
        )}
        <Input label="Meta Başlık" name="meta_title" defaultValue={settings.meta_title ?? 'EDU-X'} />
        <Textarea label="Meta Açıklama" name="meta_description" defaultValue={settings.meta_description ?? ''} rows={3} />
        <Input label="OG Görsel URL" name="og_image_url" defaultValue={settings.og_image_url ?? ''} />
        <Textarea label="robots.txt" name="robots_txt" defaultValue={settings.robots_txt ?? 'User-agent: *\nAllow: /'} rows={4} />
        <Button type="submit">KAYDET</Button>
      </form>
    </Card>
  )
}
