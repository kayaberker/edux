'use client'

import { useState } from 'react'

export default function ReferralCodeCopy({ code, url }: { code: string; url: string }) {
  const [copied, setCopied] = useState(false)

  function copy() {
    navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      onClick={copy}
      className="font-mono text-[10px] border border-cyber-green/40 text-cyber-green hover:bg-cyber-green/10 px-3 py-1.5 rounded transition-colors"
    >
      {copied ? '✓ Kopyalandı' : 'Linki Kopyala'}
    </button>
  )
}
