# AI Integration Guide

## Available Providers

This template supports:
- **OpenAI** (GPT-4, GPT-3.5)
- **Anthropic** (Claude Sonnet, Opus)
- **Vercel AI SDK** (streaming, function calling)

## Basic Usage

### OpenAI Completion
```typescript
import { openai } from '@/lib/ai/openai'

const completion = await openai.chat.completions.create({
  model: 'gpt-4',
  messages: [{ role: 'user', content: prompt }]
})
```

### Claude Completion
```typescript
import { anthropic } from '@/lib/ai/anthropic'

const completion = await anthropic.messages.create({
  model: 'claude-sonnet-4-6',
  max_tokens: 1024,
  messages: [{ role: 'user', content: prompt }]
})
```

### Streaming Response
```typescript
import { streamText } from 'ai'
import { openai } from '@ai-sdk/openai'

export async function POST(req: Request) {
  const { prompt } = await req.json()

  const result = await streamText({
    model: openai('gpt-4'),
    prompt
  })

  return result.toDataStreamResponse()
}
```

## Common Patterns

### Pattern: Analyze User Input
```typescript
const analysis = await analyzeContent(userInput)
// Returns structured data
```

### Pattern: Generate from Template
```typescript
const generated = await generateFromTemplate({
  template: 'email',
  data: { name, context }
})
```

### Pattern: Multi-step Processing
```typescript
const step1 = await extractEntities(text)
const step2 = await categorize(step1.entities)
const final = await generateSummary(step2)
```

## Cost Optimization

1. **Cache responses** when possible
2. **Use cheaper models** for simple tasks
3. **Limit token count** with max_tokens
4. **Batch requests** when appropriate

## Error Handling

```typescript
try {
  const result = await callAI(prompt)
} catch (error) {
  if (error instanceof Error && 'code' in error) {
    const apiError = error as { code: string }
    if (apiError.code === 'rate_limit_exceeded') {
      // Retry with backoff
    } else if (apiError.code === 'invalid_api_key') {
      // Alert admin
    }
  }
  throw error
}
```
