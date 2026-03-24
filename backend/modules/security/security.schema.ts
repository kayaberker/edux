import { z } from 'zod'

export function sanitizeText(value: unknown, maxLen = 1000): string {
  if (typeof value !== 'string') return ''
  return value.trim().replace(/<[^>]*>/g, '').slice(0, maxLen)
}

export function sanitizeEmail(value: unknown): string | null {
  const result = z.string().email().safeParse(value)
  return result.success ? result.data.toLowerCase().trim() : null
}

export function sanitizePhone(value: unknown): string {
  if (typeof value !== 'string') return ''
  return value.replace(/[^\d+]/g, '').slice(0, 20)
}

export function validateBudgetRange(value: unknown): string | null {
  const valid = ['0-100000', '100000-250000', '250000-500000', '500000-1000000', '1000000+']
  if (typeof value === 'string' && valid.includes(value)) return value
  return null
}

export function isVimeoUrl(url: string): boolean {
  return /^https:\/\/player\.vimeo\.com\/video\/\d+/.test(url)
}

export const ALLOWED_PROOF_EXTENSIONS = ['jpg', 'jpeg', 'png', 'pdf']
export const MAX_PROOF_SIZE = 8 * 1024 * 1024 // 8MB
