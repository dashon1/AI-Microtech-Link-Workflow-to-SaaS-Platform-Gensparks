import { z } from 'zod';
import { router, protectedProcedure } from '../trpc.js';
import { WorkflowType, VideoGenerationInputSchema, ImageGenerationInputSchema } from '@creatorflow/shared';
import { TRPCError } from '@trpc/server';
import { jobQueue } from '../workers/queue.js';
import { jobs } from '@creatorflow/database';
import { nanoid } from 'nanoid';

export const workflowRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    return ctx.db.query.workflows.findMany({
      where: (workflows, { eq }) => eq(workflows.workspaceId, ctx.user!.workspaceId),
    });
  }),

  executeVideo: protectedProcedure
    .input(VideoGenerationInputSchema)
    .mutation(async ({ ctx, input }) => {
      // Check credits
      const workspace = await ctx.db.query.workspaces.findFirst({
        where: (w, { eq }) => eq(w.id, ctx.user!.workspaceId),
      });

      if (!workspace || workspace.credits < 1) {
        throw new TRPCError({ code: 'FORBIDDEN', message: 'Insufficient credits' });
      }

      // Create job
      const jobId = nanoid();
      await ctx.db.insert(jobs).values({
        id: jobId,
        workspaceId: ctx.user!.workspaceId,
        userId: ctx.user!.id,
        workflowType: WorkflowType.VIDEO_GENERATION,
        status: 'queued',
        input: input as any,
      });

      // Queue for processing
      await jobQueue.add('process-video', { jobId, input }, { jobId });

      return { jobId, status: 'queued' };
    }),

  executeImage: protectedProcedure
    .input(ImageGenerationInputSchema)
    .mutation(async ({ ctx, input }) => {
      const workspace = await ctx.db.query.workspaces.findFirst({
        where: (w, { eq }) => eq(w.id, ctx.user!.workspaceId),
      });

      if (!workspace || workspace.credits < 1) {
        throw new TRPCError({ code: 'FORBIDDEN', message: 'Insufficient credits' });
      }

      const jobId = nanoid();
      await ctx.db.insert(jobs).values({
        id: jobId,
        workspaceId: ctx.user!.workspaceId,
        userId: ctx.user!.id,
        workflowType: WorkflowType.IMAGE_GENERATION,
        status: 'queued',
        input: input as any,
      });

      await jobQueue.add('process-image', { jobId, input }, { jobId });

      return { jobId, status: 'queued' };
    }),
});
