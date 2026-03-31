export const WORKFLOW_CONFIGS = {
  VIDEO_GENERATION: {
    name: '🎥 AI Video Generator',
    description: 'Create UGC-style videos from product images and scripts',
    estimatedCost: { min: 0.50, max: 3.00 },
    estimatedTime: '3-8 minutes',
  },
  IMAGE_GENERATION: {
    name: '🖼️ AI Image Generator',
    description: 'Generate product photos, influencer content, and ads',
    estimatedCost: { min: 0.03, max: 0.30 },
    estimatedTime: '30-90 seconds',
  },
  PODCAST_CREATION: {
    name: '🎙️ Podcast Creator',
    description: 'Convert RSS feeds into AI-narrated podcast episodes',
    estimatedCost: { min: 0.10, max: 1.00 },
    estimatedTime: '2-5 minutes',
  },
  CHATBOT_AGENT: {
    name: '💬 AI Chatbot',
    description: 'Deploy conversational AI agents for WhatsApp, web, or SMS',
    estimatedCost: { min: 0.01, max: 0.05 },
    estimatedTime: 'Real-time',
  },
  VOICE_AGENT: {
    name: '📞 Voice Assistant',
    description: 'AI-powered phone agents for appointments and support',
    estimatedCost: { min: 0.05, max: 0.25 },
    estimatedTime: 'Real-time',
  },
  MARKETING_AGENT: {
    name: '📊 Marketing Agent',
    description: 'Automated marketing campaigns with memory and context',
    estimatedCost: { min: 0.20, max: 2.00 },
    estimatedTime: '5-15 minutes',
  },
  PHOTO_SHOOT: {
    name: '📸 AI Photo Shoot',
    description: 'Transform product images into professional fashion shoots',
    estimatedCost: { min: 0.30, max: 1.50 },
    estimatedTime: '2-4 minutes',
  },
  WEB_AUTOMATION: {
    name: '🌐 Web Dev Agent',
    description: 'Browser automation for web development and testing',
    estimatedCost: { min: 0.50, max: 5.00 },
    estimatedTime: '5-20 minutes',
  },
};

export const SUBSCRIPTION_PLANS = {
  free: {
    name: 'Free',
    price: 0,
    credits: 10,
    limits: {
      videoGenerations: 2,
      imageGenerations: 20,
      aiAgentCalls: 100,
      storageGB: 1,
    },
  },
  starter: {
    name: 'Starter',
    price: 29,
    credits: 100,
    limits: {
      videoGenerations: 20,
      imageGenerations: 200,
      aiAgentCalls: 1000,
      storageGB: 10,
    },
  },
  pro: {
    name: 'Pro',
    price: 99,
    credits: 500,
    limits: {
      videoGenerations: 100,
      imageGenerations: 1000,
      aiAgentCalls: 5000,
      storageGB: 50,
    },
  },
  enterprise: {
    name: 'Enterprise',
    price: 499,
    credits: -1, // unlimited
    limits: {
      videoGenerations: -1,
      imageGenerations: -1,
      aiAgentCalls: -1,
      storageGB: 500,
    },
  },
};
