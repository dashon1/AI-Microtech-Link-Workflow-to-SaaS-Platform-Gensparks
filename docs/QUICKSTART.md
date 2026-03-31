# Quick Start Guide

## Installation

### 1. Clone and Setup
```bash
git clone <your-repo>
cd creatorflow-studio
pnpm install
```

### 2. Environment Configuration
```bash
cp .env.example .env
```

Edit `.env` with your credentials:
- Database URL (PostgreSQL)
- Redis URL
- API keys (OpenAI, Stripe, etc.)
- n8n instance details

### 3. Database Setup
```bash
pnpm db:push
```

### 4. Start Development
```bash
# Start all services
pnpm dev

# Or start individually:
pnpm dev:api     # API server on :8787
pnpm dev:web     # Web app on :3000
pnpm dev:mobile  # Expo mobile app
```

## First Steps

1. **Access the web app**: http://localhost:3000
2. **Check API health**: http://localhost:8787/health
3. **Test a workflow**: Navigate to Video Generator
4. **View database**: `pnpm db:studio`

## Common Commands

```bash
# Development
pnpm dev                  # Start all services
pnpm dev:web             # Web only
pnpm dev:api             # API only
pnpm dev:mobile          # Mobile only

# Database
pnpm db:generate         # Generate migrations
pnpm db:push             # Push schema changes
pnpm db:studio           # Open Drizzle Studio

# Build & Deploy
pnpm build               # Build all apps
pnpm test                # Run tests
pnpm lint                # Lint code
```

## Troubleshooting

### Port Already in Use
```bash
# Find and kill process
lsof -ti:8787 | xargs kill -9  # API
lsof -ti:3000 | xargs kill -9  # Web
```

### Database Connection Issues
- Check PostgreSQL is running
- Verify DATABASE_URL in .env
- Ensure database exists

### Redis Connection Issues
- Check Redis is running
- Verify REDIS_URL in .env

## Next Steps

- [Workflow Configuration](./workflows.md)
- [Deployment Guide](./deployment.md)
- [API Documentation](./api.md)
