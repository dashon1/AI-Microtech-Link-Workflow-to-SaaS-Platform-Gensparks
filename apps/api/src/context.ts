import type { FastifyRequest, FastifyReply } from 'fastify';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { env } from './env.js';
import * as schema from '@creatorflow/database';

const client = postgres(env.DATABASE_URL);
export const db = drizzle(client, { schema });

export async function createContext({ req, res }: { req: FastifyRequest; res: FastifyReply }) {
  // Extract user from JWT (simplified - implement proper JWT verification)
  const authHeader = req.headers.authorization;
  let user = null;
  
  if (authHeader?.startsWith('Bearer ')) {
    const token = authHeader.substring(7);
    // TODO: Verify JWT and extract user
    // user = verifyJWT(token);
  }
  
  return { db, user, req, res };
}

export type Context = Awaited<ReturnType<typeof createContext>>;
