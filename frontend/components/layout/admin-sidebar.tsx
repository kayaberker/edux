'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navGroups = [
  {
    label: 'Ana Menü',
    items: [
      { href: '/admin/dashboard', label: 'Dashboard', icon: 'dashboard' },
      { href: '/admin/reports',   label: 'Raporlar',  icon: 'analytics' },
    ],
  },
  {
    label: 'Yönetim',
    items: [
      { href: '/admin/courses',       label: 'Kurslar',         icon: 'auto_stories' },
      { href: '/admin/lessons',       label: 'Dersler',         icon: 'school' },
      { href: '/admin/announcements', label: 'Duyurular',       icon: 'campaign' },
      { href: '/admin/live-sessions', label: 'Canlı Oturumlar', icon: 'live_tv' },
      { href: '/admin/forum',         label: 'Forum',           icon: 'forum' },
    ],
  },
  {
    label: 'Öğrenciler',
    items: [
      { href: '/admin/applications',     label: 'Başvurular',      icon: 'description' },
      { href: '/admin/enrollments',      label: 'Kayıtlar',        icon: 'how_to_reg' },
      { href: '/admin/payment-proofs',   label: 'Dekontlar',       icon: 'receipt_long' },
      { href: '/admin/payment-requests', label: 'Ödeme Talepleri', icon: 'payments' },
      { href: '/admin/certificates',     label: 'Sertifikalar',    icon: 'workspace_premium' },
      { href: '/admin/users',            label: 'Kullanıcılar',    icon: 'group' },
      { href: '/admin/referrals',        label: 'Referanslar',     icon: 'share' },
    ],
  },
  {
    label: 'Yapılandırma',
    items: [
      { href: '/admin/settings', label: 'Ayarlar', icon: 'settings' },
    ],
  },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside
      className="w-64 flex-shrink-0 flex flex-col h-screen sticky top-0 z-40"
      style={{ background: '#1a1f31', boxShadow: '64px 0 64px rgba(74,144,226,0.04)' }}
    >
      {/* Brand */}
      <div className="px-8 pt-8 pb-8">
        <h1 className="text-xl font-headline font-bold text-on-surface tracking-tight">EDU-X Admin</h1>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-4 space-y-6 pb-4">
        {navGroups.map((group) => (
          <div key={group.label}>
            <p className="px-4 mb-2 text-[10px] font-label text-on-surface-variant uppercase tracking-widest">
              {group.label}
            </p>
            <div className="space-y-0.5">
              {navGroups.flatMap(g => g.items).filter(i => i.href === pathname || (i.href !== '/admin/dashboard' && pathname.startsWith(i.href + '/')))
                .length > 0 ? null : null}
              {group.items.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== '/admin/dashboard' && pathname.startsWith(item.href + '/'))
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center space-x-3 px-4 py-2.5 rounded-lg transition-all duration-200
                      ${active
                        ? 'bg-primary/10 text-primary border-l-2 border-primary'
                        : 'text-on-surface/50 hover:bg-surface-container-high hover:text-on-surface border-l-2 border-transparent'
                      }`}
                  >
                    <span
                      className="material-symbols-outlined text-xl shrink-0"
                      style={active ? { fontVariationSettings: "'FILL' 1, 'wght' 300, 'GRAD' 0, 'opsz' 24" } : undefined}
                    >
                      {item.icon}
                    </span>
                    <span className="font-label text-xs">{item.label}</span>
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-6 pb-8 border-t border-outline-variant/15 pt-6">
        <div className="font-label text-[9px] text-on-surface-variant/30 uppercase tracking-widest">
          EDU-X v2.0.0
        </div>
      </div>
    </aside>
  )
}
