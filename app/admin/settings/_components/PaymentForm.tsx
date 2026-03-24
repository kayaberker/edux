'use client'
import { useActionState } from 'react'
import { savePaymentSettings } from '../actions'
import { Input } from '@/frontend/components/ui/input'
import { Button } from '@/frontend/components/ui/button'
import { Card } from '@/frontend/components/ui/card'

export function PaymentForm({ settings }: { settings: Record<string, string> }) {
  const [state, formAction] = useActionState(savePaymentSettings, null)
  return (
    <Card>
      <form action={formAction} className="space-y-4">
        {state?.ok && (
          <div className="font-mono text-xs text-cyber-green border border-cyber-green/30 bg-cyber-green/5 rounded-cyber px-3 py-2">
            Ayarlar kaydedildi.
          </div>
        )}
        <Input label="Banka Adı" name="bank_name" defaultValue={settings.bank_name ?? 'Halkbank'} />
        <Input label="IBAN" name="bank_iban" defaultValue={settings.bank_iban ?? ''} placeholder="TR00 0000 0000 0000 0000 0000 00" />
        <Input label="Hesap Sahibi" name="bank_account_name" defaultValue={settings.bank_account_name ?? ''} />
        <Input label="Para Birimi" name="currency" defaultValue={settings.currency ?? 'TRY'} />
        <Input label="Ödeme Vadesi (gün)" name="due_days" type="number" defaultValue={settings.due_days ?? '7'} />
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            name="halkpay_enabled"
            value="1"
            defaultChecked={settings.halkpay_enabled === '1'}
            className="accent-cyber-green"
            id="halkpay_enabled"
          />
          <label htmlFor="halkpay_enabled" className="font-mono text-xs text-cyber-muted">
            HalkPay Aktif
          </label>
        </div>
        <Button type="submit">KAYDET</Button>
      </form>
    </Card>
  )
}
