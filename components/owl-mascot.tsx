'use client'

import Image from 'next/image'
import { useRef, useEffect, useState } from 'react'

export function OwlMascot({ size = 420 }: { size?: number }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 })

  useEffect(() => {
    function onMouseMove(e: MouseEvent) {
      const el = containerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      // Eyes are roughly at 22% from top, centered horizontally
      const eyeCenterX = rect.left + rect.width  * 0.50
      const eyeCenterY = rect.top  + rect.height * 0.22

      const dx = e.clientX - eyeCenterX
      const dy = e.clientY - eyeCenterY
      const dist = Math.sqrt(dx * dx + dy * dy) || 1

      // Max 9px shift, falls off past 320px distance
      const maxShift = 9
      const factor = (Math.min(dist, 320) / 320) * maxShift

      setEyeOffset({
        x: (dx / dist) * factor,
        y: (dy / dist) * factor,
      })
    }

    window.addEventListener('mousemove', onMouseMove)
    return () => window.removeEventListener('mousemove', onMouseMove)
  }, [])

  const containerW = size
  const containerH = Math.round(size * 1.22)

  // Eye base positions (% → px for precise offset)
  const leftEyeTop  = containerH * 0.18 + eyeOffset.y
  const leftEyeLeft = containerW * 0.34 + eyeOffset.x
  const rightEyeTop  = containerH * 0.18 + eyeOffset.y
  const rightEyeLeft = containerW * 0.55 + eyeOffset.x
  const eyeW = containerW * 0.12
  const eyeH = containerH * 0.08

  return (
    <div
      ref={containerRef}
      style={{ position: 'relative', width: containerW, height: containerH, display: 'inline-block', overflow: 'hidden' }}
    >
      {/* Ambient halo — static glow */}
      <div aria-hidden="true" style={{
        position: 'absolute',
        top: '20%', left: '15%', right: '15%', bottom: '10%',
        borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(255,160,30,0.12) 0%, transparent 70%)',
        pointerEvents: 'none', zIndex: 0,
      }} />

      {/* Static wrapper */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <Image
          src="/owl-mascot.png"
          alt="EDU-X AI Mentor"
          fill
          style={{
            objectFit: 'cover',
            objectPosition: '50% 38%',
            filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.7))',
          }}
          priority
        />

        {/* Vignette */}
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0,
          background: [
            'linear-gradient(to bottom, #0e1224 0%,   transparent 10%, transparent 68%, #0e1224 100%)',
            'linear-gradient(to right,  #0e1224 0%,   transparent 8%,  transparent 85%, #0e1224 100%)',
            'linear-gradient(to left,   #0e1224 0%,   transparent 5%,  transparent 88%, #0e1224 100%)',
            'radial-gradient(ellipse 52% 60% at 52% 50%, transparent 55%, rgba(14,18,36,0.6) 80%, #0e1224 100%)',
          ].join(', '),
          pointerEvents: 'none', zIndex: 2,
        }} />

        {/* Scanline shimmer */}
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 3 }}>
          <div style={{
            position: 'absolute', left: 0, right: 0, height: '28%',
            background: 'linear-gradient(180deg, transparent, rgba(255,255,255,0.05) 50%, transparent)',
            animation: 'owl-scanline 7s ease-in-out infinite',
            animationDelay: '2s',
          }} />
        </div>
      </div>

      {/* Left eye — follows mouse, blinks */}
      <div aria-hidden="true" style={{
        position: 'absolute',
        top: leftEyeTop, left: leftEyeLeft,
        width: eyeW, height: eyeH,
        borderRadius: '50%',
        background: 'rgba(255,150,20,0.75)',
        filter: 'blur(6px)',
        animation: 'owl-blink 5.2s ease-in-out infinite',
        transition: 'top 0.12s ease-out, left 0.12s ease-out',
        pointerEvents: 'none', zIndex: 4,
      }} />

      {/* Right eye — follows mouse, blinks with slight offset */}
      <div aria-hidden="true" style={{
        position: 'absolute',
        top: rightEyeTop, left: rightEyeLeft,
        width: eyeW, height: eyeH,
        borderRadius: '50%',
        background: 'rgba(255,150,20,0.75)',
        filter: 'blur(6px)',
        animation: 'owl-blink 5.2s ease-in-out infinite',
        animationDelay: '0.08s',
        transition: 'top 0.12s ease-out, left 0.12s ease-out',
        pointerEvents: 'none', zIndex: 4,
      }} />

      {/* Chest EDU-X badge — breathing */}
      <div aria-hidden="true" style={{
        position: 'absolute',
        top: '43%', left: '41%',
        width: '18%', height: '11%',
        borderRadius: '50%',
        background: 'rgba(164,201,255,0.3)',
        filter: 'blur(10px)',
        animation: 'owl-breathe 4s ease-in-out infinite',
        pointerEvents: 'none', zIndex: 4,
      }} />
    </div>
  )
}
