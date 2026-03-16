# Security Checklist

## Before Deployment

- [ ] All secrets in environment variables (not code)
- [ ] API keys validated on startup
- [ ] Rate limiting enabled on all API routes
- [ ] Authentication required for protected routes
- [ ] Input validation with Zod on all user inputs
- [ ] SQL injection prevented (using Prisma only)
- [ ] XSS protection (React escapes by default, verify)
- [ ] CSRF tokens on forms
- [ ] HTTPS enforced in production
- [ ] Database connection encrypted
- [ ] Error messages don't leak sensitive info
- [ ] File upload validation (if applicable)
- [ ] Session timeout configured
- [ ] Password hashing (bcrypt/argon2)

## Ongoing

- [ ] Monitor API usage for abuse
- [ ] Review access logs weekly
- [ ] Update dependencies monthly
- [ ] Rotate API keys quarterly
- [ ] Backup database daily
