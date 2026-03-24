import { getSettings } from '@/backend/modules/settings/settings.service'
import { SiteForm } from './_components/SiteForm'
import { SmtpForm } from './_components/SmtpForm'
import { PaymentForm } from './_components/PaymentForm'
import { SeoForm } from './_components/SeoForm'
import { AnalyticsForm } from './_components/AnalyticsForm'
import { SecurityForm } from './_components/SecurityForm'
import { NotificationsForm } from './_components/NotificationsForm'
import { IntegrationsForm } from './_components/IntegrationsForm'
import Link from 'next/link'

const tabs = [
  { key: 'site',          label: 'Genel' },
  { key: 'smtp',          label: 'SMTP' },
  { key: 'payment',       label: 'Ödeme' },
  { key: 'seo',           label: 'SEO' },
  { key: 'analytics',     label: 'Analytics' },
  { key: 'security',      label: 'Güvenlik' },
  { key: 'notifications', label: 'Bildirimler' },
  { key: 'integrations',  label: 'Entegrasyonlar' },
] as const

type Tab = typeof tabs[number]['key']

export default async function AdminSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>
}) {
  const { tab: rawTab = 'site' } = await searchParams
  const validTabs = tabs.map(t => t.key)
  const activeTab = (validTabs.includes(rawTab as Tab) ? rawTab : 'site') as Tab

  const settings = await getSettings(activeTab)

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">// SİSTEM AYARLARI</div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">Ayarlar</h1>
      </div>

      {/* Tab navigation */}
      <div className="flex flex-wrap gap-1 border-b border-cyber-border pb-0">
        {tabs.map(t => (
          <Link
            key={t.key}
            href={`/admin/settings?tab=${t.key}`}
            className={`font-mono text-[10px] uppercase tracking-widest px-3 py-2 border-b-2 transition-colors
              ${activeTab === t.key
                ? 'text-cyber-green border-cyber-green'
                : 'text-cyber-muted border-transparent hover:text-cyber-text hover:border-cyber-border'
              }`}
          >
            {t.label}
          </Link>
        ))}
      </div>

      {/* Form */}
      <div className="max-w-2xl">
        {activeTab === 'site'          && <SiteForm          settings={settings} />}
        {activeTab === 'smtp'          && <SmtpForm          settings={settings} />}
        {activeTab === 'payment'       && <PaymentForm       settings={settings} />}
        {activeTab === 'seo'           && <SeoForm           settings={settings} />}
        {activeTab === 'analytics'     && <AnalyticsForm     settings={settings} />}
        {activeTab === 'security'      && <SecurityForm      settings={settings} />}
        {activeTab === 'notifications' && <NotificationsForm settings={settings} />}
        {activeTab === 'integrations'  && <IntegrationsForm  settings={settings} />}
      </div>
    </div>
  )
}
