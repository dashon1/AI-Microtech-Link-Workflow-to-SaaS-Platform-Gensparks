import { Queue, Worker } from 'bullmq';
import Redis from 'ioredis';
import { env } from '../env.js';

const connection = new Redis(env.REDIS_URL, { maxRetriesPerRequest: null });

export const jobQueue = new Queue('creatorflow-jobs', { connection });

export function initWorkers() {
  // Video generation worker
  new Worker('creatorflow-jobs', async (job) => {
    if (job.name === 'process-video') {
      const { jobId, input } = job.data;
      console.log(`Processing video job ${jobId}`, input);
      // TODO: Trigger n8n workflow, monitor progress, update job status
      // 1. Call n8n API to trigger workflow
      // 2. Poll for completion
      // 3. Update job status in database
      // 4. Deduct credits from workspace
    } else if (job.name === 'process-image') {
      const { jobId, input } = job.data;
      console.log(`Processing image job ${jobId}`, input);
      // TODO: Similar to video processing
    }
  }, { connection });

  console.log('✅ Workers initialized');
}
