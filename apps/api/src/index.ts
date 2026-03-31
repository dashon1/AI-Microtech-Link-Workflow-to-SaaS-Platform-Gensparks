import Fastify from 'fastify';
import cors from '@fastify/cors';
import { fastifyTRPCPlugin } from '@trpc/server/adapters/fastify';
import { env } from './env.js';
import { appRouter } from './routers/index.js';
import { createContext } from './context.js';
import { initWorkers } from './workers/queue.js';

const server = Fastify({
  logger: {
    level: env.NODE_ENV === 'production' ? 'info' : 'debug',
  },
  maxParamLength: 5000,
});

await server.register(cors, {
  origin: env.NODE_ENV === 'production' 
    ? [env.FRONTEND_URL] 
    : true,
  credentials: true,
});

await server.register(fastifyTRPCPlugin, {
  prefix: '/trpc',
  trpcOptions: { router: appRouter, createContext },
});

// Health check
server.get('/health', async () => ({ 
  ok: true, 
  timestamp: new Date().toISOString(),
  version: '1.0.0' 
}));

// Stripe webhooks
server.post('/webhooks/stripe', async (req, reply) => {
  // TODO: Implement Stripe webhook handler
  console.log('Stripe webhook received');
  return { received: true };
});

// Start background workers
initWorkers();

const start = async () => {
  try {
    await server.listen({ port: env.PORT, host: '0.0.0.0' });
    console.log(`🚀 API server running on http://localhost:${env.PORT}`);
    console.log(`📊 Health: http://localhost:${env.PORT}/health`);
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();
