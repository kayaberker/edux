# Öğrenci UX İyileştirmeleri — Uygulama Planı

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Kurs sayfasına akordeon ders yapısı + ilerleme çubuğu ekle; dashboard kurs listesini kart grid'e dönüştür.

**Architecture:** `LessonAccordion` yeni bir client bileşeni olarak oluşturulur. `LessonProgress` bileşenine opsiyonel `onToggle` callback prop eklenerek akordeon header'ının tamamlanma durumunu gerçek zamanlı güncellemesi sağlanır. Kurs sayfası server component olarak kalır, ilerleme çubuğu server-side render edilir. Dashboard'da `UserProgress` ayrı sorgulanır ve enrollment başına tamamlanan ders sayısı hesaplanır.

**Tech Stack:** Next.js 15 App Router, TypeScript, Tailwind CSS, Prisma

---

## Dosya Haritası

| Dosya | İşlem | Sorumluluk |
|-------|-------|------------|
| `app/student/course/[courseId]/lesson-progress.tsx` | Düzenle | `onToggle` callback prop ekle |
| `app/student/course/[courseId]/lesson-accordion.tsx` | Oluştur | Ders akordeon client bileşeni |
| `app/student/course/[courseId]/page.tsx` | Düzenle | İlerleme çubuğu + LessonAccordion kullan |
| `app/student/dashboard/page.tsx` | Düzenle | Prisma sorgusu güncelle + kart grid render |

---

## Task 1: `LessonProgress`'e `onToggle` callback ekle

**Files:**
- Modify: `app/student/course/[courseId]/lesson-progress.tsx`

- [ ] **Adım 1: Props tipine `onToggle` ekle**

Dosyanın tamamını şununla değiştir:

```tsx
'use client'

import { useState } from 'react'

interface LessonProgressProps {
  lessonId: string
  initialCompleted: boolean
  onToggle?: (completed: boolean) => void
}

export function LessonProgress({ lessonId, initialCompleted, onToggle }: LessonProgressProps) {
  const [completed, setCompleted] = useState(initialCompleted)
  const [loading, setLoading] = useState(false)

  async function toggle() {
    setLoading(true)
    const newVal = !completed

    const res = await fetch('/api/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lessonId: parseInt(lessonId), isCompleted: newVal }),
    })

    setLoading(false)
    if (res.ok) {
      setCompleted(newVal)
      onToggle?.(newVal)
    }
  }

  return (
    <button
      onClick={toggle}
      disabled={loading}
      className={`text-xs px-3 py-1.5 rounded-lg border transition-colors disabled:opacity-50 ${
        completed
          ? 'bg-success-bg border-success-border text-success-text'
          : 'bg-card border-card-border text-text-muted hover:border-accent'
      }`}
    >
      {completed ? '✓ Tamamlandi' : 'Tamamla'}
    </button>
  )
}
```

- [ ] **Adım 2: TypeScript kontrolü**

```bash
npx tsc --noEmit 2>&1 | head -20
```

Çıktı boş olmalı (hata yok).

- [ ] **Adım 3: Commit**

```bash
git add app/student/course/[courseId]/lesson-progress.tsx
git commit -m "feat: LessonProgress — onToggle callback prop ekle"
```

---

## Task 2: `LessonAccordion` client bileşenini oluştur

**Files:**
- Create: `app/student/course/[courseId]/lesson-accordion.tsx`

- [ ] **Adım 1: Bileşeni oluştur**

`app/student/course/[courseId]/lesson-accordion.tsx` dosyasını oluştur:

```tsx
'use client'

import { useState } from 'react'
import { LessonProgress } from './lesson-progress'

type LessonAccordionProps = {
  lesson: {
    id: string
    orderNo: number
    title: string
    videoUrl: string
  }
  courseId: string
  initialCompleted: boolean
  defaultOpen: boolean
}

export function LessonAccordion({
  lesson,
  courseId,
  initialCompleted,
  defaultOpen,
}: LessonAccordionProps) {
  const [open, setOpen] = useState(defaultOpen)
  const [completed, setCompleted] = useState(initialCompleted)

  return (
    <div className={`cyber-card overflow-hidden transition-all duration-200 ${completed ? 'opacity-80' : ''}`}>
      {/* Header */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between p-5 text-left"
      >
        <div className="flex items-center gap-3 min-w-0">
          {/* Tamamlanma ikonu */}
          <span
            className={`shrink-0 w-5 h-5 rounded-full border flex items-center justify-center text-[10px] font-bold transition-colors ${
              completed
                ? 'bg-[#40efb7]/15 border-[#40efb7] text-[#40efb7]'
                : 'border-[#414751] text-transparent'
            }`}
          >
            ✓
          </span>
          <div className="min-w-0">
            <span className="font-mono text-[10px] text-[#8b919d] mr-2">Ders {lesson.orderNo}</span>
            <span
              className={`font-mono text-sm ${
                completed ? 'text-[#8b919d]' : 'text-[#dee1fa]'
              }`}
            >
              {lesson.title}
            </span>
          </div>
        </div>
        {/* Chevron */}
        <span
          className={`shrink-0 ml-3 text-[#8b919d] transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        >
          ▾
        </span>
      </button>

      {/* Body — smooth height animation */}
      <div
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{ maxHeight: open ? '800px' : '0px' }}
      >
        <div className="px-5 pb-5 space-y-3">
          {/* Video */}
          <div className="aspect-video rounded-lg overflow-hidden">
            <iframe
              src={lesson.videoUrl}
              className="w-full h-full"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          </div>

          {/* Alt satır: kaynak indir + tamamla butonu */}
          <div className="flex items-center justify-between">
            <a
              href={`/api/downloads?course_id=${courseId}&file=ders${lesson.orderNo}.pdf`}
              className="font-mono text-[10px] text-[#a4c9ff] hover:text-[#40efb7] uppercase tracking-widest transition-colors"
            >
              Ders Kaynağı İndir
            </a>
            <LessonProgress
              lessonId={lesson.id}
              initialCompleted={completed}
              onToggle={setCompleted}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Adım 2: TypeScript kontrolü**

```bash
npx tsc --noEmit 2>&1 | head -20
```

Hata yoksa devam et.

- [ ] **Adım 3: Commit**

```bash
git add app/student/course/[courseId]/lesson-accordion.tsx
git commit -m "feat: LessonAccordion — akordeon ders bileşeni"
```

---

## Task 3: Kurs sayfasını güncelle — ilerleme çubuğu + akordeon

**Files:**
- Modify: `app/student/course/[courseId]/page.tsx`

- [ ] **Adım 1: Import ekle**

Mevcut importların altına şunu ekle:

```ts
import { LessonAccordion } from './lesson-accordion'
```

`LessonProgress` importunu kaldır (artık LessonAccordion içinde kullanılıyor):

```diff
- import { LessonProgress } from './lesson-progress'
+ import { LessonAccordion } from './lesson-accordion'
```

- [ ] **Adım 2: İlerleme hesaplamasını ekle**

`completedSet` oluşturulduktan hemen sonra şu satırları ekle:

```ts
  const completedCount = completedSet.size
  const totalCount = course.lessons.length
  const progressPct = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100)
  const firstIncompleteIndex = course.lessons.findIndex(
    (l) => !completedSet.has(l.id.toString())
  )
  const defaultOpenIndex = firstIncompleteIndex === -1 ? 0 : firstIncompleteIndex
```

- [ ] **Adım 3: JSX güncelle**

Mevcut return bloğunu tamamen şununla değiştir:

```tsx
  return (
    <div className="space-y-6">
      {/* Kurs başlığı */}
      <div>
        <div className="font-mono text-[10px] text-[#8b919d] uppercase tracking-widest mb-1">
          {course.category}
        </div>
        <h1 className="text-xl font-mono font-bold text-[#dee1fa]">{course.title}</h1>
        {course.description && (
          <p className="font-mono text-xs text-[#8b919d] mt-1">{course.description}</p>
        )}
      </div>

      {/* İlerleme çubuğu */}
      <div>
        {progressPct === 100 ? (
          <p className="font-mono text-xs text-[#40efb7] font-bold">🎉 Kurs tamamlandı!</p>
        ) : (
          <div className="flex items-center gap-3">
            <div className="flex-1 h-1.5 bg-[#414751] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#40efb7] rounded-full transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="font-mono text-[10px] text-[#8b919d] shrink-0 whitespace-nowrap">
              {completedCount} / {totalCount} ders — %{progressPct}
            </span>
          </div>
        )}
      </div>

      {/* Ders listesi */}
      <div className="space-y-3">
        {course.lessons.map((lesson, index) => (
          <LessonAccordion
            key={lesson.id.toString()}
            lesson={{
              id: lesson.id.toString(),
              orderNo: lesson.orderNo,
              title: lesson.title,
              videoUrl: lesson.videoUrl,
            }}
            courseId={courseId}
            initialCompleted={completedSet.has(lesson.id.toString())}
            defaultOpen={index === defaultOpenIndex}
          />
        ))}
      </div>

      <CourseMentorChat courseId={courseId} courseName={course.title} />
    </div>
  )
```

- [ ] **Adım 4: TypeScript kontrolü**

```bash
npx tsc --noEmit 2>&1 | head -20
```

- [ ] **Adım 5: Commit**

```bash
git add app/student/course/[courseId]/page.tsx
git commit -m "feat: kurs sayfası — ilerleme çubuğu + ders akordeon"
```

---

## Task 4: Dashboard — kurs kart grid

**Files:**
- Modify: `app/student/dashboard/page.tsx`

- [ ] **Adım 1: `enrollments` sorgusunu güncelle**

Mevcut `enrollments` sorgusunu bul (`prisma.courseEnrollment.findMany`). `course` select bloğuna `_count` ekle:

```ts
    prisma.courseEnrollment.findMany({
      where: { userId },
      include: {
        course: {
          select: {
            id: true,
            title: true,
            category: true,
            _count: { select: { lessons: true } },
          },
        },
      },
      orderBy: { enrolledAt: 'desc' },
    }),
```

- [ ] **Adım 2: `completedProgress` sorgusunu `Promise.all`'a ekle**

Mevcut `const [enrollments, paymentRequests, user, announcements] = await Promise.all([` satırını bul. Destructuring'e `completedProgress` ekle ve dizi sonuna 5. sorguyu ekle:

```ts
const [enrollments, paymentRequests, user, announcements, completedProgress] = await Promise.all([
  prisma.courseEnrollment.findMany({
    where: { userId },
    include: {
      course: {
        select: {
          id: true,
          title: true,
          category: true,
          _count: { select: { lessons: true } },
        },
      },
    },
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
  prisma.userProgress.findMany({
    where: { userId, isCompleted: true },
    select: { lesson: { select: { courseId: true } } },
  }),
])
```

- [ ] **Adım 3: `completedByCourse` haritasını hesapla**

`Promise.all` bloğundan hemen sonra ekle:

```ts
  const completedByCourse = completedProgress.reduce((acc, p) => {
    const id = p.lesson.courseId.toString()
    acc[id] = (acc[id] ?? 0) + 1
    return acc
  }, {} as Record<string, number>)
```

- [ ] **Adım 4: Kurs tablosunu kart grid ile değiştir**

`{/* Enrolled courses */}` bölümünü bul. `<Card>` bloğunun tamamını şununla değiştir:

```tsx
      {/* Enrolled courses */}
      <div>
        <div className="cyber-section-title">Kayıtlı Kurslarım</div>
        {enrollments.length === 0 ? (
          <p className="font-mono text-xs text-[#8b919d] py-4">
            Henüz kayıtlı kursunuz yok.{' '}
            <Link href="/application/apply" className="text-[#40efb7] hover:underline">
              Başvur →
            </Link>
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {enrollments.map((e) => {
              const completedCount = completedByCourse[e.course.id.toString()] ?? 0
              const totalCount = e.course._count.lessons
              const pct = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100)
              return (
                <div key={e.id.toString()} className="cyber-card flex flex-col gap-3 p-4">
                  {/* Kategori + başlık */}
                  <div>
                    <span className="font-mono text-[10px] text-[#8b919d] uppercase tracking-widest">
                      {e.course.category}
                    </span>
                    <p className="font-mono text-sm font-bold text-[#dee1fa] mt-0.5 line-clamp-2">
                      {e.course.title}
                    </p>
                  </div>

                  {/* İlerleme çubuğu */}
                  {totalCount > 0 && (
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-mono text-[10px] text-[#8b919d]">
                          {completedCount} / {totalCount} ders
                        </span>
                        <span className="font-mono text-[10px] text-[#40efb7]">%{pct}</span>
                      </div>
                      <div className="h-1 bg-[#414751] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#40efb7] rounded-full transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Aksiyon */}
                  <div className="mt-auto pt-1">
                    {e.accessStatus === 'ACTIVE' && pct === 100 ? (
                      <span className="font-mono text-[10px] text-[#40efb7] font-bold">
                        ✓ Tamamlandı
                      </span>
                    ) : e.accessStatus === 'ACTIVE' ? (
                      <Link
                        href={`/student/course/${e.course.id}`}
                        className="font-mono text-[10px] text-[#40efb7] hover:text-[#dee1fa] uppercase tracking-widest transition-colors"
                      >
                        Kursa Git →
                      </Link>
                    ) : (
                      <Badge status={e.accessStatus} />
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
```

- [ ] **Adım 5: Kullanılmayan `Card` ve `Table`/`Th`/`Td` importlarını kaldır (yalnızca kurs bölümünde kullanılıyorsa)**

`Table`, `Th`, `Td` ödeme tablosunda hâlâ kullanılıyorsa bırak. `Card` importunu kontrol et — ödeme bölümünde de kullanılıyorsa bırak.

Dosyanın üstündeki import satırlarını incele ve artık kullanılmayanları sil.

- [ ] **Adım 6: TypeScript kontrolü**

```bash
npx tsc --noEmit 2>&1 | head -20
```

- [ ] **Adım 7: Commit**

```bash
git add app/student/dashboard/page.tsx
git commit -m "feat: dashboard — kurs kart grid, ilerleme çubuğu"
```

---

## Genel Doğrulama

- [ ] Kurs sayfasında üstte ilerleme çubuğu görünüyor
- [ ] Dersler kapalı halde başlıyor (ilk tamamlanmamış ders açık)
- [ ] Ders başlığına tıklayınca video ve kaynak alanı smooth açılıp kapanıyor
- [ ] Tamamla butonuna tıklayınca ders header'ındaki ✓ ikonu gerçek zamanlı güncelleniyor
- [ ] Tüm dersler tamamlanınca ilerleme çubuğu yerine "🎉 Kurs tamamlandı!" gösteriliyor
- [ ] Dashboard'da kurs listesi kart grid olarak görünüyor
- [ ] Her kartta ilerleme çubuğu ve tamamlanan/toplam ders sayısı var
- [ ] ACTIVE kurslar "Kursa Git →" linki gösteriyor
- [ ] TypeScript: `npx tsc --noEmit` — sıfır hata
