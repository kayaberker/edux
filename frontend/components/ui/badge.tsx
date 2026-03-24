type BadgeVariant = 'green' | 'blue' | 'yellow' | 'pink' | 'red' | 'muted'

const STATUS_MAP: Record<string, BadgeVariant> = {
  ACTIVE: 'green', APPROVED: 'green', VERIFIED: 'green', PAID: 'green',
  PENDING: 'yellow', SENT: 'blue',
  PAUSED: 'yellow', EXPIRED: 'yellow',
  REVOKED: 'red', REJECTED: 'red', CANCELLED: 'red',
  ADMIN: 'pink', INSTRUCTOR: 'blue', STUDENT: 'muted',
  VR: 'pink', AI: 'blue', CODE: 'green',
}

const LABELS: Record<string, string> = {
  ACTIVE: 'Aktif', APPROVED: 'Onaylandı', VERIFIED: 'Doğrulandı', PAID: 'Ödendi',
  PENDING: 'Beklemede', SENT: 'Gönderildi',
  PAUSED: 'Duraklatıldı', EXPIRED: 'Süresi Doldu',
  REVOKED: 'İptal', REJECTED: 'Reddedildi', CANCELLED: 'İptal Edildi',
  ADMIN: 'Admin', INSTRUCTOR: 'Eğitmen', STUDENT: 'Öğrenci',
  VR: 'VR', AI: 'AI', CODE: 'CODE',
}

export function Badge({ status, label }: { status: string; label?: string }) {
  const variant = STATUS_MAP[status] ?? 'muted'
  const displayLabel = label ?? LABELS[status] ?? status
  return (
    <span className={`cyber-badge cyber-badge-${variant}`}>
      {displayLabel}
    </span>
  )
}
