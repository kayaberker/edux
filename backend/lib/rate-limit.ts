import { NextRequest, NextResponse } from 'next/server'

interface RateLimitConfig {
  windowMs: number
  max: number
}

// In-memory store (production: use Redis/Upstash)
const store = new Map<string, { count: number; resetAt: number }>()

export function rateLimit(config: RateLimitConfig) {
  return function check(req: NextRequest): NextResponse | null {
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      'unknown'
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

export const loginRateLimit   = rateLimit({ windowMs: 60_000,    max: 5  })
export const applyRateLimit   = rateLimit({ windowMs: 3_600_000, max: 10 })
export const generalRateLimit = rateLimit({ windowMs: 60_000,    max: 60 })
