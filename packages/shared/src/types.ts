import { z } from 'zod';

// ============= User & Auth =============
export const UserSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  name: z.string().optional(),
  avatar: z.string().url().optional(),
  role: z.enum(['user', 'admin']),
  workspaceId: z.string(),
  createdAt: z.date(),
});
export type User = z.infer<typeof UserSchema>;

// ============= Workspace =============
export const WorkspaceSchema = z.object({
  id: z.string(),
  name: z.string(),
  plan: z.enum(['free', 'starter', 'pro', 'enterprise']),
  credits: z.number(),
  limits: z.object({
    videoGenerations: z.number(),
    imageGenerations: z.number(),
    aiAgentCalls: z.number(),
    storageGB: z.number(),
  }),
});
export type Workspace = z.infer<typeof WorkspaceSchema>;

// ============= Workflow Types =============
export enum WorkflowType {
  VIDEO_GENERATION = 'video_generation',
  IMAGE_GENERATION = 'image_generation',
  PODCAST_CREATION = 'podcast_creation',
  CHATBOT_AGENT = 'chatbot_agent',
  VOICE_AGENT = 'voice_agent',
  MARKETING_AGENT = 'marketing_agent',
  WEB_AUTOMATION = 'web_automation',
  PHOTO_SHOOT = 'photo_shoot',
}

export const WorkflowConfigSchema = z.object({
  id: z.string(),
  type: z.nativeEnum(WorkflowType),
  name: z.string(),
  description: z.string(),
  parameters: z.record(z.unknown()),
  n8nWorkflowId: z.string().optional(),
});
export type WorkflowConfig = z.infer<typeof WorkflowConfigSchema>;

// ============= Job/Run =============
export enum JobStatus {
  QUEUED = 'queued',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled',
}

export const JobSchema = z.object({
  id: z.string(),
  workspaceId: z.string(),
  userId: z.string(),
  workflowType: z.nativeEnum(WorkflowType),
  status: z.nativeEnum(JobStatus),
  input: z.record(z.unknown()),
  output: z.record(z.unknown()).optional(),
  error: z.string().optional(),
  cost: z.number().optional(),
  startedAt: z.date().optional(),
  completedAt: z.date().optional(),
  createdAt: z.date(),
});
export type Job = z.infer<typeof JobSchema>;

// ============= Media Assets =============
export const MediaAssetSchema = z.object({
  id: z.string(),
  workspaceId: z.string(),
  jobId: z.string().optional(),
  type: z.enum(['image', 'video', 'audio']),
  url: z.string().url(),
  thumbnail: z.string().url().optional(),
  metadata: z.object({
    width: z.number().optional(),
    height: z.number().optional(),
    duration: z.number().optional(),
    format: z.string(),
    size: z.number(),
  }),
  createdAt: z.date(),
});
export type MediaAsset = z.infer<typeof MediaAssetSchema>;

// ============= Workflow-Specific Inputs =============

// Video Generation
export const VideoGenerationInputSchema = z.object({
  productImage: z.string().url().optional(),
  productName: z.string(),
  character: z.string(),
  setting: z.string(),
  voiceStyle: z.string(),
  script: z.string(),
  scenes: z.number().min(1).max(10),
  aspectRatio: z.enum(['16:9', '9:16', '1:1', '4:3']),
  model: z.enum(['sora-2', 'runway', 'pika', 'seedream', 'veo']),
});
export type VideoGenerationInput = z.infer<typeof VideoGenerationInputSchema>;

// Image Generation
export const ImageGenerationInputSchema = z.object({
  prompt: z.string(),
  model: z.enum(['dalle3', 'midjourney', 'stable-diffusion', 'nanobanana']),
  style: z.string().optional(),
  aspectRatio: z.enum(['1:1', '16:9', '9:16', '4:3', '3:4']),
  referenceImage: z.string().url().optional(),
});
export type ImageGenerationInput = z.infer<typeof ImageGenerationInputSchema>;

// Chatbot Agent
export const ChatbotInputSchema = z.object({
  message: z.string(),
  sessionId: z.string(),
  context: z.record(z.unknown()).optional(),
  agentType: z.enum(['hotel_concierge', 'customer_support', 'sales', 'custom']),
});
export type ChatbotInput = z.infer<typeof ChatbotInputSchema>;

// Voice Agent
export const VoiceAgentInputSchema = z.object({
  audioUrl: z.string().url().optional(),
  transcript: z.string().optional(),
  intent: z.enum(['appointment_booking', 'inquiry', 'support']),
  calendarId: z.string().optional(),
});
export type VoiceAgentInput = z.infer<typeof VoiceAgentInputSchema>;

// Podcast Generation
export const PodcastInputSchema = z.object({
  rssFeedUrl: z.string().url(),
  voiceModel: z.string(),
  episodeCount: z.number().min(1).max(50),
});
export type PodcastInput = z.infer<typeof PodcastInputSchema>;
