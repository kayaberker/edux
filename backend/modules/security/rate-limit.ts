/**
 * In-memory rate limiter (per-IP, sliding window)
 * Works in Node.js runtime. For edge runtime, use Upstash Redis.
 */

interface Entry {
  count: number
  resetAt: number
}

const store = new Map<string, Entry>()

// Bellek sızıntısını önlemek için periyodik temizlik
setInterval(() => {
  const now = Date.now()
  for (const [key, entry] of store) {
    if (entry.resetAt < now) store.delete(key)
  }
}, 60_000)

export interface RateLimitOptions {
  /** Pencere süresi (ms) */
  windowMs: number
  /** Pencere başına max istek */
  max: number
}

export function checkRateLimit(
  ip: string,
  key: string,
  { windowMs, max }: RateLimitOptions
): { ok: boolean; remaining: number; resetAt: number } {
  const storeKey = `${key}:${ip}`
  const now = Date.now()

  const entry = store.get(storeKey)

  if (!entry || entry.resetAt < now) {
    store.set(storeKey, { count: 1, resetAt: now + windowMs })
    return { ok: true, remaining: max - 1, resetAt: now + windowMs }
  }

  entry.count++

  if (entry.count > max) {
    return { ok: false, remaining: 0, resetAt: entry.resetAt }
  }

  return { ok: true, remaining: max - entry.count, resetAt: entry.resetAt }
}

export function getClientIp(req: Request): string {
  const forwarded = (req.headers as Headers).get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  return 'unknown'
}
