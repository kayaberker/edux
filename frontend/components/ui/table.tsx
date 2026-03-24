import { HTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from 'react'

// Import Badge from the new badge.tsx once created
const STATUS_MAP: Record<string, string> = {
  ACTIVE: 'green', APPROVED: 'green', VERIFIED: 'green', PAID: 'green',
  PENDING: 'yellow', SENT: 'blue',
  PAUSED: 'yellow', EXPIRED: 'yellow',
  REVOKED: 'red', REJECTED: 'red', CANCELLED: 'red',
  ADMIN: 'pink', INSTRUCTOR: 'blue', STUDENT: 'muted',
  VR: 'pink', AI: 'blue', CODE: 'green',
}

export function Table({ children, className = '' }: HTMLAttributes<HTMLTableElement>) {
  return (
    <div className="overflow-x-auto">
      <table className={`cyber-table w-full ${className}`}>{children}</table>
    </div>
  )
}

export function Th({ children, className = '', ...props }: ThHTMLAttributes<HTMLTableCellElement>) {
  return <th className={className} {...props}>{children}</th>
}

export function Td({ children, className = '', ...props }: TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={className} {...props}>{children}</td>
}

export function StatusBadge({ status }: { status: string }) {
  const variant = STATUS_MAP[status] ?? 'muted'
  return (
    <span className={`cyber-badge cyber-badge-${variant}`}>
      {status}
    </span>
  )
}
