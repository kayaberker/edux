'use client'
import { useEffect } from 'react'

interface ModalProps {
  open: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
}

export function Modal({ open, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-cyber-card border border-cyber-border rounded-cyber w-full max-w-lg mx-4 p-6 animate-fade-in">
        {title && (
          <div className="cyber-section-title mb-6">{title}</div>
        )}
        {children}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-cyber-muted hover:text-cyber-text text-xs font-mono transition-colors"
        >
          [ESC]
        </button>
      </div>
    </div>
  )
}
