# Deployment Guide

## Production Infrastructure

### Required Services

1. **PostgreSQL Database**
   - Recommended: Supabase, Neon, Railway
   - Min: PostgreSQL 15+
   - Size: Start with 1GB, scale as needed

2. **Redis**
   - Recommended: Upstash (serverless)
   - Alternative: Railway, Render
   - Min: Redis 7+

3. **Object Storage**
   - Recommended: Cloudflare R2 (S3-compatible)
   - Alternative: AWS S3, Backblaze B2
   - For: Media files (images, videos)

4. **API Server**
   - Recommended: Railway, Fly.io, Render
   - Min: 512MB RAM, 1 CPU
   - Node.js 20+

5. **Web Application**
   - Recommended: Vercel, Netlify
   - Next.js optimized hosting

## Step-by-Step Deployment

### 1. Database Setup (Supabase)

```bash
# Create project at https://supabase.com
# Copy database URL
# Format: postgresql://postgres:[password]@db.[ref].supabase.co:5432/postgres
```

### 2. Redis Setup (Upstash)

```bash
# Create database at https://upstash.com
# Copy connection URL
# Format: redis://:[password]@[region].upstash.io:6379
```

### 3. Storage Setup (Cloudflare R2)

```bash
# Create R2 bucket at Cloudflare dashboard
# Generate API tokens
# Copy: Bucket name, Access Key, Secret Key, Endpoint
```

### 4. Deploy API (Railway)

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Initialize project
railway init

# Add environment variables
railway variables set DATABASE_URL="..."
railway variables set REDIS_URL="..."
# ... add all variables from .env.example

# Deploy
railway up --service api
```

### 5. Deploy Web (Vercel)

```bash
# Install Vercel CLI
npm install -g vercel

# Link project
cd apps/web
vercel link

# Set environment variables
vercel env add NEXT_PUBLIC_API_URL
# Enter production API URL

# Deploy
vercel --prod
```

## Environment Variables

### API Server (.env)
```bash
NODE_ENV=production
PORT=8787
DATABASE_URL=postgresql://...
REDIS_URL=redis://...
JWT_SECRET=<generate-strong-secret>
N8N_BASE_URL=https://...
N8N_API_KEY=...
OPENAI_API_KEY=sk-...
S3_BUCKET=...
S3_ACCESS_KEY=...
S3_SECRET_KEY=...
S3_ENDPOINT=https://...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
FRONTEND_URL=https://app.yoursite.com
```

### Web Application
```bash
NEXT_PUBLIC_API_URL=https://api.yoursite.com
```

## Post-Deployment

### 1. Setup Database
```bash
# Run migrations
pnpm db:push --config=production
```

### 2. Configure Stripe Webhooks
```bash
# Go to Stripe Dashboard > Webhooks
# Add endpoint: https://api.yoursite.com/webhooks/stripe
# Select events: checkout.session.completed, customer.subscription.*
# Copy webhook secret to STRIPE_WEBHOOK_SECRET
```

### 3. Setup Monitoring
- Sentry for error tracking
- Datadog/New Relic for performance
- Uptime monitoring (UptimeRobot)

### 4. Configure Domain & SSL
- Point domain to Vercel (web)
- Point API subdomain to Railway
- SSL auto-configured by platforms

## Scaling Considerations

### Database
- Connection pooling (PgBouncer)
- Read replicas for heavy loads
- Regular backups

### API
- Horizontal scaling (multiple instances)
- Load balancer (built-in on Railway/Fly.io)
- Rate limiting

### Storage
- CDN for media delivery
- Image optimization service
- Automatic cleanup of old files

## Backup Strategy

### Database Backups
```bash
# Daily automated backups (Supabase built-in)
# Manual backup
pg_dump $DATABASE_URL > backup.sql
```

### Code Backups
- Git repository (GitHub/GitLab)
- Tagged releases
- Environment variables in 1Password/Vault

## Cost Estimates

### Starter (< 100 users)
- Database: $25/mo (Supabase Pro)
- Redis: $0-10/mo (Upstash)
- API: $5/mo (Railway)
- Web: $0 (Vercel Hobby)
- Storage: $0.015/GB (R2)
- **Total: ~$40/mo**

### Growth (< 1000 users)
- Database: $100/mo
- Redis: $40/mo
- API: $20/mo (2 instances)
- Web: $20/mo (Vercel Pro)
- Storage: $5/mo
- **Total: ~$185/mo**

### Scale (> 1000 users)
- Database: $500/mo
- Redis: $200/mo
- API: $100/mo (5 instances)
- Web: $20/mo
- Storage: $50/mo
- **Total: ~$870/mo**
