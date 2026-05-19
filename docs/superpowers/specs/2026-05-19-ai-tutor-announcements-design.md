# AI Mentor Chat + Duyuru Görüntüleme — Tasarım Dokümanı

**Tarih:** 2026-05-19  
**Sprint:** b — Yeni Özellikler  
**Durum:** Onaylandı

---

## Özet

İki bağımsız özellik tek sprintte implemente edilir:

1. **AI Mentor Chat** — Öğrenciler kurs sayfasında yüzen bir chat popup aracılığıyla Gemini destekli AI mentorlük alır. Tüm konuşma geçmişi frontend'de tutularak multi-turn sohbet sağlanır.
2. **Duyuru Görüntüleme** — Admin panelinde oluşturulan duyurular öğrenci dashboard'unda listelenir.

---

## 1. AI Mentor Chat

### Kapsam

- Öğrenci kurs sayfasında (`/student/course/[courseId]`) kullanılabilir
- Yalnızca kursa kayıtlı öğrenciler erişebilir (mevcut `canAccessCourse()` kontrolü)
- Gemini 1.5 Flash modeli kullanılır (hız/maliyet dengesi)
- Bağlam: tüm kursun ders başlıkları + transcript'leri (`buildCourseContext()` mevcut)
- Multi-turn sohbet: konuşma geçmişi React state'inde tutulur

### Backend Değişiklikleri

**`backend/modules/ai/ai.service.ts`**

`askMentor()` fonksiyonu yeniden yazılır. OpenAI implementasyonu kaldırılır, Gemini `@google/genai` paketi kullanılır.

```ts
type ChatMessage = { role: 'user' | 'model'; text: string }

export async function askMentor(
  courseId: bigint,
  messages: ChatMessage[]
): Promise<string>
```

- `buildCourseContext()` çağrısı değişmez — sistem talimatı olarak Gemini'ye verilir
- `ai.models.generateContent({ model, contents, config: { systemInstruction } })` ile çağrılır
- `contents` array'i: `messages.map(m => ({ role: m.role, parts: [{ text: m.text }] }))`
- `systemInstruction` `config` nesnesi içinde verilir (top-level değil)
- Yanıt: `response.text`
- `GEMINI_API_KEY` env değişkeni kullanılır (zaten `.env.local`'da mevcut)
- Model: `gemini-1.5-flash`

**`app/api/ai/mentor/route.ts`**

Request schema güncellenir:

```ts
const mentorSchema = z.object({
  courseId: z.coerce.bigint().positive(),
  messages: z.array(z.object({
    role: z.enum(['user', 'model']),
    text: z.string().min(1).max(2000),
  })).min(1).max(50),
})
```

`OPENAI_API_KEY` kontrolü kaldırılır, `GEMINI_API_KEY` kontrolü eklenir.

### Frontend Bileşeni

**`app/student/course/[courseId]/mentor-chat.tsx`** (yeni dosya, `'use client'`)

State:
```ts
const [open, setOpen] = useState(false)
const [messages, setMessages] = useState<ChatMessage[]>([])
const [input, setInput] = useState('')
const [loading, setLoading] = useState(false)
```

UI yapısı:
- `fixed bottom-6 right-6 z-50` — yüzen buton (💬 ikonu, 52×52px, gradient arka plan)
- Popup: `fixed bottom-24 right-6` — 340×480px, dark card, flex column
  - **Header:** Robot ikonu, "AI Mentor", kurs adı, kapat butonu
  - **Mesaj listesi:** scroll edilebilir alan, user (sağ, mavi) / model (sol, yeşil) baloncuklar
  - **Typing indicator:** loading state'inde 3 nokta animasyonu
  - **Footer:** kurs bağlam etiketi + input + gönder butonu

Submit akışı:
1. User mesajını `messages`'a ekle
2. `loading = true`, typing indicator göster
3. `POST /api/ai/mentor` — tüm `messages` array'ini gönder
4. Gelen `answer`'ı `{ role: 'model', text: answer }` olarak ekle
5. `loading = false`

Hata durumunda: "Şu an yanıt veremiyorum, tekrar dene." mesajı gösterilir.

**`app/student/course/[courseId]/page.tsx`**

Sayfanın sonuna eklenir:
```tsx
<CourseMentorChat courseId={courseId.toString()} courseName={course.title} />
```

---

## 2. Duyuru Görüntüleme

### Kapsam

- Öğrenci dashboard'unda (`/student/dashboard`) gösterilir
- `targetRole: 'ALL' | 'STUDENT'` filtresiyle en son 3 duyuru
- Yeni duyuru yoksa bölüm gizlenir

### Değişiklik

**`app/student/dashboard/page.tsx`**

Mevcut Prisma sorgularına eklenir:

```ts
const announcements = await prisma.announcement.findMany({
  where: { targetRole: { in: ['ALL', 'STUDENT'] } },
  orderBy: { createdAt: 'desc' },
  take: 3,
})
```

Render: `// DUYURULAR` başlığı altında her duyuru için basit info card (ikon, başlık, mesaj, tarih).

---

## Veri Akışı

```
Öğrenci yazar
  → CourseMentorChat state güncellenir
  → POST /api/ai/mentor { courseId, messages }
  → auth() + canAccessCourse() kontrolleri
  → askMentor(courseId, messages)
    → buildCourseContext() → DB'den transcript'ler
    → Gemini generateContent({ model, contents: messages, config: { systemInstruction: context } })
  → { ok: true, answer: string }
  → Chat'e model mesajı eklenir
```

---

## Hata Yönetimi

- `GEMINI_API_KEY` yoksa: 503 döner, frontend "AI servisi aktif değil" gösterir
- Gemini API hatası: `askMentor()` try/catch içinde, hata fırlatır, route 500 döner
- Geçersiz JSON: `req.json().catch(() => null)` ile 400 döner
- Erişim yoksa: 403 döner, frontend sessizce hata mesajı gösterir
- Mesaj geçmişi max 50 mesaj ile sınırlandırılır (Zod validation)

---

## Dosya Değişiklikleri

| Dosya | İşlem |
|-------|-------|
| `backend/modules/ai/ai.service.ts` | `askMentor()` Gemini ile yeniden yaz |
| `app/api/ai/mentor/route.ts` | Schema güncelle, OpenAI kontrolü kaldır |
| `app/student/course/[courseId]/mentor-chat.tsx` | Yeni bileşen |
| `app/student/course/[courseId]/page.tsx` | `<CourseMentorChat>` ekle |
| `app/student/dashboard/page.tsx` | Duyuru sorgusu ve render ekle |

---

## Kapsam Dışı

- Streaming yanıtlar (sonraki sprint)
- Sohbet geçmişinin DB'ye kaydedilmesi
- Öğrenci ilerlemesine göre kişiselleştirme
- Duyuru okundu/okunmadı takibi
