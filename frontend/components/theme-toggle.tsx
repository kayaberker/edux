'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  if (!mounted) {
    return (
      <div className="w-8 h-6 border border-cyber-border rounded-cyber animate-pulse bg-cyber-card" />
    )
  }

  const isDark = theme === 'dark' || theme === 'system'

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="font-mono text-[10px] text-cyber-muted hover:text-cyber-green border border-cyber-border hover:border-cyber-green/40 px-2 py-1 rounded-cyber transition-all uppercase tracking-widest select-none"
      title={isDark ? 'Açık temaya geç' : 'Koyu temaya geç'}
      aria-label={isDark ? 'Açık temaya geç' : 'Koyu temaya geç'}
    >
      {isDark ? '☀' : '◗'}
    </button>
  )
}
