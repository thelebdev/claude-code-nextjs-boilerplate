import Anthropic from '@anthropic-ai/sdk'

let _anthropic: Anthropic | null = null

export function getAnthropic(): Anthropic {
  if (!_anthropic) {
    if (!process.env.ANTHROPIC_API_KEY) {
      throw new Error('ANTHROPIC_API_KEY environment variable is not set')
    }
    _anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  }
  return _anthropic
}

export interface ClaudeCompletionOptions {
  prompt: string
  model?: string
  maxTokens?: number
  systemPrompt?: string
}

export async function generateClaudeCompletion({
  prompt,
  model = 'claude-sonnet-4-6',
  maxTokens = 1024,
  systemPrompt,
}: ClaudeCompletionOptions): Promise<string> {
  const client = getAnthropic()

  const response = await client.messages.create({
    model,
    max_tokens: maxTokens,
    ...(systemPrompt ? { system: systemPrompt } : {}),
    messages: [{ role: 'user', content: prompt }],
  })

  const block = response.content[0]
  return block.type === 'text' ? block.text : ''
}
