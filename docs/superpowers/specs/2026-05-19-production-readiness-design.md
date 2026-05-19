# Production Readiness — Tasarım Dokümanı

**Tarih:** 2026-05-19  
**Sprint:** d — Production Readiness  
**Durum:** Onaylandı

---

## Özet

Üç bağımsız iyileştirme:

1. **`/api/health` Endpoint** — Docker health check ve monitoring için DB bağlantısını doğrulayan endpoint
2. **`.dockerignore`** — Docker build context'ini küçülterek image oluşturma süresini kısaltan dosya
3. **Homepage Metadata + Sitemap Doğrulama** — Anasayfa için sayfa düzeyinde metadata, sitemap/robots güncellemesi

---

## 1. `/api/health` Endpoint

**Dosya:** `app/api/health/route.ts` (yeni)

**Davranış:**
- `GET /api/health` — auth gerektirmez
- `prisma.$queryRaw\`SELECT 1\`` ile DB bağlantısını test eder
- Başarıda: HTTP 200, `{ status: 'ok', db: 'ok', uptime: number }`
- DB hatasında: HTTP 503, `{ status: 'error', db: 'unreachable' }`

**Middleware:**
- `middleware.ts`'deki rate-limit ve auth matcher'ı `/api/health`'i kapsamamalı
- Mevcut matcher: `/api/:path*` — health endpoint'i için istisna eklenir: `/api/(?!health).*`

**`docker-compose.prod.yml` güncellemesi:**
```yaml
healthcheck:
  test: ["CMD", "wget", "-qO-", "http://localhost:3000/api/health"]
  interval: 30s
  timeout: 10s
  retries: 3
  start_period: 40s
```

---

## 2. `.dockerignore`

**Dosya:** `.dockerignore` (proje kökünde, yeni)

**Dışarıda bırakılanlar:**
```
.git
.gitignore
node_modules
.env
.env.local
.env.*.local
docs/
scripts/
*.png
*.jpg
*.zip
stitch_extracted/
.playwright-mcp/
*.md
!README.md
```

**Not:** `.env.example` dahil edilir (Docker içinde referans için değil, repo tutarlılığı için — production'da `.env` ayrı mount edilir). `public/` ve `app/` dahil — build için gerekli.

---

## 3. Homepage Metadata + Sitemap Doğrulama

### 3.1 Homepage Metadata

**Dosya:** `app/page.tsx`

Mevcut durumda `app/page.tsx` metadata export içermiyor; layout template'i (`'%s | EDU-X Academy'`) başlığı boş bırakıyor — tarayıcı sadece `EDU-X Academy` gösterir.

Eklenecek:

```ts
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Kariyerinizde Seviye Atlayın',
  description:
    'Türkiye\'nin en seçici dijital eğitim platformu. AI, VR ve Yazılım alanlarında elit eğitimler, sertifika programları ve kariyer desteği.',
  openGraph: {
    title: 'EDU-X Academy — Kariyerinizde Seviye Atlayın',
    description:
      'AI, VR ve Yazılım alanlarında seçkin eğitimler. Başvurunuzu yapın, kariyerinizi dönüştürün.',
    url: '/',
    images: [{ url: '/logo-edux.svg', width: 512, height: 512, alt: 'EDU-X Academy' }],
  },
}
```

`app/page.tsx` `'use client'` direktifi **içermediğinden** metadata export desteklenir.

### 3.2 Sitemap Güncellemesi

**Dosya:** `app/sitemap.ts`

Mevcut sitemap'te eksik olan `/about` ve `/contact` sayfaları eklenecek:

```ts
{ url: `${BASE_URL}/about`,   lastModified: now, changeFrequency: 'yearly',  priority: 0.5 },
{ url: `${BASE_URL}/contact`, lastModified: now, changeFrequency: 'yearly',  priority: 0.5 },
```

### 3.3 Robots Güncellemesi

**Dosya:** `app/robots.ts`

`allow` listesine `/about` ve `/contact` eklenir:

```ts
allow: ['/', '/application/apply', '/tracks/', '/vr/gallery', '/login', '/register', '/privacy', '/terms', '/about', '/contact'],
```

---

## Dosya Değişiklikleri

| Dosya | İşlem |
|-------|-------|
| `app/api/health/route.ts` | Yeni — DB health check endpoint |
| `middleware.ts` | Düzenle — health endpoint'i rate-limit dışı tut |
| `docker-compose.prod.yml` | Düzenle — healthcheck komutu güncelle |
| `.dockerignore` | Yeni — build context optimizasyonu |
| `app/page.tsx` | Düzenle — metadata export ekle |
| `app/sitemap.ts` | Düzenle — `/about`, `/contact` ekle |
| `app/robots.ts` | Düzenle — `/about`, `/contact` allow listesine ekle |

---

## Kapsam Dışı

- Content Security Policy headers (iframe/video embed ile çakışma riski, ayrı sprint)
- Sunucu tarafı hata loglama servisi (Sentry vb.)
- Database connection pooling (PgBouncer)
- CI/CD pipeline
