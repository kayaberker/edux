'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navGroups = [
  {
    label: 'Genel',
    items: [
      { href: '/admin/dashboard',        label: 'Dashboard',        icon: '⊞' },
      { href: '/admin/users',            label: 'Kullanıcılar',     icon: '○' },
      { href: '/admin/reports',          label: 'Raporlar',         icon: '▦' },
    ],
  },
  {
    label: 'İçerik',
    items: [
      { href: '/admin/courses',          label: 'Kurslar',          icon: '◉' },
      { href: '/admin/lessons',          label: 'Dersler',          icon: '▷' },
      { href: '/admin/announcements',    label: 'Duyurular',        icon: '◈' },
      { href: '/admin/live-sessions',    label: 'Canlı Oturumlar',  icon: '📡' },
      { href: '/admin/forum',            label: 'Forum',            icon: '💬' },
    ],
  },
  {
    label: 'Öğrenciler',
    items: [
      { href: '/admin/applications',     label: 'Başvurular',       icon: '◎' },
      { href: '/admin/enrollments',      label: 'Kayıtlar',         icon: '◈' },
      { href: '/admin/payment-proofs',   label: 'Dekontlar',        icon: '◆' },
      { href: '/admin/payment-requests', label: 'Ödeme Talepleri',  icon: '◇' },
      { href: '/admin/certificates',     label: 'Sertifikalar',     icon: '✦' },
      { href: '/admin/referrals',        label: 'Referanslar',      icon: '🔗' },
    ],
  },
  {
    label: 'Sistem',
    items: [
      { href: '/admin/settings', label: 'Ayarlar', icon: '⚙' },
    ],
  },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-56 flex-shrink-0 bg-cyber-bg-2 border-r border-cyber-border flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="h-14 flex items-center px-5 border-b border-cyber-border">
        <span className="font-display font-bold text-cyber-text text-sm tracking-wide">EDU-X</span>
        <span className="text-[9px] font-mono text-cyber-yellow bg-cyber-yellow/10 border border-cyber-yellow/25 px-1.5 py-0.5 rounded-full ml-2 uppercase tracking-widest">
          Admin
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 space-y-0.5 px-3">
        {navGroups.map((group) => (
          <div key={group.label}>
            <div className="font-mono text-[9px] uppercase tracking-widest text-cyber-muted/40 px-2 pt-3 pb-1.5">
              {group.label}
            </div>
            {group.items.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== '/admin/dashboard' && pathname.startsWith(item.href + '/'))
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] transition-all duration-150
                    ${active
                      ? 'text-cyber-yellow bg-cyber-yellow/10 font-medium'
                      : 'text-cyber-muted hover:text-cyber-text hover:bg-cyber-card/80'
                    }`}
                >
                  <span className={`text-[11px] w-4 text-center shrink-0 ${active ? 'text-cyber-yellow' : 'text-cyber-muted/60'}`}>
                    {item.icon}
                  </span>
                  <span className="truncate">{item.label}</span>
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-cyber-border">
        <div className="font-mono text-[9px] text-cyber-muted/30 uppercase tracking-widest">
          EDU-X v1.0.0
        </div>
      </div>
    </aside>
  )
}
