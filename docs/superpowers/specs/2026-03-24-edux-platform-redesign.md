# EDU-X Platform Redesign — Spec

## Overview

EDU-X, VR / AI / Coding kursları sunan Türkiye merkezli seçici bir dijital okul platformudur. Mevcut Next.js 15 altyapısı üzerine tam kapsamlı bir yeniden yapılanma yapılacak: cyberpunk tasarım sistemi, eksiksiz admin paneli, zenginleştirilmiş öğrenci portalı ve yeni DB modelleri.

## Goals

1. Cyberpunk/terminal estetiğinde tutarlı, üretim kalitesinde bir tasarım sistemi
2. Sol sidebar + üst bar layout'lu eksiksiz admin paneli (12 sayfa)
3. Kurs, kullanıcı, kayıt, ödeme, sertifika, duyuru yönetimi
4. Admin ayarlar sayfası (SMTP, ödeme, SEO, analytics, güvenlik, entegrasyonlar)
5. Öğrenci portalı: profil, başvuru takip, sertifikalar, bildirimler
6. Public: kurs detay, hakkımızda, SSS, iletişim, KVKK, şifre sıfırlama
7. Yeni DB modelleri: Setting, Certificate, Notification, PasswordResetToken, Announcement
8. Teknik borç temizliği: tailwind config, rate limiting, BigInt util, error standardizasyon

## Non-Goals (Faz 3 - ileride)

- Forum / soru-cevap sistemi
- Live session / webinar takvimi
- Sertifika PDF üretimi
- Gamification (rozet, XP, leaderboard)
- Referral sistemi
- PWA / mobil uygulama

## Design System — Cyberpunk/Terminal

### Renk Paleti

```css
--cyber-bg: #050810          /* Ana arka plan */
--cyber-bg-2: #080d1a        /* İkincil arka plan */
--cyber-card: #0d1425        /* Kart arka planı */
--cyber-card-2: #111b30      /* Kart hover */
--cyber-border: #1a2a4a      /* Varsayılan border */
--cyber-border-glow: #00ffc8 /* Neon border */
--cyber-green: #00ffc8       /* Birincil aksant (neon yeşil) */
--cyber-blue: #00c8ff        /* İkincil aksant (neon mavi) */
--cyber-pink: #ff00c8        /* Üçüncül aksant (neon pembe) */
--cyber-yellow: #ffc800      /* Uyarı / vurgu */
--cyber-text: #e0f0ff        /* Birincil metin */
--cyber-text-muted: #5a7a9a  /* İkincil metin */
--cyber-error: #ff4466       /* Hata */
--cyber-success: #00ffc8     /* Başarı */
```

### Tipografi

- Başlıklar: `font-mono` (monospace) — terminal estetiği
- Gövde: `Inter` (okunabilirlik)
- Badge/label: `font-mono` + `letter-spacing: 0.1em`

### Animasyonlar

```css
/* Glow pulse */
@keyframes glow-pulse { 0%,100% { box-shadow: 0 0 8px #00ffc840; } 50% { box-shadow: 0 0 20px #00ffc880, 0 0 40px #00ffc840; } }
/* Scan line */
@keyframes scan-line { 0% { top: -2px; } 100% { top: 100%; } }
/* Flicker */
@keyframes flicker { 0%,100% { opacity:1; } 95% { opacity:0.97; } 96% { opacity:0.85; } 97% { opacity:1; } }
/* Grid flow */
@keyframes grid-flow { 0% { background-position: 0 0; } 100% { background-position: 40px 40px; } }
```

### Component Örnekleri

```tsx
// CyberCard
<div className="cyber-card">...</div>
// CSS: bg-cyber-card border border-cyber-border hover:border-cyber-green/50
// transition-colors + subtle glow on hover

// CyberBadge
<span className="cyber-badge cyber-badge-green">AKTIF</span>
// font-mono text-[10px] uppercase tracking-widest border px-2 py-0.5

// CyberButton
<button className="cyber-btn">BAŞVUR</button>
// border border-cyber-green text-cyber-green hover:bg-cyber-green hover:text-black
// transition-all font-mono uppercase tracking-wider
```

## Architecture

### Tech Stack (değişmeyen)
- Next.js 15 App Router + TypeScript
- PostgreSQL 16 (Docker port 5433) + Prisma 6
- NextAuth v5 (Credentials, JWT)
- Tailwind CSS 3 + custom cyberpunk theme
- Nodemailer v7, OpenAI SDK, Zod, bcryptjs

### Yeni Bağımlılıklar
- `@react-pdf/renderer` — sertifika PDF üretimi (Faz 2)
- `next-rate-limit` veya custom middleware — rate limiting
- `sharp` — görsel optimizasyon (zaten `@img/sharp-win32-x64` var)

### Dizin Yapısı (hedef)

```
app/
  (public)/              # Public layout (nav + footer)
    page.tsx             # Homepage
    courses/[slug]/      # Course detail
    about/ faq/ contact/ privacy/ terms/
    login/ register/
    reset-password/
    verify-email/
    application/apply/
    vr/gallery/
  (auth)/                # Authenticated layout
    student/
      dashboard/
      course/[courseId]/
      course/[courseId]/lesson/[lessonId]/
      profile/
      applications/
      certificates/
      notifications/
      payments/
      upload-proof/
  admin/                 # Admin layout (sidebar)
    layout.tsx           # Sidebar + topbar layout
    dashboard/
    courses/
    lessons/
    applications/
    payment-proofs/
    payment-requests/
    enrollments/
    users/
    certificates/
    announcements/
    reports/
    settings/

frontend/
  components/
    ui/                  # Temel: button, card, input, table, badge, modal, toast
    layout/              # Navbar, Footer, AdminSidebar, AdminTopbar
    cyber/               # CyberGrid, GlowText, ScanLine, TerminalText (animasyonlar)
    forms/               # ApplyForm, LoginForm, vb.
    charts/              # AdminReportsChart (Faz 2)

backend/
  modules/
    settings/            # settings.service.ts — DB'den ayar okuma/yazma
    notifications/       # notification.service.ts
    certificates/        # certificate.service.ts
    (mevcut: ai, mailer, verification, security)
```

## Database Schema Changes

### Yeni modeller

```prisma
model Setting {
  id          BigInt   @id @default(autoincrement())
  group       String   @db.VarChar(64)
  key         String   @db.VarChar(128)
  value       String?  @db.Text
  isSecret    Boolean  @default(false) @map("is_secret")
  updatedAt   DateTime @updatedAt @map("updated_at")
  updatedById BigInt?  @map("updated_by")
  updatedBy   User?    @relation("SettingUpdates", fields: [updatedById], references: [id], onDelete: SetNull)
  @@unique([group, key])
  @@index([group])
  @@map("settings")
}

model Certificate {
  id               BigInt   @id @default(autoincrement())
  userId           BigInt   @map("user_id")
  courseId         BigInt   @map("course_id")
  enrollmentId     BigInt?  @map("enrollment_id")
  verificationCode String   @unique @map("verification_code") @db.VarChar(32)
  issuedAt         DateTime @default(now()) @map("issued_at")
  createdAt        DateTime @default(now()) @map("created_at")
  user   User             @relation(fields: [userId], references: [id], onDelete: Cascade)
  course Course           @relation(fields: [courseId], references: [id], onDelete: Cascade)
  @@unique([userId, courseId])
  @@map("certificates")
}

model Notification {
  id        BigInt    @id @default(autoincrement())
  userId    BigInt    @map("user_id")
  type      String    @db.VarChar(64)
  title     String    @db.VarChar(255)
  message   String?   @db.Text
  link      String?   @db.VarChar(500)
  isRead    Boolean   @default(false) @map("is_read")
  readAt    DateTime? @map("read_at")
  createdAt DateTime  @default(now()) @map("created_at")
  user User @relation(fields: [userId], references: [id], onDelete: Cascade)
  @@index([userId, isRead])
  @@map("notifications")
}

model PasswordResetToken {
  id        BigInt   @id @default(autoincrement())
  userId    BigInt   @map("user_id")
  tokenHash String   @map("token_hash") @db.VarChar(255)
  expiresAt DateTime @map("expires_at")
  usedAt    DateTime? @map("used_at")
  createdAt DateTime @default(now()) @map("created_at")
  user User @relation(fields: [userId], references: [id], onDelete: Cascade)
  @@index([tokenHash])
  @@map("password_reset_tokens")
}

model Announcement {
  id         BigInt    @id @default(autoincrement())
  title      String    @db.VarChar(255)
  body       String    @db.Text
  targetRole String    @default("ALL") @db.VarChar(32)
  courseId   BigInt?   @map("course_id")
  sentAt     DateTime? @map("sent_at")
  createdAt  DateTime  @default(now()) @map("created_at")
  course Course? @relation(fields: [courseId], references: [id], onDelete: SetNull)
  @@map("announcements")
}
```

### Mevcut model güncellemeleri

```prisma
// User — eklenecek alanlar
avatarUrl       String?  @map("avatar_url") @db.VarChar(500)
phone           String?  @db.VarChar(30)
isEmailVerified Boolean  @default(false) @map("is_email_verified")
lastLoginAt     DateTime? @map("last_login_at")

// Course — eklenecek alanlar
slug            String   @unique @db.VarChar(200)
thumbnailUrl    String?  @map("thumbnail_url") @db.VarChar(500)
level           String?  @db.VarChar(40)
isPublished     Boolean  @default(false) @map("is_published")
maxStudents     Int?     @map("max_students")
duration        Int?     // saat cinsinden

// CourseEnrollment — eklenecek alanlar
completionPercent Int    @default(0) @map("completion_percent")
completedAt     DateTime? @map("completed_at")
```

## Admin Panel Sayfaları (Faz A)

### Layout: Sol Sidebar + Üst Bar

```
┌─────────────────────────────────────────────────┐
│ [EDU-X]  Topbar: Breadcrumb | Search | Bell | Avatar │
├──────────┬──────────────────────────────────────┤
│ Sidebar  │                                      │
│ Dashboard│         Page Content                 │
│ Kurslar  │                                      │
│ Dersler  │                                      │
│ Başvuru  │                                      │
│ Ödemeler │                                      │
│ Kayıtlar │                                      │
│ Kullanıcı│                                      │
│ Sertifika│                                      │
│ Duyurular│                                      │
│ Raporlar │                                      │
│ Ayarlar  │                                      │
└──────────┴──────────────────────────────────────┘
```

### Admin Ayarlar Sekmeleri
1. **Genel** — Site adı, logo, destek emaili, sosyal medya, bakım modu
2. **SMTP** — Host, port, user, pass, test butonu
3. **Ödeme** — Banka bilgileri, HalkPay config, ödeme vadesi
4. **SEO** — Meta title/desc, OG image, robots.txt
5. **Analytics** — GA4, Meta Pixel, Hotjar toggle + ID alanları
6. **Güvenlik** — Rate limit, session timeout, max upload
7. **Bildirimler** — SMTP/SMS toggle, şablonlar
8. **Entegrasyonlar** — OpenAI config, Vimeo, webhook

## API Routes (yeni/değişen)

```
POST   /api/admin/courses          — kurs oluştur
PUT    /api/admin/courses/[id]     — kurs güncelle
DELETE /api/admin/courses/[id]     — kurs sil
GET    /api/admin/users            — kullanıcı listesi
PATCH  /api/admin/users/[id]       — rol değiştir / aktif/pasif
GET    /api/admin/enrollments      — kayıt listesi
PATCH  /api/admin/enrollments/[id] — erişim güncelle
GET    /api/admin/payment-requests — ödeme talebi listesi
POST   /api/admin/payment-requests — manuel ödeme talebi oluştur
GET    /api/admin/settings         — ayarları getir (group bazlı)
PUT    /api/admin/settings         — ayar kaydet
POST   /api/admin/smtp/test        — SMTP test emaili gönder
GET    /api/admin/reports/summary  — özet istatistikler
POST   /api/admin/announcements    — duyuru oluştur/gönder
POST   /api/auth/reset-password    — şifre sıfırlama isteği
POST   /api/auth/reset-password/confirm — yeni şifre uygula
GET    /api/student/notifications  — bildirim listesi
PATCH  /api/student/notifications/[id]/read — okundu işaretle
```

## Security Requirements

- Tüm admin API'leri: JWT + ADMIN role check
- Rate limiting: login (5/dk), apply form (10/saat), API genel (60/dk)
- SMTP şifresi ve API key'ler DB'de `is_secret=true`
- File upload: extension whitelist + max 10MB
- Path traversal: mevcut koruma korunacak

## Testing Strategy

- API route'ları: Prisma mock ile unit test
- Form validasyonu: Zod schema testleri
- Auth middleware: session mock testleri

## Phases

### Faz A (Bu Plan)
Foundation + Admin Panel + Tasarım Sistemi

### Faz B (Sonraki Plan)
Öğrenci Portalı yeniden tasarımı + yeni sayfalar

### Faz C (Gelecek)
Sertifika PDF, Forum, Live Session, Gamification
