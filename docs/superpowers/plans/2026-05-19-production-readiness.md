# Production Readiness Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Health check endpoint, Docker build optimizasyonu ve SEO temelleri ekleyerek platformu production'a hazır hale getir.

**Architecture:** `/api/health` yeni bir Next.js route handler'dır ve Prisma üzerinden DB bağlantısını doğrular. Middleware'e tek satır erken-dönüş eklenerek health endpoint rate-limit kapsamı dışına çıkarılır. `.dockerignore` ile build context küçültülür. Homepage metadata ve sitemap/robots güncellemeleri Next.js built-in metadata API ile yapılır.

**Tech Stack:** Next.js 15 App Router, TypeScript, Prisma, Docker Compose

---

## Dosya Haritası

| Dosya | İşlem | Sorumluluk |
|-------|-------|------------|
| `app/api/health/route.ts` | Oluştur | DB health check endpoint |
| `middleware.ts` | Düzenle | `/api/health` için rate-limit istisnası |
| `docker-compose.prod.yml` | Düzenle | App container healthcheck |
| `.dockerignore` | Oluştur | Build context optimizasyonu |
| `app/page.tsx` | Düzenle | Homepage metadata export |
| `app/sitemap.ts` | Düzenle | `/about` ve `/contact` ekle |
| `app/robots.ts` | Düzenle | `/about` ve `/contact` allow listesine ekle |

---

## Task 1: Health Endpoint + Middleware + Docker Healthcheck

**Files:**
- Create: `app/api/health/route.ts`
- Modify: `middleware.ts`
- Modify: `docker-compose.prod.yml`

- [ ] **Adım 1: `app/api/health/route.ts` dosyasını oluştur**

```ts
import { NextResponse } from 'next/server'
import { prisma } from '@/backend/db'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`
    return NextResponse.json({ status: 'ok', db: 'ok', uptime: process.uptime() })
  } catch {
    return NextResponse.json({ status: 'error', db: 'unreachable' }, { status: 503 })
  }
}
```

- [ ] **Adım 2: `middleware.ts`'e health endpoint istisnası ekle**

Mevcut `middleware.ts` dosyasını aç. `export default auth(...)` callback'inin içindeki `const session = ...` satırından hemen **sonra**, rate limiting bloğundan **önce** şu satırı ekle:

```ts
  // Health endpoint — rate limit ve auth dışı tut
  if (path === '/api/health') return NextResponse.next()
```

Güncellenmiş dosyanın tamamı:

```ts
import NextAuth from 'next-auth'
import { authConfig } from '@/backend/auth.config'
import { NextResponse, NextRequest } from 'next/server'
import { loginRateLimit, applyRateLimit, generalRateLimit } from '@/backend/lib/rate-limit'

const { auth } = NextAuth(authConfig)

export default auth((req: NextRequest & { auth: unknown }) => {
  const { nextUrl } = req
  const path = nextUrl.pathname
  const session = (req as { auth?: { user?: { role?: string } } }).auth

  // Health endpoint — rate limit ve auth dışı tut
  if (path === '/api/health') return NextResponse.next()

  // Rate limiting for API routes
  if (path.startsWith('/api/')) {
    let limited: NextResponse | null = null
    if (path.includes('/auth/')) {
      limited = loginRateLimit(req)
    } else if (path === '/api/applications' && req.method === 'POST') {
      limited = applyRateLimit(req)
    } else {
      limited = generalRateLimit(req)
    }
    if (limited) return limited
  }

  // Auth protection
  if (path.startsWith('/student')) {
    if (!session) return NextResponse.redirect(new URL('/login', nextUrl))
  }

  if (path.startsWith('/admin')) {
    if (!session) return NextResponse.redirect(new URL('/login', nextUrl))
    if (session?.user?.role !== 'ADMIN') return NextResponse.redirect(new URL('/', nextUrl))
  }

  return NextResponse.next()
})

export const config = {
  matcher: ['/student/:path*', '/admin/:path*', '/api/:path*'],
}
```

- [ ] **Adım 3: `docker-compose.prod.yml` — app servisine healthcheck ekle**

`docker-compose.prod.yml` dosyasını aç. `app:` servisinin `volumes:` bloğundan hemen **sonra** şu satırları ekle (aynı girinti seviyesinde):

```yaml
    healthcheck:
      test: ["CMD-SHELL", "node -e \"require('http').get('http://localhost:3000/api/health', (r) => process.exit(r.statusCode === 200 ? 0 : 1)).on('error', () => process.exit(1))\""]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s
```

Güncellenmiş `app:` servisi şu şekilde görünmeli:

```yaml
  app:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: edux_app
    restart: always
    depends_on:
      postgres:
        condition: service_healthy
    environment:
      DATABASE_URL: postgresql://${POSTGRES_USER:-edux}:${POSTGRES_PASSWORD}@postgres:5432/${POSTGRES_DB:-edux}
      NEXTAUTH_SECRET: ${NEXTAUTH_SECRET:?NEXTAUTH_SECRET is required}
      NEXTAUTH_URL: ${NEXTAUTH_URL:?NEXTAUTH_URL is required}
      MAIL_FROM_NAME: ${MAIL_FROM_NAME:-EDU-X Academy}
      MAIL_FROM_EMAIL: ${MAIL_FROM_EMAIL:-no-reply@edux.com}
      SMTP_HOST: ${SMTP_HOST:-}
      SMTP_PORT: ${SMTP_PORT:-465}
      SMTP_USER: ${SMTP_USER:-}
      SMTP_PASS: ${SMTP_PASS:-}
      SMTP_SECURE: ${SMTP_SECURE:-ssl}
      BANK_NAME: ${BANK_NAME:-Halkbank}
      BANK_IBAN: ${BANK_IBAN:-}
      NEXT_PUBLIC_BASE_URL: ${NEXTAUTH_URL}
    ports:
      - "${APP_PORT:-3000}:3000"
    volumes:
      - uploads:/app/storage/uploads
      - logs:/app/storage/logs
    healthcheck:
      test: ["CMD-SHELL", "node -e \"require('http').get('http://localhost:3000/api/health', (r) => process.exit(r.statusCode === 200 ? 0 : 1)).on('error', () => process.exit(1))\""]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s
    networks:
      - edux_net
```

- [ ] **Adım 4: TypeScript kontrolü**

```bash
npx tsc --noEmit 2>&1 | head -20
```

Çıktı boş olmalı (hata yok).

- [ ] **Adım 5: Commit**

```bash
git add app/api/health/route.ts middleware.ts docker-compose.prod.yml
git commit -m "feat: /api/health endpoint, middleware istisnası, docker healthcheck"
```

---

## Task 2: `.dockerignore` Oluştur

**Files:**
- Create: `.dockerignore`

- [ ] **Adım 1: `.dockerignore` dosyasını proje kökünde oluştur**

```
# Bağımlılıklar ve build çıktıları
node_modules
.next
out

# Git
.git
.gitignore

# Ortam dosyaları (.env.example dahil edilir)
.env
.env.local
.env.*.local

# Geliştirme araçları ve dökümanlar
docs/
scripts/
stitch_extracted/
.playwright-mcp/

# Arşiv dosyaları
*.zip

# Test ekran görüntüleri (kök dizindeki)
*-check.png
new-*.png
step-*.png
track-*.png
test-*.png

# Markdown (README hariç)
*.md
!README.md
```

- [ ] **Adım 2: Build context boyutunu doğrula**

Aşağıdaki komutla `.dockerignore` olmadan ve olduğunda kapsanan dosyaları kontrol et:

```bash
find . -not -path './.git/*' -not -path './node_modules/*' -name "*.png" | head -20
```

Çıktıda `public/` içindeki PNG'ler (icon-192.png, icon-512.png, owl-mascot.png) görünmeli; root seviyesindeki test PNG'leri görünmemeli.

- [ ] **Adım 3: Commit**

```bash
git add .dockerignore
git commit -m "chore: .dockerignore — build context optimizasyonu"
```

---

## Task 3: Homepage Metadata

**Files:**
- Modify: `app/page.tsx`

- [ ] **Adım 1: `app/page.tsx`'in başına metadata import ve export ekle**

Dosyanın mevcut ilk satırı `import Link from 'next/link'` ile başlıyor. En üste şu iki satırı ekle:

```ts
import type { Metadata } from 'next'
```

Ardından importların hemen altına, `const tracks = [` satırından **önce** şu bloğu ekle:

```ts
export const metadata: Metadata = {
  title: 'Kariyerinizde Seviye Atlayın',
  description:
    'AI, VR ve Yazılım alanlarında seçkin eğitimler. Seçici başvuru, küçük kohortlar, proje bazlı öğrenme ile kariyerinizi dönüştürün.',
}
```

`app/layout.tsx`'teki template `'%s | EDU-X Academy'` bu title ile birleşerek `'Kariyerinizde Seviye Atlayın | EDU-X Academy'` başlığını üretir.

- [ ] **Adım 2: TypeScript kontrolü**

```bash
npx tsc --noEmit 2>&1 | head -20
```

Hata yoksa devam et.

- [ ] **Adım 3: Commit**

```bash
git add app/page.tsx
git commit -m "feat: homepage metadata — title ve description"
```

---

## Task 4: Sitemap + Robots Güncelleme

**Files:**
- Modify: `app/sitemap.ts`
- Modify: `app/robots.ts`

- [ ] **Adım 1: `app/sitemap.ts`'e `/about` ve `/contact` ekle**

Mevcut `sitemap.ts` dosyasını aç. `return [` bloğunun sonuna, `]` kapanış parantezinden önce şu iki girişi ekle:

```ts
    {
      url: `${BASE_URL}/about`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.5,
    },
```

Güncellenmiş dosyanın tamamı:

```ts
import { MetadataRoute } from 'next'

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://edux.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  return [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${BASE_URL}/application/apply`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/tracks/vr`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/tracks/ai`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/tracks/code`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/vr/gallery`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/login`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/register`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]
}
```

- [ ] **Adım 2: `app/robots.ts`'e `/about` ve `/contact` ekle**

Mevcut `allow` dizisini bul ve `/about`, `/contact` ekle:

```ts
import { MetadataRoute } from 'next'

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://edux.com'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/application/apply',
          '/tracks/',
          '/vr/gallery',
          '/login',
          '/register',
          '/privacy',
          '/terms',
          '/about',
          '/contact',
        ],
        disallow: ['/admin/', '/student/', '/api/', '/reset-password/'],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  }
}
```

- [ ] **Adım 3: TypeScript kontrolü**

```bash
npx tsc --noEmit 2>&1 | head -20
```

- [ ] **Adım 4: Commit**

```bash
git add app/sitemap.ts app/robots.ts
git commit -m "feat: sitemap ve robots — /about ve /contact eklendi"
```

---

## Genel Doğrulama

- [ ] `GET /api/health` → `{ status: 'ok', db: 'ok', uptime: <number> }` döndürüyor
- [ ] `GET /api/health` → middleware rate limit **uygulanmıyor** (401 veya 429 dönmüyor)
- [ ] `GET /sitemap.xml` → `/about` ve `/contact` URL'leri içeriyor
- [ ] `GET /robots.txt` → `/about` ve `/contact` allow listesinde
- [ ] Anasayfa `<title>` → `Kariyerinizde Seviye Atlayın | EDU-X Academy`
- [ ] `.dockerignore` mevcut, root-level test PNG'leri dışarıda
- [ ] `docker-compose.prod.yml` app servisi `healthcheck` bloğu içeriyor
- [ ] `npx tsc --noEmit` — sıfır hata
