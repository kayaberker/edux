/* Pure CSS animations — no client JS needed */

/* ── AI: Neural Network ── */
const aiNodes = [
  { cx: '14%', cy: '22%' },
  { cx: '48%', cy: '12%' },
  { cx: '80%', cy: '28%' },
  { cx: '88%', cy: '62%' },
  { cx: '62%', cy: '82%' },
  { cx: '28%', cy: '78%' },
  { cx: '10%', cy: '58%' },
  { cx: '52%', cy: '48%' },
]
const aiEdges = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0],[7,1],[7,3],[7,5],[0,7],[2,7]]

export function NeuralNetAnimation() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 1 }}
      aria-hidden="true"
    >
      {aiEdges.map(([a, b], i) => (
        <line
          key={i}
          x1={aiNodes[a].cx} y1={aiNodes[a].cy}
          x2={aiNodes[b].cx} y2={aiNodes[b].cy}
          stroke="#a4c9ff"
          strokeWidth="0.8"
          style={{
            animation: `neural-line ${2.2 + (i % 4) * 0.6}s ease-in-out infinite`,
            animationDelay: `${(i * 0.28) % 2.5}s`,
          }}
        />
      ))}
      {aiNodes.map((n, i) => (
        <circle
          key={i}
          cx={n.cx}
          cy={n.cy}
          r={i === 7 ? '5' : '3'}
          fill="#a4c9ff"
          style={{
            animation: `neural-pulse ${1.6 + (i % 3) * 0.5}s ease-in-out infinite`,
            animationDelay: `${(i * 0.22) % 1.6}s`,
          }}
        />
      ))}
    </svg>
  )
}

/* ── VR: Orbital Rings ── */
export function OrbitAnimation() {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
      aria-hidden="true"
      style={{ perspective: '600px' }}
    >
      {/* Outer ring */}
      <div style={{
        position: 'absolute',
        width: 210, height: 210,
        borderRadius: '50%',
        border: '1px solid rgba(255,185,85,0.35)',
        animation: 'orbit-a 12s linear infinite',
      }} />
      {/* Tilted ring 1 */}
      <div style={{
        position: 'absolute',
        width: 150, height: 150,
        borderRadius: '50%',
        border: '1px solid rgba(255,185,85,0.25)',
        animation: 'orbit-b 7s linear infinite',
      }} />
      {/* Tilted ring 2 */}
      <div style={{
        position: 'absolute',
        width: 100, height: 100,
        borderRadius: '50%',
        border: '1px solid rgba(255,185,85,0.20)',
        animation: 'orbit-c 9s linear infinite',
      }} />
      {/* Center dot */}
      <div style={{
        position: 'absolute',
        width: 7, height: 7,
        borderRadius: '50%',
        background: 'rgba(255,185,85,0.6)',
        boxShadow: '0 0 12px rgba(255,185,85,0.5)',
        animation: 'orbit-dot 3s ease-in-out infinite',
      }} />
      {/* Orbiting dot on outer ring */}
      <div style={{
        position: 'absolute',
        width: 5, height: 5,
        borderRadius: '50%',
        background: 'rgba(255,185,85,0.8)',
        boxShadow: '0 0 8px rgba(255,185,85,0.6)',
        top: 'calc(50% - 105px)',
        left: '50%',
        transformOrigin: '0 105px',
        animation: 'orbit-a 12s linear infinite',
      }} />
    </div>
  )
}

/* ── Fullstack: Code Stream ── */
const codeCols = [
  { left: '6%',  delay: '0s',    dur: '7s',  color: '#40efb7', chars: 'fn\n{\n}\n=>\n()' },
  { left: '20%', delay: '2.1s',  dur: '9s',  color: '#40efb7', chars: '<\n/\n>\n;\n[]' },
  { left: '38%', delay: '0.7s',  dur: '6s',  color: '#40efb7', chars: '&&\n||\n!=\n==' },
  { left: '58%', delay: '3s',    dur: '8s',  color: '#40efb7', chars: '01\n10\n11\n00' },
  { left: '74%', delay: '1.4s',  dur: '7.5s',color: '#40efb7', chars: '++\n--\n**\n//' },
  { left: '88%', delay: '0.3s',  dur: '10s', color: '#40efb7', chars: '{\n}\n:\n;'  },
]

/* ══════════════════════════════════════
   Step card animations
   ══════════════════════════════════════ */

/* Step 01 — Keşfet & Tanımla: Sonar pulse */
export function SonarAnimation() {
  return (
    <div
      className="absolute inset-0 flex items-end justify-end pointer-events-none overflow-hidden"
      aria-hidden="true"
      style={{ padding: '40px' }}
    >
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            right: 40,
            bottom: 40,
            width: 50,
            height: 50,
            borderRadius: '50%',
            border: '1px solid rgba(164, 201, 255, 0.5)',
            animation: 'sonar-ring 3.5s ease-out infinite',
            animationDelay: `${i * 0.875}s`,
          }}
        />
      ))}
      {/* Center dot */}
      <div style={{
        position: 'absolute',
        right: 56,
        bottom: 56,
        width: 7,
        height: 7,
        borderRadius: '50%',
        background: 'rgba(164, 201, 255, 0.7)',
        boxShadow: '0 0 10px rgba(164, 201, 255, 0.5)',
        animation: 'orbit-dot 2s ease-in-out infinite',
      }} />
    </div>
  )
}

/* Step 02 — Uygulama: Horizontal code lines */
const codeRows = [
  { text: 'const model = await AI.load(checkpoint)',  top: '18%', dur: '9s',  delay: '0s'   },
  { text: 'await optimizer.step(loss.backward())',     top: '34%', dur: '11s', delay: '2s'   },
  { text: 'output = model.forward(input_tensor)',      top: '50%', dur: '8s',  delay: '1s'   },
  { text: 'metrics.log({ acc: 0.97, loss: 0.03 })',   top: '66%', dur: '13s', delay: '3.5s' },
  { text: 'return pipeline.deploy(model)',             top: '82%', dur: '10s', delay: '0.8s' },
]
export function CodeLinesAnimation() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {codeRows.map((row, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: row.top,
            left: 0,
            fontSize: 10,
            fontFamily: 'monospace',
            color: '#40efb7',
            opacity: 0.11,
            whiteSpace: 'nowrap',
            letterSpacing: '0.03em',
            animation: `code-slide ${row.dur} linear infinite`,
            animationDelay: row.delay,
          }}
        >
          {row.text}
        </div>
      ))}
    </div>
  )
}

/* Step 03 — Mentorluk: Two nodes connecting */
export function MentorAnimation() {
  return (
    <div
      className="absolute inset-0 flex items-start justify-center pointer-events-none overflow-hidden"
      aria-hidden="true"
      style={{ paddingTop: 36 }}
    >
      <div style={{ position: 'relative', width: 200, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Left node */}
        <div style={{
          width: 10, height: 10, borderRadius: '50%',
          background: 'rgba(255,185,85,0.7)',
          boxShadow: '0 0 10px rgba(255,185,85,0.5)',
          animation: 'mentor-left 2.8s ease-in-out infinite',
        }} />
        {/* Connecting line */}
        <div style={{
          position: 'absolute',
          left: 14, right: 14,
          height: 1,
          background: 'linear-gradient(90deg, rgba(255,185,85,0.6), rgba(164,201,255,0.6))',
          transformOrigin: 'left center',
          animation: 'mentor-line 2.8s ease-in-out infinite',
        }} />
        {/* Right node */}
        <div style={{
          width: 10, height: 10, borderRadius: '50%',
          background: 'rgba(164,201,255,0.7)',
          boxShadow: '0 0 10px rgba(164,201,255,0.5)',
          animation: 'mentor-right 2.8s ease-in-out infinite',
        }} />
      </div>
    </div>
  )
}

/* Step 04 — Mezuniyet: Rising sparkles */
const sparkles = [
  { left: '20%', bottom: '25%', size: 5, color: '#a4c9ff', anim: 'sparkle-1', dur: '2.8s', delay: '0s'   },
  { left: '38%', bottom: '20%', size: 4, color: '#40efb7', anim: 'sparkle-2', dur: '3.2s', delay: '0.7s' },
  { left: '55%', bottom: '30%', size: 6, color: '#ffb955', anim: 'sparkle-3', dur: '2.5s', delay: '1.4s' },
  { left: '70%', bottom: '22%', size: 4, color: '#a4c9ff', anim: 'sparkle-4', dur: '3s',   delay: '0.3s' },
  { left: '28%', bottom: '40%', size: 3, color: '#40efb7', anim: 'sparkle-1', dur: '3.5s', delay: '1s'   },
  { left: '62%', bottom: '42%', size: 5, color: '#ffb955', anim: 'sparkle-2', dur: '2.7s', delay: '1.8s' },
  { left: '80%', bottom: '35%', size: 3, color: '#a4c9ff', anim: 'sparkle-3', dur: '4s',   delay: '0.5s' },
  { left: '45%', bottom: '50%', size: 4, color: '#40efb7', anim: 'sparkle-4', dur: '3.3s', delay: '2.1s' },
]
export function SparkleAnimation() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {sparkles.map((s, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: s.left,
            bottom: s.bottom,
            width: s.size,
            height: s.size,
            borderRadius: '50%',
            background: s.color,
            boxShadow: `0 0 6px ${s.color}`,
            opacity: 0,
            animation: `${s.anim} ${s.dur} ease-out infinite`,
            animationDelay: s.delay,
          }}
        />
      ))}
    </div>
  )
}

export function CodeStreamAnimation() {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {codeCols.map((col, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: col.left,
            top: 0,
            fontSize: '10px',
            fontFamily: 'monospace',
            color: col.color,
            opacity: 0.12,
            lineHeight: '1.8',
            whiteSpace: 'pre',
            animation: `code-rise ${col.dur} linear infinite`,
            animationDelay: col.delay,
          }}
        >
          {col.chars}
        </div>
      ))}
    </div>
  )
}
