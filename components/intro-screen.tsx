'use client'

import { useEffect, useRef, useState } from 'react'

const LINES = [
  { text: 'SINIRLARINI ZORLA',   accent: false },
  { text: 'TEKNOLOJİYİ FETHET', accent: false },
  { text: 'KARİYERİNİ DÖNÜŞTÜR', accent: false },
  { text: 'EDU-X ACADEMY',       accent: true  },
]

export default function IntroScreen() {
  const [show, setShow]     = useState(false)
  const [phase, setPhase]   = useState(-1)
  const [fading, setFading] = useState(false)
  const dismissed           = useRef(false)

  function dismiss() {
    if (dismissed.current) return
    dismissed.current = true
    setFading(true)
    try { sessionStorage.setItem('edux_intro_shown', '1') } catch { /* */ }
    setTimeout(() => setShow(false), 700)
  }

  useEffect(() => {
    try { if (sessionStorage.getItem('edux_intro_shown')) return } catch { /* */ }
    setShow(true)
    startAudio()

    const timers = [
      setTimeout(() => setPhase(0), 300),
      setTimeout(() => setPhase(1), 2100),
      setTimeout(() => setPhase(2), 3900),
      setTimeout(() => setPhase(3), 5700),
      setTimeout(dismiss,           7600),
    ]
    return () => timers.forEach(clearTimeout)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function startAudio() {
    try {
      const ctx = new AudioContext()
      const now = ctx.currentTime

      const master = ctx.createGain()
      master.gain.setValueAtTime(0, now)
      master.gain.linearRampToValueAtTime(0.55, now + 1.8)
      master.gain.linearRampToValueAtTime(0.65, now + 4.5)
      master.gain.linearRampToValueAtTime(0, now + 7.5)
      master.connect(ctx.destination)

      // Deep bass drone
      const bass = ctx.createOscillator()
      bass.type = 'sine'
      bass.frequency.setValueAtTime(55, now)
      bass.frequency.linearRampToValueAtTime(73, now + 7)
      const bassGain = ctx.createGain()
      bassGain.gain.value = 0.65
      bass.connect(bassGain)
      bassGain.connect(master)
      bass.start(now)
      bass.stop(now + 8)

      // Pad chord — A minor (A C E A)
      const chordFreqs: [number, number][] = [[220, 0], [262, 0.5], [330, 1.0], [440, 1.5]]
      chordFreqs.forEach(([freq, delay]) => {
        const osc = ctx.createOscillator()
        osc.type = 'triangle'
        osc.frequency.value = freq
        osc.detune.value = (Math.random() * 8) - 4
        const g = ctx.createGain()
        g.gain.setValueAtTime(0, now + delay)
        g.gain.linearRampToValueAtTime(0.13, now + delay + 1.3)
        g.gain.linearRampToValueAtTime(0, now + 7.5)
        osc.connect(g)
        g.connect(master)
        osc.start(now + delay)
        osc.stop(now + 8)
      })

      // High shimmer — 5th overtone
      const shimmer = ctx.createOscillator()
      shimmer.type = 'sine'
      shimmer.frequency.value = 880
      const shimmerGain = ctx.createGain()
      shimmerGain.gain.setValueAtTime(0, now + 2)
      shimmerGain.gain.linearRampToValueAtTime(0.04, now + 3.5)
      shimmerGain.gain.linearRampToValueAtTime(0.07, now + 5.5)
      shimmerGain.gain.linearRampToValueAtTime(0, now + 7.5)
      shimmer.connect(shimmerGain)
      shimmerGain.connect(master)
      shimmer.start(now + 2)
      shimmer.stop(now + 8)

      // Rising cinematic sweep
      const sweep = ctx.createOscillator()
      sweep.type = 'sawtooth'
      sweep.frequency.setValueAtTime(110, now + 3.8)
      sweep.frequency.linearRampToValueAtTime(550, now + 6.8)
      const sweepFilter = ctx.createBiquadFilter()
      sweepFilter.type = 'lowpass'
      sweepFilter.frequency.setValueAtTime(200, now + 3.8)
      sweepFilter.frequency.linearRampToValueAtTime(3500, now + 6.8)
      const sweepGain = ctx.createGain()
      sweepGain.gain.setValueAtTime(0, now + 3.8)
      sweepGain.gain.linearRampToValueAtTime(0.07, now + 5.2)
      sweepGain.gain.linearRampToValueAtTime(0, now + 7.2)
      sweep.connect(sweepFilter)
      sweepFilter.connect(sweepGain)
      sweepGain.connect(master)
      sweep.start(now + 3.8)
      sweep.stop(now + 8)
    } catch { /* AudioContext blocked — silent mode */ }
  }

  if (!show) return null

  return (
    <>
      <style>{`
        @keyframes introFly {
          0%   { opacity: 0; transform: perspective(900px) translateZ(-700px) scale(0.04); }
          18%  { opacity: 1; }
          60%  { opacity: 1; transform: perspective(900px) translateZ(10px)   scale(1);    }
          100% { opacity: 0; transform: perspective(900px) translateZ(320px)  scale(2.2);  }
        }
        .intro-fly { animation: introFly 1.7s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>

      <div
        className={`fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden transition-opacity duration-700 ${fading ? 'opacity-0' : 'opacity-100'}`}
      >
        {/* Video arkaplan */}
        <video
          src="/generated/hero-video.mp4"
          autoPlay
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Koyu overlay */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Kenar vinyeti */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 50% 50%, transparent 35%, rgba(0,0,0,0.75) 100%)' }}
        />

        {/* Yatay ışık çizgisi */}
        <div
          className="absolute inset-x-0 h-px opacity-30"
          style={{
            top: '50%',
            background: 'linear-gradient(90deg, transparent, #a4c9ff, #40efb7, #a4c9ff, transparent)',
          }}
        />

        {/* Uçan yazılar */}
        <div className="relative z-10 w-full h-full flex items-center justify-center">
          {LINES.map((line, i) => (
            <div
              key={i}
              className="absolute inset-0 flex items-center justify-center"
              style={{ pointerEvents: 'none' }}
            >
              {phase === i && (
                <span
                  className={`intro-fly font-mono font-black tracking-[0.25em] uppercase text-center select-none px-8
                    ${line.accent ? 'text-[#40efb7]' : 'text-white'}
                    text-3xl sm:text-5xl md:text-7xl lg:text-8xl`}
                  style={{
                    textShadow: line.accent
                      ? '0 0 30px rgba(64,239,183,0.9), 0 0 70px rgba(64,239,183,0.5), 0 0 120px rgba(64,239,183,0.2)'
                      : '0 0 25px rgba(164,201,255,0.7), 0 0 60px rgba(164,201,255,0.3)',
                  }}
                >
                  {line.text}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Atla butonu */}
        <button
          onClick={dismiss}
          className="absolute bottom-8 right-8 font-mono text-[11px] text-white/35 hover:text-white/70 uppercase tracking-widest transition-colors duration-200"
        >
          Atla →
        </button>
      </div>
    </>
  )
}
