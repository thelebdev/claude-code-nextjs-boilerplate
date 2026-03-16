# Deployment Guide

## Environment Setup

1. Copy `.env.example` to `.env`
2. Fill in all required environment variables
3. Validate with: `npm run validate-env`

## Database Migrations

```bash
# Development
npx prisma migrate dev

# Production
npx prisma migrate deploy
```

## Build & Deploy

### Vercel (Recommended)
```bash
vercel --prod
```

### Docker
```bash
docker-compose up -d
```

### VPS (Manual)
```bash
npm run build
npm run start
```

## Post-Deployment

1. Verify environment variables
2. Run database migrations
3. Test authentication flow
4. Verify AI integrations
5. Check rate limiting
6. Monitor error logs
