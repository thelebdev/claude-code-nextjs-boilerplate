import { createGroq } from '@ai-sdk/groq'
import { generateText } from 'ai'

export function getGroqProvider() {
  if (!process.env.GROQ_API_KEY) {
    throw new Error('GROQ_API_KEY environment variable is not set')
  }
  return createGroq({ apiKey: process.env.GROQ_API_KEY })
}

export interface GroqCompletionOptions {
  prompt: string
  model?: string
  maxTokens?: number
  systemPrompt?: string
}

export async function generateGroqCompletion({
  prompt,
  model = 'llama-3.3-70b-versatile',
  maxTokens = 1024,
  systemPrompt,
}: GroqCompletionOptions): Promise<string> {
  const groq = getGroqProvider()

  const { text } = await generateText({
    model: groq(model),
    maxOutputTokens: maxTokens,
    ...(systemPrompt ? { system: systemPrompt } : {}),
    prompt,
  })

  return text
}
