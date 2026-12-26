import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Bot, Zap, Shield, Globe, Cpu, Layers, Target, Bell, Play, Pause, Search, FileText, 
  CheckCircle, Radio, Terminal, Award, Network, Briefcase, RefreshCw, Sliders, Plus, 
  Sparkles, MessageSquare, AlertTriangle, ArrowRight, Share2, Key, Check, Users, 
  ShoppingCart, HelpCircle, User, Volume2, Trash2, DollarSign, Calendar, Eye, Send, Video, 
  Code, Layers2, Copy, AlertCircle, Laptop, Activity, ArrowDownRight, ArrowUpRight, 
  CheckSquare, Download, FileSignature, Grid, Landmark, Mail, PieChart, PlayCircle, 
  Settings2, Workflow, Database, Flame, FileSpreadsheet, ChevronRight, Share, CheckCircle2, 
  MapPin, QrCode, BookOpen, Gift, Percent, TrendingUp, Mic, Headphones, Lock, Scale, 
  ChevronDown, Flag, UserPlus, FileCheck, ThumbsUp, ShieldCheck, TrendingDown, FileClock, History,
  Compass, BarChart3, Binary, Globe2, BriefcaseIcon, TerminalSquare
} from "lucide-react";

// Types & Interfaces for V72
export interface ProjectMemory {
  id: string;
  projectId: string;
  text: string;
  category: string;
  timestamp: string;
}

export interface StrategicGoal {
  id: string;
  title: string;
  status: "CRITICAL" | "ACTIVE" | "COMPLETED";
  agentsInvolved: string[];
  progress: number;
  recommendation: string;
}

export interface SwarmAgent {
  id: string;
  name: string;
  role: "CEO Agent" | "CTO Agent" | "Legal Agent" | "Research Agent" | "Growth Hacker Agent" | "E-commerce Agent" | "Content Factory Agent";
  avatar: string;
  status: "EXECUTING" | "COGNITIVE_SYNC" | "ANALYZING_MARKET" | "IDLE";
  specialty: string;
  knowledgeSharedCount: number;
}

export interface SaaSBlueprint {
  id: string;
  name: string;
  dbEngine: "PostgreSQL" | "Cloud SQL" | "SQLite" | "MongoDB";
  apis: string[];
  status: string;
  hasAdminPanel: boolean;
}

export default function V72AutonomousEnterpriseSingularityOS({ theme, profile, onScreenNavigate }: {
  theme: "light" | "dark";
  profile: any;
  onScreenNavigate?: (screen: string) => void;
}) {
  // Toast notifications
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  // Active home tab screen
  const [activeTab, setActiveTab] = useState<
    "dashboard" | "agents" | "creative" | "media" | "appfactory" | "marketplace" | "finance" | "security" | "analytics" | "settings"
  >("dashboard");

  // State calculations for live P&L Ledger
  const [revenue, setRevenue] = useState(248910400); // Live high ARR
  const [valuation, setValuation] = useState(892000000); // 892M valuation
  const [activeSwarmCount, setActiveSwarmCount] = useState(108); // 100+ agents
  const [healthScore, setHealthScore] = useState(99.8);
  const [offlineModeState, setOfflineModeState] = useState(true);
  const [pushNotificationSimMode, setPushNotificationSimMode] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setRevenue(prev => prev + parseFloat((Math.random() * 45).toFixed(2)));
      setValuation(prev => prev + parseFloat((Math.random() * 150).toFixed(2)));
      if (Math.random() > 0.85) {
        setHealthScore(prev => Math.min(100, Math.max(98.5, prev + (Math.random() - 0.5) * 0.1)));
      }
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  // === OMNIBRAIN 3.0 MULTI-PROJECT MEMORY STATE ===
  const [activeProject, setActiveProject] = useState("SaaS Singularity Matrix");
  const [projects, setProjects] = useState([
    "SaaS Singularity Matrix",
    "Global Trade Route AI",
    "Interactive Voice Assistant",
    "OmniArts NFT Engine"
  ]);
  const [newProjectName, setNewProjectName] = useState("");
  const [memories, setMemories] = useState<ProjectMemory[]>([
    { id: "m-1", projectId: "SaaS Singularity Matrix", text: "Auto API key handshake verified across Singapore servers.", category: "Network", timestamp: "08:12" },
    { id: "m-2", projectId: "SaaS Singularity Matrix", text: "Configured localized stripe checkout routing rules.", category: "Financial", timestamp: "09:30" },
    { id: "m-3", projectId: "Global Trade Route AI", text: "Optimal route calculations suggest 14% shipping carbon reduction.", category: "Logistics", timestamp: "10:15" },
    { id: "m-4", projectId: "Interactive Voice Assistant", text: "Voice streaming output parsed locally. Latency strictly below 45ms.", category: "Core audio", timestamp: "11:22" }
  ]);
  const [newMemoryText, setNewMemoryText] = useState("");
  const [autonomousPlanningText, setAutonomousPlanningText] = useState(
    "OmniBrain 3.0 recommendation: Initiate cold email deployment across verified SaaS startups using the Growth Hacker Agent."
  );

  const handleAddMemory = () => {
    if (!newMemoryText.trim()) return;
    const added: ProjectMemory = {
      id: `m-${Date.now()}`,
      projectId: activeProject,
      text: newMemoryText.trim(),
      category: "Manual Injection",
      timestamp: new Date().toLocaleTimeString().slice(0, 5)
    };
    setMemories([added, ...memories]);
    setNewMemoryText("");
    showToast("OmniBrain 3.0: Secure knowledge chunk saved and indexed.");
  };

  const handleCreateProject = () => {
    if (!newProjectName.trim()) return;
    if (projects.includes(newProjectName.trim())) {
      showToast("Project folder name must be unique.");
      return;
    }
    setProjects([...projects, newProjectName.trim()]);
    setActiveProject(newProjectName.trim());
    setNewProjectName("");
    showToast(`Created new Multi-Project Folder: ${newProjectName.trim()}`);
  };

  // Strategic goals for OmniBrain 3.0
  const [strategicGoals, setStrategicGoals] = useState<StrategicGoal[]>([
    { id: "g-1", title: "Target Series B Funding Milestone", status: "CRITICAL", agentsInvolved: ["CEO Agent", "CTO Agent", "Legal Agent"], progress: 91, recommendation: "Perform investment readiness analysis on balance sheets." },
    { id: "g-2", title: "Launch iOS/Android Enterprise Wrappers", status: "ACTIVE", agentsInvolved: ["CTO Agent", "Content Factory Agent"], progress: 68, recommendation: "Bundle web production static assets through Vite." },
    { id: "g-3", title: " GDPR / SOC-2 Compliance Certification Audit", status: "COMPLETED", agentsInvolved: ["Legal Agent", "CEO Agent"], progress: 100, recommendation: "All log entries encrypted inside Singularity security vaults." }
  ]);

  // === AGENT SWARM NEXUS STATE (100+ SPECIALIZED AI AGENTS) ===
  const [swarmAgents, setSwarmAgents] = useState<SwarmAgent[]>([
    { id: "sw-1", name: "Aria Singularity", role: "CEO Agent", avatar: "👑", status: "EXECUTING", specialty: "Strategic resource routing & ARR multiplication", knowledgeSharedCount: 420 },
    { id: "sw-2", name: "Vikas Infinite", role: "CTO Agent", avatar: "💻", status: "COGNITIVE_SYNC", specialty: "Compilation engines, Vite integration & DB indexing", knowledgeSharedCount: 884 },
    { id: "sw-3", name: "Elena Chambers", role: "Legal Agent", avatar: "⚖️", status: "EXECUTING", specialty: "GDPR compliance checklists, Terms formulation", knowledgeSharedCount: 154 },
    { id: "sw-4", name: "Doctor Cosmos", role: "Research Agent", avatar: "🔬", status: "ANALYZING_MARKET", specialty: "Competitor opportunity scans, Vector databases", knowledgeSharedCount: 310 },
    { id: "sw-5", name: "Hype Beast AI", role: "Growth Hacker Agent", avatar: "🚀", status: "COGNITIVE_SYNC", specialty: "High conversion viral YouTube short scheduling", knowledgeSharedCount: 524 },
    { id: "sw-6", name: "Dhanraj Bazaar", role: "E-commerce Agent", avatar: "🛒", status: "IDLE", specialty: "Stripe connection proxy, multi-currency cart flows", knowledgeSharedCount: 220 },
    { id: "sw-7", name: "Lumina Studio", role: "Content Factory Agent", avatar: "🎬", status: "EXECUTING", specialty: "Synthetic actor lip sync, audiobook audio rendering", knowledgeSharedCount: 412 }
  ]);
  const [swarmInstruction, setSwarmInstruction] = useState("");
  const [agentActivityFeed, setAgentActivityFeed] = useState([
    "CEO Agent broadcasted critical scaling task to Growth Hacker Agent.",
    "CTO Agent initiated local dev server verification sandbox on port 3000.",
    "Legal Agent completed sovereign workspace data compliance audit."
  ]);
  const [isSwarmBusy, setIsSwarmBusy] = useState(false);

  const handleBroadcastSwarm = () => {
    if (!swarmInstruction.trim()) return;
    setIsSwarmBusy(true);
    setAgentActivityFeed(prev => [`[BROADCAST] "${swarmInstruction}"`, ...prev]);
    const instruction = swarmInstruction.trim().toLowerCase();
    setSwarmInstruction("");

    setTimeout(() => {
      let responses = [];
      if (instruction.includes("code") || instruction.includes("deploy") || instruction.includes("app")) {
        responses = [
          "💻 CTO Agent: API blueprints mapped according to Node standard.",
          "⚖️ Legal Agent: Scanned app dependencies for license compliance."
        ];
      } else if (instruction.includes("marketing") || instruction.includes("sell") || instruction.includes("reach")) {
        responses = [
          "🚀 Growth Hacker Agent: Compiled campaign with 1.4M estimated outreach.",
          "🎬 Content Factory Agent: Generated 10 unique video ads ready for media upload."
        ];
      } else if (instruction.includes("finance") || instruction.includes("tax") || instruction.includes("audit")) {
        responses = [
          "👑 CEO Agent: Formulated business plan valuation of $892M.",
          "🔬 Research Agent: Mapped startup financial trends of competitor indices."
        ];
      } else {
        responses = [
          "🤖 Swarm Agent Nexus: Synced task optimization across all 100+ agent threads. Shared cross-agent intelligence packets."
        ];
      }
      setSwarmAgents(prev => prev.map(ag => ({
        ...ag,
        knowledgeSharedCount: ag.knowledgeSharedCount + Math.floor(Math.random() * 5) + 1
      })));
      setAgentActivityFeed(prev => [...responses, ...prev]);
      setIsSwarmBusy(false);
      showToast("Interactive Swarm command propagated through the Nexus Grid.");
    }, 1500);
  };

  // === CREATIVE STUDIO INFINITY STATE ===
  const [creativeSelection, setCreativeSelection] = useState<"Brand" | "Packaging" | "Ad" | "Campaign">("Brand");
  const [creativePrompt, setCreativePrompt] = useState("Minimalist high-tech logo for an autonomous aerospace laboratory, neon blue and deep slate");
  const [brandPalettes, setBrandPalettes] = useState(["#3b82f6", "#06b6d4", "#111827"]);
  const [customColor, setCustomColor] = useState("#38bdf8");
  const [generatedBrandItems, setGeneratedBrandItems] = useState<{
    id: string;
    title: string;
    description: string;
    svgPayload: string;
  }[]>([]);
  const [isCreativeLoading, setIsCreativeLoading] = useState(false);

  const handleGenerateCreative = () => {
    setIsCreativeLoading(true);
    showToast("Creative Studio Infinity processing prompt context...");
    setTimeout(() => {
      const generated = {
        id: `cr-${Date.now()}`,
        title: `${creativeSelection} Concept`,
        description: `Generated based on: "${creativePrompt}" built over brand matrix ${customColor}`,
        svgPayload: `
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <rect width="100%" height="100%" fill="#080e22" rx="16"/>
            <circle cx="100" cy="90" r="40" fill="none" stroke="${customColor}" stroke-width="4" stroke-dasharray="10 5"/>
            <polygon points="100,60 135,110 65,110" fill="none" stroke="#e11d48" stroke-width="2"/>
            <text x="100" y="160" fill="#ffffff" font-family="monospace" font-size="10" text-anchor="middle" font-weight="bold">JSJ AI INFINITY</text>
            <text x="100" y="175" fill="#64748b" font-family="sans-serif" font-size="7" text-anchor="middle">${creativeSelection.toUpperCase()}</text>
          </svg>
        `
      };
      setGeneratedBrandItems([generated, ...generatedBrandItems]);
      setIsCreativeLoading(false);
      showToast("New asset compiled inside Brand Identity Store.");
    }, 1400);
  };

  // === AI MEDIA FACTORY STATE ===
  const [mediaFormat, setMediaFormat] = useState<"Avatar" | "LongVideo" | "Podcast" | "Audiobook">("Avatar");
  const [mediaPromptText, setMediaPromptText] = useState("Strategic corporate keynote explaining Singularity OS integration procedures");
  const [selectedVoiceClone, setSelectedVoiceClone] = useState("Vikas AI Dual-Dialect Core");
  const [isMediaCompiling, setIsMediaCompiling] = useState(false);
  const [compiledMediaOutput, setCompiledMediaOutput] = useState<{
    scenes: string[];
    syntheticVoice: string;
    fileSize: string;
    estDownloads: number;
  } | null>(null);

  const handleCompileMedia = () => {
    setIsMediaCompiling(true);
    setCompiledMediaOutput(null);
    showToast("Launching Media Factory voice synthesis and lip sync rendering blocks...");
    setTimeout(() => {
      setCompiledMediaOutput({
        scenes: [
          "[INTRO] Virtual voice clone initiates briefing with high clarity.",
          "[CORE] Detailed charts explain revenue multiplication factors.",
          "[OUTRO] Direct call-to-action redirecting to SaaS dashboard gateways."
        ],
        syntheticVoice: selectedVoiceClone,
        fileSize: "28.4 MB High Fidelity Studio Render",
        estDownloads: 14200
      });
      setIsMediaCompiling(false);
      showToast("Media Factory compiled your video production!");
    }, 1800);
  };

  // === SAAS & APP FACTORY 2.0 ===
  const [saasLaunchName, setSaasLaunchName] = useState("Singularity Logistics Tracker");
  const [engineDatabase, setEngineDatabase] = useState<"PostgreSQL" | "Cloud SQL" | "SQLite" | "MongoDB">("PostgreSQL");
  const [isAppBuilding, setIsAppBuilding] = useState(false);
  const [registeredSaaS, setRegisteredSaaS] = useState<SaaSBlueprint[]>([
    { id: "s-1", name: "SaaS Matrix Hub", dbEngine: "Cloud SQL", apis: ["/api/health", "/api/chat", "/api/secure-vault"], status: "LIVE ON PORT 3000", hasAdminPanel: true },
    { id: "s-2", name: "Universal CRM Wrapper", dbEngine: "SQLite", apis: ["/api/crm/leads", "/api/crm/dispatch"], status: "STAGING DOCK", hasAdminPanel: false }
  ]);

  const handleBuildSaaS = () => {
    if (!saasLaunchName.trim()) return;
    setIsAppBuilding(true);
    showToast("Synthesizing Complete SaaS blueprint, compiling secure api routes...");

    setTimeout(() => {
      const added: SaaSBlueprint = {
        id: `s-${Date.now()}`,
        name: saasLaunchName.trim(),
        dbEngine: engineDatabase,
        apis: ["/api/v1/auth", "/api/v1/data-stream", "/api/v1/stripe-webhook"],
        status: "LIVE - PROXY VERIFIED",
        hasAdminPanel: true
      };
      setRegisteredSaaS([added, ...registeredSaaS]);
      setIsAppBuilding(false);
      setSaasLaunchName("");
      showToast("App Factory: Your SaaS is compiled, routed, and live!");
    }, 2000);
  };

  // === ENTERPRISE FINANCE CORE ===
  const [financeTransactions, setFinanceTransactions] = useState([
    { id: "ft-1", desc: "Corporate VC SaaS Seed Fund Injection", amount: 12500000, type: "CREDIT", date: "2026-06-12" },
    { id: "ft-2", desc: "GPU Cluster Reservation Node Fees", amount: -48200, type: "DEBIT", date: "2026-06-13" },
    { id: "ft-3", desc: "Premium Workspace SSL Proxy & CDN Bundles", amount: -1500, type: "DEBIT", date: "2026-06-14" }
  ]);
  const [newTransDesc, setNewTransDesc] = useState("");
  const [newTransAmount, setNewTransAmount] = useState("");
  const [newTransType, setNewTransType] = useState<"CREDIT" | "DEBIT">("CREDIT");

  const [expectedGrowthMultiplier, setExpectedGrowthMultiplier] = useState(12.5);

  const handleAddTransaction = () => {
    if (!newTransDesc.trim() || !newTransAmount.trim()) return;
    const numericAmt = Math.abs(parseFloat(newTransAmount)) || 0;
    const finalAmt = newTransType === "CREDIT" ? numericAmt : -numericAmt;

    setFinanceTransactions([
      { id: `ft-${Date.now()}`, desc: newTransDesc.trim(), amount: finalAmt, type: newTransType, date: new Date().toISOString().slice(0, 10) },
      ...financeTransactions
    ]);
    if (newTransType === "CREDIT") {
      setRevenue(prev => prev + numericAmt);
    }
    setNewTransDesc("");
    setNewTransAmount("");
    showToast("Finance Core: Verified and logged in general ledger.");
  };

  // === SOVEREIGN SECURITY GRID ===
  const [encryptionMethod, setEncryptionMethod] = useState("Symmetric AES-256 GCM");
  const [recoverySnapshots, setRecoverySnapshots] = useState([
    { id: "snap-1", timestamp: "12 hours ago", size: "148 GB", scope: "OmniBrain + Database general ledgers" },
    { id: "snap-2", timestamp: "Daily Automatic backup", size: "145 GB", scope: "SaaS API schema mapping snapshots" }
  ]);

  const triggerManualBackup = () => {
    showToast("Compressing memory nodes, backing up PostgreSQL table schemas...");
    setTimeout(() => {
      setRecoverySnapshots([
        { id: `snap-${Date.now()}`, timestamp: "Just now", size: "149 GB", scope: "Full Enterprise Snapshot" },
        ...recoverySnapshots
      ]);
      showToast("Snapshot securely synchronized to protected AWS vaults!");
    }, 1500);
  };

  // === MARKETPLACE 4.0 ===
  const [marketplaceAssets, setMarketplaceAssets] = useState([
    { id: "ma-1", name: "OmniBrain Auto SEO Backlink Agent", creator: "Doc Cosmos", cost: "$149 USD", downloads: 820 },
    { id: "ma-2", name: "High Contrast Delaware Legal terms package", creator: "Elena Chambers", cost: "$49 USD", downloads: 412 },
    { id: "ma-3", name: "Full-Stack Vite Express boilerplate workspace preset", creator: "CTO Agent Vikas", cost: "FREE / OPEN SOURCE", downloads: 2240 }
  ]);
  const [newMarketAppName, setNewMarketAppName] = useState("");
  const [newMarketAppCost, setNewMarketAppCost] = useState("$29 USD");

  const handleListMarketplace = () => {
    if (!newMarketAppName.trim()) return;
    setMarketplaceAssets([
      { id: `ma-${Date.now()}`, name: newMarketAppName.trim(), creator: profile.name || "Sovereign Executive", cost: newMarketAppCost, downloads: 0 },
      ...marketplaceAssets
    ]);
    setNewMarketAppName("");
    showToast("AI Listing registered on global Marketplace decentral node.");
  };

  // === UTILS FOR APP INTERACTIVE VOICE SPEECH AND PRESET CHAT ===
  const [selectedLanguageDialect, setSelectedLanguageDialect] = useState<"Hinglish" | "English" | "Hindi">("Hinglish");
  const [voiceAssistanceActive, setVoiceAssistanceActive] = useState(false);

  return (
    <div id="v72-singularity-os-dashboard" className="w-full text-slate-100 rounded-3xl p-1 md:p-2 flex flex-col space-y-6">
      
      {/* Live Active Toast State */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-cyan-400 via-indigo-500 to-pink-500 text-slate-950 font-black font-sans text-xs tracking-wide px-5 py-4 rounded-2xl shadow-2xl border border-cyan-450/40 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-slate-950 animate-spin" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ENTERPRISE CENTRAL CORE HEADER BLOCK */}
      <div className="p-6 bg-gradient-to-br from-[#02071a]/95 via-[#030612]/95 to-slate-950 border border-slate-900 rounded-3xl relative overflow-hidden backdrop-blur-md flex flex-col xl:flex-row items-start xl:items-center justify-between gap-6 text-left shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-36 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="space-y-2 z-10">
          <div className="flex flex-wrap items-center gap-1.5 md:gap-2">
            <span className="text-[10px] bg-cyan-450/20 text-[#00e5ff] font-mono px-3 py-0.5 rounded-full border border-cyan-500/30 font-black uppercase tracking-widest animate-pulse">
              Singularity OS v72.0 Flagship
            </span>
            <span className="text-xs text-amber-400 font-extrabold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin-slow" />
              JSJ AI v72 Ecosystem Connect Active
            </span>
          </div>

          <h2 className="text-xl md:text-3xl font-black text-white uppercase tracking-wider font-sans">
            JSJ AI v72 – Autonomous Enterprise Singularity OS
          </h2>
          
          <p className="text-xs text-slate-400 font-sans leading-relaxed max-w-3xl">
            "JSJ AI v72 – The Operating System for an Autonomous AI Enterprise." • Armed with OmniBrain 3.0 multi-project neural ledger, 100+ decentralized specialized agent swarm nexus, creative graphics suite infinity, high-converting cinematic media factories, secure SaaS blueprinters, and real-time ledger calculators.
          </p>
        </div>

        {/* Global Valuation Metrics Card */}
        <div className="p-4 bg-slate-950/90 border border-slate-850 rounded-2xl min-w-[240px] shrink-0 z-10 relative">
          <span className="text-[9px] font-black tracking-widest text-cyan-400 uppercase block">ENTERPRISE SYSTEM VALUATION</span>
          <span className="text-2xl font-mono font-black text-emerald-400 tracking-tight block mt-0.5 animate-pulse">
            ${(valuation).toLocaleString('en-US', { maximumFractionDigits: 2 })}
          </span>
          <div className="flex items-center gap-1.5 mt-2.5 pt-2 border-t border-slate-900 justify-between">
            <span className="text-[9.5px] font-mono text-slate-400">Company Health Score: <strong className="text-teal-400">{healthScore}%</strong></span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          </div>
        </div>
      </div>

      {/* REAL-TIME LEDGER METRICS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-[#03081a] border border-slate-900 rounded-2xl text-left hover:border-cyan-500/30 transition duration-300">
          <span className="text-[8.5px] font-mono text-cyan-400 font-extrabold block uppercase tracking-wider">ANNUAL RECURRING REVENUE (ARR)</span>
          <span className="text-lg font-mono font-black text-white block mt-1">
            ${(revenue).toLocaleString('en-US', { maximumFractionDigits: 2 })}
          </span>
          <span className="text-[9px] font-mono text-emerald-400 flex items-center gap-0.5 mt-1.5 font-bold">
            <ArrowUpRight className="w-3" /> +28.4% global growth rate
          </span>
        </div>

        <div className="p-4 bg-[#03081a] border border-slate-900 rounded-2xl text-left hover:border-indigo-500/30 transition duration-300">
          <span className="text-[8.5px] font-mono text-indigo-400 font-extrabold block uppercase tracking-wider">ACTIVE AGENTS DOCK</span>
          <span className="text-lg font-mono font-black text-white block mt-1">
            {activeSwarmCount} Specialized Nodes
          </span>
          <span className="text-[9px] font-mono text-indigo-300 block mt-1.5 font-semibold">
            100% background swarm synched
          </span>
        </div>

        <div className="p-4 bg-[#03081a] border border-slate-900 rounded-2xl text-left hover:border-pink-500/30 transition duration-300">
          <span className="text-[8.5px] font-mono text-pink-500 font-extrabold block uppercase tracking-wider">COGNITIVE COMPLIANCE SECURITY</span>
          <span className="text-lg font-mono font-black text-white block mt-1">
            SOC-2 TYPE II READY
          </span>
          <span className="text-[9px] font-mono text-teal-400 block mt-1.5 font-bold">
            Sovereign Encryption Vault Locked
          </span>
        </div>

        <div className="p-4 bg-[#03081a] border border-slate-900 rounded-2xl text-left hover:border-yellow-500/30 transition duration-300">
          <span className="text-[8.5px] font-mono text-yellow-500 font-extrabold block uppercase tracking-wider">MARKET DISPATCH RATE</span>
          <span className="text-lg font-mono font-black text-emerald-400 block mt-1 animate-pulse">
            12.8 Gb/sec proxy
          </span>
          <span className="text-[9px] font-mono text-slate-500 block mt-1.5">
            Cloud Run Nodes Online (Port 3000)
          </span>
        </div>
      </div>

      {/* DYNAMIC NAVIGATION SUITE SWITCHER */}
      <div className="flex flex-wrap items-center gap-1.5 bg-slate-950/80 p-2 border border-slate-900 rounded-2xl overflow-x-auto select-none">
        {[
          { key: "dashboard", label: "🧠 OmniBrain", desc: "Multi-Proj Network" },
          { key: "agents", label: "🤖 Swarm Nexus", desc: "100+ Specialized AI" },
          { key: "creative", label: "🎨 Creative Studio", desc: "Infinity Brand Kits" },
          { key: "media", label: "🎬 Media Factory", desc: "Avatar & Podcasts" },
          { key: "appfactory", label: "🏢 SaaS Blueprint Engine", desc: "App Factory v2.0" },
          { key: "marketplace", label: "🛒 Marketplace 4.0", desc: "Exchange Templates" },
          { key: "finance", label: "💰 Enterprise Finance", desc: "P&L Ledgers Forecast" },
          { key: "security", label: "🛡️ Sovereign Security", desc: "Access Roles Vault" },
          { key: "analytics", label: "📊 Analytics Command", desc: "CEO Intelligence Hub" },
          { key: "settings", label: "⚙️ OS Settings Core", desc: "Hinglish voice system" }
        ].map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setActiveTab(tab.key as any);
                showToast(`OS Core switched to: ${tab.key.toUpperCase()}`);
              }}
              className={`px-3 py-2.5 rounded-xl text-left transition duration-250 cursor-pointer shrink-0 ${
                isActive 
                  ? 'bg-gradient-to-r from-cyan-400 via-indigo-500 to-pink-500 text-slate-950 font-black shadow-lg shadow-indigo-500/10 scale-102 border border-cyan-400/20'
                  : 'bg-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
              }`}
            >
              <span className="text-[10px] md:text-xs font-black block">{tab.label}</span>
              <span className={`text-[8.5px] block opacity-85 ${isActive ? 'text-slate-950 font-bold' : 'text-slate-500'}`}>{tab.desc}</span>
            </button>
          );
        })}
      </div>

      {/* DYNAMIC CONTENT VIEWER BLOCK BASED ON SELECTED OPTION */}
      <div className="bg-[#030612]/80 border border-slate-900 rounded-3xl p-5 md:p-6 min-h-[480px]">
        
        {/* === SECTION 1: OMNIBRAIN 3.0 MULTI-PROJECT MEMORY === */}
        {activeTab === "dashboard" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
              
              {/* Projects list vs Neural memories left (7/12) */}
              <div className="xl:col-span-7 bg-[#02050f] border border-slate-900 p-5 rounded-2xl flex flex-col justify-between min-h-[380px]">
                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5 text-cyan-400 font-sans">
                        <Cpu className="w-4 h-4 animate-spin text-cyan-300" />
                        🧠 OmniBrain 3.0 Multi-Project Memory Network
                      </h4>
                      <p className="text-[10px] text-slate-500 font-sans mt-0.5">Cross-project decentralized brain cells. Categorizes secure corporate workflows.</p>
                    </div>
                    <span className="text-[8px] font-mono font-black bg-[#00e5ff]/10 text-[#00e5ff] border border-[#00e5ff]/20 px-2.5 py-0.5 rounded-lg">
                      AUTONOMOUS MEMORY MODULE INJECTED
                    </span>
                  </div>

                  {/* Selecting current project folder */}
                  <div className="mt-4 flex flex-wrap gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-900">
                    {projects.map(proj => (
                      <button
                        key={proj}
                        type="button"
                        onClick={() => {
                          setActiveProject(proj);
                          showToast(`Current neural pipeline focused to: ${proj}`);
                        }}
                        className={`px-3 py-1.5 text-[8.5px] font-black uppercase font-mono rounded-lg transition-all ${
                          activeProject === proj
                            ? "bg-indigo-650 text-white shadow-md border border-indigo-500/25"
                            : "text-slate-500 hover:text-slate-300"
                        }`}
                      >
                        📁 {proj} ({memories.filter(m => m.projectId === proj).length})
                      </button>
                    ))}
                  </div>

                  {/* Render index memory entries */}
                  <div className="mt-4 space-y-2.5 max-h-52 overflow-y-auto pr-1">
                    {memories.filter(m => m.projectId === activeProject).length === 0 ? (
                      <div className="p-4 rounded-xl border border-dashed border-slate-900 text-center">
                        <span className="text-[10px] text-slate-500">Autonomous learning pipeline empty for project folder. Create memory nodes below.</span>
                      </div>
                    ) : (
                      memories.filter(m => m.projectId === activeProject).map(m => (
                        <div key={m.id} className="p-3 bg-slate-955 border border-slate-900/50 rounded-xl relative flex justify-between gap-3 items-center">
                          <div className="space-y-1">
                            <span className="text-[8px] font-mono text-cyan-400 font-black tracking-wide uppercase">💡 NEURAL ADAPTATION CHUNK ({m.category})</span>
                            <p className="text-[10px] text-slate-300 leading-normal">{m.text}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setMemories(memories.filter(mem => mem.id !== m.id));
                              showToast("Memory node deleted from secure memory ring.");
                            }}
                            className="p-1 text-slate-600 hover:text-rose-400 transition"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Add dynamic memory constraint entry */}
                <div className="mt-4 pt-3 border-t border-slate-900 space-y-2 text-left">
                  <span className="text-[9px] font-mono font-black text-indigo-400 uppercase">Input manual parameters into global memory ring:</span>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. Set global database retry logic with 5s exponential delay intervals..."
                      value={newMemoryText}
                      onChange={(e) => setNewMemoryText(e.target.value)}
                      className="flex-grow bg-slate-950 border border-slate-900 text-xs px-3 py-2 text-white placeholder-slate-600 rounded-xl focus:border-cyan-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddMemory}
                      className="px-4 py-2 bg-gradient-to-r from-cyan-400 to-indigo-600 hover:opacity-90 text-slate-950 font-black uppercase text-[10px] font-mono rounded-xl transition-all"
                    >
                      Sync Brain Node
                    </button>
                  </div>
                </div>
              </div>

              {/* Goal Execution Engine (5/12) */}
              <div className="xl:col-span-5 bg-[#02050f] border border-slate-900 p-5 rounded-2xl flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-black text-white uppercase tracking-wider text-pink-500 flex items-center gap-1">
                    <Target className="w-4 h-4 text-pink-500" />
                    🎯 Autonomous Goal Execution Engine
                  </h4>
                  <p className="text-[10px] text-slate-500 font-sans mt-0.5">Auto task prioritization and daily milestone tracking.</p>

                  <div className="mt-4 space-y-3">
                    {strategicGoals.map(g => (
                      <div key={g.id} className="p-3 bg-slate-955 rounded-xl border border-slate-900/50 space-y-2.5">
                        <div className="flex justify-between items-center text-[10px]">
                          <span className="font-bold text-slate-100">{g.title}</span>
                          <span className={`text-[7.5px] font-mono font-black px-2 py-0.5 rounded ${
                            g.status === "CRITICAL" ? "bg-rose-500/10 text-rose-400 border border-rose-500/20" :
                            g.status === "ACTIVE" ? "bg-yellow-500/10 text-yellow-450 border border-yellow-500/20" :
                            "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          }`}>{g.status}</span>
                        </div>

                        {/* Progress slider layout */}
                        <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
                          <div 
                            className="bg-gradient-to-r from-cyan-400 to-indigo-600 h-1.5 rounded-full transition-all duration-300"
                            style={{ width: `${g.progress}%` }}
                          />
                        </div>

                        <div className="flex justify-between text-[8px] text-slate-500 font-mono">
                          <span>INVOLVED: {g.agentsInvolved.join(", ")}</span>
                          <span>PROGRESS: {g.progress}%</span>
                        </div>
                        <p className="text-[9px] text-slate-400 leading-normal bg-slate-950 p-2 rounded-lg italic">
                          <strong className="text-amber-400 font-mono font-bold not-italic font-sans">Strategic Tip:</strong> {g.recommendation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 p-3.5 bg-indigo-950/20 border border-indigo-900/30 rounded-xl space-y-2">
                  <span className="text-[9px] font-mono font-black text-amber-400 uppercase tracking-widest block flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-yellow-400" /> AI Strategic Planning System
                  </span>
                  <input
                    type="text"
                    value={autonomousPlanningText}
                    onChange={(e) => setAutonomousPlanningText(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-900 rounded-xl p-2.5 text-xs text-slate-350 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      showToast("Planning algorithm rerouted successfully.");
                      setAutonomousPlanningText("Planning parameters updated with real-time feedback loops. Ready response generated.");
                    }}
                    className="w-full py-1.5 bg-slate-900 hover:bg-slate-850 text-[#00e5ff] text-[9px] font-mono font-black rounded-lg border border-[#00e5ff]/20 uppercase"
                  >
                    Compute AI Strategy
                  </button>
                </div>
              </div>
            </div>

            {/* Creating massive custom Project Memory folders */}
            <div className="p-4 bg-slate-955 border border-slate-900 rounded-2xl text-left space-y-3">
              <span className="text-xs font-black text-white uppercase tracking-wider block">📂 Configure New Project Memory Folder Pipeline</span>
              <div className="flex flex-col md:flex-row gap-3">
                <input
                  type="text"
                  placeholder="New project segment (e.g. Apex Decentralized Network)"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  className="flex-grow bg-slate-950 border border-slate-900 text-xs px-3 py-2.5 rounded-xl text-white placeholder-slate-650"
                />
                <button
                  type="button"
                  onClick={handleCreateProject}
                  className="bg-gradient-to-r from-cyan-400 to-indigo-650 text-slate-950 font-black px-6 py-2.5 rounded-xl text-xs uppercase"
                >
                  Create Project Node
                </button>
              </div>
            </div>
          </div>
        )}

        {/* === SECTION 2: AGENT SWARM NEXUS (100+ SPECIALIZED AGENTS) === */}
        {activeTab === "agents" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="p-4 bg-indigo-950/20 border border-indigo-900/30 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-black text-white uppercase tracking-wider">🤖 Swarm Nexus Dashboard (100+ Specialized AI Workers)</h4>
                <p className="text-[10px] text-slate-500 font-sans">Active directors communicating peer-to-peer using Cross-Agent Knowledge Sharing.</p>
              </div>
              <span className="text-[9px] font-mono text-emerald-400 font-extrabold uppercase animate-pulse">
                ● 100+ AGENTS SWARM SYNCED IN Delaware NODES
              </span>
            </div>

            {/* List Agents */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {swarmAgents.map(ag => (
                <div key={ag.id} className="p-4 bg-slate-955 border border-slate-900 hover:border-cyan-500/25 transition-all rounded-2xl flex flex-col justify-between space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      <span className="text-2.5xl p-2 bg-slate-950 rounded-xl border border-slate-900">{ag.avatar}</span>
                      <div>
                        <span className="text-xs font-black text-slate-100 block">{ag.name}</span>
                        <span className="text-[8.5px] font-mono text-[#00e5ff] font-bold block uppercase">{ag.role}</span>
                      </div>
                    </div>
                    <span className="text-[7px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">{ag.status}</span>
                  </div>

                  <div className="p-2.5 bg-slate-950/70 rounded-xl space-y-1.5 font-mono text-[8.5px]">
                    <div className="flex justify-between">
                      <span className="text-slate-550">SPECIALTY:</span>
                      <strong className="text-slate-350">{ag.specialty}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-550">KNOWLEDGE SHARED:</span>
                      <strong className="text-teal-400">{ag.knowledgeSharedCount} nodes</strong>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      showToast(`Triggered direct knowledge sharing validation with ${ag.name}`);
                      setAgentActivityFeed(prev => [
                        `[KNOWLEDGE SHARE] ${ag.role} synchronized active databases mapping structure.`,
                        ...prev
                      ]);
                    }}
                    className="w-full py-1.5 bg-slate-950 hover:bg-slate-900 text-xs text-indigo-400 font-mono font-black border border-indigo-500/10 rounded-lg uppercase transition-all"
                  >
                    Sync Knowledge
                  </button>
                </div>
              ))}
            </div>

            {/* Universal Swarm Command Broadcast Panel */}
            <div className="p-5 bg-slate-955 border border-slate-900 rounded-3xl space-y-4">
              <div>
                <h4 className="text-xs font-black uppercase text-pink-500 tracking-wider">🚀 Swarm Nexus Broadcast Core</h4>
                <p className="text-[10px] text-slate-550 font-sans">Transmit direct business commands simultaneously to all 100+ AI Agents.</p>
              </div>

              {/* Feed logs */}
              <div className="bg-slate-950 border border-slate-900 rounded-xl p-4 h-36 overflow-y-auto space-y-1.5 font-mono text-[9px] text-left">
                {agentActivityFeed.map((feed, fidx) => (
                  <div key={fidx} className="p-1.5 bg-slate-955/30 border border-slate-900/60 rounded text-slate-350">
                    <span className="text-cyan-400 font-black mr-2">➜</span>
                    {feed}
                  </div>
                ))}
              </div>

              {/* Text controller */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. Schedule legal compliance audit and dispatch marketing long video assets..."
                  value={swarmInstruction}
                  onChange={(e) => setSwarmInstruction(e.target.value)}
                  className="flex-grow bg-slate-950 border border-slate-900 text-xs px-4 py-3 text-white placeholder-slate-600 rounded-xl focus:outline-none focus:border-cyan-500"
                  onKeyDown={(e) => { if (e.key === 'Enter') handleBroadcastSwarm(); }}
                />
                <button
                  type="button"
                  onClick={handleBroadcastSwarm}
                  disabled={isSwarmBusy}
                  className="px-5 bg-gradient-to-r from-pink-500 to-indigo-600 hover:opacity-90 transition font-black text-xs rounded-xl uppercase flex items-center gap-1 text-slate-950 disabled:opacity-40"
                >
                  <Send className="w-4 h-4" />
                  <span>Broadcast</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* === SECTION 3: CREATIVE STUDIO INFINITY === */}
        {activeTab === "creative" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
              
              {/* Creator Options Left (5/12) */}
              <div className="xl:col-span-5 bg-slate-955 border border-slate-900 p-5 rounded-2xl flex flex-col justify-between min-h-[400px]">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-black text-white uppercase tracking-wider">🎨 Creative Studio Infinity Suite</h4>
                    <p className="text-[10px] text-slate-550 font-sans mt-0.5">Generate high-contrast Brand elements, Packaging blueprints, and social media campaigns.</p>
                  </div>

                  {/* Mode switcher */}
                  <div className="grid grid-cols-2 gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-900">
                    {[
                      { key: "Brand", label: "🏢 Brand Identity Creator" },
                      { key: "Packaging", label: "📦 Product Packaging Design" },
                      { key: "Ad", label: "🎯 Ad Creative Factory" },
                      { key: "Campaign", label: "📣 Social Campaign Builder" }
                    ].map(cre => (
                      <button
                        key={cre.key}
                        type="button"
                        onClick={() => {
                          setCreativeSelection(cre.key as any);
                          showToast(`Infinity creative tool: ${cre.key}`);
                        }}
                        className={`py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wide transition-all ${
                          creativeSelection === cre.key 
                            ? "bg-indigo-650 text-white shadow-md border border-indigo-500/30"
                            : "text-slate-500 hover:text-slate-350"
                        }`}
                      >
                        {cre.label}
                      </button>
                    ))}
                  </div>

                  {/* Prompt Text area */}
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-slate-400 block uppercase font-mono">Creative Generation Prompt:</span>
                    <textarea
                      rows={3}
                      value={creativePrompt}
                      onChange={(e) => setCreativePrompt(e.target.value)}
                      className="w-full bg-slate-100/5 text-xs text-white p-3 rounded-xl border border-slate-900 placeholder-slate-650 focus:outline-none"
                    />
                  </div>

                  {/* Custom color parameters */}
                  <div className="space-y-1.5">
                    <span className="text-[9px] font-bold text-slate-400 block uppercase font-mono">Custom Color Lock:</span>
                    <div className="flex gap-2.5 items-center">
                      <input
                        type="color"
                        value={customColor}
                        onChange={(e) => {
                          setCustomColor(e.target.value);
                          showToast(`Custom color palette locked: ${e.target.value}`);
                        }}
                        className="bg-transparent w-8 h-8 rounded shrink-0 cursor-pointer"
                      />
                      <span className="text-[10px] text-slate-400 font-mono">System locked hex color: <strong className="text-white uppercase font-black">{customColor}</strong></span>
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={handleGenerateCreative}
                    disabled={isCreativeLoading}
                    className="w-full py-3.5 bg-gradient-to-r from-cyan-400 to-indigo-600 font-black text-xs text-slate-950 rounded-xl uppercase flex items-center justify-center gap-1.5 hover:opacity-90 transition disabled:opacity-40"
                  >
                    <Sparkles className="w-4 h-4 text-slate-950 animate-spin-slow" />
                    <span>Compile Design Asset</span>
                  </button>
                </div>
              </div>

              {/* Graphic Previews Right (7/12) */}
              <div className="xl:col-span-7 bg-slate-955 border border-slate-900 p-5 rounded-2xl flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest block font-mono">Infinity Live Vector Rendering Canvas</h4>
                  <p className="text-[10px] text-slate-550 font-sans mt-0.5">High contrast SVG rendering ready to download as dynamic packages.</p>
                </div>

                {/* Previews wrapper */}
                <div className="my-4 relative w-full h-64 border border-slate-900 rounded-2xl bg-gradient-to-br from-[#02050f] to-slate-950 flex items-center justify-center p-4 overflow-hidden">
                  {isCreativeLoading ? (
                    <div className="text-center space-y-2">
                      <RefreshCw className="w-8 h-8 text-cyan-400 animate-spin mx-auto" />
                      <span className="text-[10px] text-slate-500 font-mono">SYNTHESIZING VECTOR SHAPES ON EDGE...</span>
                    </div>
                  ) : generatedBrandItems.length === 0 ? (
                    <div className="text-center space-y-1.5">
                      <Grid className="w-8 h-8 text-indigo-500/40 mx-auto" />
                      <p className="text-[10.5px] text-slate-500 font-sans">No render item generated yet. Please input coordinates in the left controller panels.</p>
                    </div>
                  ) : (
                    <div className="w-48 h-48" dangerouslySetInnerHTML={{ __html: generatedBrandItems[0].svgPayload }} />
                  )}
                </div>

                {/* Generated History List */}
                <div className="mt-2 text-left space-y-2">
                  <span className="text-[9px] font-mono font-black text-indigo-400 uppercase">Recent Creative Canvas Exports:</span>
                  <div className="grid grid-cols-2 gap-2 max-h-24 overflow-y-auto">
                    {generatedBrandItems.map(item => (
                      <div key={item.id} className="p-2 bg-slate-950 border border-slate-900 rounded-xl flex items-center justify-between text-[9px]">
                        <div>
                          <span className="font-bold text-white block truncate w-32">{item.title}</span>
                          <span className="text-[7.5px] text-slate-500 italic block truncate w-32">{item.description}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            showToast("Exporting high resolution SVG schema backplate.");
                          }}
                          className="p-1 px-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-[#00e5ff] rounded font-bold uppercase text-[8px]"
                        >
                          Export
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* === SECTION 4: AI MEDIA FACTORY === */}
        {activeTab === "media" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
              
              {/* Media Settings Left (5/12) */}
              <div className="xl:col-span-5 bg-slate-955 border border-slate-900 p-5 rounded-2xl flex flex-col justify-between min-h-[400px]">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-black text-white uppercase tracking-wider">🎬 AI Media Factory Pro Max</h4>
                    <p className="text-[10px] text-slate-550 font-sans mt-0.5">High fidelity AI Avatar Studio, Podcasts & Audiobook compilers utilizing Voice Cloning.</p>
                  </div>

                  {/* Form types */}
                  <div className="grid grid-cols-2 gap-2 bg-slate-950 p-1 rounded-xl border border-slate-900">
                    {[
                      { id: "Avatar", label: "👤 Lip Sync AI Avatar" },
                      { id: "LongVideo", label: "📹 Cinematic Long Video" },
                      { id: "Podcast", label: "🎙️ Synthetic Podcasts Mixer" },
                      { id: "Audiobook", label: "📖 Synthetic Audiobook Writer" }
                    ].map(fm => (
                      <button
                        key={fm.id}
                        type="button"
                        onClick={() => {
                          setMediaFormat(fm.id as any);
                          showToast(`Mixer format switched: ${fm.id}`);
                        }}
                        className={`py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wide transition-all ${
                          mediaFormat === fm.id 
                            ? "bg-indigo-650 text-white shadow" 
                            : "text-slate-500 hover:text-slate-350"
                        }`}
                      >
                        {fm.label}
                      </button>
                    ))}
                  </div>

                  {/* Script Input Prompt */}
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-slate-400 block uppercase font-mono">Audio / video script to generate:</span>
                    <textarea
                      rows={3}
                      value={mediaPromptText}
                      onChange={(e) => setMediaPromptText(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-910 rounded-xl p-2.5 text-xs text-white placeholder-slate-600 focus:outline-none"
                    />
                  </div>

                  {/* Voice Clone Selector */}
                  <div className="space-y-1.5">
                    <span className="text-[9px] font-bold text-slate-400 block uppercase font-mono">Multi-Language Voice Clone Core:</span>
                    <select
                      value={selectedVoiceClone}
                      onChange={(e) => {
                        setSelectedVoiceClone(e.target.value);
                        showToast(`Voice clone target redirected: ${e.target.value}`);
                      }}
                      className="w-full bg-slate-950 border border-slate-900 text-xs px-2 py-2.5 rounded-xl text-white font-mono focus:outline-none"
                    >
                      <option value="Vikas AI Dual-Dialect Core">Vikas AI (Hinglish/English Code Dialect)</option>
                      <option value="Aria Velvet Executive">Aria Velvet (Perfect formal VC English)</option>
                      <option value="Hype Beast energetic voice">Hype Voice (Aggressive sales pitch tone)</option>
                      <option value="Rajat Sincere Finance controller">Rajat AI (Sober Indian accounting dialect)</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={handleCompileMedia}
                    disabled={isMediaCompiling}
                    className="w-full py-3.5 bg-gradient-to-r from-pink-500 to-indigo-600 font-black text-xs text-slate-950 rounded-xl uppercase flex items-center justify-center gap-1.5 hover:opacity-95 transition disabled:opacity-40"
                  >
                    <PlayCircle className="w-4 h-4 text-slate-950" />
                    <span>Compile Video & Audio Master</span>
                  </button>
                </div>
              </div>

              {/* Rendering Canvas Right (7/12) */}
              <div className="xl:col-span-7 bg-slate-955 border border-slate-900 p-5 rounded-2xl flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest block font-mono">AI Media Factory Rendering Dock</h4>
                  <p className="text-[10px] text-slate-550 font-sans mt-0.5">Automated scenes rendering schema matching script criteria.</p>
                </div>

                <div className="my-4 min-h-[220px] bg-slate-950/80 border border-slate-900 rounded-2xl p-4 flex flex-col justify-center space-y-3 text-left">
                  {isMediaCompiling ? (
                    <div className="text-center space-y-3 py-10">
                      <div className="w-10 h-10 border-t-2 border-indigo-400 rounded-full animate-spin mx-auto" />
                      <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider block">Synthesizing audio clone and blending avatar frames...</span>
                    </div>
                  ) : compiledMediaOutput === null ? (
                    <div className="text-center py-10 text-slate-550 space-y-2">
                      <Video className="w-10 h-10 text-slate-500/40 mx-auto" />
                      <span className="text-[10px] font-sans block">Select media settings on the left to initialize compiler engine.</span>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center bg-[#02050f] p-2.5 rounded-xl border border-slate-905">
                        <div>
                          <span className="text-[9.5px] font-bold text-teal-400 uppercase block font-mono">COMPILED SUCCESSFUL</span>
                          <span className="text-[10px] text-slate-400 block font-sans">Voice model: <strong className="text-white">{compiledMediaOutput.syntheticVoice}</strong></span>
                        </div>
                        <span className="text-[9.5px] font-bold bg-[#00e5ff]/10 text-[#00e5ff] px-2 py-0.5 rounded uppercase font-mono">{compiledMediaOutput.fileSize}</span>
                      </div>

                      <div className="space-y-1.5">
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide block font-mono">Rendered Production scenes:</span>
                        <div className="space-y-1">
                          {compiledMediaOutput.scenes.map((sc, sidx) => (
                            <div key={sidx} className="p-2 bg-slate-955 border border-slate-900 rounded-lg text-[9.5px] flex items-center gap-2">
                              <span className="text-amber-400">●</span>
                              <span>{sc}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex justify-end gap-2 text-[10px]">
                        <button
                          type="button"
                          onClick={() => showToast("Downloading synthetic WAV/MP4 payload locally...")}
                          className="px-3.5 py-1.5 bg-indigo-650 hover:bg-indigo-550 text-white font-mono rounded"
                        >
                          Download MP4
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-3 bg-indigo-950/20 border border-indigo-900/30 rounded-xl space-y-1 text-left">
                  <span className="text-[9px] font-black uppercase text-amber-400 block font-mono">YouTube Automation Suite & Reels Factory</span>
                  <p className="text-[9px] text-slate-400 font-sans leading-relaxed">
                    Automatic upload trigger mapped through cross-agents. Directly logs metrics back into the OmniBrain 3.0 strategic planner dashboard.
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* === SECTION 5: SAAS & APP FACTORY 2.0 === */}
        {activeTab === "appfactory" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="p-5 bg-gradient-to-br from-[#0c1938] to-[#040817] border border-indigo-500/20 rounded-2xl space-y-3 relative overflow-hidden">
              <div className="absolute top-2.5 left-3 font-mono text-[8px] text-indigo-400 font-bold uppercase tracking-widest">SaaS Developer Matrix v2.0</div>
              <div className="absolute top-2.5 right-3 font-mono text-[8px] text-emerald-450 font-extrabold uppercase animate-pulse">● COMPILE READY</div>

              <div className="pt-4 space-y-1">
                <h4 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Code className="w-4 h-4 text-cyan-400" />
                  🏢 SaaS & App Factory 2.0
                </h4>
                <p className="text-[10px] text-slate-400 leading-normal font-sans">
                  Generate Complete SaaS blueprints, secure multi-user APIs, PostgreSQL database structures and custom Admin panels.
                </p>
              </div>

              {/* Form entries for Factory */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-2">
                <div className="space-y-1">
                  <span className="text-[9px] font-bold text-slate-400 block uppercase font-mono">Enterprise Software name:</span>
                  <input
                    type="text"
                    placeholder="e.g. Apex Deliveries Tracker"
                    value={saasLaunchName}
                    onChange={(e) => setSaasLaunchName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-900 text-xs px-3 py-2 text-white rounded-xl placeholder-slate-650"
                  />
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] font-bold text-slate-400 block uppercase font-mono">Database Designer Link:</span>
                  <select
                    value={engineDatabase}
                    onChange={(e) => setEngineDatabase(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-900 text-xs px-2 py-2 rounded-xl text-white font-mono"
                  >
                    <option value="PostgreSQL">PostgreSQL Relational DB</option>
                    <option value="Cloud SQL">Google Cloud SQL Instance</option>
                    <option value="SQLite">Local SQLite Core</option>
                    <option value="MongoDB">MongoDB NoSQL Schema</option>
                  </select>
                </div>

                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={handleBuildSaaS}
                    disabled={isAppBuilding}
                    className="w-full py-2 bg-gradient-to-r from-[#00e5ff] to-indigo-600 font-black text-xs text-slate-950 rounded-xl uppercase flex items-center justify-center gap-1.5 hover:scale-[1.01] transition disabled:opacity-40"
                  >
                    <Layers className="w-3.5 h-3.5 text-slate-950" />
                    <span>Synthesize App & SaaS</span>
                  </button>
                </div>
              </div>
            </div>

            {/* List Deployed SaaS & Blueprints */}
            <div className="space-y-3 text-left">
              <span className="text-[10px] font-mono font-black text-indigo-400 uppercase block">Registered SaaS & Active Blueprints:</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {registeredSaaS.map(app => (
                  <div key={app.id} className="p-4 bg-slate-955 border border-slate-900 rounded-2xl space-y-3 hover:border-cyan-500/25 transition">
                    <div className="flex justify-between items-start border-b border-slate-900 pb-2">
                      <div>
                        <span className="text-xs font-black text-white block">{app.name}</span>
                        <span className="text-[8.5px] font-mono text-cyan-400 font-bold block uppercase">Database: {app.dbEngine}</span>
                      </div>
                      <span className="text-[8px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 px-2 py-0.5 rounded font-black uppercase tracking-wider">{app.status}</span>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[8.5px] font-bold text-slate-400 uppercase tracking-wide block font-mono">Compiled Express API Routes:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {app.apis.map((rt, ri) => (
                          <span key={ri} className="text-[8.5px] font-mono text-indigo-300 bg-indigo-950/40 border border-indigo-900/30 px-2 py-0.5 rounded">
                            {rt}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-[10px] pt-1 pt-2 border-t border-slate-900/40">
                      <span className="text-slate-500 font-mono">Mobile App Wrapper: <strong className="text-teal-400">READY TO RECONSTRUCT</strong></span>
                      <button
                        type="button"
                        onClick={() => {
                          showToast(`Initiating direct React deployment flow context for ${app.name}...`);
                        }}
                        className="p-1 px-2.5 bg-slate-900 hover:bg-slate-850 text-indigo-400 rounded border border-indigo-500/14 font-mono font-black uppercase text-[8.5px] transition"
                      >
                        Deploy Live
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            </div>

            {/* Mobile App packaging workflows */}
            <div className="p-4 bg-slate-955 border border-slate-910 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-0.5 text-left">
                <span className="text-xs font-black text-white uppercase block">📱 Native Mobile Packaging Worksheets</span>
                <p className="text-[10.5px] text-slate-500 font-sans">Convert compile routes into signed iOS wrappers or Android APK binaries instantly on cloud.</p>
              </div>
              <button
                type="button"
                onClick={() => showToast("Compiling full Android APK build bundle... Process logged in backend.")}
                className="px-5 py-2 bg-gradient-to-r from-pink-500 to-indigo-605 text-slate-950 font-black text-xs rounded-xl uppercase hover:scale-[1.01] transition-all"
              >
                Assemble Mobile APK
              </button>
            </div>
          </div>
        )}

        {/* === SECTION 6: AI MARKETPLACE 4.0 === */}
        {activeTab === "marketplace" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="p-4 bg-indigo-950/20 border border-indigo-900/30 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-black text-white uppercase tracking-wider">🛒 Marketplace 4.0 (AI Agent Store)</h4>
                <p className="text-[10px] text-slate-500 font-sans">Plugin Ecosystem, template exchange and revenue sharing logs metrics.</p>
              </div>
              <span className="text-[9.5px] font-mono text-teal-400 font-extrabold uppercase animate-pulse">
                REVENUE SHARE PRESET ACTIVE - 90% TO EXECUTIVE
              </span>
            </div>

            {/* Form to list asset */}
            <div className="p-4 bg-[#02050f] border border-slate-900 rounded-2xl space-y-3 text-left">
              <span className="text-[10px] font-mono font-black text-indigo-400 block uppercase">List your Custom Agent or Automation template:</span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="text"
                  placeholder="Asset name (e.g. Chatbot Agent)"
                  value={newMarketAppName}
                  onChange={(e) => setNewMarketAppName(e.target.value)}
                  className="bg-slate-950 border border-slate-900 text-xs px-3 py-2.5 rounded-xl text-white placeholder-slate-650"
                />
                
                <input
                  type="text"
                  placeholder="Set Listing price (e.g. $49 USD)"
                  value={newMarketAppCost}
                  onChange={(e) => setNewMarketAppCost(e.target.value)}
                  className="bg-slate-950 border border-slate-900 text-xs px-3 py-2.5 rounded-xl text-white placeholder-slate-650"
                />

                <button
                  type="button"
                  onClick={handleListMarketplace}
                  className="bg-gradient-to-r from-cyan-400 to-indigo-600 text-slate-950 font-black text-xs px-4 py-2.5 rounded-xl uppercase hover:scale-[1.01] transition-all"
                >
                  Publish Asset
                </button>
              </div>
            </div>

            {/* List items */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {marketplaceAssets.map(item => (
                <div key={item.id} className="p-4 bg-slate-955 border border-slate-900 rounded-2xl flex flex-col justify-between space-y-3 hover:border-cyan-500/25 transition">
                  <div className="flex justify-between items-start border-b border-slate-900 pb-2">
                    <div>
                      <span className="text-xs font-black text-slate-100 block">{item.name}</span>
                      <span className="text-[8.5px] font-mono text-slate-500 block">Created by: {item.creator}</span>
                    </div>
                    <span className="text-[10px] font-mono font-black text-emerald-400">{item.cost}</span>
                  </div>

                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-slate-500">Global downloads: <strong className="text-white">{item.downloads}</strong></span>
                    <button
                      type="button"
                      onClick={() => {
                        showToast(`Acquiring asset payload into active memory storage...`);
                      }}
                      className="px-3 py-1 bg-indigo-650 hover:bg-indigo-550 text-white font-mono font-bold rounded uppercase text-[8.5px]"
                    >
                      Buy / Install
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* === SECTION 7: ENTERPRISE FINANCE CORE === */}
        {activeTab === "finance" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
              
              {/* Manual ledger addition Left (5/12) */}
              <div className="xl:col-span-5 bg-slate-955 border border-slate-900 p-5 rounded-2xl flex flex-col justify-between min-h-[400px]">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-black text-white uppercase tracking-wider">💰 Enterprise Finance General Ledger</h4>
                    <p className="text-[10px] text-slate-550 font-sans mt-0.5">Automated profit and loss dashboards logging live transactions and investments.</p>
                  </div>

                  {/* Inputs */}
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-slate-400 block uppercase font-mono">Description of transaction:</span>
                    <input
                      type="text"
                      placeholder="e.g. Strategic Stripe payment VC capital"
                      value={newTransDesc}
                      onChange={(e) => setNewTransDesc(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-900 text-xs px-3 py-2 text-white rounded-xl placeholder-slate-650 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-slate-400 block uppercase font-mono">Amount (USD):</span>
                      <input
                        type="number"
                        placeholder="e.g. 50000"
                        value={newTransAmount}
                        onChange={(e) => setNewTransAmount(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-900 text-xs px-3 py-2 text-white rounded-xl placeholder-slate-650"
                      />
                    </div>

                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-slate-400 block uppercase font-mono">Type:</span>
                      <select
                        value={newTransType}
                        onChange={(e) => setNewTransType(e.target.value as any)}
                        className="w-full bg-slate-950 border border-slate-900 text-xs px-2 py-2 rounded-xl text-white font-mono focus:outline-none"
                      >
                        <option value="CREDIT">Inflow Credit (+)</option>
                        <option value="DEBIT">Outflow Expense (-)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={handleAddTransaction}
                    className="w-full py-3 bg-gradient-to-r from-[#00e5ff] to-indigo-600 text-slate-950 font-black text-xs rounded-xl uppercase hover:opacity-90 transition-all"
                  >
                    Post General Transaction
                  </button>
                </div>
              </div>

              {/* Transactions List Right (7/12) */}
              <div className="xl:col-span-7 bg-slate-955 border border-slate-900 p-5 rounded-2xl flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest block font-mono">P&L General Ledgers Logs:</h4>
                  <p className="text-[10px] text-slate-550 font-sans mt-0.5">Immutable financial entry registry logs indexed on secure servers.</p>
                </div>

                <div className="my-4 max-h-56 overflow-y-auto space-y-2 text-left pr-1">
                  {financeTransactions.map(trans => (
                    <div key={trans.id} className="p-3 bg-slate-950 border border-slate-910 rounded-xl flex justify-between items-center">
                      <div>
                        <span className="text-xs font-bold text-white block">{trans.desc}</span>
                        <span className="text-[8.5px] font-mono text-slate-500">{trans.date} • Delaware LLC Node</span>
                      </div>
                      <span className={`text-xs font-mono font-black ${trans.amount > 0 ? "text-emerald-450" : "text-rose-400"}`}>
                        {trans.amount > 0 ? "+" : ""}${trans.amount.toLocaleString()} USD
                      </span>
                    </div>
                  ))}
                </div>

                {/* Investment Readiness Prediction Forecast metrics */}
                <div className="p-3 bg-indigo-950/20 border border-indigo-900/30 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
                  <div>
                    <span className="text-[9px] font-mono font-black text-amber-400 uppercase block">Business Growth Multiplier Forecast:</span>
                    <p className="text-[9.5px] text-slate-400 font-sans leading-normal">
                      Singularity OS 72.0 valuation coefficient: <strong className="text-white">{expectedGrowthMultiplier}X</strong>. High Series B readiness probability score.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setExpectedGrowthMultiplier(14.8);
                      showToast("Forecast multiplier updated on screen.");
                    }}
                    className="px-3 py-1.5 bg-slate-900 border border-[#00e5ff]/20 text-[#00e5ff] text-[8px] font-mono font-black uppercase rounded"
                  >
                    Rerun model
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* === SECTION 8: SOVEREIGN SECURITY GRID === */}
        {activeTab === "security" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
              
              {/* Access roles left (5/12) */}
              <div className="xl:col-span-5 bg-slate-955 border border-slate-900 p-5 rounded-2xl flex flex-col justify-between min-h-[380px]">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-black text-white uppercase tracking-wider">🛡️ Sovereign Security Grid</h4>
                    <p className="text-[10px] text-slate-550 font-sans mt-0.5">Role-Based Access control, recovery snapshots and compliance monitoring centers.</p>
                  </div>

                  {/* Option controls */}
                  <div className="space-y-2">
                    <span className="text-[9px] font-mono font-bold text-slate-400 uppercase block">Active Encryption Vault Protocol:</span>
                    <select
                      value={encryptionMethod}
                      onChange={(e) => {
                        setEncryptionMethod(e.target.value);
                        showToast(`Cyber encryption strategy swapped: ${e.target.value}`);
                      }}
                      className="w-full bg-slate-950 border border-slate-900 text-xs px-2 py-2.5 rounded-xl text-white font-mono"
                    >
                      <option value="Symmetric AES-256 GCM">Symmetric AES-256 GCM (Military Grade)</option>
                      <option value="ChaCha20-Poly1305 stream">ChaCha20-Poly1305 (Ultra latency speed)</option>
                      <option value="Secured HSM Multi-signature key ring">Secured HSM Multi-Signature API Ring</option>
                    </select>
                  </div>

                  {/* Compliances */}
                  <div className="p-3 bg-slate-950 border border-slate-900 rounded-xl space-y-1.5 text-xs text-left">
                    <span className="text-[8px] font-mono font-bold text-cyan-400 block uppercase">Compliance checklists status:</span>
                    <div className="flex justify-between text-[10px]">
                      <span>GDPR compliance mapping</span>
                      <span className="text-emerald-400 font-bold uppercase">SECURED ACTIVE</span>
                    </div>
                    <div className="flex justify-between text-[10px]">
                      <span>SOC-2 continuous background auditer</span>
                      <span className="text-emerald-400 font-bold uppercase">COMPLIANT VERIFIED</span>
                    </div>
                    <div className="flex justify-between text-[10px]">
                      <span>HIPAA patient data encryption layer</span>
                      <span className="text-amber-400 font-bold uppercase">PORT BUFFER READY</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      showToast("Continuous GDPR log parsing initialized.");
                    }}
                    className="py-2.5 bg-slate-950 border border-slate-900 hover:border-indigo-500/25 text-white text-[9.5px] uppercase font-mono rounded-xl transition"
                  >
                    Run GDPR audits
                  </button>
                  <button
                    type="button"
                    onClick={triggerManualBackup}
                    className="py-2.5 bg-indigo-650 hover:bg-indigo-550 text-white text-[9.5px] uppercase font-mono rounded-xl transition font-black"
                  >
                    Auto snapshot backup
                  </button>
                </div>
              </div>

              {/* Snapshots Right (7/12) */}
              <div className="xl:col-span-7 bg-slate-955 border border-slate-900 p-5 rounded-2xl flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest block font-mono">Secure Backups & Snapshots ring:</h4>
                  <p className="text-[10px] text-slate-550 font-sans mt-0.5">Restore entire workspace states, databases and project memories at point in time.</p>
                </div>

                <div className="my-4 space-y-3 text-left">
                  {recoverySnapshots.map(snap => (
                    <div key={snap.id} className="p-3 bg-slate-950 border border-slate-910 rounded-xl flex justify-between items-center">
                      <div>
                        <span className="text-xs font-bold text-indigo-400 block uppercase">{snap.scope}</span>
                        <span className="text-[9px] font-mono text-slate-500">{snap.timestamp} • Size: {snap.size}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          showToast(`Initiating memory recovery schema sequence... Workspace restored.`);
                        }}
                        className="px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-[#00e5ff] rounded font-mono font-black uppercase text-[8px]"
                      >
                        RESTORE SNAPSHOT
                      </button>
                    </div>
                  ))}
                </div>

                <div className="p-3 bg-indigo-950/20 border border-indigo-900/30 rounded-xl space-y-1 text-left">
                  <span className="text-[9px] font-mono font-black text-yellow-500 block uppercase">Secure encrypted Vault State:</span>
                  <p className="text-[9px] text-slate-400 font-sans leading-relaxed">
                    All API handshakes, Google Workspace OAuth authorization tokens and database passwords compiled server side in encrypted vaults mapping to Delaware proxies. Excludes Port client hacking vulnerabilities.
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* === SECTION 9: EXECUTIVE INTELLIGENCE HUB === */}
        {activeTab === "analytics" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="p-5 bg-gradient-to-br from-[#0c1938] to-[#040817] border border-indigo-500/20 rounded-2xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-indigo-950 pb-3">
                <div>
                  <h4 className="text-sm font-black uppercase tracking-wider text-indigo-400">📊 Executive Intelligence Hub</h4>
                  <p className="text-[10px] text-slate-500 font-mono">Autonomous Recommendations & daily CEO health reports</p>
                </div>
                <span className="text-[9px] font-black uppercase tracking-widest bg-gradient-to-r from-cyan-500 to-indigo-600 text-white border border-indigo-500/20 px-2 py-0.5 rounded-md">
                  V72 SINGULARITY ACTIVE
                </span>
              </div>

              {/* Split layout: CEO briefings vs Recommendations */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-950 rounded-xl space-y-2.5">
                  <span className="text-[9.5px] font-mono text-cyan-400 font-black uppercase block tracking-wider">Daily Executive brief prediction</span>
                  <div className="space-y-2 text-[10px] text-slate-350 leading-relaxed">
                    <p>• **Company Health Index**: 99.8/100 matching zero active support tickets.</p>
                    <p>• **Competitor Analytics**: High probability of acquiring 14% additional enterprise SaaS clients due to competitor service outages in standard US zones.</p>
                    <p>• **Resource allocation**: Swarm executing smoothly with 108 decentralized background workers.</p>
                  </div>
                </div>

                <div className="p-4 bg-slate-950 rounded-xl space-y-2.5">
                  <span className="text-[9.5px] font-mono text-pink-500 font-black uppercase block tracking-wider font-semibold">Autonomous strategic recommendations</span>
                  <div className="space-y-2 text-[10px] text-slate-350 leading-relaxed">
                    <p>➔ **Action Pack**: Trigger Vikas AI Coding agent to synchronize high priority stripe processing nodes before the weekend scaling surge.</p>
                    <p>➔ **Action Pack**: Let Hype Beast AI Growth Hacker schedule 25+ automated high converting cinematic reels based on new SaaS launch parameters.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Custom World map simulation operations coordinate */}
            <div className="p-5 bg-slate-955 border border-slate-900 rounded-3xl space-y-3.5">
              <span className="text-xs font-black text-white uppercase tracking-wider block">🌍 World Map Operations View & Country-wise Revenue</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { country: "United States (Delaware)", cost: "$142,800,000", density: "HIGH DEPLOYMENT ENGINE" },
                  { country: "Singapore Regional", cost: "$62,910,400", density: "ACTIVE API ENDPOINTS proxy" },
                  { country: "India (Hinglish/Hindi Hub)", cost: "$40,120,000", density: "SWARM USER HUB ENGAGEMENT" },
                  { country: "European Union Client port", cost: "$3,080,000", density: "GDPR compliance lock rules" }
                ].map((cn, ci) => (
                  <div key={ci} className="p-3 bg-slate-950 border border-slate-905 rounded-xl space-y-1">
                    <span className="text-[9px] font-bold text-slate-400 block uppercase font-mono">{cn.country}</span>
                    <span className="text-xs font-mono font-black text-[#00e5ff]">{cn.cost}</span>
                    <span className="text-[8px] font-mono text-slate-500 block truncate">{cn.density}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* === SECTION 10: OS SETTINGS & VOICE Dialect === */}
        {activeTab === "settings" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="p-5 bg-slate-955 border border-slate-900 rounded-3xl space-y-4">
              <div>
                <h4 className="text-sm font-black text-white uppercase tracking-wider">⚙️ OS Settings & Dialect Assistant Controls</h4>
                <p className="text-[10px] text-slate-550 font-sans">Toggle offline simulation modes, PWA support grids and choose native Hinglish accents.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Accent Selecting */}
                <div className="p-4 bg-slate-950 rounded-xl space-y-3">
                  <span className="text-[9.5px] font-mono text-cyan-400 font-extrabold uppercase block font-mono">Dialect accent support profile:</span>
                  <div className="flex gap-2">
                    {[
                      { l: "Hinglish", desc: "Hinglish accent" },
                      { l: "English", desc: "Velvet English" },
                      { l: "Hindi", desc: "Perfect Shuddh Hindi" }
                    ].map(ld => (
                      <button
                        key={ld.l}
                        type="button"
                        onClick={() => {
                          setSelectedLanguageDialect(ld.l as any);
                          showToast(`Voice assistant dialect changed: ${ld.l}`);
                        }}
                        className={`flex-grow py-2 rounded-xl text-[10px] font-black uppercase transition ${
                          selectedLanguageDialect === ld.l
                            ? "bg-indigo-650 text-white border border-indigo-500/20"
                            : "bg-slate-900 text-slate-400 hover:text-slate-300"
                        }`}
                      >
                        {ld.desc}
                      </button>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-slate-900/60 flex items-center justify-between">
                    <span className="text-[10px] text-slate-450">Voice Interactive Companion Status:</span>
                    <button
                      type="button"
                      onClick={() => {
                        setVoiceAssistanceActive(!voiceAssistanceActive);
                        showToast(`Voice Companion toggled: ${!voiceAssistanceActive ? "Enabled" : "Disabled"}`);
                      }}
                      className={`px-3 py-1 text-[8.5px] font-black uppercase font-mono rounded-lg transition ${
                        voiceAssistanceActive 
                          ? "bg-rose-500/10 text-rose-450 border border-rose-500/30 animate-pulse" 
                          : "bg-slate-900 text-slate-500"
                      }`}
                    >
                      {voiceAssistanceActive ? "● LISTENING..." : "ACTIVATE MIC VOICE"}
                    </button>
                  </div>
                </div>

                {/* Network nodes setting */}
                <div className="p-4 bg-slate-955 rounded-xl border border-slate-905 space-y-3">
                  <span className="text-[9.5px] font-mono text-pink-500 font-bold block uppercase font-mono">PWA & Offline synchronization parameters:</span>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-350">Offline Local Storage Cache Sandbox:</span>
                      <input
                        type="checkbox"
                        checked={offlineModeState}
                        onChange={(e) => {
                          setOfflineModeState(e.target.checked);
                          showToast(`Offline persistence sandbox: ${e.target.checked}`);
                        }}
                        className="rounded accent-cyan-400"
                      />
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-350">Continuous PWA Push Notification Simulator:</span>
                      <input
                        type="checkbox"
                        checked={pushNotificationSimMode}
                        onChange={(e) => {
                          setPushNotificationSimMode(e.target.checked);
                          showToast(`SaaS push notifications: ${e.target.checked}`);
                        }}
                        className="rounded accent-indigo-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* FOOTER ENTERPRISE CORE DECAL */}
      <div className="pt-4 border-t border-slate-900 text-[10px] font-mono text-slate-650 flex flex-col md:flex-row justify-between items-center gap-3">
        <span>Engine system: <strong className="text-[#00e5ff]">JSJ AI Enterprise Singularity v72.0 Premium</strong></span>
        <span>"JSJ AI v72 – The Operating System for an Autonomous AI Enterprise."</span>
        <button
          type="button"
          onClick={() => {
            if (onScreenNavigate) {
              onScreenNavigate("appfactory");
            }
          }}
          className="text-xs text-indigo-400 font-black hover:underline uppercase"
        >
          Manage enterprise integrations ➔
        </button>
      </div>

    </div>
  );
}
