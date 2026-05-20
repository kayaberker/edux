'use client'

import { useRef, useEffect, useState } from 'react'

/* ─── ViewBox ───────────────────────────────────────── */
const W = 320
const H = 560

export interface OwlMascotControls {
  openMouth: (amount: number) => void
  gestureLeft: () => void
  gestureRight: () => void
  nod: () => void
}

interface Props {
  size?: number
  controlsRef?: React.MutableRefObject<OwlMascotControls | null>
}

export function OwlMascotSVG({ size = 380, controlsRef }: Props) {
  const svgRef        = useRef<SVGSVGElement>(null)
  const headRef       = useRef<SVGGElement>(null)
  const leftArmRef    = useRef<SVGGElement>(null)
  const rightArmRef   = useRef<SVGGElement>(null)
  const beakRef       = useRef<SVGPathElement>(null)
  const leftBlinkRef  = useRef<SVGRectElement>(null)
  const rightBlinkRef = useRef<SVGRectElement>(null)
  const [eye, setEye] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const move = (e: MouseEvent) => {
      const s = svgRef.current; if (!s) return
      const r = s.getBoundingClientRect()
      const cx = (e.clientX - r.left) / r.width  * W
      const cy = (e.clientY - r.top)  / r.height * H
      const dx = cx - 160, dy = cy - 88
      const d  = Math.sqrt(dx * dx + dy * dy) || 1
      const f  = Math.min(d, 300) / 300 * 7
      setEye({ x: dx / d * f, y: dy / d * f })
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>
    const blink = () => {
      const lb = leftBlinkRef.current, rb = rightBlinkRef.current
      if (lb && rb) {
        lb.style.transition = rb.style.transition = 'transform 0.06s'
        lb.style.transform  = rb.style.transform  = 'scaleY(1)'
        setTimeout(() => {
          if (lb) lb.style.transform = 'scaleY(0)'
          if (rb) rb.style.transform = 'scaleY(0)'
        }, 110)
      }
      t = setTimeout(blink, 3500 + Math.random() * 3000)
    }
    t = setTimeout(blink, 2000)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!controlsRef) return
    controlsRef.current = {
      openMouth(a) { if (beakRef.current) beakRef.current.style.transform = `translateY(${a * 10}px)` },
      gestureLeft() {
        const a = leftArmRef.current; if (!a) return
        a.style.transition = 'transform .35s ease-in-out'
        a.style.transform  = 'rotate(-30deg)'
        setTimeout(() => { if (a) a.style.transform = 'rotate(0deg)' }, 620)
      },
      gestureRight() {
        const a = rightArmRef.current; if (!a) return
        a.style.transition = 'transform .35s ease-in-out'
        a.style.transform  = 'rotate(30deg)'
        setTimeout(() => { if (a) a.style.transform = 'rotate(0deg)' }, 620)
      },
      nod() {
        const h = headRef.current; if (!h) return
        h.style.transition = 'transform .3s ease-in-out'
        h.style.transform  = 'translateY(7px)'
        setTimeout(() => { if (h) h.style.transform = 'translateY(0)' }, 520)
      },
    }
  }, [controlsRef])

  const dH = Math.round(size * H / W)
  const LE = { x: 127 + eye.x, y: 88 + eye.y }
  const RE = { x: 193 + eye.x, y: 88 + eye.y }

  return (
    <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} width={size} height={dH}
      style={{ display: 'block', overflow: 'visible' }}>
      <defs>
        {/* ── Armor metals ── */}
        <linearGradient id="aPlate" x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%"   stopColor="#2e3452"/>
          <stop offset="30%"  stopColor="#181c2e"/>
          <stop offset="70%"  stopColor="#0c0e1a"/>
          <stop offset="100%" stopColor="#06080f"/>
        </linearGradient>
        <linearGradient id="aPlate2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#3a3f60"/>
          <stop offset="45%"  stopColor="#1a1e30"/>
          <stop offset="100%" stopColor="#080a14"/>
        </linearGradient>
        <radialGradient id="aChest" cx="45%" cy="35%" r="65%">
          <stop offset="0%"   stopColor="#383d5e"/>
          <stop offset="55%"  stopColor="#181b2c"/>
          <stop offset="100%" stopColor="#08090f"/>
        </radialGradient>
        <radialGradient id="aArm" cx="30%" cy="20%" r="80%">
          <stop offset="0%"   stopColor="#3a3e5a"/>
          <stop offset="100%" stopColor="#0c0e1a"/>
        </radialGradient>
        <radialGradient id="aLeg" cx="35%" cy="18%" r="78%">
          <stop offset="0%"   stopColor="#303452"/>
          <stop offset="100%" stopColor="#0a0c18"/>
        </radialGradient>
        <radialGradient id="aHead" cx="42%" cy="35%" r="66%">
          <stop offset="0%"   stopColor="#2a2e48"/>
          <stop offset="50%"  stopColor="#141626"/>
          <stop offset="100%" stopColor="#080910"/>
        </radialGradient>
        <radialGradient id="aFeather" cx="50%" cy="35%" r="65%">
          <stop offset="0%"   stopColor="#8a3e18"/>
          <stop offset="55%"  stopColor="#4e2008"/>
          <stop offset="100%" stopColor="#1e0c02"/>
        </radialGradient>
        <radialGradient id="aFeather2" cx="50%" cy="35%" r="65%">
          <stop offset="0%"   stopColor="#a84e20"/>
          <stop offset="55%"  stopColor="#6a2e0e"/>
          <stop offset="100%" stopColor="#28100a"/>
        </radialGradient>
        <radialGradient id="aWing" cx="20%" cy="10%" r="90%">
          <stop offset="0%"   stopColor="#22263c"/>
          <stop offset="60%"  stopColor="#0e1020"/>
          <stop offset="100%" stopColor="#05060c"/>
        </radialGradient>

        {/* ── Eye ── */}
        <radialGradient id="aEye" cx="32%" cy="28%" r="70%">
          <stop offset="0%"   stopColor="#ffe040"/>
          <stop offset="22%"  stopColor="#ff9a00"/>
          <stop offset="58%"  stopColor="#e05000"/>
          <stop offset="100%" stopColor="#6e1800"/>
        </radialGradient>

        {/* ── Energy / badge ── */}
        <radialGradient id="aCore" cx="40%" cy="38%" r="62%">
          <stop offset="0%"   stopColor="#80ffee"/>
          <stop offset="40%"  stopColor="#00ccbb"/>
          <stop offset="100%" stopColor="#005548"/>
        </radialGradient>
        <radialGradient id="aBadge" cx="40%" cy="35%" r="65%">
          <stop offset="0%"   stopColor="#c8e8ff"/>
          <stop offset="48%"  stopColor="#60a8ff"/>
          <stop offset="100%" stopColor="#1848a8"/>
        </radialGradient>

        {/* ── Pauldron ── */}
        <linearGradient id="aPaul" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#2e3250"/>
          <stop offset="40%"  stopColor="#161826"/>
          <stop offset="100%" stopColor="#07080f"/>
        </linearGradient>
        <linearGradient id="aPaulEdge" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="#4a5078"/>
          <stop offset="100%" stopColor="#1a1c2e"/>
        </linearGradient>

        {/* ── Filters ── */}
        <filter id="glow1" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="6"  result="b1"/>
          <feGaussianBlur stdDeviation="12" result="b2"/>
          <feMerge><feMergeNode in="b2"/><feMergeNode in="b1"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="glow2" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="4" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="eyeGlow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="5" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="softDrop">
          <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#000" floodOpacity="0.6"/>
        </filter>
        <filter id="innerShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#000080" floodOpacity="0.2"/>
        </filter>
      </defs>

      {/* ══════════════════════════════════
          MECHANICAL WINGS (back layer)
      ══════════════════════════════════ */}
      {/* Left wing blade */}
      <path d="M95,118
               L28,88  L14,130 L22,178 L18,240 L28,310 L40,360
               L58,332 L52,268 L60,196 L72,148 L88,132 Z"
        fill="url(#aWing)" opacity="0.95"/>
      {/* Left wing panels */}
      <path d="M88,132 L28,88  L32,125" stroke="#2a2e48" strokeWidth="1" fill="none"/>
      <path d="M72,148 L22,178 L34,188" stroke="#2a2e48" strokeWidth="1" fill="none"/>
      <path d="M60,196 L18,240 L32,250" stroke="#2a2e48" strokeWidth="1" fill="none"/>
      <path d="M52,268 L28,310 L42,316" stroke="#252838" strokeWidth="1" fill="none"/>
      {/* Left wing energy edge */}
      <path d="M28,88 L14,130 L22,178 L18,240 L28,310 L40,360"
        stroke="#0066cc" strokeWidth="1.5" fill="none" opacity="0.7"
        style={{ animation: 'owl-eye-glow 3s ease-in-out infinite' }}/>

      {/* Right wing blade */}
      <path d="M225,118
               L292,88  L306,130 L298,178 L302,240 L292,310 L280,360
               L262,332 L268,268 L260,196 L248,148 L232,132 Z"
        fill="url(#aWing)" opacity="0.95"/>
      <path d="M232,132 L292,88  L288,125" stroke="#2a2e48" strokeWidth="1" fill="none"/>
      <path d="M248,148 L298,178 L286,188" stroke="#2a2e48" strokeWidth="1" fill="none"/>
      <path d="M260,196 L302,240 L288,250" stroke="#2a2e48" strokeWidth="1" fill="none"/>
      <path d="M268,268 L292,310 L278,316" stroke="#252838" strokeWidth="1" fill="none"/>
      <path d="M292,88 L306,130 L298,178 L302,240 L292,310 L280,360"
        stroke="#0066cc" strokeWidth="1.5" fill="none" opacity="0.7"
        style={{ animation: 'owl-eye-glow 3s ease-in-out infinite', animationDelay: '0.5s' }}/>

      {/* ══════════════════════════════════
          GROUND SHADOW
      ══════════════════════════════════ */}
      <ellipse cx="160" cy="548" rx="85" ry="10" fill="rgba(0,0,8,0.5)"/>

      {/* ══════════════════════════════════
          BOOTS
      ══════════════════════════════════ */}
      {/* Left boot */}
      <path d="M118,448
               C112,464 108,476 106,488
               C105,498 108,506 116,508
               C126,510 138,508 144,504
               C148,500 148,494 144,488
               C138,492 128,493 122,490
               C120,480 118,466 120,452 Z"
        fill="url(#aLeg)" stroke="#1a1c30" strokeWidth="1"/>
      {/* Right boot */}
      <path d="M202,448
               C208,464 212,476 214,488
               C215,498 212,506 204,508
               C194,510 182,508 176,504
               C172,500 172,494 176,488
               C182,492 192,493 198,490
               C200,480 202,466 200,452 Z"
        fill="url(#aLeg)" stroke="#1a1c30" strokeWidth="1"/>
      {/* Boot armor details */}
      <path d="M107,480 Q120,484 143,480" stroke="#2e3250" strokeWidth="1.5" fill="none"/>
      <path d="M213,480 Q200,484 177,480" stroke="#2e3250" strokeWidth="1.5" fill="none"/>
      {/* Boot toe caps */}
      <path d="M106,492 C108,502 114,508 120,508 C130,510 142,506 146,500 C140,504 128,505 120,502 C112,500 108,496 106,492 Z"
        fill="#22263a"/>
      <path d="M214,492 C212,502 206,508 200,508 C190,510 178,506 174,500 C180,504 192,505 200,502 C208,500 212,496 214,492 Z"
        fill="#22263a"/>

      {/* ══════════════════════════════════
          LOWER LEGS / SHINS
      ══════════════════════════════════ */}
      <path d="M114,366 C110,385 108,410 108,432 C108,444 112,452 120,456 C128,456 136,452 138,442 C136,428 132,408 132,386 C132,372 126,364 114,366 Z"
        fill="url(#aLeg)" stroke="#141628" strokeWidth="0.8"/>
      <path d="M206,366 C210,385 212,410 212,432 C212,444 208,452 200,456 C192,456 184,452 182,442 C184,428 188,408 188,386 C188,372 194,364 206,366 Z"
        fill="url(#aLeg)" stroke="#141628" strokeWidth="0.8"/>

      {/* Shin armor plates */}
      <path d="M110,392 C116,388 130,387 136,390" stroke="#2e3252" strokeWidth="1.5" fill="none"/>
      <path d="M110,418 C116,414 130,413 136,416" stroke="#2e3252" strokeWidth="1.5" fill="none"/>
      <path d="M210,392 C204,388 190,387 184,390" stroke="#2e3252" strokeWidth="1.5" fill="none"/>
      <path d="M210,418 C204,414 190,413 184,416" stroke="#2e3252" strokeWidth="1.5" fill="none"/>

      {/* Knee armor */}
      <path d="M106,358 C110,348 122,342 133,344 C138,354 138,366 132,372 C122,374 110,370 106,358 Z"
        fill="#1e2238" stroke="#2e3254" strokeWidth="1.5"/>
      <path d="M214,358 C210,348 198,342 187,344 C182,354 182,366 188,372 C198,374 210,370 214,358 Z"
        fill="#1e2238" stroke="#2e3254" strokeWidth="1.5"/>
      {/* Knee glow line */}
      <path d="M110,360 Q120,354 130,358" stroke="#0055bb" strokeWidth="1" fill="none" opacity="0.7"/>
      <path d="M210,360 Q200,354 190,358" stroke="#0055bb" strokeWidth="1" fill="none" opacity="0.7"/>

      {/* ══════════════════════════════════
          THIGHS
      ══════════════════════════════════ */}
      <path d="M100,300
               C94,316 92,334 94,350 C96,362 104,370 118,372
               C130,372 140,364 142,350
               C142,334 138,316 132,302
               C126,292 110,292 100,300 Z"
        fill="url(#aLeg)" stroke="#141628" strokeWidth="0.8"/>
      <path d="M220,300
               C226,316 228,334 226,350 C224,362 216,370 202,372
               C190,372 180,364 178,350
               C178,334 182,316 188,302
               C194,292 210,292 220,300 Z"
        fill="url(#aLeg)" stroke="#141628" strokeWidth="0.8"/>

      {/* Thigh panel lines */}
      <path d="M95,320 Q118,314 140,318" stroke="#252840" strokeWidth="1.2" fill="none" opacity="0.6"/>
      <path d="M225,320 Q202,314 180,318" stroke="#252840" strokeWidth="1.2" fill="none" opacity="0.6"/>
      <path d="M96,344 Q118,337 141,342" stroke="#252840" strokeWidth="1.2" fill="none" opacity="0.5"/>
      <path d="M224,344 Q202,337 179,342" stroke="#252840" strokeWidth="1.2" fill="none" opacity="0.5"/>

      {/* ══════════════════════════════════
          HIP / PELVIS ARMOR
      ══════════════════════════════════ */}
      <path d="M88,288
               C96,276 115,268 140,267
               C165,268 184,276 192,288
               C188,302 176,310 162,312
               C154,314 146,314 138,314
               C124,312 112,304 88,288 Z"
        fill="url(#aPlate)" stroke="#22263c" strokeWidth="1"/>
      {/* Hip belt detail */}
      <path d="M92,290 Q140,284 188,290" stroke="#3a3e60" strokeWidth="1.5" fill="none" opacity="0.7"/>
      {/* Hip side bolts */}
      <circle cx="96"  cy="292" r="3.5" fill="#1a1e30" stroke="#3a3e5a" strokeWidth="1"/>
      <circle cx="184" cy="292" r="3.5" fill="#1a1e30" stroke="#3a3e5a" strokeWidth="1"/>

      {/* ══════════════════════════════════
          TORSO (main body)
      ══════════════════════════════════ */}
      <path d="M74,138
               C62,158 56,186 56,218
               C56,252 64,276 78,292
               C96,308 116,316 140,316
               C164,316 184,308 202,292
               C216,276 224,252 224,218
               C224,186 218,158 206,138
               C190,122 168,114 140,114
               C112,114 90,122 74,138 Z"
        fill="url(#aChest)" filter="url(#softDrop)"/>

      {/* Torso armor plate lines */}
      <path d="M72,172 Q140,165 208,172" stroke="#2e3252" strokeWidth="1.5" fill="none" opacity="0.55"/>
      <path d="M68,210 Q140,202 212,210" stroke="#2e3252" strokeWidth="1.5" fill="none" opacity="0.5"/>
      <path d="M70,248 Q140,240 210,248" stroke="#2e3252" strokeWidth="1.5" fill="none" opacity="0.45"/>
      <path d="M74,280 Q140,273 206,280" stroke="#2e3252" strokeWidth="1.3" fill="none" opacity="0.4"/>

      {/* Center sternum spine */}
      <path d="M140,120 L140,312" stroke="#282a40" strokeWidth="2" fill="none" opacity="0.6"/>

      {/* Chest left plate */}
      <path d="M77,140 C70,158 68,182 70,208 C72,230 80,248 92,260
               C104,268 118,272 138,272
               L138,120 C114,120 92,128 77,140 Z"
        fill="#0c0e1c" opacity="0.45"/>
      {/* Chest right plate */}
      <path d="M203,140 C210,158 212,182 210,208 C208,230 200,248 188,260
               C176,268 162,272 142,272
               L142,120 C166,120 188,128 203,140 Z"
        fill="#0c0e1c" opacity="0.35"/>

      {/* Chest energy conduit lines */}
      <path d="M140,145 C130,158 126,175 128,195" stroke="#0044aa" strokeWidth="1" fill="none" opacity="0.6"/>
      <path d="M140,145 C150,158 154,175 152,195" stroke="#0044aa" strokeWidth="1" fill="none" opacity="0.6"/>
      <path d="M120,225 C128,228 140,230 152,228 C156,238 154,250 148,258" stroke="#0033aa" strokeWidth="1" fill="none" opacity="0.5"/>

      {/* Abdominal armor plates */}
      {[0,1,2].map(i => (
        <path key={i}
          d={`M110,${240+i*20} C118,${236+i*20} 130,${234+i*20} 140,${234+i*20}
              C150,${234+i*20} 162,${236+i*20} 170,${240+i*20}
              C162,${245+i*20} 150,${248+i*20} 140,${248+i*20}
              C130,${248+i*20} 118,${245+i*20} 110,${240+i*20} Z`}
          fill="#10121e" stroke="#262840" strokeWidth="0.8" opacity={0.5}/>
      ))}

      {/* ══════════════════════════════════
          SHOULDER PAULDRONS (massive)
      ══════════════════════════════════ */}
      {/* LEFT PAULDRON */}
      <path d="M76,128
               C58,120 36,112 18,118
               C8,124 6,140 14,152
               C24,164 42,168 58,162
               C42,172 26,186 24,202
               C32,196 48,188 64,184
               C50,196 40,212 44,226
               C54,216 68,204 80,196
               C70,208 66,224 72,234
               C80,224 88,210 90,196 Z"
        fill="url(#aPaul)" stroke="#1e2238" strokeWidth="1"/>
      {/* Left pauldron feather overlays */}
      <path d="M18,118 C36,126 58,132 76,128" stroke="#3a3e60" strokeWidth="1.5" fill="none" opacity="0.6"/>
      <path d="M24,202 C42,192 64,188 80,196" stroke="#3a3e60" strokeWidth="1" fill="none" opacity="0.5"/>
      {/* Left pauldron feather blades */}
      {[0,1,2,3].map(i => (
        <path key={i}
          d={`M${62-i*8},${128+i*18} C${48-i*8},${130+i*18} ${36-i*8},${136+i*18} ${30-i*8},${144+i*18}`}
          stroke="url(#aFeather)" strokeWidth={4-i*0.5} fill="none" strokeLinecap="round" opacity={0.7}/>
      ))}
      {/* LEFT pauldron glow edge */}
      <path d="M18,118 C8,132 8,148 14,158 C24,170 42,172 58,166"
        stroke="#0055cc" strokeWidth="1.5" fill="none" opacity="0.5"/>

      {/* RIGHT PAULDRON */}
      <path d="M244,128
               C262,120 284,112 302,118
               C312,124 314,140 306,152
               C296,164 278,168 262,162
               C278,172 294,186 296,202
               C288,196 272,188 256,184
               C270,196 280,212 276,226
               C266,216 252,204 240,196
               C250,208 254,224 248,234
               C240,224 232,210 230,196 Z"
        fill="url(#aPaul)" stroke="#1e2238" strokeWidth="1"/>
      <path d="M302,118 C284,126 262,132 244,128" stroke="#3a3e60" strokeWidth="1.5" fill="none" opacity="0.6"/>
      <path d="M296,202 C278,192 256,188 240,196" stroke="#3a3e60" strokeWidth="1" fill="none" opacity="0.5"/>
      {[0,1,2,3].map(i => (
        <path key={i}
          d={`M${258+i*8},${128+i*18} C${272+i*8},${130+i*18} ${284+i*8},${136+i*18} ${290+i*8},${144+i*18}`}
          stroke="url(#aFeather)" strokeWidth={4-i*0.5} fill="none" strokeLinecap="round" opacity={0.7}/>
      ))}
      <path d="M302,118 C312,132 312,148 306,158 C296,170 278,172 262,166"
        stroke="#0055cc" strokeWidth="1.5" fill="none" opacity="0.5"/>

      {/* ══════════════════════════════════
          LEFT ARM
      ══════════════════════════════════ */}
      <g ref={leftArmRef}
        style={{ transformOrigin: '75px 148px', transform: 'rotate(0deg)', transition: 'transform .35s ease-in-out' }}>
        {/* Upper arm — thick & muscular */}
        <path d="M76,145
                 C64,160 52,182 46,208
                 C42,226 45,244 56,254
                 C68,244 74,224 76,202
                 C78,180 80,162 86,148 Z"
          fill="url(#aArm)" stroke="#1a1c2e" strokeWidth="1"/>
        {/* Upper arm armor plate */}
        <path d="M60,168 C54,182 50,200 52,216" stroke="#303454" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7"/>
        <path d="M76,148 C68,162 62,178 62,196" stroke="#20243a" strokeWidth="3" fill="none" opacity="0.5"/>

        {/* Elbow joint — mechanical */}
        <circle cx="55" cy="256" r="14" fill="#141626" stroke="#2a2e48" strokeWidth="2"/>
        <circle cx="55" cy="256" r="9"  fill="#0e1020" stroke="#363a58" strokeWidth="1.5"/>
        <circle cx="55" cy="256" r="4"  fill="#0066cc" opacity="0.7"
          style={{ animation: 'owl-eye-glow 2s ease-in-out infinite' }}/>
        {/* Elbow piston */}
        <path d="M48,246 L42,234" stroke="#404462" strokeWidth="3" strokeLinecap="round"/>
        <path d="M62,246 L68,234" stroke="#404462" strokeWidth="3" strokeLinecap="round"/>

        {/* Forearm — armored */}
        <path d="M44,264
                 C36,280 28,300 26,320
                 C24,338 28,354 38,364
                 C50,354 56,336 58,316
                 C60,296 60,276 64,260 Z"
          fill="url(#aArm)" stroke="#1a1c2e" strokeWidth="1"/>
        {/* Forearm armor stripe */}
        <path d="M38,278 C34,294 30,314 30,334" stroke="#2e3254" strokeWidth="2" fill="none" opacity="0.6"/>
        <path d="M56,268 C52,284 48,306 48,328" stroke="#20243e" strokeWidth="2.5" fill="none" opacity="0.45"/>

        {/* Wrist armor band */}
        <path d="M26,358 C28,366 34,372 44,374 C54,374 62,368 64,360
                 C60,356 50,354 40,354 C32,354 26,356 26,358 Z"
          fill="#1a1e30" stroke="#303454" strokeWidth="1.5"/>
        <path d="M28,364 Q44,368 62,362" stroke="#0044aa" strokeWidth="1" fill="none" opacity="0.6"/>

        {/* Gauntlet / claws */}
        <path d="M24,374 C18,386 14,398 16,410 C20,408 26,400 28,388 Z" fill="#141626" stroke="#252840" strokeWidth="0.8"/>
        <path d="M34,378 C29,392 28,406 32,414 C36,410 39,398 38,384 Z" fill="#141626" stroke="#252840" strokeWidth="0.8"/>
        <path d="M46,380 C43,394 44,408 48,414 C52,410 53,396 50,382 Z" fill="#141626" stroke="#252840" strokeWidth="0.8"/>
        <path d="M57,376 C56,390 58,404 63,408 C66,404 65,390 62,376 Z" fill="#141626" stroke="#252840" strokeWidth="0.8"/>
        {/* Knuckle glow */}
        <path d="M18,378 Q40,382 64,374" stroke="#003388" strokeWidth="1" fill="none" opacity="0.5"/>
      </g>

      {/* ══════════════════════════════════
          RIGHT ARM
      ══════════════════════════════════ */}
      <g ref={rightArmRef}
        style={{ transformOrigin: '245px 148px', transform: 'rotate(0deg)', transition: 'transform .35s ease-in-out' }}>
        {/* Upper arm */}
        <path d="M244,145
                 C256,160 268,182 274,208
                 C278,226 275,244 264,254
                 C252,244 246,224 244,202
                 C242,180 240,162 234,148 Z"
          fill="url(#aArm)" stroke="#1a1c2e" strokeWidth="1"/>
        <path d="M260,168 C266,182 270,200 268,216" stroke="#303454" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7"/>
        <path d="M244,148 C252,162 258,178 258,196" stroke="#20243a" strokeWidth="3" fill="none" opacity="0.5"/>

        {/* Elbow */}
        <circle cx="265" cy="256" r="14" fill="#141626" stroke="#2a2e48" strokeWidth="2"/>
        <circle cx="265" cy="256" r="9"  fill="#0e1020" stroke="#363a58" strokeWidth="1.5"/>
        <circle cx="265" cy="256" r="4"  fill="#0066cc" opacity="0.7"
          style={{ animation: 'owl-eye-glow 2s ease-in-out infinite', animationDelay: '0.4s' }}/>
        <path d="M272,246 L278,234" stroke="#404462" strokeWidth="3" strokeLinecap="round"/>
        <path d="M258,246 L252,234" stroke="#404462" strokeWidth="3" strokeLinecap="round"/>

        {/* Forearm */}
        <path d="M276,264
                 C284,280 292,300 294,320
                 C296,338 292,354 282,364
                 C270,354 264,336 262,316
                 C260,296 260,276 256,260 Z"
          fill="url(#aArm)" stroke="#1a1c2e" strokeWidth="1"/>
        <path d="M282,278 C286,294 290,314 290,334" stroke="#2e3254" strokeWidth="2" fill="none" opacity="0.6"/>
        <path d="M264,268 C268,284 272,306 272,328" stroke="#20243e" strokeWidth="2.5" fill="none" opacity="0.45"/>

        {/* Wrist */}
        <path d="M294,358 C292,366 286,372 276,374 C266,374 258,368 256,360
                 C260,356 270,354 280,354 C288,354 294,356 294,358 Z"
          fill="#1a1e30" stroke="#303454" strokeWidth="1.5"/>
        <path d="M292,364 Q276,368 258,362" stroke="#0044aa" strokeWidth="1" fill="none" opacity="0.6"/>

        {/* Claws */}
        <path d="M296,374 C302,386 306,398 304,410 C300,408 294,400 292,388 Z" fill="#141626" stroke="#252840" strokeWidth="0.8"/>
        <path d="M286,378 C291,392 292,406 288,414 C284,410 281,398 282,384 Z" fill="#141626" stroke="#252840" strokeWidth="0.8"/>
        <path d="M274,380 C277,394 276,408 272,414 C268,410 267,396 270,382 Z" fill="#141626" stroke="#252840" strokeWidth="0.8"/>
        <path d="M263,376 C264,390 262,404 257,408 C254,404 255,390 258,376 Z" fill="#141626" stroke="#252840" strokeWidth="0.8"/>
        <path d="M302,378 Q280,382 256,374" stroke="#003388" strokeWidth="1" fill="none" opacity="0.5"/>
      </g>

      {/* ══════════════════════════════════
          COLLAR FEATHERS
      ══════════════════════════════════ */}
      {[108,118,128,140,152,162,172].map((x, i) => {
        const t = [128,122,118,116,118,122,128][i]
        const c = i === 3 ? '#c07030' : i < 2 || i > 4 ? '#7a3610' : '#a24a1a'
        return (
          <path key={i}
            d={`M${x},${t} C${x+4},${t-14} ${x+3},${t-26} ${x},${t-30}
                C${x-3},${t-26} ${x-4},${t-14} ${x},${t} Z`}
            fill={c} opacity={0.9}/>
        )
      })}

      {/* ══════════════════════════════════
          EDU-X ENERGY CORE
      ══════════════════════════════════ */}
      {/* Outer ring */}
      <circle cx="160" cy="205" r="28" fill="#0a0c18" stroke="#1e2238" strokeWidth="2"/>
      {/* Spinning gear */}
      <g style={{ transformOrigin: '160px 205px', animation: 'owl-gear-spin 10s linear infinite' }}>
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * 30 * Math.PI) / 180
          return (
            <line key={i}
              x1={160 + Math.cos(a) * 22} y1={205 + Math.sin(a) * 22}
              x2={160 + Math.cos(a) * 28} y2={205 + Math.sin(a) * 28}
              stroke="#0055bb" strokeWidth="3" strokeLinecap="round"/>
          )
        })}
      </g>
      {/* Inner badge */}
      <circle cx="160" cy="205" r="18" fill="url(#aBadge)" filter="url(#glow1)" opacity="0.9"/>
      <circle cx="160" cy="205" r="10" fill="#060a18" stroke="#1840a0" strokeWidth="1.5"/>
      <text x="160" y="208" textAnchor="middle" fontSize="5.5" fontWeight="bold"
        fill="#a4c9ff" fontFamily="monospace" letterSpacing="0.8">EDU-X</text>
      {/* Core energy glow */}
      <circle cx="160" cy="205" r="30" fill="rgba(0,136,255,0.1)"
        style={{ animation: 'owl-breathe 3.5s ease-in-out infinite' }}/>

      {/* Energy lines from core → arms */}
      <path d="M133,205 C118,202 102,200 88,202" stroke="#0044bb" strokeWidth="1.2" fill="none" opacity="0.5"/>
      <path d="M187,205 C202,202 218,200 232,202" stroke="#0044bb" strokeWidth="1.2" fill="none" opacity="0.5"/>
      <path d="M160,177 C158,165 156,152 158,138" stroke="#0044bb" strokeWidth="1.2" fill="none" opacity="0.45"/>

      {/* ══════════════════════════════════
          NECK
      ══════════════════════════════════ */}
      <path d="M138,108 L135,130 Q160,136 185,130 L182,108 Q160,104 138,108 Z"
        fill="#141626" stroke="#1e2238" strokeWidth="1"/>
      {/* Neck armor segments */}
      <path d="M138,114 Q160,118 182,114" stroke="#282a42" strokeWidth="1.5" fill="none"/>
      <path d="M136,124 Q160,128 184,124" stroke="#282a42" strokeWidth="1.2" fill="none"/>
      {/* Neck energy line */}
      <path d="M160,108 L160,136" stroke="#0033aa" strokeWidth="1" fill="none" opacity="0.5"/>

      {/* ══════════════════════════════════
          HEAD
      ══════════════════════════════════ */}
      <g ref={headRef} style={{ transition: 'transform .3s ease-in-out' }}>
        {/* Head base — angular & imposing */}
        <path d="M104,82
                 C102,58 110,38 124,24
                 C136,12 148,8 160,8
                 C172,8 184,12 196,24
                 C210,38 218,58 216,82
                 C216,106 208,122 196,132
                 C182,142 168,146 160,146
                 C152,146 138,142 124,132
                 C112,122 104,106 104,82 Z"
          fill="url(#aHead)"/>

        {/* Head armor panels */}
        <path d="M108,70 C114,58 124,50 136,46" stroke="#282c44" strokeWidth="1.5" fill="none" opacity="0.6"/>
        <path d="M212,70 C206,58 196,50 184,46" stroke="#282c44" strokeWidth="1.5" fill="none" opacity="0.6"/>
        <path d="M130,130 C138,136 150,140 160,140 C170,140 182,136 190,130" stroke="#282c44" strokeWidth="1" fill="none" opacity="0.5"/>

        {/* Forehead armor band */}
        <path d="M118,64 C128,56 142,52 160,52 C178,52 192,56 202,64"
          stroke="#32364e" strokeWidth="3" fill="none" strokeLinecap="round"/>
        <path d="M120,66 C130,58 143,54 160,54 C177,54 190,58 200,66"
          stroke="#0033aa" strokeWidth="1" fill="none" opacity="0.5"/>

        {/* ── EAR HORNS / TUFTS (energy style) ── */}
        {/* Left */}
        <path d="M118,50
                 C112,36 106,22 108,10
                 C110,2 118,0 122,8
                 C118,3 124,0 130,4
                 C126,16 124,30 128,42
                 C123,34 122,22 128,16
                 C124,28 124,42 130,52 Z"
          fill="url(#aFeather)" opacity="0.9"/>
        <path d="M130,50 C126,36 124,22 127,12 C130,4 136,6 136,14
                 C134,8 140,6 144,12 C141,22 140,36 142,46 Z"
          fill="#2a1008" opacity="0.8"/>
        {/* Left horn energy tip */}
        <circle cx="112" cy="8" r="4" fill="#0088ff" filter="url(#glow2)" opacity="0.8"
          style={{ animation: 'owl-eye-glow 2.5s ease-in-out infinite' }}/>

        {/* Right */}
        <path d="M202,50
                 C208,36 214,22 212,10
                 C210,2 202,0 198,8
                 C202,3 196,0 190,4
                 C194,16 196,30 192,42
                 C197,34 198,22 192,16
                 C196,28 196,42 190,52 Z"
          fill="url(#aFeather)" opacity="0.9"/>
        <path d="M190,50 C194,36 196,22 193,12 C190,4 184,6 184,14
                 C186,8 180,6 176,12 C179,22 180,36 178,46 Z"
          fill="#2a1008" opacity="0.8"/>
        {/* Right horn energy tip */}
        <circle cx="208" cy="8" r="4" fill="#0088ff" filter="url(#glow2)" opacity="0.8"
          style={{ animation: 'owl-eye-glow 2.5s ease-in-out infinite', animationDelay: '0.5s' }}/>

        {/* Facial structure — heavy brows */}
        <path d="M108,80 C114,70 122,64 132,62" stroke="#2e3248" strokeWidth="4" fill="none" strokeLinecap="round"/>
        <path d="M212,80 C206,70 198,64 188,62" stroke="#2e3248" strokeWidth="4" fill="none" strokeLinecap="round"/>
        {/* Brow glow */}
        <path d="M108,80 C114,70 122,64 132,62" stroke="#0055cc" strokeWidth="1" fill="none" opacity="0.6"/>
        <path d="M212,80 C206,70 198,64 188,62" stroke="#0055cc" strokeWidth="1" fill="none" opacity="0.6"/>

        {/* ── LEFT EYE — mechanical aperture ── */}
        {/* Outer armor ring */}
        <circle cx="127" cy="88" r="26" fill="#0a0c18" stroke="#202438" strokeWidth="2.5"/>
        {/* Aperture ring */}
        <circle cx="127" cy="88" r="22" fill="#06080f" stroke="#2e3252" strokeWidth="1.5"/>
        {/* Aperture blades (6) */}
        {Array.from({ length: 6 }, (_, i) => {
          const a = (i * 60 * Math.PI) / 180
          const x1 = 127 + Math.cos(a) * 10, y1 = 88 + Math.sin(a) * 10
          const x2 = 127 + Math.cos(a) * 20, y2 = 88 + Math.sin(a) * 20
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
            stroke="#1e2236" strokeWidth="1.5" opacity="0.8"/>
        })}
        {/* Iris */}
        <circle cx={LE.x} cy={LE.y} r="16" fill="url(#aEye)" filter="url(#eyeGlow)"/>
        {/* Pupil */}
        <circle cx={LE.x} cy={LE.y} r="7"  fill="#020304"/>
        {/* Pupil cross (android style) */}
        <line x1={LE.x-4} y1={LE.y} x2={LE.x+4} y2={LE.y} stroke="#ff6600" strokeWidth="0.8" opacity="0.5"/>
        <line x1={LE.x} y1={LE.y-4} x2={LE.x} y2={LE.y+4} stroke="#ff6600" strokeWidth="0.8" opacity="0.5"/>
        {/* Highlight */}
        <circle cx={LE.x-5} cy={LE.y-5} r="4" fill="rgba(255,255,255,0.6)"/>
        <circle cx={LE.x+3} cy={LE.y+4} r="2" fill="rgba(255,255,255,0.2)"/>
        {/* Blink eyelid */}
        <rect ref={leftBlinkRef} x="101" y="62" width="52" height="52"
          rx="26" ry="26" fill="#0e1020"
          style={{ transformOrigin: '127px 62px', transform: 'scaleY(0)', transition: 'transform 0.06s' }}/>
        {/* Lens flare ring */}
        <circle cx="127" cy="88" r="19" fill="none" stroke="rgba(255,160,0,0.2)"
          strokeWidth="1" style={{ animation: 'owl-eye-glow 2.8s ease-in-out infinite' }}/>

        {/* ── RIGHT EYE ── */}
        <circle cx="193" cy="88" r="26" fill="#0a0c18" stroke="#202438" strokeWidth="2.5"/>
        <circle cx="193" cy="88" r="22" fill="#06080f" stroke="#2e3252" strokeWidth="1.5"/>
        {Array.from({ length: 6 }, (_, i) => {
          const a = (i * 60 * Math.PI) / 180
          const x1 = 193 + Math.cos(a) * 10, y1 = 88 + Math.sin(a) * 10
          const x2 = 193 + Math.cos(a) * 20, y2 = 88 + Math.sin(a) * 20
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
            stroke="#1e2236" strokeWidth="1.5" opacity="0.8"/>
        })}
        <circle cx={RE.x} cy={RE.y} r="16" fill="url(#aEye)" filter="url(#eyeGlow)"/>
        <circle cx={RE.x} cy={RE.y} r="7"  fill="#020304"/>
        <line x1={RE.x-4} y1={RE.y} x2={RE.x+4} y2={RE.y} stroke="#ff6600" strokeWidth="0.8" opacity="0.5"/>
        <line x1={RE.x} y1={RE.y-4} x2={RE.x} y2={RE.y+4} stroke="#ff6600" strokeWidth="0.8" opacity="0.5"/>
        <circle cx={RE.x-5} cy={RE.y-5} r="4" fill="rgba(255,255,255,0.6)"/>
        <circle cx={RE.x+3} cy={RE.y+4} r="2" fill="rgba(255,255,255,0.2)"/>
        <rect ref={rightBlinkRef} x="167" y="62" width="52" height="52"
          rx="26" ry="26" fill="#0e1020"
          style={{ transformOrigin: '193px 62px', transform: 'scaleY(0)', transition: 'transform 0.06s' }}/>
        <circle cx="193" cy="88" r="19" fill="none" stroke="rgba(255,160,0,0.2)"
          strokeWidth="1" style={{ animation: 'owl-eye-glow 2.8s ease-in-out infinite', animationDelay: '0.2s' }}/>

        {/* ── BEAK — cybernetic ── */}
        {/* Upper beak */}
        <path d="M144,118 C149,110 155,106 160,106
                 C165,106 171,110 176,118
                 C170,125 165,129 160,130
                 C155,129 150,125 144,118 Z"
          fill="#1e2438" stroke="#2e3452" strokeWidth="1"/>
        {/* Beak ridge line */}
        <path d="M160,106 L160,130" stroke="#3a3e5a" strokeWidth="1.2" fill="none" opacity="0.7"/>
        {/* Beak edge glow */}
        <path d="M144,118 C149,110 155,106 160,106 C165,106 171,110 176,118"
          stroke="#0044aa" strokeWidth="1" fill="none" opacity="0.5"/>

        {/* Lower beak — animatable */}
        <path ref={beakRef}
          d="M146,121 C151,126 156,129 160,130
             C164,129 169,126 174,121
             C168,130 164,136 160,137
             C156,136 152,130 146,121 Z"
          fill="#181e2e" stroke="#282e48" strokeWidth="0.8"
          style={{ transformOrigin: '160px 121px', transition: 'transform .05s' }}/>

        {/* Face center line */}
        <path d="M160,52 L160,106" stroke="#1a1e32" strokeWidth="1" fill="none" opacity="0.6"/>

        {/* Cheek armor plates */}
        <path d="M104,86 C106,96 108,108 112,118 C108,112 106,102 104,92 Z"
          fill="#101420" stroke="#1e2238" strokeWidth="0.8" opacity="0.8"/>
        <path d="M216,86 C214,96 212,108 208,118 C212,112 214,102 216,92 Z"
          fill="#101420" stroke="#1e2238" strokeWidth="0.8" opacity="0.8"/>
      </g>

      {/* ══════════════════════════════════
          AMBIENT EYE GLOW (outside head)
      ══════════════════════════════════ */}
      <ellipse cx="127" cy="88" rx="24" ry="22" fill="rgba(255,148,0,0.12)"
        style={{ animation: 'owl-eye-glow 2.8s ease-in-out infinite' }}/>
      <ellipse cx="193" cy="88" rx="24" ry="22" fill="rgba(255,148,0,0.12)"
        style={{ animation: 'owl-eye-glow 2.8s ease-in-out infinite', animationDelay: '0.2s' }}/>
    </svg>
  )
}
