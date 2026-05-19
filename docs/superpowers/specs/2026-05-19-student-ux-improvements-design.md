# Öğrenci UX İyileştirmeleri — Tasarım Dokümanı

**Tarih:** 2026-05-19  
**Sprint:** c — UI/UX İyileştirmeleri  
**Durum:** Onaylandı

---

## Özet

İki bağımsız iyileştirme:

1. **Kurs Sayfası** — İlerleme çubuğu + ders akordeon yapısı
2. **Dashboard** — Kurs listesi tablodan kart grid'e dönüştürülür, ilerleme bilgisi eklenir

---

## 1. Kurs Sayfası İyileştirmeleri

### 1.1 İlerleme Çubuğu

**Konum:** Kurs başlığının hemen altı, ders listesinin üstü

**Davranış:**
- `completedCount / totalCount` oranında dolum çubuğu
- Metin: "X / Y ders tamamlandı — %Z"
- Tüm dersler tamamlandıysa: "🎉 Kurs tamamlandı!" mesajı
- Saf server-side render — yeni client bileşen gerekmez
- Renk: `#40efb7` (secondary/yeşil)

**Veri:** Mevcut `completedSet` ve `course.lessons.length` kullanılır — ekstra DB sorgusu yok

### 1.2 Ders Akordeon (`lesson-accordion.tsx`)

**Dosya:** `app/student/course/[courseId]/lesson-accordion.tsx` (yeni, `'use client'`)

**Props:**
```ts
type Props = {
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
```

**State:** `open: boolean` — `defaultOpen` ile başlar

**Kapalı görünüm:**
- Ders numarası + başlık + tamamlanma ikonu (`✓` yeşil veya boş daire)
- Sağda chevron ikonu (aşağı/yukarı)
- Tamamlanan dersler: başlık soluk (`opacity-60`), yeşil ✓

**Açık görünüm:**
- Header aynı
- Video iframe (`aspect-video`, `w-full`)
- "Ders Kaynağı İndir" linki
- `LessonProgress` bileşeni (tamamlandı butonu)

**Animasyon:** `overflow-hidden` + `max-h-0` → `max-h-[800px]` CSS transition (`duration-300 ease-in-out`)

**Sayfa açılış davranışı:**
- İlk tamamlanmamış derse `defaultOpen={true}` geçilir
- Tüm dersler tamamlanmışsa ilk ders açık
- Birden fazla ders aynı anda açık olabilir

**`app/student/course/[courseId]/page.tsx` değişikliği:**
- `LessonAccordion` import edilir
- Her ders için `defaultOpen` hesaplanır: `!completedSet.has(lesson.id.toString()) && firstOpenSet` (ilk tamamlanmamış)
- Her `<div className="cyber-card ...">` → `<LessonAccordion>` ile değiştirilir
- İlerleme çubuğu JSX eklenir

---

## 2. Dashboard Kurs Kart Grid

### Veri Değişiklikleri

**`app/student/dashboard/page.tsx`**

`CourseEnrollment` modelinde `progress` ilişkisi yoktur. İlerleme bilgisi `UserProgress` tablosundan ayrıca çekilir.

`enrollments` sorgusuna kurs ders sayısı eklenir:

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
})
```

`Promise.all`'a beşinci sorgu eklenir:

```ts
prisma.userProgress.findMany({
  where: { userId, isCompleted: true },
  select: { lesson: { select: { courseId: true } } },
})
```

Render öncesinde tamamlanan ders sayısı kursa göre gruplanır:

```ts
const completedByCourse = completedProgress.reduce((acc, p) => {
  const id = p.lesson.courseId.toString()
  acc[id] = (acc[id] ?? 0) + 1
  return acc
}, {} as Record<string, number>)
```

### Kart Grid Render

Mevcut `<Table>` bloğu kaldırılır, yerine kart grid eklenir. Her enrollment için:

- `completedCount = completedByCourse[e.course.id.toString()] ?? 0`
- `totalCount = e.course._count.lessons`

Kart JSX inline olarak `page.tsx` içinde yazılır — ayrı bileşen dosyası oluşturulmaz.

**Her kart içeriği:**
- Üst: kategori badge
- Orta: kurs başlığı (font-bold, 2 satır max)
- Alt sol: ilerleme çubuğu + "X / Y ders"
- Alt sağ (ACTIVE): "Kursa Git →" yeşil link butonu
- Alt sağ (tamamlanan): "✓ Tamamlandı" yeşil metin
- Alt sağ (diğer): durum badge'i (PENDING vb.)

**Tasarım:** `cyber-card`, ders tamamlanma oranına göre yeşil progress bar, kategori renkleriyle badge

---

## Dosya Değişiklikleri

| Dosya | İşlem |
|-------|-------|
| `app/student/course/[courseId]/lesson-accordion.tsx` | Yeni client bileşen |
| `app/student/course/[courseId]/page.tsx` | İlerleme çubuğu + LessonAccordion kullan |
| `app/student/dashboard/page.tsx` | Sorgu güncelle + kart grid render |

---

## Kapsam Dışı

- Ders içi not alma
- Video oynatma ilerlemesi (saniye bazında)
- Dashboard widget özelleştirme
- Mobil-özel navigasyon değişiklikleri
