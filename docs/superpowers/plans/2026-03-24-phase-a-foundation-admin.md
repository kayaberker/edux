# EDU-X Faz A — Altyapı + Tasarım Sistemi + Admin Panel

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Cyberpunk tasarım sistemi kur, DB şemasını güncelle, eksiksiz admin panelini inşa et (sidebar layout + 12 sayfa).

**Architecture:** Next.js 15 App Router. Admin sayfaları `app/admin/layout.tsx` altında sidebar+topbar layout alır. Tasarım sistemi `frontend/components/ui/` ve `app/globals.css` üzerinden sağlanır. Yeni DB modelleri Prisma migration ile eklenir. Her admin CRUD sayfası Server Component (veri okuma) + Client Action Component (mutasyon) pattern'ini izler.

**Tech Stack:** Next.js 15, Prisma 6, PostgreSQL, NextAuth v5, Tailwind CSS 3, Zod, bcryptjs, Nodemailer

---

## Dosya Haritası

### Değiştirilecek Dosyalar
- `tailwind.config.ts` — `frontend/` dizini content path'e ekle, cyberpunk renkler ekle
- `app/globals.css` — cyberpunk CSS değişkenleri, animasyonlar, utility sınıflar
- `prisma/schema.prisma` — yeni modeller + alan güncellemeleri
- `frontend/components/ui/button.tsx` — cyber variants ekle
- `frontend/components/ui/card.tsx` — cyber variants ekle
- `frontend/components/ui/input.tsx` — cyber theme
- `frontend/components/ui/table.tsx` — cyber theme
- `app/layout.tsx` — public layout güncelle (yeni nav)

### Oluşturulacak Dosyalar
- `frontend/components/ui/badge.tsx` — CyberBadge
- `frontend/components/ui/modal.tsx` — CyberModal
- `frontend/components/ui/toast.tsx` — Toast notifications
- `frontend/components/ui/stat-card.tsx` — İstatistik kartı
- `frontend/components/layout/admin-sidebar.tsx` — Admin sol menü
- `frontend/components/layout/admin-topbar.tsx` — Admin üst bar
- `frontend/components/cyber/glow-text.tsx` — Neon glow başlık
- `frontend/components/cyber/cyber-grid.tsx` — Arka plan grid animasyonu
- `frontend/components/cyber/terminal-text.tsx` — Typing efekti
- `app/admin/layout.tsx` — Admin layout (sidebar + topbar)
- `app/admin/courses/page.tsx` — Kurs listesi
- `app/admin/courses/course-form.tsx` — Kurs oluştur/düzenle
- `app/admin/courses/course-actions.tsx` — Sil/yayınla actions
- `app/admin/users/page.tsx` — Kullanıcı listesi
- `app/admin/users/user-actions.tsx` — Rol değiştir
- `app/admin/enrollments/page.tsx` — Kayıt listesi
- `app/admin/enrollments/enrollment-actions.tsx` — Erişim güncelle
- `app/admin/payment-requests/page.tsx` — Ödeme talepleri
- `app/admin/payment-requests/payment-request-form.tsx`
- `app/admin/certificates/page.tsx` — Sertifika yönetimi
- `app/admin/announcements/page.tsx` — Duyurular
- `app/admin/reports/page.tsx` — Raporlar (basit istatistik)
- `app/admin/settings/page.tsx` — Ayarlar (tabbed)
- `app/admin/settings/_components/SmtpForm.tsx`
- `app/admin/settings/_components/PaymentForm.tsx`
- `app/admin/settings/_components/SiteForm.tsx`
- `app/admin/settings/_components/SeoForm.tsx`
- `app/admin/settings/_components/AnalyticsForm.tsx`
- `app/admin/settings/_components/SecurityForm.tsx`
- `app/admin/settings/_components/NotificationsForm.tsx`
- `app/admin/settings/_components/IntegrationsForm.tsx`
- `app/admin/settings/actions.ts` — Server Actions (ayar kaydet)
- `app/api/admin/courses/route.ts` — Kurs CRUD API
- `app/api/admin/courses/[id]/route.ts`
- `app/api/admin/users/route.ts` — Kullanıcı listesi
- `app/api/admin/users/[id]/route.ts` — Rol/durum güncelle
- `app/api/admin/enrollments/route.ts`
- `app/api/admin/enrollments/[id]/route.ts`
- `app/api/admin/payment-requests/route.ts`
- `app/api/admin/settings/route.ts` — Ayar okuma/yazma
- `app/api/admin/settings/smtp-test/route.ts` — SMTP test
- `app/api/admin/reports/route.ts`
- `app/api/admin/announcements/route.ts`
- `backend/modules/settings/settings.service.ts`
- `backend/modules/notifications/notification.service.ts`
- `backend/lib/bigint.ts` — BigInt serialization utility
- `backend/lib/rate-limit.ts` — Rate limiting middleware
- `middleware.ts` — Rate limiting + auth kontrolü güncelle
- `app/reset-password/page.tsx`
- `app/reset-password/confirm/page.tsx`
- `app/api/auth/reset-password/route.ts`
- `app/api/auth/reset-password/confirm/route.ts`
- `app/privacy/page.tsx` — KVKK
- `app/terms/page.tsx` — Kullanım koşulları

---

## Task 1: Tailwind + CSS Cyberpunk Tasarım Sistemi

**Files:**
- Modify: `tailwind.config.ts`
- Modify: `app/globals.css`

- [ ] **Step 1: tailwind.config.ts güncelle**

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './frontend/**/*.{js,ts,jsx,tsx,mdx}',  // EKLENDİ
  ],
  theme: {
    extend: {
      colors: {
        // Cyberpunk palette
        'cyber-bg':     '#050810',
        'cyber-bg-2':   '#080d1a',
        'cyber-card':   '#0d1425',
        'cyber-card-2': '#111b30',
        'cyber-border': '#1a2a4a',
        'cyber-green':  '#00ffc8',
        'cyber-blue':   '#00c8ff',
        'cyber-pink':   '#ff00c8',
        'cyber-yellow': '#ffc800',
        'cyber-red':    '#ff4466',
        'cyber-text':   '#e0f0ff',
        'cyber-muted':  '#5a7a9a',
        // Eski renkler korunuyor (mevcut sayfalar bozulmasın)
        bg: '#050810',
        card: '#0d1425',
        'card-border': '#1a2a4a',
        text: '#e0f0ff',
        'text-muted': '#5a7a9a',
        accent: '#00ffc8',
        'accent-btn': '#00c8a0',
        'border-light': '#1a2a4a',
        'error-bg': '#1a0812',
        'error-border': '#ff4466',
        'error-text': '#ff9ab0',
        'success-bg': '#001a12',
        'success-border': '#00ffc8',
        'success-text': '#00ffc8',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      borderRadius: {
        card: '8px',
        cyber: '4px',
      },
      boxShadow: {
        'cyber-green': '0 0 12px rgba(0,255,200,0.3), 0 0 24px rgba(0,255,200,0.15)',
        'cyber-blue':  '0 0 12px rgba(0,200,255,0.3), 0 0 24px rgba(0,200,255,0.15)',
        'cyber-pink':  '0 0 12px rgba(255,0,200,0.3), 0 0 24px rgba(255,0,200,0.15)',
        'cyber-sm':    '0 0 6px rgba(0,255,200,0.2)',
      },
      animation: {
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
        'scan-line':  'scan-line 3s linear infinite',
        'flicker':    'flicker 8s ease-in-out infinite',
        'grid-flow':  'grid-flow 4s linear infinite',
        'slide-in-left': 'slide-in-left 0.3s ease-out',
        'fade-in':    'fade-in 0.2s ease-out',
      },
      keyframes: {
        'glow-pulse': {
          '0%,100%': { boxShadow: '0 0 8px rgba(0,255,200,0.25)' },
          '50%':      { boxShadow: '0 0 20px rgba(0,255,200,0.5), 0 0 40px rgba(0,255,200,0.25)' },
        },
        'scan-line': {
          '0%':   { top: '-2px', opacity: '0.8' },
          '100%': { top: '100%', opacity: '0' },
        },
        'flicker': {
          '0%,100%': { opacity: '1' },
          '95%':     { opacity: '0.97' },
          '96%':     { opacity: '0.82' },
          '97%':     { opacity: '1' },
        },
        'grid-flow': {
          '0%':   { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '40px 40px' },
        },
        'slide-in-left': {
          '0%':   { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        'fade-in': {
          '0%':   { opacity: '0', transform: 'translateY(-4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
```

- [ ] **Step 2: globals.css güncelle**

```css
/* app/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Google Fonts — JetBrains Mono */
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=Inter:wght@400;500;600;700;800&display=swap');

:root {
  --cyber-bg: #050810;
  --cyber-card: #0d1425;
  --cyber-border: #1a2a4a;
  --cyber-green: #00ffc8;
  --cyber-blue: #00c8ff;
  --cyber-pink: #ff00c8;
  --cyber-yellow: #ffc800;
}

body {
  background-color: var(--cyber-bg);
  color: #e0f0ff;
  font-family: 'Inter', system-ui, sans-serif;
  min-height: 100vh;
  /* Subtle grid arka plan */
  background-image:
    linear-gradient(rgba(0,255,200,0.015) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,255,200,0.015) 1px, transparent 1px);
  background-size: 40px 40px;
}

/* Scrollbar */
::-webkit-scrollbar { width: 4px; height: 4px; }
::-webkit-scrollbar-track { background: #050810; }
::-webkit-scrollbar-thumb { background: #1a2a4a; border-radius: 2px; }
::-webkit-scrollbar-thumb:hover { background: #00ffc840; }

/* Cyber Components */
@layer components {
  .cyber-card {
    @apply bg-cyber-card border border-cyber-border rounded-cyber p-4
           hover:border-cyber-green/30 transition-colors duration-200;
  }

  .cyber-card-glow {
    @apply cyber-card hover:shadow-cyber-sm;
  }

  .cyber-btn {
    @apply border border-cyber-green text-cyber-green font-mono text-xs
           uppercase tracking-widest px-4 py-2 rounded-cyber
           hover:bg-cyber-green hover:text-black
           transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed;
  }

  .cyber-btn-blue {
    @apply border border-cyber-blue text-cyber-blue font-mono text-xs
           uppercase tracking-widest px-4 py-2 rounded-cyber
           hover:bg-cyber-blue hover:text-black
           transition-all duration-150;
  }

  .cyber-btn-danger {
    @apply border border-cyber-red text-cyber-red font-mono text-xs
           uppercase tracking-widest px-4 py-2 rounded-cyber
           hover:bg-cyber-red hover:text-white
           transition-all duration-150;
  }

  .cyber-badge {
    @apply font-mono text-[10px] uppercase tracking-widest
           border px-2 py-0.5 rounded-sm;
  }
  .cyber-badge-green  { @apply border-cyber-green/60 text-cyber-green bg-cyber-green/10; }
  .cyber-badge-blue   { @apply border-cyber-blue/60 text-cyber-blue bg-cyber-blue/10; }
  .cyber-badge-yellow { @apply border-cyber-yellow/60 text-cyber-yellow bg-cyber-yellow/10; }
  .cyber-badge-pink   { @apply border-cyber-pink/60 text-cyber-pink bg-cyber-pink/10; }
  .cyber-badge-red    { @apply border-cyber-red/60 text-cyber-red bg-cyber-red/10; }
  .cyber-badge-muted  { @apply border-cyber-border text-cyber-muted bg-cyber-card-2; }

  .cyber-input {
    @apply w-full bg-cyber-bg-2 border border-cyber-border rounded-cyber
           px-3 py-2 text-cyber-text text-sm font-mono
           placeholder:text-cyber-muted
           focus:outline-none focus:border-cyber-green/60 focus:ring-1 focus:ring-cyber-green/30
           transition-colors;
  }

  .cyber-label {
    @apply font-mono text-[10px] uppercase tracking-widest text-cyber-muted mb-1 block;
  }

  .cyber-table th {
    @apply font-mono text-[10px] uppercase tracking-widest text-cyber-muted
           border-b border-cyber-border px-4 py-2 text-left;
  }
  .cyber-table td {
    @apply px-4 py-3 text-sm border-b border-cyber-border/50 text-cyber-text;
  }
  .cyber-table tr:hover td { @apply bg-cyber-card-2/50; }

  .cyber-section-title {
    @apply font-mono text-[11px] uppercase tracking-widest text-cyber-green
           mb-4 flex items-center gap-2;
  }
  .cyber-section-title::before {
    content: '//';
    @apply text-cyber-muted;
  }

  .cyber-stat-value {
    @apply text-3xl font-mono font-bold text-cyber-text leading-none;
  }
  .cyber-stat-label {
    @apply font-mono text-[9px] uppercase tracking-widest text-cyber-muted mt-1;
  }
}

/* Scan line efekti (decorative) */
.cyber-scan::after {
  content: '';
  position: absolute;
  left: 0; right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, rgba(0,255,200,0.3), transparent);
  animation: scan-line 4s linear infinite;
  pointer-events: none;
}

/* Glow border */
.cyber-glow-green { box-shadow: 0 0 0 1px rgba(0,255,200,0.5), 0 0 12px rgba(0,255,200,0.2); }
.cyber-glow-blue  { box-shadow: 0 0 0 1px rgba(0,200,255,0.5), 0 0 12px rgba(0,200,255,0.2); }

/* Terminal cursor blink */
.cyber-cursor::after {
  content: '_';
  animation: flicker 1.2s step-end infinite;
  color: #00ffc8;
}

/* Legacy compat (mevcut sayfalar için) */
.bg-card { background-color: #0d1425; }
.border-card-border { border-color: #1a2a4a; }
.rounded-card { border-radius: 8px; }
.text-accent { color: #00ffc8; }
.text-text { color: #e0f0ff; }
.text-text-muted { color: #5a7a9a; }
.bg-accent-btn { background-color: #00c8a0; }
```

- [ ] **Step 3: Geliştirme sunucusunu başlat ve stillerin uygulandığını doğrula**

```bash
cd /c/Users/Berker/Desktop/Edux && npm run dev
```
Beklenti: Sunucu hatasız başlar, mevcut sayfalar hala çalışır.

- [ ] **Step 4: Commit**

```bash
cd /c/Users/Berker/Desktop/Edux
git add tailwind.config.ts app/globals.css
git commit -m "feat: cyberpunk design system — tailwind config + CSS variables"
```

---

## Task 2: Prisma Schema Güncellemesi + Migration

**Files:**
- Modify: `prisma/schema.prisma`

- [ ] **Step 1: schema.prisma'ya yeni modeller ekle**

Spec'teki tüm yeni modelleri ekle: `Setting`, `Certificate`, `Notification`, `PasswordResetToken`, `Announcement`.

User modeline ekle:
```prisma
avatarUrl       String?  @map("avatar_url") @db.VarChar(500)
phone           String?  @db.VarChar(30)
isEmailVerified Boolean  @default(false) @map("is_email_verified")
lastLoginAt     DateTime? @map("last_login_at")
// İlişkiler:
certificates    Certificate[]
notifications   Notification[]
passwordResetTokens PasswordResetToken[]
settingUpdates  Setting[] @relation("SettingUpdates")
```

Course modeline ekle:
```prisma
slug         String  @unique @db.VarChar(200)
thumbnailUrl String? @map("thumbnail_url") @db.VarChar(500)
level        String? @db.VarChar(40)
isPublished  Boolean @default(false) @map("is_published")
maxStudents  Int?    @map("max_students")
duration     Int?
// İlişkiler:
certificates  Certificate[]
announcements Announcement[]
```

CourseEnrollment modeline ekle:
```prisma
completionPercent Int      @default(0) @map("completion_percent")
completedAt       DateTime? @map("completed_at")
```

- [ ] **Step 2: Docker container çalışıyor mu kontrol et**

```bash
docker ps | grep edux
```
Beklenti: `edux_postgres` container RUNNING durumunda görünür.
Değilse: `docker compose up -d`

- [ ] **Step 3: Migration çalıştır**

```bash
cd /c/Users/Berker/Desktop/Edux
npx prisma migrate dev --name "add-new-models-and-fields"
```
Beklenti: Migration başarıyla çalışır, yeni tablolar oluşur.

- [ ] **Step 4: Prisma client'ı yeniden üret**

```bash
npx prisma generate
```

- [ ] **Step 5: Commit**

```bash
git add prisma/
git commit -m "feat: add Setting, Certificate, Notification, PasswordResetToken, Announcement models"
```

---

## Task 3: BigInt Utility + Backend Altyapı

**Files:**
- Create: `backend/lib/bigint.ts`
- Create: `backend/lib/rate-limit.ts`
- Create: `backend/modules/settings/settings.service.ts`

- [ ] **Step 1: BigInt utility oluştur**

```typescript
// backend/lib/bigint.ts
/**
 * JSON.stringify BigInt değerlerini string'e çevirir.
 * API response'larında kullan: NextResponse.json(serialize(data))
 */
export function serialize<T>(data: T): T {
  return JSON.parse(JSON.stringify(data, (_, v) =>
    typeof v === 'bigint' ? v.toString() : v
  ))
}

export function bigIntId(id: string | number): bigint {
  return BigInt(id)
}
```

- [ ] **Step 2: Rate limiting utility oluştur**

```typescript
// backend/lib/rate-limit.ts
import { NextRequest, NextResponse } from 'next/server'

interface RateLimitConfig {
  windowMs: number   // milisaniye
  max: number        // pencere başına max istek
}

// In-memory store (production'da Redis kullanılmalı)
const store = new Map<string, { count: number; resetAt: number }>()

export function rateLimit(config: RateLimitConfig) {
  return function check(req: NextRequest): NextResponse | null {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
              || req.headers.get('x-real-ip')
              || 'unknown'
    const key = `${req.nextUrl.pathname}:${ip}`
    const now = Date.now()
    const entry = store.get(key)

    if (!entry || now > entry.resetAt) {
      store.set(key, { count: 1, resetAt: now + config.windowMs })
      return null
    }

    entry.count++
    if (entry.count > config.max) {
      return NextResponse.json(
        { error: 'Çok fazla istek. Lütfen bekleyin.' },
        { status: 429 }
      )
    }
    return null
  }
}

export const loginRateLimit   = rateLimit({ windowMs: 60_000,     max: 5  })
export const applyRateLimit   = rateLimit({ windowMs: 3_600_000,  max: 10 })
export const generalRateLimit = rateLimit({ windowMs: 60_000,     max: 60 })
```

- [ ] **Step 3: Settings service oluştur**

```typescript
// backend/modules/settings/settings.service.ts
import { prisma } from '@/backend/db'

type SettingGroup =
  | 'site' | 'smtp' | 'payment' | 'seo'
  | 'analytics' | 'security' | 'notifications' | 'integrations'

export async function getSettings(group: SettingGroup): Promise<Record<string, string>> {
  const rows = await prisma.setting.findMany({ where: { group } })
  return Object.fromEntries(rows.map(r => [r.key, r.value ?? '']))
}

export async function getSetting(group: SettingGroup, key: string): Promise<string | null> {
  const row = await prisma.setting.findUnique({ where: { group_key: { group, key } } })
  return row?.value ?? null
}

export async function setSetting(
  group: SettingGroup,
  key: string,
  value: string,
  opts?: { isSecret?: boolean; updatedById?: bigint }
): Promise<void> {
  await prisma.setting.upsert({
    where: { group_key: { group, key } },
    create: { group, key, value, isSecret: opts?.isSecret ?? false, updatedById: opts?.updatedById },
    update: { value, updatedById: opts?.updatedById },
  })
}

export async function setSettings(
  group: SettingGroup,
  values: Record<string, string>,
  opts?: { secretKeys?: string[]; updatedById?: bigint }
): Promise<void> {
  await Promise.all(
    Object.entries(values).map(([key, value]) =>
      setSetting(group, key, value, {
        isSecret: opts?.secretKeys?.includes(key) ?? false,
        updatedById: opts?.updatedById,
      })
    )
  )
}
```

- [ ] **Step 4: Commit**

```bash
git add backend/lib/ backend/modules/settings/
git commit -m "feat: bigint utility, rate limiter, settings service"
```

---

## Task 4: UI Bileşenleri — Cyberpunk Theme

**Files:**
- Modify: `frontend/components/ui/button.tsx`
- Modify: `frontend/components/ui/card.tsx`
- Modify: `frontend/components/ui/input.tsx`
- Modify: `frontend/components/ui/table.tsx`
- Create: `frontend/components/ui/badge.tsx`
- Create: `frontend/components/ui/modal.tsx`
- Create: `frontend/components/ui/stat-card.tsx`

- [ ] **Step 1: button.tsx güncelle**

```tsx
// frontend/components/ui/button.tsx
import { ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost'
type Size    = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
}

const variants: Record<Variant, string> = {
  primary:   'cyber-btn',
  secondary: 'cyber-btn-blue',
  danger:    'cyber-btn-danger',
  ghost:     'border border-cyber-border text-cyber-muted font-mono text-xs uppercase tracking-widest px-4 py-2 rounded-cyber hover:border-cyber-text/50 hover:text-cyber-text transition-all',
}

const sizes: Record<Size, string> = {
  sm: 'px-3 py-1 text-[10px]',
  md: '',
  lg: 'px-6 py-3 text-xs',
}

export function Button({ variant = 'primary', size = 'md', className = '', children, ...props }: ButtonProps) {
  return (
    <button
      className={`${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
```

- [ ] **Step 2: card.tsx güncelle**

```tsx
// frontend/components/ui/card.tsx
import { HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  glow?: boolean
}

export function Card({ className = '', glow = false, children, ...props }: CardProps) {
  return (
    <div
      className={`cyber-card ${glow ? 'hover:shadow-cyber-sm' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
```

- [ ] **Step 3: badge.tsx oluştur**

```tsx
// frontend/components/ui/badge.tsx
type BadgeVariant = 'green' | 'blue' | 'yellow' | 'pink' | 'red' | 'muted'

const STATUS_MAP: Record<string, BadgeVariant> = {
  ACTIVE: 'green', APPROVED: 'green', VERIFIED: 'green', PAID: 'green',
  PENDING: 'yellow', SENT: 'blue',
  PAUSED: 'yellow', EXPIRED: 'yellow',
  REVOKED: 'red', REJECTED: 'red', CANCELLED: 'red',
  ADMIN: 'pink', INSTRUCTOR: 'blue', STUDENT: 'muted',
  VR: 'pink', AI: 'blue', CODE: 'green',
}

export function Badge({ status, label }: { status: string; label?: string }) {
  const variant = STATUS_MAP[status] ?? 'muted'
  return (
    <span className={`cyber-badge cyber-badge-${variant}`}>
      {label ?? status}
    </span>
  )
}
```

- [ ] **Step 4: stat-card.tsx oluştur**

```tsx
// frontend/components/ui/stat-card.tsx
type StatColor = 'green' | 'blue' | 'yellow' | 'pink'

const colors: Record<StatColor, string> = {
  green:  'text-cyber-green border-cyber-green/20 bg-cyber-green/5',
  blue:   'text-cyber-blue  border-cyber-blue/20  bg-cyber-blue/5',
  yellow: 'text-cyber-yellow border-cyber-yellow/20 bg-cyber-yellow/5',
  pink:   'text-cyber-pink  border-cyber-pink/20  bg-cyber-pink/5',
}

export function StatCard({
  label, value, color = 'green', suffix
}: {
  label: string; value: number | string; color?: StatColor; suffix?: string
}) {
  return (
    <div className={`border rounded-cyber p-4 ${colors[color]}`}>
      <div className="cyber-stat-value">{value}{suffix}</div>
      <div className="cyber-stat-label">{label}</div>
    </div>
  )
}
```

- [ ] **Step 5: modal.tsx oluştur**

```tsx
// frontend/components/ui/modal.tsx
'use client'
import { useEffect } from 'react'

interface ModalProps {
  open: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
}

export function Modal({ open, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-cyber-card border border-cyber-border rounded-cyber w-full max-w-lg mx-4 p-6 animate-fade-in">
        {title && (
          <div className="cyber-section-title mb-6">{title}</div>
        )}
        {children}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-cyber-muted hover:text-cyber-text text-xs font-mono"
        >
          [ESC]
        </button>
      </div>
    </div>
  )
}
```

- [ ] **Step 6: input.tsx güncelle (cyber theme)**

```tsx
// frontend/components/ui/input.tsx
import { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => (
    <div>
      {label && <label className="cyber-label">{label}</label>}
      <input ref={ref} className={`cyber-input ${error ? 'border-cyber-red' : ''} ${className}`} {...props} />
      {error && <p className="font-mono text-[10px] text-cyber-red mt-1">{error}</p>}
    </div>
  )
)
Input.displayName = 'Input'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, className = '', children, ...props }, ref) => (
    <div>
      {label && <label className="cyber-label">{label}</label>}
      <select ref={ref} className={`cyber-input ${className}`} {...props}>
        {children}
      </select>
    </div>
  )
)
Select.displayName = 'Select'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, className = '', ...props }, ref) => (
    <div>
      {label && <label className="cyber-label">{label}</label>}
      <textarea ref={ref} className={`cyber-input resize-y ${className}`} {...props} />
    </div>
  )
)
Textarea.displayName = 'Textarea'
```

- [ ] **Step 7: table.tsx güncelle**

```tsx
// frontend/components/ui/table.tsx
import { HTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from 'react'
import { Badge } from './badge'

export function Table({ children, className = '' }: HTMLAttributes<HTMLTableElement>) {
  return (
    <div className="overflow-x-auto">
      <table className={`cyber-table w-full ${className}`}>{children}</table>
    </div>
  )
}

export function Th({ children, className = '', ...props }: ThHTMLAttributes<HTMLTableCellElement>) {
  return <th className={className} {...props}>{children}</th>
}

export function Td({ children, className = '', ...props }: TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={className} {...props}>{children}</td>
}

export function StatusBadge({ status }: { status: string }) {
  return <Badge status={status} />
}
```

- [ ] **Step 8: Dev server'da bileşenlerin düzgün render edildiğini kontrol et**

`npm run dev` çalışıyorsa `http://localhost:3000` açık, mevcut sayfalar hala görünüyor olmalı.

- [ ] **Step 9: Commit**

```bash
git add frontend/components/ui/
git commit -m "feat: cyberpunk UI components — button, card, input, table, badge, modal, stat-card"
```

---

## Task 5: Admin Layout — Sidebar + Topbar

**Files:**
- Create: `frontend/components/layout/admin-sidebar.tsx`
- Create: `frontend/components/layout/admin-topbar.tsx`
- Create: `app/admin/layout.tsx`

- [ ] **Step 1: admin-sidebar.tsx oluştur**

```tsx
// frontend/components/layout/admin-sidebar.tsx
'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { href: '/admin/dashboard',         label: 'Dashboard',        icon: '◈' },
  { href: '/admin/courses',           label: 'Kurslar',           icon: '◉' },
  { href: '/admin/lessons',           label: 'Dersler',           icon: '▷' },
  { href: '/admin/applications',      label: 'Başvurular',        icon: '◎' },
  { href: '/admin/payment-proofs',    label: 'Dekontlar',         icon: '◆' },
  { href: '/admin/payment-requests',  label: 'Ödeme Talepleri',   icon: '◇' },
  { href: '/admin/enrollments',       label: 'Kayıtlar',          icon: '◈' },
  { href: '/admin/users',             label: 'Kullanıcılar',      icon: '○' },
  { href: '/admin/certificates',      label: 'Sertifikalar',      icon: '✦' },
  { href: '/admin/announcements',     label: 'Duyurular',         icon: '◈' },
  { href: '/admin/reports',           label: 'Raporlar',          icon: '▦' },
  { href: '/admin/settings',          label: 'Ayarlar',           icon: '⚙' },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-56 flex-shrink-0 bg-cyber-bg-2 border-r border-cyber-border flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="h-14 flex items-center px-4 border-b border-cyber-border">
        <span className="font-mono font-bold text-cyber-green text-sm tracking-widest">EDU-X</span>
        <span className="font-mono text-cyber-muted text-[10px] ml-1 tracking-wider">ADMIN</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3">
        {navItems.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + '/')
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-2.5 text-xs font-mono transition-colors
                ${active
                  ? 'text-cyber-green bg-cyber-green/5 border-l-2 border-cyber-green'
                  : 'text-cyber-muted hover:text-cyber-text hover:bg-cyber-card border-l-2 border-transparent'
                }`}
            >
              <span className="text-[10px]">{item.icon}</span>
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-cyber-border">
        <div className="font-mono text-[9px] text-cyber-muted/50 uppercase tracking-widest">
          EDU-X v1.0.0
        </div>
      </div>
    </aside>
  )
}
```

- [ ] **Step 2: admin-topbar.tsx oluştur**

```tsx
// frontend/components/layout/admin-topbar.tsx
import { auth } from '@/backend/auth'
import { signOut } from '@/backend/auth'

export async function AdminTopbar() {
  const session = await auth()

  return (
    <header className="h-14 bg-cyber-bg-2 border-b border-cyber-border flex items-center justify-between px-6 sticky top-0 z-10">
      {/* Sol: Sistem durumu */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-cyber-green animate-pulse" />
          <span className="font-mono text-[10px] text-cyber-green/70 uppercase tracking-widest">
            Sistem Aktif
          </span>
        </div>
      </div>

      {/* Sağ: Kullanıcı bilgisi */}
      <div className="flex items-center gap-4">
        <div className="text-right">
          <div className="font-mono text-xs text-cyber-text">{session?.user?.name}</div>
          <div className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest">
            {session?.user?.role}
          </div>
        </div>
        <div className="w-px h-6 bg-cyber-border" />
        <form action={async () => {
          'use server'
          await signOut({ redirectTo: '/' })
        }}>
          <button className="font-mono text-[10px] text-cyber-muted hover:text-cyber-red uppercase tracking-widest transition-colors">
            ÇIKIŞ
          </button>
        </form>
      </div>
    </header>
  )
}
```

- [ ] **Step 3: app/admin/layout.tsx oluştur**

```tsx
// app/admin/layout.tsx
import { auth } from '@/backend/auth'
import { redirect } from 'next/navigation'
import { AdminSidebar } from '@/frontend/components/layout/admin-sidebar'
import { AdminTopbar } from '@/frontend/components/layout/admin-topbar'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') redirect('/')

  return (
    <div className="flex h-screen overflow-hidden bg-cyber-bg">
      <AdminSidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <AdminTopbar />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
```

- [ ] **Step 4: http://localhost:3000/admin/dashboard açarak layout'u kontrol et**

Beklenti: Sol sidebar görünür, sağda topbar + içerik.

- [ ] **Step 5: Commit**

```bash
git add frontend/components/layout/ app/admin/layout.tsx
git commit -m "feat: admin layout with cyberpunk sidebar + topbar"
```

---

## Task 6: Admin Dashboard Yeniden Tasarım

**Files:**
- Modify: `app/admin/dashboard/page.tsx`

- [ ] **Step 1: dashboard/page.tsx'i yeniden yaz**

```tsx
// app/admin/dashboard/page.tsx
import { prisma } from '@/backend/db'
import { StatCard } from '@/frontend/components/ui/stat-card'
import { Card } from '@/frontend/components/ui/card'
import { Badge } from '@/frontend/components/ui/badge'
import Link from 'next/link'

export default async function AdminDashboardPage() {
  const [appStats, payStats, enrollCount, userCount, recentApps] = await Promise.all([
    prisma.application.groupBy({ by: ['status'], _count: true }),
    prisma.paymentRequest.groupBy({ by: ['status'], _count: true }),
    prisma.courseEnrollment.count({ where: { accessStatus: 'ACTIVE' } }),
    prisma.user.count(),
    prisma.application.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: { course: { select: { title: true } } },
    }),
  ])

  const aMap = Object.fromEntries(appStats.map(s => [s.status, s._count]))
  const pMap = Object.fromEntries(payStats.map(s => [s.status, s._count]))

  return (
    <div className="space-y-6">
      {/* Başlık */}
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">
          // SİSTEM ÖZET
        </div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">Dashboard</h1>
      </div>

      {/* İstatistik kartları */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Bekleyen Başvuru"  value={aMap['PENDING'] || 0}  color="yellow" />
        <StatCard label="Aktif Kayıt"       value={enrollCount}            color="green"  />
        <StatCard label="Bekleyen Ödeme"    value={(pMap['SENT'] || 0) + (pMap['PENDING'] || 0)} color="blue" />
        <StatCard label="Toplam Kullanıcı"  value={userCount}              color="pink"   />
      </div>

      {/* Hızlı erişim + Son başvurular */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Hızlı Erişim */}
        <div>
          <div className="cyber-section-title">Hızlı Erişim</div>
          <div className="space-y-2">
            {[
              { href: '/admin/applications',     label: 'Başvuruları İncele',    badge: aMap['PENDING'] || 0 },
              { href: '/admin/payment-proofs',   label: 'Dekontları İncele',     badge: null },
              { href: '/admin/payment-requests', label: 'Ödeme Talebi Gönder',  badge: null },
              { href: '/admin/courses',          label: 'Kurs Yönetimi',         badge: null },
              { href: '/admin/users',            label: 'Kullanıcılar',          badge: null },
            ].map(item => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between cyber-card p-3 hover:border-cyber-green/40 group"
              >
                <span className="font-mono text-xs text-cyber-muted group-hover:text-cyber-text transition-colors">
                  {item.label}
                </span>
                {item.badge ? (
                  <Badge status="PENDING" label={item.badge.toString()} />
                ) : (
                  <span className="font-mono text-[10px] text-cyber-muted/50 group-hover:text-cyber-green transition-colors">→</span>
                )}
              </Link>
            ))}
          </div>
        </div>

        {/* Son Başvurular */}
        <div className="lg:col-span-2">
          <div className="cyber-section-title">Son Başvurular</div>
          <Card>
            <div className="space-y-2">
              {recentApps.length === 0 ? (
                <p className="font-mono text-xs text-cyber-muted text-center py-4">Başvuru yok</p>
              ) : recentApps.map(app => (
                <div key={app.id.toString()} className="flex items-center justify-between py-2 border-b border-cyber-border/40 last:border-0">
                  <div>
                    <div className="font-mono text-xs text-cyber-text">{app.applicantName}</div>
                    <div className="font-mono text-[10px] text-cyber-muted">{app.course.title}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-cyber-muted">
                      {new Date(app.createdAt).toLocaleDateString('tr-TR')}
                    </span>
                    <Badge status={app.status} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Sayfayı kontrol et**

`http://localhost:3000/admin/dashboard` açarak yeni tasarımı doğrula.

- [ ] **Step 3: Commit**

```bash
git add app/admin/dashboard/
git commit -m "feat: admin dashboard cyberpunk redesign"
```

---

## Task 7: Admin Kurs Yönetimi

**Files:**
- Create: `app/api/admin/courses/route.ts`
- Create: `app/api/admin/courses/[id]/route.ts`
- Create: `app/admin/courses/page.tsx`
- Create: `app/admin/courses/course-form.tsx`
- Create: `app/admin/courses/course-actions.tsx`

- [ ] **Step 1: API route — kurs listesi + oluşturma**

```typescript
// app/api/admin/courses/route.ts
import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { serialize } from '@/backend/lib/bigint'

const createSchema = z.object({
  title:       z.string().min(3).max(180),
  description: z.string().optional(),
  category:    z.enum(['VR', 'AI', 'CODE']),
  price:       z.number().positive(),
  slug:        z.string().min(3).max(200).regex(/^[a-z0-9-]+$/),
  level:       z.string().optional(),
  maxStudents: z.number().int().positive().optional(),
  duration:    z.number().int().positive().optional(),
  isPublished: z.boolean().default(false),
})

export async function GET() {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  const courses = await prisma.course.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      instructor: { select: { name: true } },
      _count: { select: { lessons: true, enrollments: true } },
    },
  })
  return NextResponse.json(serialize(courses))
}

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  const body = await req.json()
  const parsed = createSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })

  const course = await prisma.course.create({
    data: {
      ...parsed.data,
      price: parsed.data.price,
    },
  })
  return NextResponse.json(serialize(course), { status: 201 })
}
```

- [ ] **Step 2: API route — kurs güncelleme + silme**

```typescript
// app/api/admin/courses/[id]/route.ts
import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { serialize } from '@/backend/lib/bigint'

const updateSchema = z.object({
  title:       z.string().min(3).max(180).optional(),
  description: z.string().optional(),
  price:       z.number().positive().optional(),
  level:       z.string().optional(),
  isPublished: z.boolean().optional(),
  maxStudents: z.number().int().positive().optional(),
  duration:    z.number().int().positive().optional(),
})

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  const { id } = await params
  const body = await req.json()
  const parsed = updateSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })

  const course = await prisma.course.update({
    where: { id: BigInt(id) },
    data: parsed.data,
  })
  return NextResponse.json(serialize(course))
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  const { id } = await params
  await prisma.course.delete({ where: { id: BigInt(id) } })
  return NextResponse.json({ ok: true })
}
```

- [ ] **Step 3: Admin kurs sayfası**

```tsx
// app/admin/courses/page.tsx
import { prisma } from '@/backend/db'
import { Card } from '@/frontend/components/ui/card'
import { Table, Th, Td } from '@/frontend/components/ui/table'
import { Badge } from '@/frontend/components/ui/badge'
import { serialize } from '@/backend/lib/bigint'
import { CourseForm } from './course-form'
import { CourseActions } from './course-actions'

export default async function AdminCoursesPage() {
  const courses = await prisma.course.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      _count: { select: { lessons: true, enrollments: true } },
    },
  })

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[11px] text-cyber-muted uppercase tracking-widest mb-1">// KURS YÖNETİMİ</div>
        <h1 className="text-xl font-mono font-bold text-cyber-text">Kurslar</h1>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div>
          <div className="cyber-section-title">Yeni Kurs</div>
          <CourseForm />
        </div>
        <div className="xl:col-span-2">
          <div className="cyber-section-title">Tüm Kurslar ({courses.length})</div>
          <Card>
            <Table>
              <thead>
                <tr>
                  <Th>Başlık</Th>
                  <Th>Kategori</Th>
                  <Th>Fiyat</Th>
                  <Th>Ders</Th>
                  <Th>Kayıt</Th>
                  <Th>Durum</Th>
                  <Th>İşlem</Th>
                </tr>
              </thead>
              <tbody>
                {courses.map(c => (
                  <tr key={c.id.toString()}>
                    <Td className="font-mono text-xs">{c.title}</Td>
                    <Td><Badge status={c.category} /></Td>
                    <Td className="font-mono text-xs text-cyber-green">
                      {Number(c.price).toLocaleString('tr-TR')} ₺
                    </Td>
                    <Td className="font-mono text-xs text-cyber-muted">{c._count.lessons}</Td>
                    <Td className="font-mono text-xs text-cyber-muted">{c._count.enrollments}</Td>
                    <Td>
                      <Badge status={c.isPublished ? 'ACTIVE' : 'PAUSED'}
                             label={c.isPublished ? 'Yayında' : 'Taslak'} />
                    </Td>
                    <Td>
                      <CourseActions
                        id={c.id.toString()}
                        isPublished={c.isPublished}
                        course={serialize(c)}
                      />
                    </Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 4: CourseForm client bileşenini oluştur**

```tsx
// app/admin/courses/course-form.tsx
'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Input, Select, Textarea } from '@/frontend/components/ui/input'
import { Button } from '@/frontend/components/ui/button'
import { Card } from '@/frontend/components/ui/card'

interface CourseFormProps {
  editCourse?: {
    id: string; title: string; description?: string; category: string;
    price: string; slug: string; level?: string; maxStudents?: number; duration?: number;
  }
}

export function CourseForm({ editCourse }: CourseFormProps) {
  const router = useRouter()
  const [form, setForm] = useState({
    title: editCourse?.title ?? '',
    description: editCourse?.description ?? '',
    category: editCourse?.category ?? 'AI',
    price: editCourse?.price ?? '',
    slug: editCourse?.slug ?? '',
    level: editCourse?.level ?? '',
    maxStudents: editCourse?.maxStudents?.toString() ?? '',
    duration: editCourse?.duration?.toString() ?? '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function set(key: string, val: string) {
    setForm(f => ({ ...f, [key]: val }))
    // Başlıktan otomatik slug üret (sadece yeni kurs için)
    if (key === 'title' && !editCourse) {
      setForm(f => ({ ...f, title: val, slug: val.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') }))
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const url = editCourse ? `/api/admin/courses/${editCourse.id}` : '/api/admin/courses'
    const method = editCourse ? 'PUT' : 'POST'
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        price: parseFloat(form.price),
        maxStudents: form.maxStudents ? parseInt(form.maxStudents) : undefined,
        duration: form.duration ? parseInt(form.duration) : undefined,
      }),
    })
    setLoading(false)
    if (!res.ok) {
      const d = await res.json()
      setError(d.error?.message ?? 'Hata oluştu.')
      return
    }
    router.refresh()
  }

  return (
    <Card>
      {error && <div className="font-mono text-xs text-cyber-red border border-cyber-red/30 bg-cyber-red/5 rounded-cyber px-3 py-2 mb-4">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Başlık *" value={form.title} onChange={e => set('title', e.target.value)} required />
        <Input label="Slug *" value={form.slug} onChange={e => set('slug', e.target.value)} required
               placeholder="ai-business-systems" />
        <Textarea label="Açıklama" value={form.description} onChange={e => set('description', e.target.value)} rows={3} />
        <Select label="Kategori *" value={form.category} onChange={e => set('category', e.target.value)} required>
          <option value="AI">AI</option>
          <option value="VR">VR</option>
          <option value="CODE">CODE</option>
        </Select>
        <Input label="Fiyat (TRY) *" type="number" value={form.price} onChange={e => set('price', e.target.value)} required />
        <Input label="Seviye" value={form.level} onChange={e => set('level', e.target.value)} placeholder="Başlangıç / Orta / İleri" />
        <Input label="Maks. Öğrenci" type="number" value={form.maxStudents} onChange={e => set('maxStudents', e.target.value)} />
        <Input label="Süre (saat)" type="number" value={form.duration} onChange={e => set('duration', e.target.value)} />
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? 'KAYDEDİLİYOR...' : editCourse ? 'GÜNCELLE' : 'KURS OLUŞTUR'}
        </Button>
      </form>
    </Card>
  )
}
```

- [ ] **Step 5: CourseActions client bileşenini oluştur**

```tsx
// app/admin/courses/course-actions.tsx
'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/frontend/components/ui/button'
import { Modal } from '@/frontend/components/ui/modal'
import { CourseForm } from './course-form'

interface CourseActionsProps {
  id: string
  isPublished: boolean
  course: Record<string, unknown>
}

export function CourseActions({ id, isPublished, course }: CourseActionsProps) {
  const router = useRouter()
  const [editOpen, setEditOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  async function togglePublish() {
    setLoading(true)
    await fetch(`/api/admin/courses/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isPublished: !isPublished }),
    })
    setLoading(false)
    router.refresh()
  }

  async function deleteCourse() {
    setLoading(true)
    await fetch(`/api/admin/courses/${id}`, { method: 'DELETE' })
    setLoading(false)
    setDeleteOpen(false)
    router.refresh()
  }

  return (
    <>
      <div className="flex items-center gap-2">
        <Button variant="secondary" size="sm" onClick={togglePublish} disabled={loading}>
          {isPublished ? 'TASLAK' : 'YAYINLA'}
        </Button>
        <Button variant="ghost" size="sm" onClick={() => setEditOpen(true)}>DÜZENLE</Button>
        <Button variant="danger" size="sm" onClick={() => setDeleteOpen(true)}>SİL</Button>
      </div>

      <Modal open={editOpen} onClose={() => setEditOpen(false)} title="KURSU DÜZENLE">
        <CourseForm editCourse={course as never} />
      </Modal>

      <Modal open={deleteOpen} onClose={() => setDeleteOpen(false)} title="KURSU SİL">
        <p className="font-mono text-xs text-cyber-muted mb-6">Bu kurs kalıcı olarak silinecek. Emin misin?</p>
        <div className="flex gap-3">
          <Button variant="danger" onClick={deleteCourse} disabled={loading}>
            {loading ? 'SİLİNİYOR...' : 'EVET, SİL'}
          </Button>
          <Button variant="ghost" onClick={() => setDeleteOpen(false)}>İPTAL</Button>
        </div>
      </Modal>
    </>
  )
}

- [ ] **Step 5: Commit**

```bash
git add app/api/admin/courses/ app/admin/courses/
git commit -m "feat: admin course CRUD — list, create, update, delete"
```

---

## Task 8: Admin Kullanıcı Yönetimi

**Files:**
- Create: `app/api/admin/users/route.ts`
- Create: `app/api/admin/users/[id]/route.ts`
- Create: `app/admin/users/page.tsx`
- Create: `app/admin/users/user-actions.tsx`

- [ ] **Step 1: API — kullanıcı listesi + rol güncelle**

```typescript
// app/api/admin/users/route.ts
import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { NextResponse } from 'next/server'
import { serialize } from '@/backend/lib/bigint'

export async function GET() {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
    select: {
      id: true, name: true, email: true, role: true,
      isEmailVerified: true, createdAt: true, lastLoginAt: true,
      _count: { select: { enrollments: true, applications: true } },
    },
  })
  return NextResponse.json(serialize(users))
}
```

```typescript
// app/api/admin/users/[id]/route.ts
import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { serialize } from '@/backend/lib/bigint'

const updateSchema = z.object({
  role: z.enum(['ADMIN', 'INSTRUCTOR', 'STUDENT']).optional(),
})

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  const { id } = await params
  const parsed = updateSchema.safeParse(await req.json())
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })

  const user = await prisma.user.update({
    where: { id: BigInt(id) },
    data: parsed.data,
  })
  return NextResponse.json(serialize(user))
}
```

- [ ] **Step 2: Admin kullanıcılar sayfası oluştur**

Tablo: Ad, E-posta, Rol (badge), Kayıt sayısı, Kayıt tarihi, İşlem (rol değiştir dropdown).

- [ ] **Step 3: Commit**

```bash
git add app/api/admin/users/ app/admin/users/
git commit -m "feat: admin user management — list, role update"
```

---

## Task 9: Admin Kayıt + Ödeme Talebi Yönetimi

**Files:**
- Create: `app/api/admin/enrollments/route.ts`
- Create: `app/api/admin/enrollments/[id]/route.ts`
- Create: `app/admin/enrollments/page.tsx`
- Create: `app/api/admin/payment-requests/route.ts`
- Create: `app/admin/payment-requests/page.tsx`

- [ ] **Step 1: Enrollment API**

```typescript
// app/api/admin/enrollments/route.ts
import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { NextResponse } from 'next/server'
import { serialize } from '@/backend/lib/bigint'

export async function GET() {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  const enrollments = await prisma.courseEnrollment.findMany({
    orderBy: { enrolledAt: 'desc' },
    include: {
      user:   { select: { id: true, name: true, email: true } },
      course: { select: { id: true, title: true } },
    },
  })
  return NextResponse.json(serialize(enrollments))
}
```

```typescript
// app/api/admin/enrollments/[id]/route.ts
import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { serialize } from '@/backend/lib/bigint'

const updateSchema = z.object({
  accessStatus: z.enum(['ACTIVE', 'PAUSED', 'REVOKED']),
})

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  const { id } = await params
  const parsed = updateSchema.safeParse(await req.json())
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })

  const enrollment = await prisma.courseEnrollment.update({
    where: { id: BigInt(id) },
    data: { accessStatus: parsed.data.accessStatus },
  })
  return NextResponse.json(serialize(enrollment))
}
```

- [ ] **Step 2: Enrollments sayfası**

Tablo: Öğrenci adı, Kurs, Kayıt tarihi, Tamamlanma %, Erişim durumu, İşlem (PAUSED/REVOKED toggle).

- [ ] **Step 3: Payment Requests API + sayfası**

```typescript
// app/api/admin/payment-requests/route.ts
import { auth } from '@/backend/auth'
import { prisma } from '@/backend/db'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { serialize } from '@/backend/lib/bigint'
import { sendPaymentRequestEmail } from '@/backend/modules/mailer/mailer.service'
import { randomBytes } from 'crypto'

const createSchema = z.object({
  applicationId:  z.number().int().positive(),
  amount:         z.number().positive(),
  paymentChannel: z.enum(['BANK_TRANSFER', 'HALKPAY']).default('BANK_TRANSFER'),
  dueDate:        z.string().optional(), // ISO date string
})

export async function GET() {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  const requests = await prisma.paymentRequest.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      application: {
        select: { applicantName: true, applicantEmail: true, course: { select: { title: true } } },
      },
    },
  })
  return NextResponse.json(serialize(requests))
}

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  const parsed = createSchema.safeParse(await req.json())
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })

  const { applicationId, amount, paymentChannel, dueDate } = parsed.data

  // Benzersiz referans kodu üret
  const referenceCode = 'EDX-' + randomBytes(4).toString('hex').toUpperCase()

  const paymentRequest = await prisma.paymentRequest.create({
    data: {
      applicationId: BigInt(applicationId),
      referenceCode,
      amount,
      paymentChannel,
      dueDate: dueDate ? new Date(dueDate) : undefined,
      status: 'SENT',
      sentAt: new Date(),
    },
    include: {
      application: { select: { applicantName: true, applicantEmail: true } },
    },
  })

  // Mevcut sendPaymentRequestEmail fonksiyonunu çağır
  // İmza: sendPaymentRequestEmail(to: string, name: string, referenceCode: string, amount: string, dueDate?: string)
  try {
    await sendPaymentRequestEmail(
      paymentRequest.application.applicantEmail,
      paymentRequest.application.applicantName,
      referenceCode,
      amount.toLocaleString('tr-TR') + ' TRY',
      dueDate,
    )
  } catch (err) {
    console.error('Ödeme talebi emaili gönderilemedi:', err)
    // Email hatası işlemi engellemez
  }

  return NextResponse.json(serialize(paymentRequest), { status: 201 })
}
```

- [ ] **Step 4: Commit**

```bash
git add app/api/admin/enrollments/ app/admin/enrollments/ app/api/admin/payment-requests/ app/admin/payment-requests/
git commit -m "feat: admin enrollment management + payment request creation"
```

---

## Task 10: Admin Mevcut Sayfaları Yeniden Tasarla

**Files:**
- Modify: `app/admin/applications/page.tsx`
- Modify: `app/admin/applications/application-actions.tsx`
- Modify: `app/admin/payment-proofs/page.tsx`
- Modify: `app/admin/payment-proofs/proof-actions.tsx`
- Modify: `app/admin/lessons/page.tsx`
- Modify: `app/admin/lessons/lesson-form.tsx`

- [ ] **Step 1: applications/page.tsx cyberpunk theme'e geçir**

Mevcut tabloyu `cyber-table` sınıflarıyla güncelle. `StatusBadge` → `Badge`. Başlık font-mono yapısına geçir.

- [ ] **Step 2: payment-proofs/page.tsx cyberpunk theme'e geçir**

Aynı pattern. Dekont önizleme için modal ekle.

- [ ] **Step 3: lessons/page.tsx cyberpunk theme'e geçir**

LessonForm'u cyber-input ve cyber-btn ile güncelle.

- [ ] **Step 4: Commit**

```bash
git add app/admin/
git commit -m "feat: admin pages cyberpunk redesign — applications, payment-proofs, lessons"
```

---

## Task 11: Admin Duyurular + Sertifika + Raporlar

**Files:**
- Create: `app/admin/announcements/page.tsx`
- Create: `app/api/admin/announcements/route.ts`
- Create: `app/admin/certificates/page.tsx`
- Create: `app/admin/reports/page.tsx`
- Create: `app/api/admin/reports/route.ts`

- [ ] **Step 1: Duyurular sayfası**

Form: başlık, içerik, hedef (ALL / STUDENT / INSTRUCTOR), kurs seçimi (opsiyonel).
Tablo: mevcut duyurular.
API: `POST /api/admin/announcements` → Announcement oluştur.

- [ ] **Step 2: Sertifika yönetimi sayfası**

Listele: kim, hangi kurs, ne zaman verildi, doğrulama kodu.
Manuel sertifika verme butonu: öğrenci + kurs seç → Certificate oluştur.

`verificationCode` üretimi:
```typescript
import { randomBytes } from 'crypto'
const verificationCode = randomBytes(16).toString('hex') // 32 hex karakter, unique
```

- [ ] **Step 3: Raporlar sayfası**

İstatistik kartları: toplam başvuru, onaylanan, ödeme alınan, aktif kayıt, tamamlama oranı.
Son 30 günlük özet tablosu.

```typescript
// app/api/admin/reports/route.ts
// GET: Özet istatistikler
// - Başvuru sayıları (status bazlı)
// - Ödeme talepleri (status bazlı)
// - Kayıt sayıları (accessStatus bazlı)
// - Kurs bazlı kayıt dağılımı
```

- [ ] **Step 4: Commit**

```bash
git add app/admin/announcements/ app/admin/certificates/ app/admin/reports/ app/api/admin/
git commit -m "feat: admin announcements, certificates, reports pages"
```

---

## Task 12: Admin Ayarlar Sayfası (8 Sekme)

**Files:**
- Create: `app/admin/settings/page.tsx`
- Create: `app/admin/settings/actions.ts`
- Create: `app/admin/settings/_components/SiteForm.tsx`
- Create: `app/admin/settings/_components/SmtpForm.tsx`
- Create: `app/admin/settings/_components/PaymentForm.tsx`
- Create: `app/admin/settings/_components/SeoForm.tsx`
- Create: `app/admin/settings/_components/AnalyticsForm.tsx`
- Create: `app/admin/settings/_components/SecurityForm.tsx`
- Create: `app/admin/settings/_components/NotificationsForm.tsx`
- Create: `app/admin/settings/_components/IntegrationsForm.tsx`
- Create: `app/api/admin/settings/route.ts`
- Create: `app/api/admin/settings/smtp-test/route.ts`

- [ ] **Step 1: Server Actions oluştur**

```typescript
// app/admin/settings/actions.ts
'use server'
import { auth } from '@/backend/auth'
import { setSettings } from '@/backend/modules/settings/settings.service'
import { revalidateTag } from 'next/cache'
import { z } from 'zod'

export async function saveSiteSettings(formData: FormData) {
  const session = await auth()
  if (!session || session.user.role !== 'ADMIN') throw new Error('Yetkisiz')

  const values: Record<string, string> = {}
  for (const [key, val] of formData.entries()) {
    if (typeof val === 'string') values[key] = val
  }

  await setSettings('site', values, { updatedById: BigInt(session.user.id) })
  revalidateTag('settings')
  return { ok: true }
}

// saveSmtpSettings, savePaymentSettings, ... aynı pattern
```

- [ ] **Step 2: Ayarlar ana sayfası — Tab navigation**

```tsx
// app/admin/settings/page.tsx
// Tab'lar: Genel | SMTP | Ödeme | SEO | Analytics | Güvenlik | Bildirimler | Entegrasyonlar
// Her tab bir Server Component form yükler
// URL: /admin/settings?tab=smtp
```

- [ ] **Step 3: Her form bileşenini oluştur**

Her form:
- `getSettings(group)` ile mevcut değerleri DB'den okur
- `<form action={saveXxxSettings}>` kullanır
- Secret alanları `type="password"` gösterir
- Submit: `cyber-btn` + yükleme durumu

**SMTP Form alanları:** host, port, secure, user, pass, from_name, from_email + "Test E-postası Gönder" butonu

**Ödeme Form alanları:** bank.name, bank.iban, bank.account_name, payment.currency, payment.due_days, HalkPay toggle

**Güvenlik Form alanları:** rate_limit_enabled (toggle), session_timeout_min, max_upload_mb

**Analytics Form alanları:** GA4 toggle + ID, Meta Pixel toggle + ID, Hotjar toggle + ID

- [ ] **Step 4: SMTP test endpoint**

```typescript
// app/api/admin/settings/smtp-test/route.ts
// POST → getSettings('smtp') → nodemailer test transport → admin e-postasına test maili gönder
// Response: { ok: true, message: 'Test maili gönderildi' }
```

- [ ] **Step 5: Commit**

```bash
git add app/admin/settings/ app/api/admin/settings/ backend/modules/settings/
git commit -m "feat: admin settings page — 8 tabs, DB-backed, SMTP test"
```

---

## Task 13: Şifre Sıfırlama Akışı

**Files:**
- Create: `app/reset-password/page.tsx`
- Create: `app/reset-password/confirm/page.tsx`
- Create: `app/api/auth/reset-password/route.ts`
- Create: `app/api/auth/reset-password/confirm/route.ts`

- [ ] **Step 1: Reset password API**

```typescript
// app/api/auth/reset-password/route.ts
// POST { email }
// → User bul
// → randomBytes(32) → hex token
// → hash token → PasswordResetToken kaydet (24 saat geçerli)
// → mailer.service ile reset link emaili gönder
// → Her zaman { ok: true } döndür (email enumeration koruması)
```

- [ ] **Step 2: Confirm API**

```typescript
// app/api/auth/reset-password/confirm/route.ts
// POST { token, newPassword }
// → token hash'le → DB'de bul → expiry kontrol et
// → bcrypt hash newPassword → user.passwordHash güncelle
// → token usedAt işaretle
```

- [ ] **Step 3: Sayfalar**

`reset-password/page.tsx`: email input formu, cyberpunk stil.
`reset-password/confirm/page.tsx`: URL'den token alır, yeni şifre formu.

- [ ] **Step 4: Login sayfasına link ekle**

`app/login/page.tsx` → "Şifremi Unuttum" linki.

- [ ] **Step 5: Commit**

```bash
git add app/reset-password/ app/api/auth/reset-password/
git commit -m "feat: password reset flow — email token, confirm, UI"
```

---

## Task 14: KVKK + Kullanım Koşulları Sayfaları

**Files:**
- Create: `app/privacy/page.tsx`
- Create: `app/terms/page.tsx`

- [ ] **Step 1: Privacy policy sayfası**

Türkiye KVKK uyumlu temel metin. Cyberpunk tarzında basit static sayfa. Footer'dan erişilebilir olmalı.

- [ ] **Step 2: Terms of service sayfası**

Temel kullanım koşulları, ödeme iade politikası.

- [ ] **Step 3: app/layout.tsx footer'a linkler ekle**

```tsx
<footer>
  <Link href="/privacy">Gizlilik Politikası</Link>
  <Link href="/terms">Kullanım Koşulları</Link>
</footer>
```

- [ ] **Step 4: Commit**

```bash
git add app/privacy/ app/terms/ app/layout.tsx
git commit -m "feat: privacy policy + terms of service pages (KVKK)"
```

---

## Task 15: Rate Limiting Middleware

**Files:**
- Modify: `middleware.ts`

- [ ] **Step 1: middleware.ts güncelle**

```typescript
// middleware.ts
import { auth } from '@/backend/auth'
import { NextRequest, NextResponse } from 'next/server'
import { loginRateLimit, applyRateLimit } from '@/backend/lib/rate-limit'

export default async function middleware(req: NextRequest) {
  // Rate limiting
  const { pathname } = req.nextUrl

  if (pathname === '/api/auth/signin' || pathname === '/api/auth/callback/credentials') {
    const limited = loginRateLimit(req)
    if (limited) return limited
  }

  if (pathname === '/api/applications' && req.method === 'POST') {
    const limited = applyRateLimit(req)
    if (limited) return limited
  }

  // Auth kontrolü (mevcut)
  const session = await auth()

  if (pathname.startsWith('/admin')) {
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/', req.url))
    }
  }

  if (pathname.startsWith('/student')) {
    if (!session) {
      return NextResponse.redirect(new URL('/login', req.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/student/:path*', '/api/auth/signin', '/api/applications'],
}
```

- [ ] **Step 2: Commit**

```bash
git add middleware.ts
git commit -m "feat: rate limiting middleware for login and apply endpoints"
```

---

## Task 16: Final Kontrol + Ana Layout Güncelleme

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: app/layout.tsx'i cyberpunk nav ile güncelle**

Mevcut nav'ı cyberpunk stiline çevir. Font-mono, border-bottom, hover:text-cyber-green.

- [ ] **Step 2: app/page.tsx cyberpunk genel güncelleme**

Anasayfa hero başlığını cyber-text sınıflarıyla güncelle. Slider animasyonunu JavaScript ile aktif et.

- [ ] **Step 3: Tüm admin sayfaları layout.tsx'ten auth kontrolünü kaldır**

`app/admin/layout.tsx` zaten kontrol ettiği için, her page.tsx'teki tekrar eden `if (!session || session.user.role !== 'ADMIN') redirect('/')` kaldırılabilir.

- [ ] **Step 4: npm run build ile production build test**

```bash
npm run build
```
Beklenti: 0 TypeScript hatası, tüm sayfalar derlenir.

- [ ] **Step 5: Final commit**

```bash
git add .
git commit -m "feat: phase A complete — cyberpunk admin panel, settings, auth fixes"
```

---

## Tamamlama Kriterleri

- [ ] `tailwind.config.ts` — `frontend/` dizini content'e eklenmiş
- [ ] Cyberpunk renk paleti ve animasyonlar `globals.css`'de tanımlı
- [ ] Tüm UI bileşenleri cyberpunk theme'inde
- [ ] Admin layout: sol sidebar + üst bar
- [ ] Admin sayfaları: dashboard, courses, lessons, applications, payment-proofs, payment-requests, enrollments, users, certificates, announcements, reports, settings
- [ ] Ayarlar sayfası: 8 sekme, DB'den okuma/yazma
- [ ] SMTP test endpoint çalışıyor
- [ ] Şifre sıfırlama akışı: istek + confirm
- [ ] Rate limiting: login + apply
- [ ] KVKK + Kullanım Koşulları sayfaları
- [ ] `npm run build` hata vermeden tamamlanıyor
