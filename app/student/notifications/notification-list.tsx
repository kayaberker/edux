'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface Notification {
  id: string
  type: string
  title: string
  message: string | null
  link: string | null
  isRead: boolean
  createdAt: string
}

export function NotificationList({ notifications }: { notifications: Notification[] }) {
  const router = useRouter()
  const [reading, setReading] = useState<string | null>(null)

  async function markRead(id: string) {
    if (reading) return
    setReading(id)
    await fetch(`/api/student/notifications/${id}/read`, { method: 'PATCH' })
    setReading(null)
    router.refresh()
  }

  if (notifications.length === 0) {
    return (
      <div className="cyber-card p-8 text-center">
        <p className="font-mono text-xs text-cyber-muted">Bildirim yok.</p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {notifications.map((n) => (
        <div
          key={n.id}
          className={`cyber-card p-4 transition-colors ${n.isRead ? 'opacity-60' : 'border-cyber-green/20'}`}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className={`font-mono text-xs font-bold mb-1 ${n.isRead ? 'text-cyber-muted' : 'text-cyber-text'}`}>
                {n.title}
              </div>
              {n.message && (
                <p className="font-mono text-[10px] text-cyber-muted leading-relaxed">{n.message}</p>
              )}
              <div className="font-mono text-[9px] text-cyber-muted/50 mt-2">
                {new Date(n.createdAt).toLocaleString('tr-TR')}
              </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              {n.link && (
                <a href={n.link}
                   className="font-mono text-[10px] text-cyber-blue hover:text-cyber-green uppercase tracking-widest transition-colors">
                  Git →
                </a>
              )}
              {!n.isRead && (
                <button
                  onClick={() => markRead(n.id)}
                  disabled={reading === n.id}
                  className="font-mono text-[10px] text-cyber-muted hover:text-cyber-green uppercase tracking-widest transition-colors"
                >
                  Okundu
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
