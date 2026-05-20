'use client'

import { useEffect, useRef, useState } from 'react'

type Status = 'idle' | 'generating' | 'ready' | 'unavailable'

export default function HeroVideo() {
  const [status, setStatus] = useState<Status>('idle')
  const [videoUrl, setVideoUrl] = useState<string | null>(null)
  const opNameRef = useRef<string | null>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    async function init() {
      try {
        // Check if cached video already exists
        const cached = await fetch('/api/ai/hero-video').then((r) => r.json())
        if (cached.status === 'ready') {
          setVideoUrl(cached.url)
          setStatus('ready')
          return
        }

        // Start generation
        const res = await fetch('/api/ai/hero-video', { method: 'POST' }).then((r) =>
          r.json()
        )

        if (res.status === 'ready') {
          setVideoUrl(res.url)
          setStatus('ready')
          return
        }

        if (res.status === 'generating' && res.operationName) {
          opNameRef.current = res.operationName
          setStatus('generating')
          startPolling(res.operationName)
        } else {
          setStatus('unavailable')
        }
      } catch {
        setStatus('unavailable')
      }
    }

    init()

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  function startPolling(opName: string) {
    intervalRef.current = setInterval(async () => {
      try {
        const res = await fetch(
          `/api/ai/hero-video?op=${encodeURIComponent(opName)}`
        ).then((r) => r.json())

        if (res.status === 'ready') {
          setVideoUrl(res.url)
          setStatus('ready')
          if (intervalRef.current) clearInterval(intervalRef.current)
        } else if (res.status === 'error') {
          setStatus('unavailable')
          if (intervalRef.current) clearInterval(intervalRef.current)
        }
        // 'generating' → keep polling
      } catch {
        // network error, keep trying
      }
    }, 6000)
  }

  return (
    <div className="mt-20 w-full max-w-6xl rounded-xl overflow-hidden border border-outline-variant/15 glass-card relative aspect-[21/9]">
      {status === 'ready' && videoUrl ? (
        <video
          src={videoUrl}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-surface-container to-secondary/10" />
          <div className="absolute inset-0 flex items-center justify-center gap-16 opacity-20">
            <span className="material-symbols-outlined text-[8rem] text-primary">psychology</span>
            <span className="material-symbols-outlined text-[8rem] text-tertiary">view_in_ar</span>
            <span className="material-symbols-outlined text-[8rem] text-secondary">terminal</span>
          </div>
          {status === 'generating' && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-highest/80 backdrop-blur-sm border border-outline-variant/20">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse-dot" />
              <span className="text-xs text-on-surface-variant font-label tracking-wide">
                AI video oluşturuluyor...
              </span>
            </div>
          )}
        </>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent pointer-events-none" />
    </div>
  )
}
