import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { defaultRateLimit } from '@/lib/utils/rate-limit'
import { requireAdmin } from '@/lib/auth/session'
import { toApiError } from '@/lib/utils/errors'

export async function GET(req: NextRequest) {
  const rateLimitResponse = defaultRateLimit(req)
  if (rateLimitResponse) return rateLimitResponse

  try {
    await requireAdmin()

    const { searchParams } = new URL(req.url)
    const page = Math.max(1, Number(searchParams.get('page') ?? '1'))
    const pageSize = Math.min(100, Math.max(1, Number(searchParams.get('pageSize') ?? '20')))
    const skip = (page - 1) * pageSize

    const [users, total] = await Promise.all([
      db.user.findMany({
        skip,
        take: pageSize,
        orderBy: { createdAt: 'desc' },
        select: { id: true, email: true, name: true, role: true, createdAt: true },
      }),
      db.user.count(),
    ])

    return NextResponse.json({
      items: users,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    })
  } catch (error) {
    const { message, status } = toApiError(error)
    return NextResponse.json({ error: message }, { status })
  }
}
