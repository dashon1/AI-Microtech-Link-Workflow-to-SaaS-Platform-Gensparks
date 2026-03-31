# Installation Guide

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v20 or higher) - [Download](https://nodejs.org/)
- **pnpm** (v9 or higher) - Install: `npm install -g pnpm`
- **PostgreSQL** (v15 or higher) - [Download](https://www.postgresql.org/download/)
- **Redis** (v7 or higher) - [Download](https://redis.io/download/)

## Installation Steps

### 1. Install pnpm (if not already installed)

```bash
npm install -g pnpm
```

### 2. Install project dependencies

```bash
pnpm install
```

This will install all dependencies for all packages and apps in the monorepo.

### 3. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` and fill in your credentials:

**Required:**
- `DATABASE_URL` - PostgreSQL connection string
- `REDIS_URL` - Redis connection string
- `JWT_SECRET` - Random 32+ character string
- `OPENAI_API_KEY` - OpenAI API key
- `STRIPE_SECRET_KEY` - Stripe secret key
- `N8N_BASE_URL` - Your n8n instance URL
- `N8N_API_KEY` - n8n API key

**Optional (but recommended):**
- `S3_*` - Storage configuration
- `ANTHROPIC_API_KEY` - Claude AI access
- `CLOUDINARY_URL` - Image CDN

### 4. Setup the database

```bash
# Generate Drizzle migrations
pnpm db:generate

# Push schema to database
pnpm db:push
```

### 5. Verify installation

```bash
# Start all services
pnpm dev
```

You should see:
- ✅ API server running on http://localhost:8787
- ✅ Web app running on http://localhost:3000
- ✅ Workers initialized

### 6. Test the installation

Open your browser and navigate to:
- **Web App**: http://localhost:3000
- **API Health**: http://localhost:8787/health

## Troubleshooting

### pnpm not found

```bash
npm install -g pnpm
# or
npm install -g pnpm@latest
```

### Database connection error

1. Ensure PostgreSQL is running
2. Verify DATABASE_URL format: `postgresql://user:password@localhost:5432/dbname`
3. Create the database if it doesn't exist:
   ```bash
   createdb creatorflow
   ```

### Redis connection error

1. Ensure Redis is running: `redis-cli ping` (should return PONG)
2. Start Redis: `redis-server`
3. Verify REDIS_URL format: `redis://localhost:6379`

### Port already in use

```bash
# Kill process on port 8787 (API)
lsof -ti:8787 | xargs kill -9

# Kill process on port 3000 (Web)
lsof -ti:3000 | xargs kill -9
```

### Module not found errors

```bash
# Clear node_modules and reinstall
rm -rf node_modules apps/*/node_modules packages/*/node_modules
pnpm install
```

## Next Steps

1. Read the [Quick Start Guide](./docs/QUICKSTART.md)
2. Configure your workflows
3. Setup Stripe for payments
4. Deploy to production - see [Deployment Guide](./docs/DEPLOYMENT.md)

## Need Help?

- Check [Documentation](./docs/)
- Open an [Issue](https://github.com/your-repo/issues)
- Join our [Discord Community]
