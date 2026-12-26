/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Slide, BenchmarkData } from '../types';

export const SLIDES: Slide[] = [
  {
    id: 1,
    title: "JSJ AI",
    subtitle: "Your Smart Digital Brain 🤖",
    category: "Corporate Intro",
    badge: "Title Slide",
    bullets: [
      "Tagline: 'Talk. Ask. Solve. Instantly.'",
      "Next-gen personal intelligence hub built optimized for users.",
      "Dual focus: Instant sub-second reactivity & rich Hinglish voice parsing.",
      "The ultimate interactive playground for Sohil Sir."
    ]
  },
  {
    id: 2,
    title: "The Problem",
    subtitle: "Fragmented Searching, Sluggish Tools & High Friction",
    category: "Market Pain",
    badge: "Problem Identification",
    bullets: [
      "🔍 Wasteful Seeking: Users waste hours browsing separate information sites.",
      "📱 App Fatigue: Dealing with multiple siloed tools (translation, chat, generators) creates high cognitive friction.",
      "🐌 Slow Interactions: Existing assistants are heavyweight, slow to reply, and require high bandwidth.",
      "🇮🇳 Local Disconnection: Traditional English-first platforms lack elegant Hinglish/Roman Urdu conversational respect."
    ]
  },
  {
    id: 3,
    title: "The Solution",
    subtitle: "JSJ AI = One Smart Companion to Rule Them All",
    category: "Product Value",
    badge: "Core Solution",
    bullets: [
      "🤖 Advanced Chat Agent: Lightning-fast cognitive responses with dynamic cache proxy.",
      "🎤 Dual-Language Voice AI: Autonomously detects inputs and synthesizes high-fidelity spoken feedback.",
      "⚡ Immediate Cognitive Suite: Packed with deep utilities including PDF Summarizer, Resume makers, Smart Calculator, and live compilers.",
      "🔐 Server-Side Security: Proprietary credentials remain strictly secured on Node proxy layers."
    ]
  },
  {
    id: 4,
    title: "The Product - Modular Core",
    subtitle: "JSJ AI Ultimate Intelligence Edition (v31 Ultra)",
    category: "Technical",
    badge: "Engine Stack",
    bullets: [
      "💬 Chat core: Live streaming inputs and smart intent-routing workflows.",
      "🎨 Photo Studio: Immersive prompt-based image creation and custom SVG fallbacks.",
      "📡 PWA Standalone Mode: Zero-install system execution directly on iOS & Android screens.",
      "💾 Persistent Memory Sync: Fast cloud database synchronization coupled with client-side Storage."
    ]
  },
  {
    id: 5,
    title: "The Market Opportunity",
    subtitle: "Riding the Hyper-Growth Wave of Generative Access",
    category: "Finance",
    badge: "Market Metrics",
    bullets: [
      "📈 Hyper CAGR: Generative AI consumer applications sector is expanding at >35% annually.",
      "👥 Universal Demand: Millions of digital-first creators, executives, and students seeking instant automated flow helpers.",
      "🚀 Local First Vibe: Huge untapped Indian smartphone base eager for Romanized voice-agent companions."
    ]
  },
  {
    id: 6,
    title: "Dual Revenue Model",
    subtitle: "SaaS Freemium monetization architecture",
    category: "Finance",
    badge: "Business Model",
    bullets: [
      "🆓 FREE Tier: Basic daily chat cycles with standard speed limits, optimized via server caching.",
      "💎 PRO Premium (₹99 / Mo): Unlimited chat cycles, high-priority pro model speeds (GPT/Claude), zero advertisements.",
      "🔑 Bring-Your-Own-Key: Settings option lets enthusiasts run free forever using custom private API credentials."
    ]
  },
  {
    id: 7,
    title: "Viral Growth Strategy",
    subtitle: "High-Leverage Acquisition Loops for Rapid Adoption",
    category: "Corporate Goals",
    badge: "Acquisition",
    bullets: [
      "🎥 Content Catalysts: Short-form videos (Reels, TikTok) highlighting real-world voice interaction capabilities.",
      "🤝 Sharing Loops: Standardized sharing triggers inside the app to let friends inspect custom AI responses instantly.",
      "📱 Store Synergy: Launching as a lightweight, super-fast Google Play Store package built via Capacitor code wrapper."
    ]
  },
  {
    id: 8,
    title: "Traction & Projections",
    subtitle: "Ambitious Milestones for User Scale",
    category: "Corporate Goals",
    badge: "Traction Goals",
    bullets: [
      "🟢 Month 1 Reach: Target 10,000 highly active pilot group testing sessions.",
      "🔵 Month 3 Scale: Target 100,000 overall synchronized accounts.",
      "🎯 Month 6 Capture: Target 500,000 standalone system downloads via mobile."
    ]
  },
  {
    id: 9,
    title: "Competitive Landscape",
    subtitle: "Fast, Affordable & Localized Superiority",
    category: "Business",
    badge: "Competition Overview",
    bullets: [
      "🌐 Generic Competitors (ChatGPT): Heavy, costly subscriptions, lacks customized tools.",
      "🤖 Standard Assistants (Siri/Alexa): Lacks advanced multi-step generative reasoning.",
      "⚡ JSJ Advantage: Super-lightweight custom build, Romanized support, premium tools included at 10% of global subscription rates."
    ]
  },
  {
    id: 10,
    title: "Why JSJ AI?",
    subtitle: "Uncompromised UX, High Speed, and Precision",
    category: "Corporate",
    badge: "Key Advantage",
    bullets: [
      "🚀 Incredible Sub-second Latency: Powered by Node.js cached proxy engine.",
      "🎨 Immersive Dark Aesthetic Theme: Glassmorphic grid layout styled for power-users.",
      "🧠 Deep Cognitive Native Suite: Not just a chatbot, but a complete utility workstation for daily work",
      "🔑 Direct Control: Independent features dashboard for effortless personal customization."
    ]
  },
  {
    id: 11,
    title: "The Ultimate Vision",
    subtitle: "To Build India's Most Used AI Assistant Platform",
    category: "Vision",
    badge: "Closing Panel",
    bullets: [
      "💡 Goal: Democratize AI utility into every pocket across the country.",
      "🧠 Vision: Seamlessly act as a secure, fast, and trustworthy 'Smart Digital Brain' for everyone.",
      "👑 Target: Serving as the personal Jarvis-level cockpit for Sohil Sir's core day-to-day operations."
    ]
  }
];

export const PILLARS = [
  {
    title: "Aesthetic Precision",
    desc: "Unwavering commitment to clean typography pairings, perfect margins, high-contrast layouts, and delightful micro-interactions without unsolicited features.",
    color: "from-blue-500/20 to-indigo-500/10",
    borderColor: "group-hover:border-blue-500/50",
    iconName: "Palette"
  },
  {
    title: "Structural Speed",
    desc: "Ultra-fast startup, static Vite compiling, seamless express API proxying, and minimal dependency overhead to ensure immediate reactivity.",
    color: "from-amber-500/20 to-orange-500/10",
    borderColor: "group-hover:border-amber-500/50",
    iconName: "Zap"
  },
  {
    title: "Cognitive Security",
    desc: "Keeping API keys safely hidden inside Express server-side controllers, strictly communicating via authenticated, sandboxed API requests.",
    color: "from-emerald-500/20 to-teal-500/10",
    borderColor: "group-hover:border-emerald-500/50",
    iconName: "Shield"
  }
];

export const BENCHMARKS: BenchmarkData[] = [
  { model: "gpt-4o-mini", latency: 150, accuracy: 89, cost: 0.2 },
  { model: "gemini-3.5-flash", latency: 240, accuracy: 94, cost: 0.3 },
  { model: "claude-3.5-sonnet", latency: 520, accuracy: 98, cost: 1.5 }
];

export const ROADMAP_STAGES = [
  {
    phase: "Phase 1 - Client Foundations",
    status: "Completed",
    title: "Interactive Client UI",
    description: "Developing clean, reactive templates with built-in dark modes, responsive structures, and local state engines."
  },
  {
    phase: "Phase 2 - Node Cognitive Core",
    status: "Completed",
    title: "Secure Proxy Services",
    description: "Bundling Node servers as unified CJS modules to hide private secrets while exposing lightweight endpoints."
  },
  {
    phase: "Phase 3 - Model Upgrade (v31 Ultra)",
    status: "In Progress",
    title: "AI Models & Pitch Presentation Integrations",
    description: "Supporting multiple models (Gemini/Claude), real-time live HTML compiler live previews, offline states, and a premium Pitch Desk selector."
  },
  {
    phase: "Phase 4 - Agent Autopilot v50",
    status: "Planned",
    title: "Multi-Turn Reflexive State",
    description: "Enabling self-repairing UI iterations that stream intermediate updates via SSE or WebSockets directly to standard viewports."
  }
];
