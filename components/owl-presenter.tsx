'use client'

import { useRef, useState, useCallback, useEffect } from 'react'
import { OwlMascotSVG, OwlMascotControls } from './owl-mascot-svg'

/* ── Tanıtım metni ──────────────────────────────────────────── */
const INTRO_TEXT =
  'Ben EDU-X. Geleceğin mühendislerini yetiştirmek için tasarlandım. ' +
  'Yapay Zeka, Sanal Gerçeklik ve Yazılım — seçeceğin her yolda seni en üste taşıyacak altyapı burada hazır. ' +
  'Sektörün en iyilerinden bire bir mentorluk, küresel sertifika ve gerçek dünya projeleri seni bekliyor. ' +
  'Kariyerini bir üst seviyeye taşımaya hazır mısın? ' +
  'Haydi — geleceği birlikte kodlayalım.'

/* ── Gesture cues (saniye → hareket) ─────────────────────────
   Yaklaşık ses süresi ~27 sn. Anahtar kelimelere göre sırala. */
const GESTURE_TIMELINE: Array<{ at: number; action: 'left' | 'right' | 'nod' }> = [
  { at: 0.3,  action: 'nod'   },   // "Ben EDU-X"
  { at: 3.8,  action: 'left'  },   // "Yapay Zeka"
  { at: 6.2,  action: 'right' },   // "Sanal Gerçeklik"
  { at: 10.5, action: 'nod'   },   // "altyapı burada"
  { at: 15.0, action: 'left'  },   // "mentorluk"
  { at: 20.0, action: 'right' },   // "gerçek dünya"
  { at: 23.5, action: 'nod'   },   // "hazır mısın"
  { at: 26.0, action: 'nod'   },   // "Haydi"
]

type Status = 'idle' | 'loading' | 'playing' | 'error' | 'done'

export function OwlPresenter({ size = 340 }: { size?: number }) {
  const controlsRef  = useRef<OwlMascotControls | null>(null)
  const audioCtxRef  = useRef<AudioContext | null>(null)
  const analyserRef  = useRef<AnalyserNode | null>(null)
  const sourceRef    = useRef<AudioBufferSourceNode | null>(null)
  const rafRef       = useRef<number>(0)
  const gestTimers   = useRef<ReturnType<typeof setTimeout>[]>([])
  const [status, setStatus] = useState<Status>('idle')
  const [errMsg, setErrMsg] = useState('')

  /* Cleanup on unmount */
  useEffect(() => () => stopAll(), [])

  const stopAll = useCallback(() => {
    cancelAnimationFrame(rafRef.current)
    gestTimers.current.forEach(clearTimeout)
    gestTimers.current = []
    try { sourceRef.current?.stop() } catch {}
    controlsRef.current?.openMouth(0)
  }, [])

  /* Real-time lip sync via AnalyserNode */
  const startLipSync = useCallback(() => {
    const analyser = analyserRef.current
    if (!analyser) return
    const data = new Uint8Array(analyser.frequencyBinCount)

    const tick = () => {
      analyser.getByteFrequencyData(data)
      // Weight lower-mid frequencies (vocal range 200-3000 Hz)
      const lo = Math.floor(data.length * 0.04)
      const hi = Math.floor(data.length * 0.30)
      let sum = 0
      for (let i = lo; i < hi; i++) sum += data[i]
      const avg = sum / (hi - lo)          // 0–255
      const amount = Math.min(avg / 80, 1) // normalise to 0–1
      controlsRef.current?.openMouth(amount)
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
  }, [])

  /* Schedule gesture animations */
  const scheduleGestures = useCallback((startTime: number) => {
    gestTimers.current = GESTURE_TIMELINE.map(({ at, action }) =>
      setTimeout(() => {
        const c = controlsRef.current; if (!c) return
        if (action === 'left')  c.gestureLeft()
        if (action === 'right') c.gestureRight()
        if (action === 'nod')   c.nod()
      }, (at * 1000) - (Date.now() - startTime))
    )
  }, [])

  const play = useCallback(async () => {
    stopAll()
    setStatus('loading')
    setErrMsg('')

    try {
      /* 1 — Fetch OpenAI TTS audio */
      const res = await fetch('/api/ai/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: INTRO_TEXT }),
      })

      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body?.error ?? `HTTP ${res.status}`)
      }

      const arrayBuffer = await res.arrayBuffer()

      /* 2 — Decode audio */
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)()
      audioCtxRef.current = ctx

      const audioBuffer = await ctx.decodeAudioData(arrayBuffer)

      /* 3 — Build analyser graph: source → analyser → output */
      const analyser = ctx.createAnalyser()
      analyser.fftSize           = 256
      analyser.smoothingTimeConstant = 0.7
      analyserRef.current = analyser

      const source = ctx.createBufferSource()
      source.buffer = audioBuffer
      source.connect(analyser)
      analyser.connect(ctx.destination)
      sourceRef.current = source

      /* 4 — Start everything */
      const startedAt = Date.now()
      source.start(0)
      setStatus('playing')
      startLipSync()
      scheduleGestures(startedAt)

      source.onended = () => {
        cancelAnimationFrame(rafRef.current)
        gestTimers.current.forEach(clearTimeout)
        controlsRef.current?.openMouth(0)
        setStatus('done')
      }

    } catch (err: any) {
      console.error('[OwlPresenter]', err)
      setErrMsg(err?.message ?? 'Ses yüklenemedi')
      setStatus('error')
      /* Fallback: Web Speech API */
      fallbackWebSpeech()
    }
  }, [stopAll, startLipSync, scheduleGestures])

  /* Fallback: browser TTS if OpenAI fails */
  const fallbackWebSpeech = useCallback(() => {
    if (!('speechSynthesis' in window)) return
    const utter = new SpeechSynthesisUtterance(INTRO_TEXT)
    utter.lang = 'tr-TR'; utter.rate = 0.92; utter.pitch = 0.82
    const voices = window.speechSynthesis.getVoices()
    const trVoice = voices.find(v => v.lang.startsWith('tr'))
    if (trVoice) utter.voice = trVoice

    let lipTimer: ReturnType<typeof setInterval> | null = null

    utter.onstart = () => {
      setStatus('playing')
      scheduleGestures(Date.now())
      lipTimer = setInterval(() => {
        controlsRef.current?.openMouth(0.3 + Math.random() * 0.6)
        setTimeout(() => controlsRef.current?.openMouth(0), 80)
      }, 160)
    }
    utter.onend = () => {
      if (lipTimer) clearInterval(lipTimer)
      controlsRef.current?.openMouth(0)
      setStatus('done')
    }
    window.speechSynthesis.speak(utter)
  }, [scheduleGestures])

  const stop = useCallback(() => {
    stopAll()
    window.speechSynthesis?.cancel()
    setStatus('idle')
  }, [stopAll])

  /* ── UI ─────────────────────────────────────────────────── */
  const btnLabel =
    status === 'loading' ? 'Yükleniyor…' :
    status === 'playing' ? 'Durdur'      :
    status === 'done'    ? 'Tekrar Dinle':
    status === 'error'   ? 'Yeniden Dene':
    'Tanıtımı Dinle'

  const btnIcon =
    status === 'loading' ? 'hourglass_top' :
    status === 'playing' ? 'stop_circle'   :
    status === 'done'    ? 'replay'        :
    status === 'error'   ? 'refresh'       :
    'volume_up'

  return (
    <div className="flex flex-col items-center gap-5">
      <OwlMascotSVG size={size} controlsRef={controlsRef} />

      <div className="flex flex-col items-center gap-1.5">
        <button
          onClick={status === 'playing' ? stop : play}
          disabled={status === 'loading'}
          className={`
            flex items-center gap-2 px-6 py-2.5 rounded-full font-label text-xs uppercase tracking-widest
            border transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed
            ${status === 'playing'
              ? 'border-error/40 text-error hover:bg-error/10'
              : status === 'error'
                ? 'border-tertiary/40 text-tertiary hover:bg-tertiary/10'
                : 'border-primary/30 text-primary hover:bg-primary/8'
            }
          `}
        >
          <span className={`material-symbols-outlined text-base ${status === 'loading' ? 'animate-spin' : ''}`}>
            {btnIcon}
          </span>
          {btnLabel}

          {status === 'playing' && (
            <span className="flex gap-0.5 ml-1 items-end" style={{ height: 10 }}>
              {[0.4, 0.7, 1.0, 0.7, 0.4].map((h, i) => (
                <span
                  key={i}
                  className="w-0.5 bg-primary rounded-full animate-bounce"
                  style={{ height: `${h * 10}px`, animationDelay: `${i * 0.09}s` }}
                />
              ))}
            </span>
          )}
        </button>

        {status === 'error' && errMsg && (
          <p className="text-[10px] text-error/60 font-label">
            (OpenAI bağlantısı yok — tarayıcı sesi kullanılıyor)
          </p>
        )}
      </div>
    </div>
  )
}
