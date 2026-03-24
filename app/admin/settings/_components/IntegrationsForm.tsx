'use client'
import { useActionState } from 'react'
import { saveIntegrationsSettings } from '../actions'
import { Input, Select } from '@/frontend/components/ui/input'
import { Button } from '@/frontend/components/ui/button'
import { Card } from '@/frontend/components/ui/card'

export function IntegrationsForm({ settings }: { settings: Record<string, string> }) {
  const [state, formAction] = useActionState(saveIntegrationsSettings, null)
  return (
    <Card>
      <form action={formAction} className="space-y-4">
        {state?.ok && (
          <div className="font-mono text-xs text-cyber-green border border-cyber-green/30 bg-cyber-green/5 rounded-cyber px-3 py-2">
            Ayarlar kaydedildi.
          </div>
        )}
        <Input label="OpenAI API Key" name="openai_api_key" type="password" placeholder="Değiştirmek için girin" />
        <Select label="OpenAI Model" name="openai_model" defaultValue={settings.openai_model ?? 'gpt-4o'}>
          <option value="gpt-4o">GPT-4o</option>
          <option value="gpt-4o-mini">GPT-4o Mini</option>
          <option value="gpt-4-turbo">GPT-4 Turbo</option>
        </Select>
        <Input label="Vimeo Access Token" name="vimeo_token" type="password" placeholder="Değiştirmek için girin" />
        <Input label="Webhook URL" name="webhook_url" defaultValue={settings.webhook_url ?? ''} placeholder="https://..." />
        <Input label="Webhook Secret" name="webhook_secret" type="password" placeholder="Değiştirmek için girin" />
        <Button type="submit">KAYDET</Button>
      </form>
    </Card>
  )
}
