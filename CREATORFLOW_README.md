# CreatorFlow Studio

Transform your n8n workflows into production-ready cross-platform applications.

## Features

- 🎥 AI Video Generation (Sora 2, Runway, Pika)
- 🖼️ Image Creation (DALL-E, Midjourney, Stable Diffusion)
- 💬 AI Chatbots (WhatsApp, Web, SMS)
- 📞 Voice Assistants (Appointment booking, Support)
- 🎙️ Podcast Generator
- 📸 AI Photo Shoots
- 🌐 Web Automation
- 📊 Marketing Agents

## Tech Stack

- **Frontend**: Next.js 14 (Web), React Native + Expo (Mobile)
- **Backend**: Fastify + tRPC
- **Database**: PostgreSQL + Drizzle ORM
- **Queue**: BullMQ + Redis
- **Real-time**: Jazz Tools
- **Payments**: Stripe

## Quick Start

### Prerequisites

- Node.js 20+
- pnpm 9+
- PostgreSQL 15+
- Redis 7+

### Installation

```bash
# Install dependencies
pnpm install

# Setup environment
cp .env.example .env
# Edit .env with your credentials

# Setup database
pnpm db:push

# Start all services
pnpm dev
```

### Development

```bash
# Start API server (http://localhost:8787)
pnpm dev:api

# Start web app (http://localhost:3000)
pnpm dev:web

# Start mobile app
pnpm dev:mobile
```

## Project Structure

```
creatorflow-studio/
├── apps/
│   ├── api/          # Fastify + tRPC backend
│   ├── web/          # Next.js web application
│   ├── mobile/       # React Native + Expo mobile app
│   └── admin/        # Admin dashboard (future)
├── packages/
│   ├── shared/       # Shared types & utilities
│   ├── database/     # Drizzle ORM schemas
│   ├── workflows/    # n8n workflow wrappers
│   └── auth/         # Authentication utilities
└── scripts/          # Setup & deployment scripts
```

## Workflow Integration

The platform supports these n8n workflows:

1. **AI Video Generator** - Convert product info into UGC videos
2. **Image Generator** - Create product photos and ads
3. **WhatsApp Chatbot** - Conversational AI agents
4. **Podcast Creator** - RSS feed to podcast episodes
5. **Photo Shoot Automation** - Transform product images
6. **UGC Video Generator** - Product video creation
7. **Web Developer Agent** - Browser automation
8. **Marketing Agent** - Campaign automation
9. **Voice Agent** - Phone assistants
10. **Influencer Ad Creative** - Social media content

## Subscription Plans

| Feature | Free | Starter | Pro | Enterprise |
|---------|------|---------|-----|------------|
| Price | $0 | $29/mo | $99/mo | $499/mo |
| Video Generations | 2 | 20 | 100 | Unlimited |
| Image Generations | 20 | 200 | 1,000 | Unlimited |
| AI Agent Calls | 100 | 1,000 | 5,000 | Unlimited |
| Storage | 1 GB | 10 GB | 50 GB | 500 GB |

## Deployment

### Production Checklist

- [ ] Setup PostgreSQL database
- [ ] Setup Redis instance
- [ ] Configure S3/R2 storage
- [ ] Setup Stripe account
- [ ] Deploy API server
- [ ] Deploy web application
- [ ] Configure domains & SSL
- [ ] Setup monitoring

### Recommended Platforms

- **Database**: Supabase, Neon, Railway
- **Redis**: Upstash
- **API**: Railway, Fly.io, Render
- **Web**: Vercel, Netlify
- **Storage**: Cloudflare R2, AWS S3

## Documentation

- [API Documentation](./docs/api.md)
- [Workflow Guide](./docs/workflows.md)
- [Deployment Guide](./docs/deployment.md)
- [Contributing](./docs/contributing.md)

## License

MIT

## Support

- Email: support@creatorflow.studio
- Discord: [Join our community]
- Docs: https://docs.creatorflow.studio
