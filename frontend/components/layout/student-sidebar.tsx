'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from 'next-auth/react'

const navGroups = [
  {
    label: 'Ana Menü',
    items: [
      { href: '/student/dashboard',    label: 'Dashboard',       icon: 'dashboard' },
      { href: '/student/applications', label: 'Başvurularım',    icon: 'description' },
      { href: '/student/payments',     label: 'Ödemelerim',      icon: 'payments' },
      { href: '/student/upload-proof', label: 'Dekont Yükle',    icon: 'upload_file' },
      { href: '/student/certificates', label: 'Sertifikalarım',  icon: 'workspace_premium' },
    ],
  },
  {
    label: 'Topluluk',
    items: [
      { href: '/student/notifications', label: 'Bildirimler',     icon: 'notifications' },
      { href: '/student/forum',         label: 'Forum',           icon: 'forum' },
      { href: '/student/live-sessions', label: 'Canlı Oturumlar', icon: 'live_tv' },
      { href: '/student/leaderboard',   label: 'Liderlik',        icon: 'leaderboard' },
      { href: '/student/badges',        label: 'Rozetler',        icon: 'military_tech' },
      { href: '/student/referral',      label: 'Referans',        icon: 'share' },
    ],
  },
  {
    label: 'Hesap',
    items: [
      { href: '/student/profile', label: 'Profilim', icon: 'person' },
    ],
  },
]

export function StudentSidebar({ userName, unreadNotifications = 0 }: { userName: string; unreadNotifications?: number }) {
  const pathname = usePathname()

  return (
    <aside
      className="w-64 flex-shrink-0 flex flex-col h-screen sticky top-0 z-40"
      style={{ background: '#1a1f31', boxShadow: '64px 0 64px rgba(74,144,226,0.04)' }}
    >
      {/* Brand */}
      <div className="px-8 pt-8 pb-6">
        <h1 className="text-xl font-headline font-bold text-on-surface tracking-tight">EDU-X</h1>
        <p className="font-label text-[10px] text-primary uppercase tracking-widest mt-1">Student Portal</p>
      </div>

      {/* User info */}
      <div className="px-8 pb-6 border-b border-outline-variant/15">
        <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-0.5">Öğrenci</p>
        <p className="text-sm font-semibold text-on-surface truncate">{userName}</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-4 space-y-6">
        {navGroups.map((group) => (
          <div key={group.label}>
            <p className="px-4 mb-2 text-[10px] font-label text-on-surface-variant uppercase tracking-widest">
              {group.label}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const active = pathname === item.href || pathname.startsWith(item.href + '/')
                const isNotif = item.href === '/student/notifications'
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center space-x-3 px-4 py-2.5 rounded-lg transition-all duration-200 group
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
                    <span className="font-label text-xs flex-1">{item.label}</span>
                    {isNotif && unreadNotifications > 0 && (
                      <span className="font-label text-[9px] bg-primary text-on-primary px-1.5 py-0.5 rounded-full leading-none">
                        {unreadNotifications > 99 ? '99+' : unreadNotifications}
                      </span>
                    )}
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 pb-8 pt-4 border-t border-outline-variant/15 space-y-1">
        <button
          onClick={() => signOut({ callbackUrl: '/' })}
          className="flex items-center space-x-3 text-error/70 px-4 py-2.5 w-full hover:text-error transition-colors rounded-lg hover:bg-error/5"
        >
          <span className="material-symbols-outlined text-xl">logout</span>
          <span className="font-label text-[10px] uppercase tracking-widest">Çıkış Yap</span>
        </button>
      </div>
    </aside>
  )
}
