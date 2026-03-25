'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from 'next-auth/react'

const navGroups = [
  {
    label: 'Ana Menü',
    items: [
      { href: '/student/dashboard',     label: 'Dashboard',        icon: '⊞' },
      { href: '/student/applications',  label: 'Başvurularım',     icon: '◎' },
      { href: '/student/payments',      label: 'Ödemelerim',       icon: '◆' },
      { href: '/student/upload-proof',  label: 'Dekont Yükle',     icon: '↑' },
      { href: '/student/certificates',  label: 'Sertifikalarım',   icon: '✦' },
    ],
  },
  {
    label: 'Topluluk',
    items: [
      { href: '/student/notifications', label: 'Bildirimler',      icon: '◉' },
      { href: '/student/forum',         label: 'Forum',            icon: '💬' },
      { href: '/student/live-sessions', label: 'Canlı Oturumlar',  icon: '📡' },
      { href: '/student/leaderboard',   label: 'Liderlik',         icon: '◈' },
      { href: '/student/badges',        label: 'Rozetler',         icon: '🏆' },
      { href: '/student/referral',      label: 'Referans',         icon: '🔗' },
    ],
  },
  {
    label: 'Hesap',
    items: [
      { href: '/student/profile', label: 'Profilim', icon: '○' },
    ],
  },
]

// Flat list for active check
const allNavItems = navGroups.flatMap(g => g.items)

export function StudentSidebar({ userName, unreadNotifications = 0 }: { userName: string; unreadNotifications?: number }) {
  const pathname = usePathname()

  return (
    <aside className="w-56 flex-shrink-0 bg-cyber-bg-2 border-r border-cyber-border flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="h-14 flex items-center px-5 border-b border-cyber-border">
        <span className="font-display font-bold text-cyber-text text-sm tracking-wide">EDU-X</span>
        <span className="text-[9px] font-mono text-cyber-green bg-cyber-green/10 border border-cyber-green/20 px-1.5 py-0.5 rounded-full ml-2 uppercase tracking-widest">
          Portal
        </span>
      </div>

      {/* User info */}
      <div className="px-5 py-3.5 border-b border-cyber-border/50">
        <div className="text-[10px] font-mono text-cyber-muted/60 uppercase tracking-widest mb-0.5">Öğrenci</div>
        <div className="text-sm font-medium text-cyber-text truncate">{userName}</div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 space-y-0.5 px-3">
        {navGroups.map((group) => (
          <div key={group.label}>
            <div className="font-mono text-[9px] uppercase tracking-widest text-cyber-muted/40 px-2 pt-3 pb-1.5">
              {group.label}
            </div>
            {group.items.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + '/')
              const isNotifications = item.href === '/student/notifications'
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] transition-all duration-150
                    ${active
                      ? 'text-cyber-blue bg-cyber-blue/10 font-medium'
                      : 'text-cyber-muted hover:text-cyber-text hover:bg-cyber-card/80'
                    }`}
                >
                  <span className={`text-[11px] w-4 text-center shrink-0 ${active ? 'text-cyber-blue' : 'text-cyber-muted/60'}`}>
                    {item.icon}
                  </span>
                  <span className="flex-1 truncate">{item.label}</span>
                  {isNotifications && unreadNotifications > 0 && (
                    <span className="font-mono text-[9px] bg-cyber-blue text-white px-1.5 py-0.5 rounded-full leading-none shrink-0">
                      {unreadNotifications > 99 ? '99+' : unreadNotifications}
                    </span>
                  )}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      {/* Footer: logout */}
      <div className="p-4 border-t border-cyber-border">
        <button
          onClick={() => signOut({ callbackUrl: '/' })}
          className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] text-cyber-muted hover:text-cyber-red hover:bg-cyber-red/8 transition-all duration-150"
        >
          <span className="text-[11px] w-4 text-center shrink-0">⏏</span>
          Çıkış Yap
        </button>
      </div>
    </aside>
  )
}
