'use client'

import { useState, useRef, useEffect } from 'react'

type ChatMessage = { id: string; role: 'user' | 'model'; text: string }

export default function CourseMentorChat({
  courseId,
  courseName,
}: {
  courseId: string
  courseName: string
}) {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading, open])

  async function send() {
    const text = input.trim()
    if (!text || loading) return
    const next: ChatMessage[] = [...messages, { id: crypto.randomUUID(), role: 'user', text }]
    setMessages(next)
    setInput('')
    setLoading(true)
    try {
      const res = await fetch('/api/ai/mentor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId, messages: next }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setMessages([...next, { id: crypto.randomUUID(), role: 'model', text: data.answer }])
    } catch {
      setMessages([
        ...next,
        { id: crypto.randomUUID(), role: 'model', text: 'Şu an yanıt veremiyorum, tekrar dene.' },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Yüzen buton */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-50 rounded-full flex items-center justify-center shadow-lg hover:brightness-110 transition-all"
        style={{
          width: 52,
          height: 52,
          background: 'linear-gradient(135deg, #a4c9ff, #4d93e5)',
          boxShadow: '0 4px 20px rgba(164,201,255,0.4)',
        }}
        title="AI Mentor"
        aria-label="AI Mentor chat aç"
      >
        <span className="text-xl">💬</span>
      </button>

      {/* Chat popup */}
      {open && (
        <div
          className="fixed bottom-24 right-6 z-50 flex flex-col rounded-xl overflow-hidden border border-white/10 shadow-2xl"
          style={{
            width: 'min(340px, calc(100vw - 48px))',
            height: 'min(480px, 70vh)',
            background: 'rgba(22,27,44,0.97)',
            backdropFilter: 'blur(16px)',
          }}
        >
          {/* Header */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 shrink-0">
            <span className="text-lg">🤖</span>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-[#40efb7] leading-tight">AI Mentor</p>
              <p className="text-[10px] text-[#8b919d] truncate">{courseName}</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-[#8b919d] hover:text-[#dee1fa] text-xl leading-none px-1"
              aria-label="Kapat"
            >
              ×
            </button>
          </div>

          {/* Mesaj listesi */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {messages.length === 0 && (
              <p className="text-[11px] text-[#8b919d] text-center mt-10 px-4">
                Kurs hakkında soru sorabilirsin.
              </p>
            )}
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[82%] rounded-xl px-3 py-2 text-[12px] leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#2a3050] text-[#a4c9ff]'
                      : 'bg-[#1e2e26] text-[#40efb7]'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-[#1e2e26] rounded-xl px-3 py-2.5 flex gap-1.5 items-center">
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className="block w-1.5 h-1.5 rounded-full bg-[#40efb7] animate-bounce"
                      style={{ animationDelay: `${d * 150}ms` }}
                    />
                  ))}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Footer */}
          <div className="border-t border-white/10 p-3 shrink-0">
            {messages.length >= 50 ? (
              <p className="text-[11px] text-[#8b919d] text-center py-1">
                Sohbet doldu — devam etmek için sayfayı yenile.
              </p>
            ) : (
              <div className="flex gap-2">
                <input
                  className="flex-1 bg-[#0e1224] border border-[#414751] focus:border-[#a4c9ff]/60 rounded-lg px-3 py-2 text-xs text-[#dee1fa] outline-none placeholder:text-[#414751] transition-colors"
                  placeholder="Soru sor..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && send()}
                  disabled={loading}
                  maxLength={2000}
                />
                <button
                  onClick={send}
                  disabled={loading || !input.trim()}
                  className="px-3 py-2 rounded-lg text-xs font-bold text-[#002a51] disabled:opacity-40 transition-all hover:brightness-110"
                  style={{ background: 'linear-gradient(135deg, #a4c9ff, #4d93e5)' }}
                  aria-label="Gönder"
                >
                  →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
