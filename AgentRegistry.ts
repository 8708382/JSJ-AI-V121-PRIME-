export interface AgentReview {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Agent {
  id: string;
  name: string;
  category: "Business & Sales" | "Marketing & Design" | "Developer Tools" | "AI & Research" | "Automation";
  rating: number;
  reviewsCount: number;
  description: string;
  longDescription: string;
  capabilities: string[];
  avatar: string;
  installed: boolean;
  costPerHour: number;
  featured: boolean;
  reviews: AgentReview[];
}

export const INITIAL_AGENTS: Agent[] = [
  {
    id: "sales-agent",
    name: "Astra Sales Agent",
    category: "Business & Sales",
    rating: 4.9,
    reviewsCount: 142,
    description: "Multi-channel lead qualification, custom negotiations, and auto-CRM sync pipeline.",
    longDescription: "Astra Sales Agent is specialized in reading user conversations, identifying customer pain points, sending personalized product quotes, and negotiating deals within predefined boundaries. Plugs natively into Salesforce, HubSpot, and WhatsApp business profiles.",
    capabilities: ["Lead Qualification", "Dynamic Pricing Model", "CRM Update", "Email Follow-up Sequences"],
    avatar: "💼",
    installed: true,
    costPerHour: 0.12,
    featured: true,
    reviews: [
      { id: "r1", user: "Vikram R.", rating: 5, comment: "Qualified 200+ leads overnight! Highly recommended.", date: "2026-06-10" },
      { id: "r2", user: "Sohil Sir", rating: 5, comment: "Works flawlessly with Hindi and Hinglish voice inputs.", date: "2026-06-12" }
    ]
  },
  {
    id: "marketing-agent",
    name: "Nova Marketing Agent",
    category: "Marketing & Design",
    rating: 4.8,
    reviewsCount: 98,
    description: "Automated content scheduling, ad-copy generation, and brand campaign analytics.",
    longDescription: "Nova acts as a complete creative division. It analyzes current social media trends, engineers high-ctr advertising copy, and triggers programmatic image generations for campaign visuals.",
    capabilities: ["SEO Keyword Strategy", "Brand Copycrafting", "DALL-E & Midjourney Prompters", "Ad Run Optimization"],
    avatar: "📢",
    installed: false,
    costPerHour: 0.08,
    featured: true,
    reviews: [
      { id: "r3", user: "Priya S.", rating: 4, comment: "Saves us 30+ hours of copy brainstorming every week.", date: "2026-06-08" }
    ]
  },
  {
    id: "support-agent",
    name: "Echo Customer Support",
    category: "Business & Sales",
    rating: 4.7,
    reviewsCount: 210,
    description: "24/7 autonomous query resolution with deep sentiment parsing and instant escalation safeguards.",
    longDescription: "Echo processes client support tickets and chat messages. It detects anger or frustration, implements instant discount mitigation tactics, and falls back to human agents securely if resolving is not met in 3 turns.",
    capabilities: ["Sentiment Analysis Engine", "Instant Discount Codes", "Self-Expanding Knowledge Base", "Ticket Tagging"],
    avatar: "🎧",
    installed: true,
    costPerHour: 0.05,
    featured: false,
    reviews: [
      { id: "r4", user: "Amit K.", rating: 5, comment: "Resolved 91% of our baseline tickets without human escalation.", date: "2026-06-11" }
    ]
  },
  {
    id: "research-agent",
    name: "Nexus Deep Researcher",
    category: "AI & Research",
    rating: 4.95,
    reviewsCount: 312,
    description: "Synthesized web queries, academic citation mapping, and complete SWOT reports generation.",
    longDescription: "Nexus uses multi-stage search queries to collect data, filters out promotional bias, compiles highly researched summaries with embedded Markdown citations, and builds complex comparative spreadsheets autonomously.",
    capabilities: ["Bias Filtration Algorithm", "Bibliographic Citation Generator", "SWOT Assessment", "Patent Research Core"],
    avatar: "🔬",
    installed: true,
    costPerHour: 0.15,
    featured: true,
    reviews: [
      { id: "r5", user: "Dr. Alok", rating: 5, comment: "Outstanding paper summarization. Literally writes accurate thesis bibliographies.", date: "2026-06-09" }
    ]
  },
  {
    id: "coding-agent",
    name: "Sentinel Coding Copilot",
    category: "Developer Tools",
    rating: 4.9,
    reviewsCount: 220,
    description: "TypeScript framework refactoring, AST syntax validation, and self-fixing lint loops.",
    longDescription: "Sentinel executes structural code modifications, writes robust unit test suites, processes terminal error traces from docker runtimes, and resolves broken packages issues automatically.",
    capabilities: ["AST Analysis", "Vite & React Lint-Fixer", "Jest & Playwright test runner", "Docker Dependency Optimizer"],
    avatar: "💻",
    installed: false,
    costPerHour: 0.18,
    featured: false,
    reviews: [
      { id: "r6", user: "Rohan V.", rating: 4.8, comment: "Excellent refactoring support. Handled JSX closing tag repairs easily.", date: "2026-06-12" }
    ]
  },
  {
    id: "content-agent",
    name: "Muse Content Generator",
    category: "Marketing & Design",
    rating: 4.6,
    reviewsCount: 84,
    description: "SEO blog generation, scriptwriting for videos, and engaging newsletter drafting.",
    longDescription: "Muse translates core business concepts into high-converting stories. It provides multi-modal outlines, designs video storyboards, and writes highly engaging newsletters formatted in clean HTML/Markdown.",
    capabilities: ["Markdown Outliner", "YouTube Scriptwriting Core", "Weekly Dispatch Composer", "Visual Theme Layouts"],
    avatar: "✍️",
    installed: false,
    costPerHour: 0.07,
    featured: false,
    reviews: []
  },
  {
    id: "automation-agent",
    name: "Vector Cron Trigger",
    category: "Automation",
    rating: 4.85,
    reviewsCount: 115,
    description: "Schedule trigger actions, monitor sheets, watch webhook payloads, and update slack.",
    longDescription: "Vector is the engine for multi-systems syncing. It checks external endpoints at designated intervals, parses JSON payloads, formats alert cards, and guarantees delivery to WhatsApp, Slack and Emails.",
    capabilities: ["Webhook Listening", "Cron Orchestrator", "JSON Schema Mapper", "Multi-Destination Dispatcher"],
    avatar: "⚙️",
    installed: true,
    costPerHour: 0.06,
    featured: false,
    reviews: [
      { id: "r7", user: "Team Lead JSJ", rating: 5, comment: "Webhook integration is practically instant. No downtime detected.", date: "2026-06-03" }
    ]
  }
];
