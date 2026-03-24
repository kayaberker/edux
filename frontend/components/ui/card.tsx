import { HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  glow?: boolean
}

export function Card({ className = '', glow = false, children, ...props }: CardProps) {
  return (
    <div
      className={`cyber-card ${glow ? 'hover:shadow-cyber-sm' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
