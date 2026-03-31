import { pgTable, text, timestamp, integer, jsonb, uuid, pgEnum } from 'drizzle-orm/pg-core';

// Enums
export const roleEnum = pgEnum('role', ['user', 'admin']);
export const planEnum = pgEnum('plan', ['free', 'starter', 'pro', 'enterprise']);
export const jobStatusEnum = pgEnum('job_status', ['queued', 'processing', 'completed', 'failed', 'cancelled']);
export const workflowTypeEnum = pgEnum('workflow_type', [
  'video_generation',
  'image_generation',
  'podcast_creation',
  'chatbot_agent',
  'voice_agent',
  'marketing_agent',
  'web_automation',
  'photo_shoot',
]);

// Tables
export const workspaces = pgTable('workspaces', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  plan: planEnum('plan').notNull().default('free'),
  credits: integer('credits').notNull().default(10),
  stripeCustomerId: text('stripe_customer_id'),
  stripeSubscriptionId: text('stripe_subscription_id'),
  limits: jsonb('limits').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  name: text('name'),
  avatar: text('avatar'),
  role: roleEnum('role').notNull().default('user'),
  workspaceId: uuid('workspace_id').notNull().references(() => workspaces.id),
  authProvider: text('auth_provider').notNull(),
  authProviderId: text('auth_provider_id').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const jobs = pgTable('jobs', {
  id: uuid('id').primaryKey().defaultRandom(),
  workspaceId: uuid('workspace_id').notNull().references(() => workspaces.id),
  userId: uuid('user_id').notNull().references(() => users.id),
  workflowType: workflowTypeEnum('workflow_type').notNull(),
  status: jobStatusEnum('status').notNull().default('queued'),
  input: jsonb('input').notNull(),
  output: jsonb('output'),
  error: text('error'),
  cost: integer('cost'), // in cents
  n8nExecutionId: text('n8n_execution_id'),
  startedAt: timestamp('started_at'),
  completedAt: timestamp('completed_at'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const mediaAssets = pgTable('media_assets', {
  id: uuid('id').primaryKey().defaultRandom(),
  workspaceId: uuid('workspace_id').notNull().references(() => workspaces.id),
  jobId: uuid('job_id').references(() => jobs.id),
  type: text('type').notNull(), // 'image', 'video', 'audio'
  url: text('url').notNull(),
  thumbnail: text('thumbnail'),
  metadata: jsonb('metadata').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const workflows = pgTable('workflows', {
  id: uuid('id').primaryKey().defaultRandom(),
  workspaceId: uuid('workspace_id').notNull().references(() => workspaces.id),
  type: workflowTypeEnum('type').notNull(),
  name: text('name').notNull(),
  description: text('description'),
  config: jsonb('config').notNull(),
  n8nWorkflowId: text('n8n_workflow_id'),
  isActive: integer('is_active').notNull().default(1),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});
