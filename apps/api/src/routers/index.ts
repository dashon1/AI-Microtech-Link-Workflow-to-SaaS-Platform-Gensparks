import { router } from '../trpc.js';
import { workflowRouter } from './workflow.js';

export const appRouter = router({
  workflow: workflowRouter,
});

export type AppRouter = typeof appRouter;
