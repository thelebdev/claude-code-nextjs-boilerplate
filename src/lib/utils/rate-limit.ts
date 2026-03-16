import { NextRequest, NextResponse } from 'next/server'

interface RateLimitConfig {
  windowMs: number   // Time window in milliseconds
  max: number        // Max requests per window
}

// Simple in-memory rate limiter (use Redis in production)
const requests = new Map<string, { count: number; resetAt: number }>()

export function rateLimit(config: RateLimitConfig) {
  return function checkRateLimit(req: NextRequest): NextResponse | null {
    const ip = req.headers.get('x-forwarded-for') ?? req.headers.get('x-real-ip') ?? 'unknown'
    const key = `${ip}:${req.nextUrl.pathname}`
    const now = Date.now()

    const existing = requests.get(key)

    if (!existing || now > existing.resetAt) {
      requests.set(key, { count: 1, resetAt: now + config.windowMs })
      return null
    }

    if (existing.count >= config.max) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        {
          status: 429,
          headers: {
            'Retry-After': String(Math.ceil((existing.resetAt - now) / 1000)),
          },
        }
      )
    }

    existing.count++
    return null
  }
}

// Default rate limiter: 60 requests per minute
export const defaultRateLimit = rateLimit({ windowMs: 60_000, max: 60 })

// Strict rate limiter for AI endpoints: 20 requests per minute
export const aiRateLimit = rateLimit({ windowMs: 60_000, max: 20 })
