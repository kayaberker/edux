'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { href: '/admin/dashboard',        label: 'Dashboard',        icon: '◈' },
  { href: '/admin/courses',          label: 'Kurslar',          icon: '◉' },
  { href: '/admin/lessons',          label: 'Dersler',          icon: '▷' },
  { href: '/admin/applications',     label: 'Başvurular',       icon: '◎' },
  { href: '/admin/payment-proofs',   label: 'Dekontlar',        icon: '◆' },
  { href: '/admin/payment-requests', label: 'Ödeme Talepleri',  icon: '◇' },
  { href: '/admin/enrollments',      label: 'Kayıtlar',         icon: '◈' },
  { href: '/admin/users',            label: 'Kullanıcılar',     icon: '○' },
  { href: '/admin/certificates',     label: 'Sertifikalar',     icon: '✦' },
  { href: '/admin/announcements',    label: 'Duyurular',        icon: '◈' },
  { href: '/admin/forum',            label: 'Forum',            icon: '💬' },
  { href: '/admin/live-sessions',    label: 'Canlı Oturumlar',  icon: '📡' },
  { href: '/admin/reports',          label: 'Raporlar',         icon: '▦' },
  { href: '/admin/referrals',        label: 'Referanslar',      icon: '🔗' },
  { href: '/admin/settings',         label: 'Ayarlar',          icon: '⚙' },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-56 flex-shrink-0 bg-cyber-bg-2 border-r border-cyber-border flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="h-14 flex items-center px-4 border-b border-cyber-border">
        <span className="font-mono font-bold text-cyber-green text-sm tracking-widest">EDU-X</span>
        <span className="font-mono text-cyber-muted text-[10px] ml-1.5 tracking-wider">ADMIN</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-2">
        {navItems.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== '/admin/dashboard' && pathname.startsWith(item.href + '/'))
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-2.5 text-xs font-mono transition-colors border-l-2
                ${active
                  ? 'text-cyber-green bg-cyber-green/5 border-cyber-green'
                  : 'text-cyber-muted hover:text-cyber-text hover:bg-cyber-card border-transparent'
                }`}
            >
              <span className="text-[11px] w-4 text-center">{item.icon}</span>
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-cyber-border">
        <div className="font-mono text-[9px] text-cyber-muted/40 uppercase tracking-widest">
          EDU-X v1.0.0
        </div>
      </div>
    </aside>
  )
}
