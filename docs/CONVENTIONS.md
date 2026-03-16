# Coding Conventions

## TypeScript Standards

**Always use strict types:**
```typescript
// Bad
const data: any = await fetchData()

// Good
const data: UserData = await fetchData()
```

**Define types in `/src/types/`:**
```typescript
// /src/types/user.ts
export interface User {
  id: string
  email: string
  name: string
  createdAt: Date
}
```

## File Naming

- **Components**: PascalCase (`UserProfile.tsx`)
- **Utilities**: camelCase (`formatDate.ts`)
- **Types**: PascalCase (`User.ts`)
- **API Routes**: kebab-case (`/api/user-profile/route.ts`)

## Component Structure

```typescript
// 1. Imports
import { useState } from 'react'
import { Button } from '@/components/ui/button'

// 2. Types
interface Props {
  userId: string
}

// 3. Component
export function UserProfile({ userId }: Props) {
  // 4. Hooks
  const [loading, setLoading] = useState(false)

  // 5. Handlers
  const handleSubmit = async () => {
    // ...
  }

  // 6. Render
  return (
    <div>
      {/* ... */}
    </div>
  )
}
```

## Server Actions

```typescript
// /src/app/actions/user.ts
'use server'

import { z } from 'zod'
import { db } from '@/lib/db'

const UpdateUserSchema = z.object({
  name: z.string().min(1),
  email: z.string().email()
})

export async function updateUser(data: unknown) {
  // 1. Validate
  const validated = UpdateUserSchema.parse(data)

  // 2. Authorize
  const session = await getSession()
  if (!session) throw new Error('Unauthorized')

  // 3. Execute
  return await db.user.update({
    where: { id: session.user.id },
    data: validated
  })
}
```

## Error Handling

```typescript
// Custom error classes
export class ValidationError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'ValidationError'
  }
}

// Usage
try {
  const result = await riskyOperation()
} catch (error) {
  if (error instanceof ValidationError) {
    // Handle validation error
  } else {
    // Handle unexpected error
    console.error('Unexpected error:', error)
    throw error
  }
}
```

## Environment Variables

```typescript
// /src/lib/env.ts
import { z } from 'zod'

const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  OPENAI_API_KEY: z.string().min(1),
  NEXTAUTH_SECRET: z.string().min(32)
})

export const env = envSchema.parse(process.env)
```
