'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from 'next-auth/react'

const navItems = [
  { href: '/student/dashboard',      label: 'Dashboard',       icon: '◈' },
  { href: '/student/applications',   label: 'Başvurularım',    icon: '◎' },
  { href: '/student/payments',       label: 'Ödemelerim',      icon: '◆' },
  { href: '/student/upload-proof',   label: 'Dekont Yükle',    icon: '◇' },
  { href: '/student/certificates',   label: 'Sertifikalarım',  icon: '✦' },
  { href: '/student/notifications',  label: 'Bildirimler',     icon: '◉' },
  { href: '/student/profile',        label: 'Profilim',        icon: '○' },
  { href: '/student/forum',          label: 'Forum',           icon: '💬' },
  { href: '/student/live-sessions',  label: 'Canlı Oturumlar', icon: '📡' },
  { href: '/student/badges',         label: 'Rozetler',        icon: '🏆' },
  { href: '/student/leaderboard',    label: 'Liderlik',        icon: '📊' },
  { href: '/student/referral',       label: 'Referans',        icon: '🔗' },
]

export function StudentSidebar({ userName, unreadNotifications = 0 }: { userName: string; unreadNotifications?: number }) {
  const pathname = usePathname()

  return (
    <aside className="w-52 flex-shrink-0 bg-cyber-bg-2 border-r border-cyber-border flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="h-14 flex items-center px-4 border-b border-cyber-border">
        <span className="font-mono font-bold text-cyber-green text-sm tracking-widest">EDU-X</span>
        <span className="font-mono text-cyber-muted text-[10px] ml-1 tracking-wider">PORTAL</span>
      </div>

      {/* User info */}
      <div className="px-4 py-3 border-b border-cyber-border/50">
        <div className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest mb-0.5">Öğrenci</div>
        <div className="font-mono text-xs text-cyber-text truncate">{userName}</div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3">
        {navItems.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + '/')
          const isNotifications = item.href === '/student/notifications'
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-2.5 text-xs font-mono transition-colors
                ${active
                  ? 'text-cyber-green bg-cyber-green/5 border-l-2 border-cyber-green'
                  : 'text-cyber-muted hover:text-cyber-text hover:bg-cyber-card border-l-2 border-transparent'
                }`}
            >
              <span className="text-[10px]">{item.icon}</span>
              <span className="flex-1">{item.label}</span>
              {isNotifications && unreadNotifications > 0 && (
                <span className="font-mono text-[9px] bg-cyber-green text-cyber-bg px-1.5 py-0.5 rounded-full leading-none">
                  {unreadNotifications > 99 ? '99+' : unreadNotifications}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* Footer: logout */}
      <div className="p-4 border-t border-cyber-border">
        <button
          onClick={() => signOut({ callbackUrl: '/' })}
          className="font-mono text-[10px] text-cyber-muted hover:text-cyber-red uppercase tracking-widest transition-colors w-full text-left"
        >
          Çıkış Yap
        </button>
      </div>
    </aside>
  )
}
