import { streamText } from 'ai'
import { openai } from '@ai-sdk/openai'
import { anthropic } from '@ai-sdk/anthropic'
import { createGroq } from '@ai-sdk/groq'
import { NextRequest } from 'next/server'
import { z } from 'zod'
import { aiRateLimit } from '@/lib/utils/rate-limit'
import { getSession } from '@/lib/auth/session'

const requestSchema = z.object({
  prompt: z.string().min(1).max(4000).optional(),
  messages: z.array(z.object({ role: z.string(), parts: z.array(z.any()) })).optional(),
  provider: z.enum(['openai', 'anthropic', 'groq']).default('openai'),
  model: z.string().optional(),
})

export async function POST(req: NextRequest) {
  // Rate limiting
  const rateLimitResponse = aiRateLimit(req)
  if (rateLimitResponse) return rateLimitResponse

  // Authentication
  const session = await getSession()
  if (!session) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // Parse and validate request
  const body = await req.json()
  const parsed = requestSchema.safeParse(body)
  if (!parsed.success) {
    return Response.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  const { provider, model } = parsed.data

  // Extract text from messages parts or use prompt
  const messages = body.messages ?? []
  const lastUserMessage = messages.findLast((m: { role: string }) => m.role === 'user')
  const prompt =
    parsed.data.prompt ??
    (lastUserMessage?.parts?.filter((p: { type: string }) => p.type === 'text')
      .map((p: { type: string; text?: string }) => p.text ?? '')
      .join('') ?? '')

  try {
    if (provider === 'anthropic') {
      const result = await streamText({
        model: anthropic(model ?? 'claude-sonnet-4-6'),
        prompt,
      })
      return result.toUIMessageStreamResponse()
    }

    if (provider === 'groq') {
      const groq = createGroq({ apiKey: process.env.GROQ_API_KEY })
      const result = await streamText({
        model: groq(model ?? 'llama-3.3-70b-versatile'),
        prompt,
      })
      return result.toUIMessageStreamResponse()
    }

    // Default: OpenAI
    const result = await streamText({
      model: openai(model ?? 'gpt-4o'),
      prompt,
    })
    return result.toUIMessageStreamResponse()
  } catch (error) {
    console.error('AI API error:', error)
    return Response.json({ error: 'AI request failed' }, { status: 500 })
  }
}
