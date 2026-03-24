import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'EDU-X Academy'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0a0a0f',
          fontFamily: 'monospace',
          position: 'relative',
        }}
      >
        {/* Grid lines background */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(0,255,157,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,157,0.04) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />

        {/* Border frame */}
        <div style={{
          position: 'absolute', inset: 24,
          border: '1px solid rgba(0,255,157,0.2)',
          display: 'flex',
        }} />

        {/* Corner accents */}
        {[
          { top: 24, left: 24 },
          { top: 24, right: 24 },
          { bottom: 24, left: 24 },
          { bottom: 24, right: 24 },
        ].map((style, i) => (
          <div key={i} style={{
            position: 'absolute', ...style,
            width: 20, height: 20,
            borderTop: i < 2 ? '2px solid #00ff9d' : 'none',
            borderBottom: i >= 2 ? '2px solid #00ff9d' : 'none',
            borderLeft: i % 2 === 0 ? '2px solid #00ff9d' : 'none',
            borderRight: i % 2 === 1 ? '2px solid #00ff9d' : 'none',
          }} />
        ))}

        {/* Content */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          <div style={{ fontSize: 13, color: 'rgba(0,255,157,0.6)', letterSpacing: '0.3em', textTransform: 'uppercase' }}>
            // NEXT-GEN EDU PLATFORM
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
            <span style={{ fontSize: 96, fontWeight: 900, color: '#e2e8f0', letterSpacing: '-2px' }}>EDU</span>
            <span style={{ fontSize: 96, fontWeight: 900, color: '#00ff9d', letterSpacing: '-2px' }}>-X</span>
          </div>

          <div style={{ fontSize: 13, color: '#4a5568', letterSpacing: '0.5em', textTransform: 'uppercase', marginTop: -8 }}>
            ACADEMY
          </div>

          <div style={{ fontSize: 22, color: '#a0aec0', marginTop: 16, textAlign: 'center', maxWidth: 700, lineHeight: 1.5 }}>
            VR · AI · İleri Kodlama
          </div>

          <div style={{ display: 'flex', gap: 24, marginTop: 8 }}>
            {['VR Career Track', 'AI Business Systems', 'Elite Coding Lab'].map((track) => (
              <div key={track} style={{
                fontSize: 13, color: '#4a5568',
                border: '1px solid rgba(255,255,255,0.1)',
                padding: '6px 16px',
                letterSpacing: '0.1em',
              }}>
                {track}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
