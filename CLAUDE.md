# NextJS CRUD+AI Template - Master Instructions

## Purpose
This is a production-ready template for building CRUD applications with AI integration. Clone this repo and customize for specific projects.

## Quick Start for New Projects

1. **Clone and rename:**
   ```bash
   git clone <this-repo> my-new-project
   cd my-new-project
   ./scripts/setup-new-project.sh
   ```

2. **Update project-specific files:**
   - `/PROJECT.md` - Describe what this project does
   - `.env` - Configure your environment
   - `prisma/schema.prisma` - Define your data model

3. **Read the docs:**
   - `/docs/ARCHITECTURE.md` - Understand the system
   - `/docs/CONVENTIONS.md` - Follow the patterns
   - `/docs/AI_INTEGRATION.md` - Add AI features

## Core Principles

**DO:**
- Follow established patterns in `/src/lib/patterns/`
- Use TypeScript strictly - no `any` types
- Validate all inputs with Zod schemas
- Use server actions for mutations
- Stream AI responses using Vercel AI SDK
- Keep components small (<200 lines)
- Write API routes in `/src/app/api/`

**DON'T:**
- Bypass authentication checks
- Use raw SQL (use Prisma)
- Store secrets in code
- Create duplicate utilities (check `/src/lib/utils/` first)
- Ignore TypeScript errors

## When Working on This Template

If you're Claude Code helping someone use this template:

1. **Always read** `/PROJECT.md` first to understand the specific project
2. **Check** `/docs/ARCHITECTURE.md` for system design
3. **Follow** `/docs/CONVENTIONS.md` for code standards
4. **Reference** `/src/lib/patterns/` for implementation examples
5. **Validate** changes against `/docs/SECURITY.md` checklist

## Project-Specific Customization

When starting a new project from this template, create `/PROJECT.md`:

```markdown
# [Project Name]

## What This Does
[Brief description]

## Data Model
[Key entities and relationships]

## AI Features
[What AI capabilities this project uses]

## Deployment
[Where and how this is deployed]
```

## Important Files

- `/src/lib/ai/` - AI integration layer (OpenAI, Anthropic, streaming)
- `/src/lib/db/` - Database client and utilities
- `/src/lib/auth/` - Authentication configuration
- `/src/components/` - Reusable UI components
- `/src/app/api/` - API routes
- `/prisma/schema.prisma` - Database schema
