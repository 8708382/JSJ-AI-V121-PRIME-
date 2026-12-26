import { AgentType } from "../types/v110";

export interface AgentConfig {
  id: AgentType;
  name: string;
  badge: string;
  role: string;
  description: string;
  primaryModel: string;
  iconName: string;
  accentColor: string;
  bgGradient: string;
  samplePrompts: string[];
  capabilities: string[];
}

export const SWARM_AGENTS: AgentConfig[] = [
  {
    id: "coding",
    name: "Coding Agent",
    badge: "v110-CodePilot",
    role: "Full-Stack & Android Kotlin Architect",
    description: "Generates production-grade Kotlin, TypeScript, Jetpack Compose, fixes bugs, and optimizes performance.",
    primaryModel: "Claude 3.7 Sonnet / DeepSeek-V3",
    iconName: "Code",
    accentColor: "text-amber-400",
    bgGradient: "from-amber-500/20 to-yellow-600/10",
    samplePrompts: [
      "Write Kotlin Coroutines code for continuous audio streaming in background",
      "Optimize Android memory leak in WakeWordService",
      "Generate Jetpack Compose UI for Android Control Center with dark mode"
    ],
    capabilities: [
      "Kotlin / Java Android Code Gen",
      "TypeScript & React Full-Stack",
      "Memory Leak Diagnostics",
      "AST & Syntax Analysis"
    ]
  },
  {
    id: "research",
    name: "Research Agent",
    badge: "v110-DeepSearch",
    role: "Autonomous Fact-Checker & Knowledge Synthesizer",
    description: "Extracts deep insights, synthesizes complex documentation, and provides multi-source verified answers.",
    primaryModel: "Gemini 2.5 Pro (Grounded)",
    iconName: "Search",
    accentColor: "text-cyan-400",
    bgGradient: "from-cyan-500/20 to-blue-600/10",
    samplePrompts: [
      "Compare Android 14 vs Android 15 foreground microphone permissions",
      "Synthesize state-of-the-art on-device wake word acoustic models",
      "Provide step-by-step security audit for mobile encrypted databases"
    ],
    capabilities: [
      "Web Search & Fact Grounding",
      "Technical Docs Synthesis",
      "Comparative Benchmarks",
      "Citations & Verification"
    ]
  },
  {
    id: "image",
    name: "Image Agent",
    badge: "v110-VisionArt",
    role: "Neural Graphic Designer & Visual Engine",
    description: "Creates high-resolution app icons, UI mockups, wallpapers, and marketing banners on demand.",
    primaryModel: "JSJ Vision Neural Engine",
    iconName: "Sparkles",
    accentColor: "text-purple-400",
    bgGradient: "from-purple-500/20 to-indigo-600/10",
    samplePrompts: [
      "Futuristic glowing cybernetic Android OS dashboard in gold and obsidian theme",
      "Minimalist gold eagle emblem vector logo for Sovereign AI",
      "Luxury ultra-dark smartphone lockscreen wallpaper with gold circuit lines"
    ],
    capabilities: [
      "App Logo & Icon Generation",
      "Banner & Mockup Render",
      "Prompt Optimization",
      "Color Palette Harmonizer"
    ]
  },
  {
    id: "business",
    name: "Business Agent",
    badge: "v110-Enterprise",
    role: "Strategic Monetization & Financial Advisor",
    description: "Builds growth strategies, subscription tiers, project proposals, and revenue metrics calculation.",
    primaryModel: "GPT-4o / Gemini 2.5 Pro",
    iconName: "Briefcase",
    accentColor: "text-emerald-400",
    bgGradient: "from-emerald-500/20 to-teal-600/10",
    samplePrompts: [
      "Draft a partnership proposal for JSJ Sovereign OS OEM distribution",
      "Calculate 12-month ROI projection for SaaS token subscription model",
      "Write high-converting pitch for enterprise on-premise AI deployment"
    ],
    capabilities: [
      "SaaS Pricing & Monetization",
      "Investor Pitch Builder",
      "Contract & Proposal Drafting",
      "Market Competitive Analysis"
    ]
  },
  {
    id: "voice",
    name: "Voice Agent",
    badge: "v110-AudioCore",
    role: "Acoustic Synthesizer & Dialect Master",
    description: "Configures natural Hindi, Hinglish, and English voices, pitch modulation, and continuous wake-word triggers.",
    primaryModel: "JSJ Neural Speech 3.0",
    iconName: "Mic",
    accentColor: "text-rose-400",
    bgGradient: "from-rose-500/20 to-pink-600/10",
    samplePrompts: [
      "Synthesize warm Hindi greeting: 'Namaste Sohil, JSJ v110 ready hai'",
      "Tune wake-word sensitivity for noisy commute environment",
      "Convert long technical summary into engaging 30-second audio brief"
    ],
    capabilities: [
      "Hindi/Hinglish/English TTS",
      "Wake-word Sensitivity Tuning",
      "Noise Gating & Audio Filtering",
      "Voice Persona Customization"
    ]
  },
  {
    id: "android",
    name: "Android Agent",
    badge: "v110-SystemOps",
    role: "OS Controller & Hardware Orchestrator",
    description: "Executes phone calls, launches device apps, switches flashlight, reads contacts, and manages permissions.",
    primaryModel: "JSJ Hardware Intent Engine",
    iconName: "Smartphone",
    accentColor: "text-yellow-400",
    bgGradient: "from-yellow-500/20 to-amber-600/10",
    samplePrompts: [
      "Call Imran (+91 99887-76655) using primary SIM",
      "Toggle flashlight ON and open Camera for night recording",
      "Launch YouTube app and search 'JSJ AI Tutorial'"
    ],
    capabilities: [
      "Direct Dialer & Call Trigger",
      "Flashlight & Camera Control",
      "App Launch Dispatcher",
      "System Settings Shortcuts"
    ]
  }
];
