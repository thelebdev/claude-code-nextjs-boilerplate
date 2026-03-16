import OpenAI from 'openai'

// Lazy-initialize to avoid errors when OPENAI_API_KEY is not set
let _openai: OpenAI | null = null

export function getOpenAI(): OpenAI {
  if (!_openai) {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY environment variable is not set')
    }
    _openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  }
  return _openai
}

export interface CompletionOptions {
  prompt: string
  model?: string
  maxTokens?: number
  temperature?: number
  systemPrompt?: string
}

export async function generateCompletion({
  prompt,
  model = 'gpt-4o',
  maxTokens = 1024,
  temperature = 0.7,
  systemPrompt,
}: CompletionOptions): Promise<string> {
  const client = getOpenAI()

  const messages: OpenAI.ChatCompletionMessageParam[] = []

  if (systemPrompt) {
    messages.push({ role: 'system', content: systemPrompt })
  }

  messages.push({ role: 'user', content: prompt })

  const completion = await client.chat.completions.create({
    model,
    messages,
    max_tokens: maxTokens,
    temperature,
  })

  return completion.choices[0]?.message?.content ?? ''
}
