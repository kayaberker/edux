# AI Mentor Chat + Duyuru Görüntüleme — Uygulama Planı

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Öğrenci kurs sayfasına Gemini destekli yüzen AI Mentor chat popup'ı ekle; öğrenci dashboard'unda admin duyurularını göster.

**Architecture:** `ai.service.ts` içindeki `askMentor()` OpenAI'dan Gemini'ye çevrilir ve multi-turn mesaj dizisi alacak şekilde güncellenir. Kurs sayfasına yeni `CourseMentorChat` client bileşeni eklenir; popup fixed konumda tüm sayfa üzerinde yüzer. Dashboard duyuruları tek bir Prisma sorgusuyla çekilip sunucu bileşeninde render edilir.

**Tech Stack:** Next.js 15 App Router, TypeScript, `@google/genai` v1.46.0, Tailwind CSS, Prisma

---

## Dosya Haritası

| Dosya | İşlem | Sorumluluk |
|-------|-------|------------|
| `backend/modules/ai/ai.service.ts` | Düzenle | `askMentor()` → Gemini multi-turn |
| `app/api/ai/mentor/route.ts` | Düzenle | Schema: `messages[]`, Gemini API key kontrolü |
| `app/student/course/[courseId]/mentor-chat.tsx` | Oluştur | Yüzen chat popup client bileşeni |
| `app/student/course/[courseId]/page.tsx` | Düzenle | `<CourseMentorChat>` import + render |
| `app/student/dashboard/page.tsx` | Düzenle | Duyuru sorgusu + render |

---

## Task 1: `askMentor()` Gemini ile yeniden yaz

**Files:**
- Modify: `backend/modules/ai/ai.service.ts`

- [ ] **Adım 1: `ChatMessage` tipini ve Gemini importunu ekle, OpenAI'ı kaldır**

`backend/modules/ai/ai.service.ts` dosyasının başını şöyle güncelle:

```ts
import { GoogleGenAI } from '@google/genai'
import { prisma } from '@/backend/db'
import fs from 'fs'
import path from 'path'
```

`getOpenAI()`, `_openai` değişkeni ve `import OpenAI from 'openai'` satırlarını sil.

Dosyanın en üstüne, importların hemen altına şunu ekle:

```ts
export type ChatMessage = { role: 'user' | 'model'; text: string }
```

- [ ] **Adım 2: `askMentor()` fonksiyonunu Gemini ile yeniden yaz**

Eski `askMentor()` fonksiyonunu (satır 55-81) tamamen şununla değiştir:

```ts
export async function askMentor(courseId: bigint, messages: ChatMessage[]): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY!
  const context = await buildCourseContext(courseId)

  const systemInstruction =
    'Sen EDU-X AI Mentor asistanısın. Sadece aşağıdaki kurs içeriği ile ilgili soruları yanıtla. ' +
    'Kurs dışındaki sorulara nazikçe kurs konusuna yönlendir.\n\n' +
    'Kurs İçeriği:\n' + context

  const ai = new GoogleGenAI({ apiKey })
  const response = await ai.models.generateContent({
    model: 'gemini-1.5-flash',
    contents: messages.map((m) => ({
      role: m.role,
      parts: [{ text: m.text }],
    })),
    config: { systemInstruction },
  })
  return response.text ?? 'Yanıt alınamadı.'
}
```

- [ ] **Adım 3: `askSupport()` güncelle**

`askSupport()` de OpenAI kullandığından aynı şekilde Gemini'ye çevir. Eski `askSupport()` fonksiyonunu (satır 83-100) şununla değiştir:

```ts
export async function askSupport(question: string): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY!
  const ai = new GoogleGenAI({ apiKey })
  const response = await ai.models.generateContent({
    model: 'gemini-1.5-flash',
    contents: [{ role: 'user', parts: [{ text: question }] }],
    config: {
      systemInstruction:
        'Sen EDU-X müşteri hizmetleri asistanısın. Kibarca, kısa ve net yanıt ver. Bilmediğin konularda destek ekibine yönlendir.',
    },
  })
  return response.text ?? 'Yanıt alınamadı.'
}
```

- [ ] **Adım 4: `chunkText` fonksiyonunu sil**

`chunkText` artık kullanılmıyor. 15-21. satırlardaki fonksiyonu sil:

```ts
export function chunkText(text: string, chunkSize = 1200): string[] {
  const chunks: string[] = []
  for (let i = 0; i < text.length; i += chunkSize) {
    chunks.push(text.slice(i, i + chunkSize))
  }
  return chunks
}
```

- [ ] **Adım 5: TypeScript derleme kontrolü yap**

```bash
npx tsc --noEmit 2>&1 | head -30
```

Hata yoksa devam et. `openai` ile ilgili bir hata çıkarsa `openai` importunu tamamen kaldırdığından emin ol.

- [ ] **Adım 6: Commit**

```bash
git add backend/modules/ai/ai.service.ts
git commit -m "feat: askMentor + askSupport — Gemini'ye taşı, multi-turn mesaj dizisi al"
```

---

## Task 2: Mentor API route şemasını güncelle

**Files:**
- Modify: `app/api/ai/mentor/route.ts`

- [ ] **Adım 1: Import ve schema'yı güncelle**

Dosyanın tamamını şununla değiştir:

```ts
import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/backend/auth'
import { askMentor, canAccessCourse, ChatMessage } from '@/backend/modules/ai/ai.service'
import { z } from 'zod'

const mentorSchema = z.object({
  courseId: z.coerce.bigint().positive(),
  messages: z.array(
    z.object({
      role: z.enum(['user', 'model']),
      text: z.string().min(1).max(2000),
    })
  ).min(1).max(50),
})

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Giriş gerekli' }, { status: 401 })

  const body = await req.json().catch(() => null)
  if (!body) return NextResponse.json({ error: 'Geçersiz istek' }, { status: 400 })

  const parsed = mentorSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: 'Geçersiz veri' }, { status: 422 })

  if (!process.env.GEMINI_API_KEY) {
    return NextResponse.json({ error: 'AI servisi aktif değil' }, { status: 503 })
  }

  const userId = BigInt(session.user.id)
  const hasAccess = await canAccessCourse(userId, parsed.data.courseId)
  if (!hasAccess) return NextResponse.json({ error: 'Erişim izni yok' }, { status: 403 })

  try {
    const messages = parsed.data.messages as ChatMessage[]
    const answer = await askMentor(parsed.data.courseId, messages)
    return NextResponse.json({ ok: true, answer })
  } catch {
    return NextResponse.json({ error: 'Yanıt alınamadı' }, { status: 500 })
  }
}
```

- [ ] **Adım 2: TypeScript derleme kontrolü yap**

```bash
npx tsc --noEmit 2>&1 | head -30
```

Hata yoksa devam et.

- [ ] **Adım 3: Commit**

```bash
git add app/api/ai/mentor/route.ts
git commit -m "feat: mentor route — Gemini schema, messages[], OPENAI→GEMINI_API_KEY"
```

---

## Task 3: `CourseMentorChat` bileşenini oluştur

**Files:**
- Create: `app/student/course/[courseId]/mentor-chat.tsx`

- [ ] **Adım 1: Bileşeni oluştur**

`app/student/course/[courseId]/mentor-chat.tsx` dosyasını oluştur:

```tsx
'use client'

import { useState, useRef, useEffect } from 'react'

type ChatMessage = { role: 'user' | 'model'; text: string }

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
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  async function send() {
    const text = input.trim()
    if (!text || loading) return
    const next: ChatMessage[] = [...messages, { role: 'user', text }]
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
      setMessages([...next, { role: 'model', text: data.answer }])
    } catch {
      setMessages([
        ...next,
        { role: 'model', text: 'Şu an yanıt veremiyorum, tekrar dene.' },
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
            width: 340,
            height: 480,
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
            {messages.map((m, i) => (
              <div
                key={i}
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
            <p className="text-[9px] text-[#8b919d] uppercase tracking-widest mb-2">
              📚 {courseName}
            </p>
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
          </div>
        </div>
      )}
    </>
  )
}
```

- [ ] **Adım 2: TypeScript derleme kontrolü yap**

```bash
npx tsc --noEmit 2>&1 | head -30
```

- [ ] **Adım 3: Commit**

```bash
git add app/student/course/[courseId]/mentor-chat.tsx
git commit -m "feat: CourseMentorChat — yüzen AI Mentor popup bileşeni"
```

---

## Task 4: `CourseMentorChat`'i kurs sayfasına ekle

**Files:**
- Modify: `app/student/course/[courseId]/page.tsx`

- [ ] **Adım 1: Import ekle**

`page.tsx` dosyasının en üstündeki importlara şunu ekle:

```ts
import CourseMentorChat from './mentor-chat'
```

- [ ] **Adım 2: Bileşeni sayfaya ekle**

Dosyanın sonundaki `</div>` (return'ün kapanış `</div>`'inden hemen önce) ile `</div>` arasına şunu ekle.

Mevcut son satırlar şöyle:

```tsx
      </div>

    </div>
  )
}
```

Şu şekilde güncelle:

```tsx
      </div>

      <CourseMentorChat courseId={courseId} courseName={course.title} />
    </div>
  )
}
```

- [ ] **Adım 3: TypeScript derleme kontrolü yap**

```bash
npx tsc --noEmit 2>&1 | head -30
```

- [ ] **Adım 4: Dev server'ı aç ve test et**

Dev server zaten çalışıyorsa devam et, değilse:

```bash
npm run dev
```

Bir öğrenci hesabıyla giriş yap → aktif bir kursa git → sağ altta 💬 butonu görünüyor olmalı → butona tıkla → popup açılmalı → bir soru yaz → Enter'a bas → yanıt gelmeli.

- [ ] **Adım 5: Commit**

```bash
git add app/student/course/[courseId]/page.tsx
git commit -m "feat: kurs sayfasına CourseMentorChat ekle"
```

---

## Task 5: Öğrenci dashboard'una duyurular ekle

**Files:**
- Modify: `app/student/dashboard/page.tsx`

- [ ] **Adım 1: Duyuru sorgusunu `Promise.all`'a ekle**

Mevcut `Promise.all` bloğunu bul (satır 14-37). `enrollments`, `paymentRequests`, `user` üçlüsünü dördüzlüye çevir:

```ts
const [enrollments, paymentRequests, user, announcements] = await Promise.all([
  prisma.courseEnrollment.findMany({
    where: { userId },
    include: { course: { select: { id: true, title: true, category: true } } },
    orderBy: { enrolledAt: 'desc' },
  }),
  prisma.paymentRequest.findMany({
    where: {
      application: {
        OR: [{ userId }, { applicantEmail: session.user.email }],
      },
    },
    include: { application: { select: { applicantName: true } } },
    orderBy: { createdAt: 'desc' },
    take: 8,
  }),
  prisma.user.findUnique({
    where: { id: userId },
    select: {
      xp: true,
      _count: { select: { applications: true, certificates: true } },
    },
  }),
  prisma.announcement.findMany({
    where: { targetRole: { in: ['ALL', 'STUDENT'] } },
    orderBy: { createdAt: 'desc' },
    take: 3,
  }),
])
```

- [ ] **Adım 2: Duyuru bölümünü render et**

Dosyada `{/* Stats row */}` bloğundan önce (yani `return` içindeki `<div className="space-y-6">` açılışından hemen sonra, başlık bloğunun arkasına) duyuru bölümünü ekle:

```tsx
      {/* DUYURULAR */}
      {announcements.length > 0 && (
        <div>
          <div className="cyber-section-title">Duyurular</div>
          <div className="space-y-3">
            {announcements.map((a) => (
              <div key={a.id.toString()} className="cyber-card flex gap-3 items-start">
                <span className="text-lg mt-0.5">📢</span>
                <div className="flex-1 min-w-0">
                  <p className="font-mono text-xs font-bold text-cyber-text">{a.title}</p>
                  <p className="font-mono text-xs text-cyber-muted mt-0.5 leading-relaxed">{a.message}</p>
                  <p className="font-mono text-[10px] text-cyber-muted/60 mt-1">
                    {new Date(a.createdAt).toLocaleDateString('tr-TR')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
```

**Not:** Bu blok tam olarak şu satırın hemen altına gelir:
```tsx
      {/* Stats row */}
```
Yani sıralama: başlık → duyurular → stats.

- [ ] **Adım 3: TypeScript derleme kontrolü yap**

```bash
npx tsc --noEmit 2>&1 | head -30
```

`Announcement` tipinde `message` field'i yoksa Prisma schema'yı kontrol et:

```bash
grep -n "message\|title\|targetRole" prisma/schema.prisma | grep -A5 "announcement"
```

Eğer field adı farklıysa (ör. `content` veya `body`) render adımındaki `a.message` satırını düzelt.

- [ ] **Adım 4: Admin'den test duyurusu oluştur ve dashboard'da gör**

Admin hesabıyla giriş yap → Duyurular → yeni duyuru oluştur (`targetRole: ALL` veya `STUDENT`) → öğrenci hesabıyla giriş yap → dashboard'da duyuru kartı görünüyor olmalı.

- [ ] **Adım 5: Commit**

```bash
git add app/student/dashboard/page.tsx
git commit -m "feat: öğrenci dashboard'una duyuru listesi ekle"
```

---

## Genel Doğrulama

- [ ] Dev server'da TypeScript hatası yok (`npx tsc --noEmit`)
- [ ] Kurs sayfasında 💬 butonu görünüyor, popup açılıp kapanıyor
- [ ] Soru sorulduğunda Gemini yanıtı geliyor, multi-turn (önceki mesajlar korunuyor)
- [ ] Kursla alakasız soru sorulduğunda AI nazikçe yönlendiriyor
- [ ] ACTIVE olmayan enrollment'ta kurs sayfasına girilemiyor (erişim engeli mevcut)
- [ ] Dashboard'da duyurular görünüyor; duyuru yoksa bölüm gizleniyor
