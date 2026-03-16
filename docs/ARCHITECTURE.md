# System Architecture

## Overview

This template follows a **layered architecture** optimized for CRUD+AI applications:

```
┌─────────────────────────────────────┐
│         UI Layer (React)             │
│  - Components, Pages, Forms          │
└────────────┬────────────────────────┘
             │
┌────────────▼────────────────────────┐
│      Application Layer               │
│  - Server Actions, API Routes        │
└────────────┬────────────────────────┘
             │
┌────────────▼────────────────────────┐
│       Business Logic Layer           │
│  - Services, Validators, AI Logic    │
└─────┬──────────────────┬────────────┘
      │                  │
┌─────▼──────┐     ┌─────▼──────────┐
│  Database  │     │   AI Providers  │
│  (Prisma)  │     │ (OpenAI/Claude) │
└────────────┘     └─────────────────┘
```

## Directory Structure

### `/src/app/` - Next.js App Router
- **Pages**: Each route is a folder with `page.tsx`
- **API Routes**: `/api/` folder contains API endpoints
- **Layouts**: Shared layouts in `layout.tsx`
- **Loading States**: `loading.tsx` for suspense boundaries

### `/src/components/` - React Components
- `ui/` - Base UI components (buttons, inputs, cards)
- `forms/` - Form components with validation
- `ai/` - AI-specific components (chat, streaming)
- `layouts/` - Layout components

### `/src/lib/` - Core Business Logic
- `ai/` - AI integration layer
- `db/` - Database client and queries
- `auth/` - Authentication logic
- `utils/` - Shared utilities
- `validations/` - Zod schemas
- `patterns/` - Code pattern examples

### `/prisma/` - Database
- `schema.prisma` - Database schema
- `migrations/` - Migration history
- `seed.ts` - Seed data

## Data Flow

### CRUD Operations
```
User Action → Form (Zod Validation) → Server Action →
Service Layer → Prisma → Database → Response
```

### AI Operations
```
User Input → API Route → AI Service →
LLM Provider (streaming) → Stream to Client
```

## Authentication Flow

Uses NextAuth.js with:
- Google OAuth (configurable)
- Email/Password
- JWT sessions
- Protected routes via middleware

## Database Strategy

- **ORM**: Prisma for type-safe queries
- **Migrations**: Version-controlled schema changes
- **Seeding**: Sample data for development
- **Multi-provider**: Switch between PostgreSQL/SQLite

## AI Integration Patterns

### Pattern 1: Simple Completion
```typescript
import { generateCompletion } from '@/lib/ai/openai'

const result = await generateCompletion({
  prompt: userInput,
  model: 'gpt-4'
})
```

### Pattern 2: Streaming Response
```typescript
import { streamCompletion } from '@/lib/ai/anthropic'

const stream = await streamCompletion({
  prompt: userInput,
  model: 'claude-sonnet-4-6'
})
```

### Pattern 3: Function Calling
```typescript
import { generateWithTools } from '@/lib/ai/openai'

const result = await generateWithTools({
  prompt: userInput,
  tools: [searchDatabase, updateRecord]
})
```

## Security Layers

1. **Input Validation**: Zod schemas at API boundary
2. **Authentication**: NextAuth.js middleware
3. **Authorization**: Role-based access control
4. **Rate Limiting**: API route protection
5. **CSRF**: Built into Next.js forms
6. **SQL Injection**: Prevented by Prisma
