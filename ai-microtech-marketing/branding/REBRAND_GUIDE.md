# 🎨 AI Microtech Link - Complete Rebrand Guide

## Brand Identity

### Company Name
**AI Microtech Link**

### Tagline Options
1. "Transform Workflows Into Revenue" (Primary)
2. "Your Workflows. Your Product. Your Revenue."
3. "Automation Meets Monetization"
4. "From n8n to SaaS in Minutes"

### Mission Statement
"We empower businesses and creators to monetize their workflow automation by providing the infrastructure, tools, and guidance needed to transform n8n workflows into production-ready SaaS products."

### Vision Statement
"A world where every valuable workflow becomes a sustainable business, where innovation is democratized, and where creators capture the full value of their automation expertise."

### Core Values
1. **Ownership** - You own your code, data, and destiny
2. **Simplicity** - Complex infrastructure made simple
3. **Speed** - Launch in weeks, not months
4. **Transparency** - Open architecture, clear pricing
5. **Community** - Built by builders, for builders

---

## Visual Identity

### Color Palette

#### Primary Colors
```css
--primary-blue: #0066FF;      /* Electric Blue - Innovation, Trust */
--primary-purple: #7C3AED;    /* Deep Purple - Creativity, Premium */
--primary-gradient: linear-gradient(135deg, #0066FF 0%, #7C3AED 100%);
```

#### Secondary Colors
```css
--secondary-cyan: #06B6D4;    /* Bright Cyan - Energy, Fresh */
--secondary-indigo: #4F46E5;  /* Rich Indigo - Depth, Sophistication */
--secondary-pink: #EC4899;    /* Vibrant Pink - Attention, Modern */
```

#### Neutral Colors
```css
--gray-50: #F9FAFB;
--gray-100: #F3F4F6;
--gray-200: #E5E7EB;
--gray-300: #D1D5DB;
--gray-500: #6B7280;
--gray-700: #374151;
--gray-900: #111827;
--white: #FFFFFF;
--black: #000000;
```

#### Semantic Colors
```css
--success: #10B981;   /* Green */
--warning: #F59E0B;   /* Amber */
--error: #EF4444;     /* Red */
--info: #3B82F6;      /* Blue */
```

### Typography

#### Font Families
```css
/* Primary Font - Headings */
--font-display: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

/* Secondary Font - Body */
--font-body: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

/* Monospace - Code */
--font-mono: 'Fira Code', 'SF Mono', Monaco, 'Courier New', monospace;
```

#### Font Sizes
```css
--text-xs: 0.75rem;    /* 12px */
--text-sm: 0.875rem;   /* 14px */
--text-base: 1rem;     /* 16px */
--text-lg: 1.125rem;   /* 18px */
--text-xl: 1.25rem;    /* 20px */
--text-2xl: 1.5rem;    /* 24px */
--text-3xl: 1.875rem;  /* 30px */
--text-4xl: 2.25rem;   /* 36px */
--text-5xl: 3rem;      /* 48px */
--text-6xl: 3.75rem;   /* 60px */
```

### Logo Specifications

#### Primary Logo
- **Mark:** Abstract geometric icon representing workflow nodes connecting
- **Wordmark:** "AI Microtech Link" in custom typography
- **Format:** SVG, PNG (with transparency)
- **Minimum size:** 120px width
- **Clear space:** Minimum 20px around logo

#### Logo Variations
1. **Full Color** - For light backgrounds
2. **White** - For dark backgrounds
3. **Black** - For print/monochrome
4. **Icon Only** - For social media avatars
5. **Stacked** - For vertical layouts

---

## Design System

### Spacing Scale
```css
--spacing-1: 0.25rem;  /* 4px */
--spacing-2: 0.5rem;   /* 8px */
--spacing-3: 0.75rem;  /* 12px */
--spacing-4: 1rem;     /* 16px */
--spacing-5: 1.25rem;  /* 20px */
--spacing-6: 1.5rem;   /* 24px */
--spacing-8: 2rem;     /* 32px */
--spacing-10: 2.5rem;  /* 40px */
--spacing-12: 3rem;    /* 48px */
--spacing-16: 4rem;    /* 64px */
```

### Border Radius
```css
--radius-sm: 0.25rem;  /* 4px */
--radius-md: 0.5rem;   /* 8px */
--radius-lg: 0.75rem;  /* 12px */
--radius-xl: 1rem;     /* 16px */
--radius-2xl: 1.5rem;  /* 24px */
--radius-full: 9999px; /* Pill shape */
```

### Shadows
```css
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
--shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
```

### Animations
```css
--transition-fast: 150ms ease-in-out;
--transition-base: 200ms ease-in-out;
--transition-slow: 300ms ease-in-out;
--transition-slower: 500ms ease-in-out;
```

---

## UI Components

### Buttons

#### Primary Button
```css
.btn-primary {
  background: linear-gradient(135deg, #0066FF 0%, #7C3AED 100%);
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: transform 200ms, box-shadow 200ms;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(0, 102, 255, 0.3);
}
```

#### Secondary Button
```css
.btn-secondary {
  background: white;
  color: #0066FF;
  border: 2px solid #0066FF;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
}
```

### Cards
```css
.card {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  transition: transform 200ms, box-shadow 200ms;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
}
```

### Input Fields
```css
.input {
  border: 2px solid #E5E7EB;
  border-radius: 8px;
  padding: 12px 16px;
  font-size: 16px;
  transition: border-color 200ms;
}

.input:focus {
  border-color: #0066FF;
  outline: none;
  box-shadow: 0 0 0 3px rgba(0, 102, 255, 0.1);
}
```

---

## Iconography

### Icon Style
- **Type:** Outline style (Heroicons/Lucide compatible)
- **Stroke Width:** 2px
- **Size:** 16px, 20px, 24px (scalable)
- **Color:** Inherit from parent or primary blue

### Core Icons Needed
- ✅ Workflow/Diagram
- 🎥 Video
- 🖼️ Image
- 💬 Chat/Message
- 📞 Phone/Voice
- 🎙️ Microphone/Podcast
- 📸 Camera
- 🌐 Globe/Web
- 📊 Analytics/Chart
- ⚡ Lightning/Fast
- 🔒 Lock/Security
- 💰 Money/Revenue
- 🚀 Rocket/Launch
- ⚙️ Settings/Gear
- 👤 User/Profile

---

## Imagery Guidelines

### Photography Style
- **Subjects:** Real people (diverse, authentic)
- **Setting:** Modern, clean workspaces
- **Lighting:** Natural, bright, professional
- **Mood:** Optimistic, productive, aspirational
- **Avoid:** Stock photo clichés, fake scenarios

### Illustrations Style
- **Type:** Flat/semi-flat with subtle shadows
- **Color:** Brand color palette
- **Complexity:** Simple, clear, purposeful
- **Use Cases:** Features, concepts, onboarding

### Screenshots & UI
- **Quality:** High-resolution (2x)
- **Annotations:** Use brand colors for highlights
- **Context:** Show realistic data, not Lorem Ipsum
- **Devices:** Modern, current-generation

---

## Voice & Tone

### Brand Voice Attributes
1. **Confident** - We know our platform works
2. **Empowering** - You can do this
3. **Friendly** - Approachable, not corporate
4. **Technical** - But not jargon-heavy
5. **Inspiring** - Possibilities, not just features

### Tone by Context

#### Marketing Website
- Confident and inspiring
- Focus on outcomes
- Use active voice
- "Transform your workflows into revenue"

#### Documentation
- Clear and instructive
- Step-by-step
- Anticipate questions
- "Here's how to deploy your app..."

#### Error Messages
- Helpful and reassuring
- Explain what happened
- Provide next steps
- "Oops! Let's fix this together..."

#### Social Media
- Casual and engaging
- Use emojis sparingly
- Ask questions
- "What workflow are you building?"

### Writing Guidelines

**Do:**
- Use active voice
- Be specific (numbers, timelines)
- Tell stories
- Address the reader directly (you/your)
- Break up long paragraphs

**Don't:**
- Use jargon without explanation
- Make promises you can't keep
- Be overly technical in marketing
- Use corporate speak
- Bury the main point

---

## Application UI Rebrand

### Navigation
```tsx
// Updated navigation items
const navigation = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Workflows', icon: Network },
  { name: 'Analytics', icon: BarChart3 },
  { name: 'Customers', icon: Users },
  { name: 'Billing', icon: CreditCard },
  { name: 'Settings', icon: Settings },
];
```

### Hero Section (Homepage)
```tsx
<Hero
  title="Transform Workflows Into Revenue"
  subtitle="Turn your n8n automations into production-ready apps with built-in payments, auth, and scaling"
  primaryCTA="Start Free Trial"
  secondaryCTA="Watch Demo"
  gradient={true}
/>
```

### Pricing Cards
```tsx
const pricingTiers = [
  {
    name: 'Free',
    price: '$0',
    description: 'Perfect for testing and small projects',
    features: [
      '10 credits/month',
      '2 video generations',
      '20 image generations',
      'Community support',
      'Basic analytics'
    ],
    cta: 'Start Free',
    highlighted: false
  },
  {
    name: 'Starter',
    price: '$29',
    description: 'For individuals and small teams',
    features: [
      '100 credits/month',
      '20 video generations',
      '200 image generations',
      'Email support',
      'Advanced analytics',
      'Custom branding'
    ],
    cta: 'Start 14-Day Trial',
    highlighted: false
  },
  {
    name: 'Pro',
    price: '$99',
    description: 'For growing businesses',
    features: [
      '500 credits/month',
      '100 video generations',
      '1,000 image generations',
      'Priority support',
      'White-label options',
      'API access',
      'Custom integrations'
    ],
    cta: 'Start 14-Day Trial',
    highlighted: true // Most popular
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For large organizations',
    features: [
      'Unlimited credits',
      'Unlimited generations',
      'Dedicated support',
      'SLA guarantees',
      'Custom deployment',
      'Advanced security',
      'Training & onboarding'
    ],
    cta: 'Contact Sales',
    highlighted: false
  }
];
```

---

## Email Templates

### Welcome Email
```
Subject: Welcome to AI Microtech Link! 🚀

Hi [Name],

Welcome to AI Microtech Link! We're excited to help you transform your workflows into revenue.

Here's what to do next:

1️⃣ Connect your n8n instance
   [Connect Now →]

2️⃣ Watch our 5-minute quickstart
   [Watch Video →]

3️⃣ Join our community
   [Join Discord →]

Questions? Reply to this email or book a call with our team.

Let's build something amazing together!

[Your name]
AI Microtech Link Team

P.S. Check out this case study: How Sarah went from $0 to $10K/month in 90 days [Link]
```

---

## Social Media Profiles

### LinkedIn
**Company Name:** AI Microtech Link
**Tagline:** Transform Workflows Into Revenue
**About:**
AI Microtech Link helps businesses and creators monetize their workflow automation. Turn your n8n workflows into production-ready SaaS products with built-in payments, authentication, and scaling. Trusted by 500+ companies worldwide.

### Twitter/X
**Handle:** @AIMicrotechLink
**Bio:** 
Transform your n8n workflows into revenue 🚀
Built-in payments, auth & scaling
From workflow to SaaS in minutes
👇 Start free

### Instagram
**Handle:** @aimicrotechlink
**Bio:**
💡 Turn workflows into $$$
🚀 n8n → SaaS in minutes
📊 Trusted by 500+ companies
👇 Start free

---

## Brand Guidelines Summary

### Always
- ✅ Use official color palette
- ✅ Maintain clear space around logo
- ✅ Use approved typography
- ✅ Include proper CTAs
- ✅ Credit sources appropriately

### Never
- ❌ Distort or alter logo
- ❌ Use unapproved colors
- ❌ Use comic sans or unprofessional fonts
- ❌ Make exaggerated claims
- ❌ Copy competitor messaging

---

## File Naming Conventions

### Assets
```
ai-microtech-logo-primary.svg
ai-microtech-logo-white.svg
ai-microtech-logo-icon-only.png
ai-microtech-screenshot-dashboard-2024.png
ai-microtech-hero-image-v2.jpg
```

### Documents
```
ai-microtech-brand-guidelines-v1.pdf
ai-microtech-pitch-deck-2024.pdf
ai-microtech-case-study-sarah.pdf
```

---

## Contact & Support

**Brand Questions:** brand@aimicrotechlink.com
**Press Kit:** aimicrotechlink.com/press
**Logo Downloads:** aimicrotechlink.com/brand-assets

---

**Last Updated:** December 2024
**Version:** 1.0
**Approved By:** Founder/Brand Team
