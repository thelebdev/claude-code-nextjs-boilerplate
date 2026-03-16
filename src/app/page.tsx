import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center space-y-4 mb-16">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            NextJS CRUD+AI Template
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Production-ready foundation for building CRUD applications with AI integration.
            Clone, customize, ship.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/auth/signin">
              <Button size="lg">Get Started</Button>
            </Link>
            <Link href="/dashboard">
              <Button size="lg" variant="outline">View Dashboard</Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Authentication</CardTitle>
              <CardDescription>Built-in auth with NextAuth.js</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Email/password and OAuth (Google) authentication with JWT sessions and role-based access control.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Database</CardTitle>
              <CardDescription>Type-safe with Prisma</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                PostgreSQL for production, SQLite for development. CRUD patterns, migrations, and seeding included.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>AI Integration</CardTitle>
              <CardDescription>OpenAI & Anthropic</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Streaming AI responses via Vercel AI SDK. Supports OpenAI GPT-4 and Anthropic Claude out of the box.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
