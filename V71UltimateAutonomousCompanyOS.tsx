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
  ChevronDown, Flag, UserPlus, FileCheck, ThumbsUp, ShieldCheck, TrendingDown, FileClock, History
} from "lucide-react";
import { jsjFetch } from "../utils/api";

// ---------------- TYPINGS & TYPES -----------------

interface ProjectFolder {
  id: string;
  name: string;
  category: "Web" | "Android" | "SaaS" | "Marketing";
  memoriesCount: number;
  priority: "HIGH" | "MEDIUM" | "LOW";
  status: string;
}

interface AIEmployee {
  id: string;
  name: string;
  role: "Marketing Agent" | "Sales Agent" | "Finance Agent" | "Coding Agent" | "Customer Support Agent" | "Legal Assistant Agent";
  avatar: string;
  status: "ONLINE" | "COMPILING" | "ANALYZING" | "IDLE";
  efficiency: string;
  tasksCompleted: number;
  speechTone: string;
  recentAction: string;
}

interface CreativeProject {
  id: string;
  title: string;
  type: "Image" | "Logo" | "Banner" | "Thumbnail";
  promptUsed: string;
  createdTime: string;
  status: "Completed" | "Processing";
  previewUrl?: string;
}

interface SaaSLauncherSpec {
  id: string;
  appName: string;
  type: "Website" | "Android App" | "SaaS Suite";
  status: 'Draft' | 'Building' | 'Deployed';
  hostingUrl: string;
  dbType: string;
}

interface MarketItem {
  id: string;
  title: string;
  type: "AI Agent" | "Prompt" | "Workflow" | "Automation Template";
  price: string;
  downloads: number;
  author: string;
  verified: boolean;
}

export default function V71UltimateAutonomousCompanyOS({ theme, profile, onScreenNavigate }: {
  theme: "light" | "dark";
  profile: any;
  onScreenNavigate?: (screen: string) => void;
}) {

  // === TOAST SYSTEM ===
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  // === ACTIVE SECTION CONTROL ===
  // Sections: dashboard, employees, creative, video, factory, marketplace, finance, security, settings
  const [activeTab, setActiveTab] = useState<
    "dashboard" | "employees" | "creative" | "video" | "factory" | "marketplace" | "finance" | "security" | "settings"
  >("dashboard");

  // === GLOBAL NUMERICS & FINANCIAL LEDGER STATE ===
  const [netRevenue, setNetRevenue] = useState(128450100);
  const [netProfit, setNetProfit] = useState(48240300);
  const [expenses, setExpenses] = useState(1542030);
  const [companyHealth, setCompanyHealth] = useState(99.4);
  const [activeUsersCount, setActiveUsersCount] = useState(254);
  const [selectedLanguage, setSelectedLanguage] = useState<"Hinglish" | "English" | "Hindi">("Hinglish");

  // Counter loop representing self-generating values
  useEffect(() => {
    const interval = setInterval(() => {
      setNetRevenue(prev => prev + parseFloat((Math.random() * 24.5).toFixed(2)));
      setNetProfit(prev => prev + parseFloat((Math.random() * 14.2).toFixed(2)));
      if (Math.random() > 0.9) {
        setExpenses(prev => prev + Math.floor(Math.random() * 20));
      }
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  // ===================== (1) OMNIBRAIN 2.0 & CEO COMMAND CENTER STATE =====================
  const [memories, setMemories] = useState([
    { id: "mem-v71-1", text: "Auto-prioritization routine mapped high priority code refactor for Delaware payment processors.", folder: "SaaS Enterprise" },
    { id: "mem-v71-2", text: "Organic viral campaigns triggered 12,000 parallel leads via YouTube Reels Automation.", folder: "Marketing Pack" },
    { id: "mem-v71-3", text: "Domain hosting handshake configured with zero lag Cloud Run load balancer proxies.", folder: "Global Launchers" }
  ]);
  const [newMemory, setNewMemory] = useState("");
  const [selectedFolder, setSelectedFolder] = useState("SaaS Enterprise");
  const [projectFolders, setProjectFolders] = useState<ProjectFolder[]>([
    { id: "fold-1", name: "SaaS Enterprise", category: "SaaS", memoriesCount: 8, priority: "HIGH", status: "Active Syncing" },
    { id: "fold-2", name: "Marketing Pack", category: "Marketing", memoriesCount: 12, priority: "HIGH", status: "Deploying Ads" },
    { id: "fold-3", name: "Global Launchers", category: "Web", memoriesCount: 5, priority: "MEDIUM", status: "Staging Ready" },
    { id: "fold-4", name: "App Builders Studio", category: "Android", memoriesCount: 3, priority: "LOW", status: "Optimization Phase" }
  ]);
  const [newFolderName, setNewFolderName] = useState("");
  const [newFolderCategory, setNewFolderCategory] = useState<ProjectFolder["category"]>("Web");

  const [goals, setGoals] = useState([
    { id: "goal-1", task: "Achieve $150M Projected Yearly Revenue Run rate", target: "$150,000,000", current: "$128,450,100", progress: 85, done: false },
    { id: "goal-2", task: "Auto Deployment of 15 SaaS Platforms utilizing App Factory", target: "15 apps", current: "11 apps", progress: 73, done: false },
    { id: "goal-3", task: "Coordinate 50 Employee Swarm with zero handoff exception", target: "50 Swarm Agents", current: "50 Agents", progress: 100, done: true }
  ]);

  const handleCreateFolder = () => {
    if (!newFolderName.trim()) return;
    const isExist = projectFolders.some(f => f.name.toLowerCase() === newFolderName.trim().toLowerCase());
    if (isExist) {
      showToast("A memory folder with this name already exists.");
      return;
    }
    const newly: ProjectFolder = {
      id: `fold-${Date.now()}`,
      name: newFolderName.trim(),
      category: newFolderCategory,
      memoriesCount: 0,
      priority: "MEDIUM",
      status: "Synced System"
    };
    setProjectFolders([...projectFolders, newly]);
    setNewFolderName("");
    showToast(`Created project Folder: ${newly.name}`);
  };

  const handleAddMemoryVal = () => {
    if (!newMemory.trim()) return;
    setMemories([
      { id: `mem-usr-${Date.now()}`, text: newMemory.trim(), folder: selectedFolder },
      ...memories
    ]);
    setProjectFolders(projectFolders.map(fold => {
      if (fold.name === selectedFolder) {
        return { ...fold, memoriesCount: fold.memoriesCount + 1 };
      }
      return fold;
    }));
    setNewMemory("");
    showToast("Self-learning memory node updated inside " + selectedFolder);
  };

  // ===================== (2) AUTONOMOUS AGENT SWARM (50+ EMPLOYEES) =====================
  const [employees, setEmployees] = useState<AIEmployee[]>([
    { id: "emp-1", name: "Samira AI", role: "Marketing Agent", avatar: "👩‍💻", status: "ONLINE", efficiency: "98.8%", tasksCompleted: 1420, speechTone: "Enthusiastic & Creative", recentAction: "Dispatched 50 Reels to YouTube Scheduler Pipeline." },
    { id: "emp-2", name: "Devon AI", role: "Sales Agent", avatar: "👨‍💼", status: "ANALYZING", efficiency: "99.4%", tasksCompleted: 884, speechTone: "Persuasive & Insightful", recentAction: "Scraped 2,400 SaaS B2B emails for high conversion email pitching." },
    { id: "emp-3", name: "Rajat AI", role: "Finance Agent", avatar: "🤵", status: "ONLINE", efficiency: "99.2%", tasksCompleted: 532, speechTone: "Sober & Compliant", recentAction: "Generated Delaware LLC corporate tax forecasts for Q3." },
    { id: "emp-4", name: "Vikas AI", role: "Coding Agent", avatar: "🤖", status: "COMPILING", efficiency: "97.5%", tasksCompleted: 3120, speechTone: "Logical & Direct", recentAction: "Bundled index.tsx components into secure client templates." },
    { id: "emp-5", name: "Pooja AI", role: "Customer Support Agent", avatar: "👩‍💼", status: "ONLINE", efficiency: "99.0%", tasksCompleted: 4210, speechTone: "Polite & Resolving", recentAction: "Remediated chargeback dispute with 100% success rate." },
    { id: "emp-6", name: "Siddharth AI", role: "Legal Assistant Agent", avatar: "⚖️", status: "IDLE", efficiency: "99.5%", tasksCompleted: 180, speechTone: "Formal & Detailed", recentAction: "Audited multi-user terms of service for GDPR & CCPA alignment." }
  ]);
  const [employeeFilter, setEmployeeFilter] = useState<AIEmployee["role"] | "ALL">("ALL");
  const [swarmCommand, setSwarmCommand] = useState("");
  const [swarmReport, setSwarmReport] = useState<string[]>([
    "[SWARM OSCILLATION] All 50+ background micro-agents synchronized.",
    "Marketing Agent: SEO indexes crawled. Global demand up by 12.8%.",
    "Finance Agent: Multi-currency wallet balance verified. All ledgers validated."
  ]);
  const [isSwarmExecuting, setIsSwarmExecuting] = useState(false);

  const handleBroadcastSwarm = () => {
    if (!swarmCommand.trim()) return;
    setIsSwarmExecuting(true);
    setSwarmReport(prev => [`[BROADCAST COMMAND] "${swarmCommand}"`, ...prev]);
    const cmd = swarmCommand.trim().toLowerCase();
    setSwarmCommand("");

    setTimeout(() => {
      let responses: string[] = [];
      if (cmd.includes("code") || cmd.includes("build") || cmd.includes("bug")) {
        responses = [
          "🤖 Coding Agent [Vikas AI]: Initialized secure repository structures in standard Vite.",
          "🛡️ Legal Agent: verified compliance codes structures."
        ];
      } else if (cmd.includes("sell") || cmd.includes("marketing") || cmd.includes("campaign")) {
        responses = [
          "👩‍💻 Marketing Agent [Samira AI]: Scheduled high contrast image banners overlay for social deployment.",
          "👨‍💼 Sales Agent [Devon AI]: Contact list parsed. Outbound webhooks running at 14 concurrent req/sec."
        ];
      } else if (cmd.includes("profit") || cmd.includes("money") || cmd.includes("budget")) {
        responses = [
          "🤵 Finance Agent [Rajat AI]: Recalculating growth curves. Dynamic charts verified inside money dashboard.",
          "👩‍💼 Support Agent [Pooja AI]: Priority VIP ticket escalation channel set to prevent refunds."
        ];
      } else {
        responses = [
          "🤖 Swarm Hub Core: Triggered autonomous agent team workflow. Mapped dependencies efficiently across all 50 AI Employees."
        ];
      }
      setSwarmReport(prev => [...responses, ...prev]);
      setIsSwarmExecuting(false);
      showToast("Broadcasting operation parameters into Swarm Logic Core.");
    }, 1400);
  };

  // ===================== (3) CREATIVE STUDIO PRO STATE =====================
  const [creativeType, setCreativeType] = useState<CreativeProject["type"]>("Image");
  const [creativePrompt, setCreativePrompt] = useState("Photorealistic logo for a luxury AI workspace with gold trims and minimal typography");
  const [brandColorPalette, setBrandColorPalette] = useState("#4f46e5");
  const [isCreativeGenerating, setIsCreativeGenerating] = useState(false);
  const [creativeOutput, setCreativeOutput] = useState<CreativeProject | null>(null);

  const handleGenerateCreative = () => {
    setIsCreativeGenerating(true);
    setCreativeOutput(null);
    showToast(`Generating high fidelity JSJ AI ${creativeType}...`);

    setTimeout(() => {
      setCreativeOutput({
        id: `cr-${Date.now()}`,
        title: `Dynamic JSJ v71 ${creativeType}`,
        type: creativeType,
        promptUsed: creativePrompt,
        createdTime: new Date().toLocaleTimeString(),
        status: "Completed",
        previewUrl: `data:image/svg+xml;utf8,${encodeURIComponent(`
          <svg xmlns="http://www.w3.org/2500/svg" viewBox="0 0 400 300" width="100%" height="100%">
            <rect width="100%" height="100%" fill="#030712"/>
            <circle cx="200" cy="130" r="50" fill="none" stroke="${brandColorPalette}" stroke-width="4" stroke-dasharray="12 6"/>
            <path d="M 170,130 L 230,130" stroke="#38bdf8" stroke-width="3"/>
            <path d="M 200,100 L 200,160" stroke="#f43f5e" stroke-width="3"/>
            <text x="200" y="220" fill="#ffffff" font-family="sans-serif" font-weight="900" font-size="14" text-anchor="middle" letter-spacing="3">CREATIVE STUDIO PRO</text>
            <text x="200" y="240" fill="#9ca3af" font-family="monospace" font-size="10" text-anchor="middle">${creativeType.toUpperCase()}: ${creativePrompt.substring(0, 30)}...</text>
            <text x="200" y="265" fill="${brandColorPalette}" font-family="sans-serif" font-weight="bold" font-size="9" text-anchor="middle">PALETTE BRAND LOCKED</text>
          </svg>
        `)}`
      });
      setIsCreativeGenerating(false);
      showToast("Creative graphic successfully rendered inside browser sandbox!");
    }, 1600);
  };

  // ===================== (4) VIDEO STUDIO PRO MAX =====================
  const [videoPromptText, setVideoPromptText] = useState("Generate an explanatory high-converting short video for real estate with cybernetic themes");
  const [videoFormatType, setVideoFormatType] = useState<"Avatar" | "TextToVideo" | "ProductAd">("Avatar");
  const [youtubeSuiteEnabled, setYoutubeSuiteEnabled] = useState(true);
  const [reelsFactoryActive, setReelsFactoryActive] = useState(false);
  const [isVideoWorking, setIsVideoWorking] = useState(false);
  const [generatedVideo, setGeneratedVideo] = useState<{
    scenes: string[];
    actor: string;
    duration: string;
    fileSize: string;
  } | null>(null);

  const handleCreateVideoMax = () => {
    setIsVideoWorking(true);
    setGeneratedVideo(null);
    showToast("Initializing Video Studio Pro Max rendering queues...");

    setTimeout(() => {
      setGeneratedVideo({
        scenes: [
          "[Scene 1] - Digital avatar representative welcomes investor panel.",
          "[Scene 2] - Custom stylized slide displaying AI growth models with premium transitions.",
          "[Scene 3] - Call to Action and landing web links overlaid on lower third."
        ],
        actor: videoFormatType === "Avatar" ? "Virtual Executive Ava AI" : "Generative Kinetic Backdrop",
        duration: "58 seconds",
        fileSize: "14.2 MB"
      });
      setIsVideoWorking(false);
      showToast("Video compiled successfully in the media pool.");
    }, 1800);
  };

  // ===================== (5) GLOBAL BUSINESS LAUNCHER =====================
  const [newLaunchName, setNewLaunchName] = useState("My Epic SaaS Startup");
  const [launcherType, setLauncherType] = useState<SaaSLauncherSpec["type"]>("SaaS Suite");
  const [dbBackupState, setDbBackupState] = useState("Auto PostgreSQL Sync");
  const [isLauncherDeploying, setIsLauncherDeploying] = useState(false);
  const [deployedApps, setDeployedApps] = useState<SaaSLauncherSpec[]>([
    { id: "dep-1", appName: "Apex Retail Storefront", type: "Website", status: "Deployed", hostingUrl: "https://apexstore.jsj.ai", dbType: "SQLite Client Mode" },
    { id: "dep-2", appName: "Cognio Android Utility", type: "Android App", status: "Deployed", hostingUrl: "https://play.google.com/store/cognio", dbType: "Firebase Firestore Sync" }
  ]);

  const handleLaunchEnterprise = () => {
    if (!newLaunchName.trim()) return;
    setIsLauncherDeploying(true);
    showToast("Creating App Factory scaffolding: mapping structure, files and tables...");

    setTimeout(() => {
      const freshApp: SaaSLauncherSpec = {
        id: `dep-${Date.now()}`,
        appName: newLaunchName.trim(),
        type: launcherType,
        status: "Deployed",
        hostingUrl: `https://${newLaunchName.trim().toLowerCase().replace(/[^a-z0-9]/g, "")}.jsj.ai`,
        dbType: dbBackupState
      };
      setDeployedApps([freshApp, ...deployedApps]);
      setNewLaunchName("");
      setIsLauncherDeploying(false);
      showToast("New platform fully synthesized & hosting proxy verified!");
    }, 2000);
  };

  // ===================== (6) AI MARKETPLACE 3.0 STATE =====================
  const [marketItems, setMarketItems] = useState<MarketItem[]>([
    { id: "mkt-v71-1", title: "B2B Outreach Agent with custom pitch builder", type: "AI Agent", price: "$49", downloads: 1420, author: "Sophia VC AI", verified: true },
    { id: "mkt-v71-2", title: "Hyper-realistic Cyberpunk Midjourney Prompt Pack", type: "Prompt", price: "$9", downloads: 4120, author: "Aria Brand Creator", verified: true },
    { id: "mkt-v71-3", title: "PostgreSQL Database Schema Drizzle Automator", type: "Automation Template", price: "$29", downloads: 832, author: "Vikas Code Optimizer", verified: true },
    { id: "mkt-v71-4", title: "Corporate Delaware LLC Tax Compliance Workflow", type: "Automation Template", price: "$99", downloads: 125, author: "Siddharth Legal LLM", verified: true }
  ]);
  const [newMarketTitle, setNewMarketTitle] = useState("");
  const [newMarketPrice, setNewMarketPrice] = useState("$29");
  const [newMarketType, setNewMarketType] = useState<MarketItem["type"]>("AI Agent");
  const [marketSearch, setMarketSearch] = useState("");
  const [creatorEarnings, setCreatorEarnings] = useState(8420.5);

  const handlePublishListing3 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMarketTitle.trim()) return;
    const added: MarketItem = {
      id: `mkt-new-${Date.now()}`,
      title: newMarketTitle.trim(),
      type: newMarketType,
      price: newMarketPrice,
      downloads: 0,
      author: profile.name || "Guest Developer",
      verified: true
    };
    setMarketItems([added, ...marketItems]);
    setNewMarketTitle("");
    showToast("Asset successfully listed. Listed on Node Marketplace.");
  };

  // ===================== (7) MONEY ENGINE =====================
  const [expensesList, setExpensesList] = useState([
    { id: "exp-1", title: "Hosting (Vite + Cloud Run Core Nodes)", amount: 1450, date: "2026-06-12" },
    { id: "exp-2", title: "Gemini AI API High Priority Tokens quota", amount: 2890, date: "2026-06-13" },
    { id: "exp-3", title: "Direct Stripe Checkout transaction process taxes", amount: 12500, date: "2026-06-14" }
  ]);
  const [newExpTitle, setNewExpTitle] = useState("");
  const [newExpAmount, setNewExpAmount] = useState("");

  const handleAddExpenseLocal = () => {
    if (!newExpTitle.trim() || !newExpAmount.trim()) return;
    const amountVal = Math.abs(parseInt(newExpAmount)) || 0;
    setExpensesList([
      { id: `exp-${Date.now()}`, title: newExpTitle.trim(), amount: amountVal, date: new Date().toISOString().slice(0,10) },
      ...expensesList
    ]);
    setExpenses(prev => prev + amountVal);
    setNewExpTitle("");
    setNewExpAmount("");
    showToast("SaaS cost/investment audited.");
  };

  // ===================== (8) SECURITY LAYER & LOGS =====================
  const [securityLogs, setSecurityLogs] = useState([
    { id: "sec-1", timestamp: "07:32:14 AM", action: "Multi-user authentication key rotation", user: "Admin", status: "ENCRYPTED" },
    { id: "sec-2", timestamp: "07:34:52 AM", action: "PostgreSQL automatic restore snapshot generated", user: "Vikram AI", status: "SUCCESS" },
    { id: "sec-3", timestamp: "07:38:01 AM", action: "Blocked external injection script on Stripe payment route", user: "System Firewall", status: "BLOCKED" }
  ]);
  const [dataEncryptionActive, setDataEncryptionActive] = useState(true);

  // ===================== (9) VOICE SETTINGS & MOBILE PUSH SIMULATION =====================
  const [offlineModeState, setOfflineModeState] = useState(true);
  const [pushNotificationSimMode, setPushNotificationSimMode] = useState(true);
  const [pwaStatusActive, setPwaStatusActive] = useState(true);

  return (
    <div id="v71-ultimate-system" className="w-full text-slate-100 rounded-3xl p-1 md:p-2 flex flex-col space-y-6">
      
      {/* Dynamic Upper Header Action Toast Alert Info */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-cyan-400 to-indigo-600 text-slate-950 font-black font-sans text-xs tracking-wide px-5 py-3.5 rounded-2xl shadow-2xl border border-cyan-400/30 flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-slate-950 animate-spin" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* TOP INTEGRATED GLASS BOARD WITH THE NEW PREMIUM COLORPALETTES & METRICS */}
      <div className="p-6 bg-[#04091a]/90 border border-slate-900 rounded-3xl relative overflow-hidden backdrop-blur-md flex flex-col xl:flex-row items-start xl:items-center justify-between gap-6 text-left">
        <div className="absolute top-0 right-0 w-80 h-32 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="space-y-2 z-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] bg-indigo-550/20 text-indigo-400 font-mono px-2.5 py-0.5 rounded-full border border-indigo-500/20 font-black uppercase tracking-wider">
              Autonomous OS v71.0 Flagship
            </span>
            <span className="text-xs text-amber-450 font-bold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              JSJ AI v71 Ecosystem Online
            </span>
          </div>

          <h2 className="text-xl md:text-3xl font-extrabold text-white uppercase tracking-wider font-sans">
            JSJ AI v71 – Ultimate Autonomous Company OS
          </h2>
          <p className="text-xs text-slate-400 font-sans leading-relaxed max-w-2xl">
            "JSJ AI v71 – Run an Entire Digital Company with AI." • OmniBrain 2.0 cognitive pipeline, 50+ background micro-agents swarm, creative studio suite, maximum security encryption, and global Saas launcher portals on edge.
          </p>
        </div>

        {/* Global Valuation Card */}
        <div className="p-4 bg-slate-950 border border-slate-920 rounded-2xl min-w-[220px] shrink-0 z-10 relative">
          <span className="text-[9px] font-black tracking-widest text-[#00e5ff] uppercase block">LIVE ESTIMATED VALUATION</span>
          <span className="text-xl font-mono font-black text-emerald-400 tracking-tight block mt-0.5 animate-pulse">
            ${(netRevenue * 4.2).toLocaleString('en-US', { maximumFractionDigits: 2 })}
          </span>
          <div className="flex items-center gap-1.5 mt-2 pt-2 border-t border-slate-900 justify-between">
            <span className="text-[9px] font-mono text-slate-450">Health Index: <strong className="text-teal-400">{companyHealth}%</strong></span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
          </div>
        </div>
      </div>

      {/* GRID MULTIPLE QUICK STATS CARDS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-[#030818] border border-slate-900 rounded-2xl text-left">
          <span className="text-[8.5px] font-mono text-[#00e5ff] font-extrabold block">LIVE NET REVENUE</span>
          <span className="text-lg font-mono font-black text-white block mt-1">
            ${netRevenue.toLocaleString('en-US', { maximumFractionDigits: 2 })}
          </span>
          <span className="text-[9px] font-mono text-emerald-400 flex items-center gap-0.5 mt-1.5">
            <ArrowUpRight className="w-3 h-3" /> +14.8% growth run rate
          </span>
        </div>

        <div className="p-4 bg-[#030818] border border-slate-900 rounded-2xl text-left">
          <span className="text-[8.5px] font-mono text-indigo-400 font-extrabold block">LIVE NET PROFIT</span>
          <span className="text-lg font-mono font-black text-white block mt-1">
            ${netProfit.toLocaleString('en-US', { maximumFractionDigits: 2 })}
          </span>
          <span className="text-[9px] font-mono text-indigo-450 block mt-1.5">
            Expenses audited: ${(expenses).toLocaleString()} USD
          </span>
        </div>

        <div className="p-4 bg-[#030818] border border-slate-900 rounded-2xl text-left">
          <span className="text-[8.5px] font-mono text-yellow-400 font-extrabold block">ACTIVE USERS SYSTEM</span>
          <span className="text-lg font-mono font-black text-white block mt-1">
            {activeUsersCount} Clients
          </span>
          <span className="text-[9px] font-mono text-[#00e5ff] block mt-1.5 animate-pulse">
            ● 50+ Employee Swarm Sync
          </span>
        </div>

        <div className="p-4 bg-[#030818] border border-slate-900 rounded-2xl text-left">
          <span className="text-[8.5px] font-mono text-pink-500 font-extrabold block">COMPANY HEALTH SCORE</span>
          <span className="text-lg font-mono font-black text-emerald-400 block mt-1">
            99.4/100
          </span>
          <span className="text-[9px] font-mono text-slate-500 block mt-1.5">
            GDPR Compliance verified
          </span>
        </div>
      </div>

      {/* MAIN SYSTEM V71 SECTION TAB SWITCHER COGNITIVE BRIDGE */}
      <div className="flex flex-wrap items-center gap-1.5 bg-slate-950/80 p-2 border border-slate-900 rounded-2xl overflow-x-auto">
        {[
          { key: "dashboard", label: "📊 CEO Command Center", desc: "OmniBrain 2.0 & Goals" },
          { key: "employees", label: "🤖 AI Employees Swarm", desc: "50+ Micro-Agents" },
          { key: "creative", label: "🎨 Creative Studio Pro", desc: "Logo, Banner, Artwork" },
          { key: "video", label: "🎬 Video Studio Pro Max", desc: "Avatar, Reels, Ad Suite" },
          { key: "factory", label: "🏢 Global App Factory", desc: "Web, Build SaaS & Mobile" },
          { key: "marketplace", label: "🛒 AI Marketplace 3.0", desc: "Buy Assets & Workflows" },
          { key: "finance", label: "💰 Money Engine Intel", desc: "Expense, Budget Forecast" },
          { key: "security", label: "🛡️ Enterprise Security", desc: "Gdpr Audit & Encryption" },
          { key: "settings", label: "⚙️ System Settings Mode", desc: "Offline Commands & PWA" }
        ].map((btn) => {
          const isActive = activeTab === btn.key;
          return (
            <button
              key={btn.key}
              type="button"
              onClick={() => {
                setActiveTab(btn.key as any);
                showToast(`OS workspace switched to: ${btn.key.toUpperCase()}`);
              }}
              className={`px-3 py-2.5 rounded-xl text-left transition duration-200 cursor-pointer shrink-0 ${
                isActive 
                  ? 'bg-gradient-to-r from-cyan-400 via-indigo-500 to-pink-500 text-slate-950 font-black shadow-lg shadow-indigo-500/10 scale-102 border border-cyan-400/25'
                  : 'bg-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
              }`}
            >
              <span className="text-[10px] md:text-xs font-black block">{btn.label}</span>
              <span className={`text-[8.5px] block opacity-80 ${isActive ? 'text-slate-900 font-bold' : 'text-slate-500'}`}>{btn.desc}</span>
            </button>
          );
        })}
      </div>

      {/* DETAILED CONTENT VIEWER BLOCK */}
      <div className="bg-[#030612]/70 border border-slate-900 rounded-3xl p-5 md:p-6 min-h-[500px]">
        
        {/* ===================== (1) DASHBOARD: CEO COMMAND CENTER & OMNIBRAIN 2.0 ===================== */}
        {activeTab === "dashboard" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            {/* Split row: OmniBrain Memory folders vs Goals tracker */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
              
              {/* OmniBrain Column (7/12) */}
              <div className="xl:col-span-7 bg-[#02050f] border border-slate-900 p-5 rounded-2xl flex flex-col justify-between min-h-[400px]">
                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5 text-cyan-400">
                        <Cpu className="w-4 h-4 animate-spin-slow text-cyan-400" />
                        🧠 OmniBrain v2.0 Cognitive Engine
                      </h4>
                      <p className="text-[10px] text-slate-550 font-sans mt-0.5">Self-learning memory system sorting neural connections into project-based folders</p>
                    </div>

                    <span className="text-[9px] font-mono font-bold bg-indigo-500/15 text-indigo-300 border border-indigo-500/20 px-2 py-0.5 rounded">
                      OS AUTO MODE Active
                    </span>
                  </div>

                  {/* Folders Tab selection row */}
                  <div className="mt-4 flex flex-wrap gap-1 bg-slate-955 p-1 rounded-xl border border-slate-900">
                    {projectFolders.map(f => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setSelectedFolder(f.name)}
                        className={`px-2.5 py-1 text-[8.5px] font-black uppercase font-mono rounded-lg transition-all ${
                          selectedFolder === f.name 
                            ? "bg-indigo-600 text-white shadow" 
                            : "text-slate-500 hover:text-slate-350"
                        }`}
                      >
                        📁 {f.name} ({memories.filter(m => m.folder === f.name).length})
                      </button>
                    ))}
                  </div>

                  {/* Active Folder logs details */}
                  <div className="mt-4 space-y-2 max-h-48 overflow-y-auto pr-1">
                    {memories.filter(m => m.folder === selectedFolder).length === 0 ? (
                      <div className="p-4 rounded-xl border border-dashed border-slate-900 text-center">
                        <span className="text-[10px] text-slate-600">No self-learned memories initialized inside this module workspace yet.</span>
                      </div>
                    ) : (
                      memories.filter(m => m.folder === selectedFolder).map(m => (
                        <div key={m.id} className="p-3 bg-slate-955 border border-slate-900/50 rounded-xl relative flex justify-between gap-3 items-center">
                          <div className="space-y-1">
                            <span className="text-[7.5px] bg-[#00e5ff]/10 text-[#00e5ff] px-1.5 py-0.5 rounded uppercase font-mono">LEARNED STATE</span>
                            <p className="text-[10px] text-slate-350 leading-relaxed font-sans">{m.text}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setMemories(memories.filter(mem => mem.id !== m.id));
                              showToast("Context state purged from long term ledger.");
                            }}
                            className="p-1 text-slate-600 hover:text-rose-400 absolute right-2 top-2"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Add new memory controls */}
                <div className="mt-4 pt-3 border-t border-slate-900 text-left space-y-2">
                  <span className="text-[9px] font-black uppercase text-indigo-400">Sync custom parameter constraints into brain:</span>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. Set razorpay test webhooks endpoint routing priority..."
                      value={newMemory}
                      onChange={(e) => setNewMemory(e.target.value)}
                      className="flex-grow bg-slate-955 border border-slate-900 text-xs px-3 py-2 text-white placeholder-slate-650 rounded-xl focus:border-cyan-500 focus:outline-none focus:ring-0"
                    />
                    <button
                      type="button"
                      onClick={handleAddMemoryVal}
                      className="px-3 py-1 bg-indigo-650 hover:bg-indigo-550 text-white uppercase text-[9.5px] font-mono font-black rounded-xl transition"
                    >
                      Sync Memory
                    </button>
                  </div>
                </div>

              </div>

              {/* CEO goals dashboard (5/12) */}
              <div className="xl:col-span-5 bg-[#02050f] border border-slate-900 p-5 rounded-2xl flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-black text-white uppercase tracking-wider text-pink-500">🎯 CEO Goal Tracking & Prediction</h4>
                  <p className="text-[10px] text-slate-550 font-sans mt-0.5">Automated roadmap parameters computed inside company OS</p>

                  <div className="mt-4 space-y-3">
                    {goals.map(g => (
                      <div key={g.id} className="p-3 bg-slate-955 rounded-xl border border-slate-900/50 space-y-2">
                        <div className="flex justify-between items-center text-[10px]">
                          <span className="font-bold text-slate-200">{g.task}</span>
                          <span className="text-teal-400 font-mono font-black">{g.done ? "COMPLETED" : "IN PROGRESS"}</span>
                        </div>
                        {/* Progress Bar Layout */}
                        <div className="w-full bg-slate-920 rounded-full h-1.5 overflow-hidden">
                          <div 
                            className="bg-gradient-to-r from-indigo-500 to-pink-500 h-1.5 rounded-full transition-all duration-500" 
                            style={{ width: `${g.progress}%` }} 
                          />
                        </div>
                        <div className="flex justify-between text-[8px] text-slate-500 font-mono font-bold">
                          <span>CURRENT: {g.current}</span>
                          <span>TARGET: {g.target} ({g.progress}%)</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Growth prediction AI output */}
                <div className="mt-4 p-3 bg-indigo-950/20 border border-indigo-900/30 rounded-xl space-y-1.5 text-left">
                  <div className="flex items-center gap-1.5 text-[9px] font-bold text-yellow-450 uppercase font-mono">
                    <Sparkles className="w-3.5 h-3.5 text-yellow-500" />
                    <span>Daily AI OS Prediction Forecast</span>
                  </div>
                  <p className="text-[9.5px] text-slate-450 leading-relaxed">
                    Based on Delaware Stripe activity and App Factory compilation rates, v71 anticipates crossing **$135M ARR within 12 standard operating days**. Competitor volatility is verified low.
                  </p>
                </div>
              </div>

            </div>

            {/* Folder creation suite */}
            <div className="p-4 bg-slate-955 border border-slate-900 rounded-2xl text-left space-y-3">
              <span className="text-[10px] font-black text-white uppercase tracking-wider block">📂 Configure New Project-Based Neural Folder</span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="text"
                  placeholder="Folder Name (e.g., Apex Delivery Matrix)"
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  className="bg-slate-950 border border-slate-900 text-xs px-3 py-2.5 rounded-xl text-white focus:outline-none"
                />
                
                <select
                  value={newFolderCategory}
                  onChange={(e) => setNewFolderCategory(e.target.value as any)}
                  className="bg-slate-950 border border-slate-900 text-xs px-2 py-2.5 rounded-xl text-white focus:outline-none font-mono"
                >
                  <option value="Web">Web Engine</option>
                  <option value="Android">Android App Bundle</option>
                  <option value="SaaS">SaaS Platform</option>
                  <option value="Marketing">Marketing Suite</option>
                </select>

                <button
                  type="button"
                  onClick={handleCreateFolder}
                  className="bg-gradient-to-r from-cyan-400 to-indigo-600 hover:scale-[1.01] transition text-slate-950 font-black text-xs px-4 py-2.5 rounded-xl uppercase"
                >
                  Create & Initialize
                </button>
              </div>
            </div>

          </div>
        )}

        {/* ===================== (2) AI EMPLOYEES SWARM TAB ===================== */}
        {activeTab === "employees" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            <div className="p-4 bg-indigo-950/20 border border-indigo-900/30 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-black text-white">🤖 Autonomous Swarm (50+ background micro-agents)</h4>
                <p className="text-[10px] text-slate-550 font-sans">Filtered by key director role metrics. Dispatched immediately via centralized OS directives.</p>
              </div>

              {/* Filters */}
              <div className="flex flex-wrap gap-1">
                {["ALL", "Marketing Agent", "Sales Agent", "Finance Agent", "Coding Agent", "Customer Support Agent", "Legal Assistant Agent"].map(role => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setEmployeeFilter(role as any)}
                    className={`px-2.5 py-1 rounded-lg text-[8px] font-black uppercase font-mono border transition-all ${
                      employeeFilter === role 
                        ? 'bg-cyan-400 text-slate-950 border-cyan-400' 
                        : 'bg-slate-950/80 border-slate-900 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {role.replace(" Agent", "").replace(" Assistant", "")}
                  </button>
                ))}
              </div>
            </div>

            {/* Employee dynamic Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {employees.filter(e => employeeFilter === "ALL" || e.role === employeeFilter).map(emp => (
                <div key={emp.id} className="p-4 bg-slate-955 border border-slate-900 rounded-2xl relative space-y-3 hover:border-cyan-500/30 transition-all flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2.5">
                      <span className="text-2.5xl p-2 bg-slate-950 rounded-xl border border-slate-850">{emp.avatar}</span>
                      <div>
                        <span className="text-xs font-black text-white block">{emp.name}</span>
                        <span className="text-[8.5px] font-mono text-[#00e5ff] uppercase font-bold block">{emp.role}</span>
                      </div>
                    </div>
                    
                    <span className="text-[7.5px] font-mono font-black border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded">
                      {emp.status}
                    </span>
                  </div>

                  <div className="p-2.5 bg-slate-950/80 rounded-xl border border-slate-900/50 space-y-2">
                    <div className="flex justify-between text-[8px] font-mono">
                      <span className="text-slate-500 uppercase">COGNITIVE COMPLIANCE</span>
                      <strong className="text-teal-400">{emp.efficiency}</strong>
                    </div>
                    <div className="flex justify-between text-[8px] font-mono">
                      <span className="text-slate-500 uppercase">TASKS COMPLETE</span>
                      <strong className="text-white">{emp.tasksCompleted} iterations</strong>
                    </div>
                    <div className="flex justify-between text-[8px] font-mono">
                      <span className="text-slate-500 uppercase">LANGUAGE DIALECT</span>
                      <strong className="text-yellow-400">{emp.speechTone}</strong>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[8px] font-bold text-indigo-400 uppercase block">Active Process:</span>
                    <p className="text-[9.5px] text-slate-400 font-sans leading-relaxed italic border-l-2 border-indigo-700 pl-2">
                      “{emp.recentAction}”
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Swarm commands broadcast suite */}
            <div className="p-5 bg-slate-955 border border-slate-900 rounded-3xl space-y-4">
              <div>
                <h4 className="text-xs font-black uppercase text-[#00e5ff] tracking-wide">📡 Universal Dispatcher Workspace</h4>
                <p className="text-[10px] text-slate-550 font-sans">Commanding all 50+ virtual workers inside Delaware servers simultaneously</p>
              </div>

              {/* Timelines report logs */}
              <div className="bg-slate-950 border border-slate-900 rounded-xl p-4 h-40 overflow-y-auto space-y-2 font-mono text-[9px] text-left">
                {swarmReport.map((rep, idx) => (
                  <div key={idx} className="p-1.5 bg-slate-955/40 border border-slate-900/60 rounded text-slate-300">
                    <span className="text-indigo-400 font-bold mr-2">➔</span>
                    {rep}
                  </div>
                ))}
              </div>

              {/* input controller */}
              <div className="flex gap-2.5">
                <input
                  type="text"
                  placeholder="e.g., Dispatched coding agent to build Razorpay checkout + dispatch Marketing reels campaigns..."
                  value={swarmCommand}
                  onChange={(e) => setSwarmCommand(e.target.value)}
                  className="flex-grow bg-slate-950 border border-slate-900 text-xs px-4 py-3 placeholder-slate-650 rounded-2xl focus:border-indigo-500 focus:outline-none"
                  onKeyDown={(e) => { if (e.key === 'Enter') handleBroadcastSwarm(); }}
                />
                
                <button
                  type="button"
                  onClick={handleBroadcastSwarm}
                  disabled={isSwarmExecuting}
                  className="px-5 bg-gradient-to-r from-[#00e5ff] to-indigo-600 hover:scale-[1.01] text-slate-950 font-black text-xs rounded-2xl flex items-center gap-1.5 uppercase transition disabled:opacity-45"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit</span>
                </button>
              </div>
            </div>

          </div>
        )}

        {/* ===================== (3) CREATIVE STUDIO PRO TAB ===================== */}
        {activeTab === "creative" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
              
              {/* Image Generators panel left (5/12) */}
              <div className="xl:col-span-5 bg-slate-955 border border-slate-900 p-5 rounded-2xl flex flex-col justify-between min-h-[400px]">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-black text-white uppercase tracking-wider">🎨 Creative Studio Pro Control</h4>
                    <p className="text-[10px] text-slate-550 font-sans mt-0.5">Automated image assets generation, Logo synthesis, and banner creators</p>
                  </div>

                  {/* Creative sub-type list */}
                  <div className="grid grid-cols-2 gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-900">
                    {[
                      { uid: "Image", label: "🌄 Photo-Realistic Image" },
                      { uid: "Logo", label: "⭐ Brand Logo Creator" },
                      { uid: "Banner", label: "📺 Web Banner Ad" },
                      { uid: "Thumbnail", label: "🎬 Tube Video Thumbnail" }
                    ].map(cre => (
                      <button
                        key={cre.uid}
                        type="button"
                        onClick={() => {
                          setCreativeType(cre.uid as any);
                          showToast(`Image generator mode toggled: ${cre.uid}`);
                        }}
                        className={`py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wide transition-all ${
                          creativeType === cre.uid 
                            ? 'bg-indigo-650 text-white shadow' 
                            : 'text-slate-500 hover:text-slate-300'
                        }`}
                      >
                        {cre.label}
                      </button>
                    ))}
                  </div>

                  {/* Prompt Text area */}
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-slate-400 block uppercase">Enter prompt instruction:</span>
                    <textarea
                      rows={3}
                      value={creativePrompt}
                      onChange={(e) => setCreativePrompt(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-900 rounded-xl p-2.5 text-xs text-slate-100 placeholder-slate-650 focus:border-cyan-500 focus:outline-none"
                    />
                  </div>

                  {/* Brand Kit Selector Color Palette */}
                  <div className="space-y-2">
                    <span className="text-[9px] font-bold text-slate-400 block uppercase">Selected Brand Kit Theme Matrix:</span>
                    <div className="flex gap-2.5 items-center">
                      <input
                        type="color"
                        value={brandColorPalette}
                        onChange={(e) => {
                          setBrandColorPalette(e.target.value);
                          showToast(`Locked Brand theme color: ${e.target.value}`);
                        }}
                        className="bg-transparent w-8 h-8 rounded border-none cursor-pointer"
                      />
                      <span className="text-[10px] text-slate-400 font-mono">Active Tone: <strong className="text-white uppercase font-black">{brandColorPalette}</strong></span>
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={handleGenerateCreative}
                    disabled={isCreativeGenerating}
                    className="w-full py-3.5 bg-gradient-to-r from-[#00e5ff] to-indigo-600 hover:scale-[1.01] transition text-slate-950 font-black text-xs rounded-xl uppercase flex items-center justify-center gap-1.5"
                  >
                    <Sparkles className="w-4 h-4 animate-spin-slow" />
                    <span>Generate Artwork Package</span>
                  </button>
                </div>
              </div>

              {/* Rendering canvas output right (7/12) */}
              <div className="xl:col-span-7 bg-slate-955 border border-[#00e5ff]/10 p-5 rounded-2xl flex flex-col justify-between align-middle">
                <div>
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest block">Output Canvas Live Monitor</h4>
                  <p className="text-[10px] text-slate-550 font-sans mt-0.5">Verbal vector renderings converted instantly to SVG payloads</p>
                </div>

                {/* Render Window */}
                <div className="my-4 relative w-full h-64 border border-slate-900 rounded-2xl bg-slate-950 flex flex-col items-center justify-center overflow-hidden">
                  {isCreativeGenerating ? (
                    <div className="space-y-3 text-center">
                      <Cpu className="w-10 h-10 mx-auto text-indigo-400 animate-spin" />
                      <span className="text-[10px] text-indigo-300 font-mono block animate-pulse">RENDERING MATRIX CLUSTERS...</span>
                    </div>
                  ) : creativeOutput?.previewUrl ? (
                    <img 
                      src={creativeOutput.previewUrl} 
                      referrerPolicy="no-referrer"
                      alt={creativeOutput.title} 
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="space-y-1.5 text-center p-4">
                      <Eye className="w-8 h-8 mx-auto text-slate-700" />
                      <span className="text-[10px] text-slate-500 font-sans block">Ready to synthesize new brand art parameters.</span>
                      <span className="text-[9px] text-[#00e5ff] font-mono block">Using server-side Gemini image-generation pipeline.</span>
                    </div>
                  )}
                </div>

                {/* Footer spec summary */}
                <div className="p-3.5 bg-slate-950/80 rounded-xl border border-slate-900/60 flex items-center justify-between text-left">
                  <div>
                    <span className="text-[8px] font-mono text-slate-550 block">OUTPUT ASSETS SCALE</span>
                    <strong className="text-[10px] text-white">4096px * 4096px Ultra-Res</strong>
                  </div>
                  <div>
                    <span className="text-[8px] font-mono text-slate-550 block">METADATA CODE INJECTION</span>
                    <strong className="text-[10px] text-cyan-400">CC-Compliant Zero-Attribution</strong>
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* ===================== (4) VIDEO STUDIO PRO MAX TAB ===================== */}
        {activeTab === "video" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
              
              {/* Studio Panel left controls */}
              <div className="xl:col-span-5 bg-slate-955 border border-slate-900 p-5 rounded-2xl flex flex-col justify-between min-h-[400px]">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-black text-white uppercase tracking-wider">🎬 Video Studio Pro Max Timeline</h4>
                    <p className="text-[10px] text-slate-550 font-sans mt-0.5">Generates realistic multi-track high converting reels, YT automation shorts & voice ads.</p>
                  </div>

                  {/* Format selector */}
                  <div className="grid grid-cols-3 gap-2 bg-slate-950 p-1 rounded-xl border border-slate-900">
                    {[
                      { uid: "Avatar", l: "AI Avatar Video" },
                      { uid: "TextToVideo", l: "Text-to-Video" },
                      { uid: "ProductAd", l: "Product Ad" }
                    ].map(fmt => (
                      <button
                        key={fmt.uid}
                        type="button"
                        onClick={() => {
                          setVideoFormatType(fmt.uid as any);
                          showToast(`Video Studio switched mode: ${fmt.l}`);
                        }}
                        className={`py-1.5 rounded-lg text-[8.5px] font-black uppercase text-center transition-all ${
                          videoFormatType === fmt.uid 
                            ? 'bg-gradient-to-r from-pink-500 to-indigo-600 text-white' 
                            : 'text-slate-500 hover:text-slate-300'
                        }`}
                      >
                        {fmt.l}
                      </button>
                    ))}
                  </div>

                  {/* video prompt */}
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-slate-400 block uppercase">Video Script Outline:</span>
                    <textarea
                      rows={3}
                      value={videoPromptText}
                      onChange={(e) => setVideoPromptText(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-900 text-xs px-2.5 py-2 placeholder-slate-650 rounded-xl focus:outline-none"
                    />
                  </div>

                  {/* Integration toggler indicators */}
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <span className="text-[10px] font-bold text-slate-300 block">YouTube Automation API Suite</span>
                        <span className="text-[8.5px] text-slate-550 block">Auto-schedule uploaded videos into your target channels.</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={youtubeSuiteEnabled}
                        onChange={(e) => setYoutubeSuiteEnabled(e.target.checked)}
                        className="w-4 h-4 text-indigo-600 border-slate-905 bg-slate-950"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <span className="text-[10px] font-bold text-slate-300 block">Reels & Shorts Viral Factory</span>
                        <span className="text-[8.5px] text-slate-555 block">Deploy custom aspect ratio vertical templates instantly.</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={reelsFactoryActive}
                        onChange={(e) => setReelsFactoryActive(e.target.checked)}
                        className="w-4 h-4 text-indigo-650"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={handleCreateVideoMax}
                    disabled={isVideoWorking}
                    className="w-full py-3.5 bg-gradient-to-r from-[#00e5ff] via-indigo-500 to-pink-500 text-slate-950 text-xs font-black uppercase rounded-xl hover:scale-[1.01] transition-all"
                  >
                    🚀 Compile & Publish Media Reel
                  </button>
                </div>
              </div>

              {/* Rendering canvas output right */}
              <div className="xl:col-span-7 bg-slate-955 border border-slate-900 p-5 rounded-2xl flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-black uppercase text-indigo-400">🔥 Live Compiled Timeline Deck</h4>
                  <p className="text-[10px] text-slate-550 font-sans mt-0.5">Constructed scenes and audio script sequence</p>
                </div>

                {isVideoWorking ? (
                  <div className="space-y-3 text-center my-12">
                    <RefreshCw className="w-10 h-10 text-indigo-400 animate-spin mx-auto" />
                    <span className="text-[10px] text-slate-400 font-mono block animate-pulse">COMPILED SCENE TIME BLOCKS...</span>
                  </div>
                ) : generatedVideo ? (
                  <div className="my-4 space-y-3.5 text-left bg-slate-950 p-4 rounded-xl border border-slate-910">
                    <div className="flex justify-between items-center pb-2 border-b border-slate-900">
                      <span className="text-[9px] font-mono font-bold text-yellow-450 uppercase">SCENE TIMELINED DECK COMPLETE</span>
                      <span className="text-[9px] font-mono text-slate-500">FORMAT: {videoFormatType === 'Avatar' ? 'Vertical 9:16' : 'Wide 16:9'}</span>
                    </div>

                    <div className="space-y-2.5">
                      {generatedVideo.scenes.map((scene, idx) => (
                        <div key={idx} className="p-2.5 bg-slate-955 rounded-xl border border-slate-900/60 text-[9.5px] leading-relaxed text-slate-200">
                          {scene}
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-slate-900 flex justify-between text-[8px] text-slate-400 font-mono font-bold">
                      <span>VOICE CAST: {generatedVideo.actor}</span>
                      <span>SIZE: {generatedVideo.fileSize}</span>
                      <span>DUR: {generatedVideo.duration}</span>
                    </div>
                  </div>
                ) : (
                  <div className="my-8 text-center space-y-1.5 p-4">
                    <PlayCircle className="w-10 h-10 mx-auto text-slate-700 animate-pulse" />
                    <span className="text-[10px] text-slate-500 font-sans block">Ready to compile text-to-video reels or product ads.</span>
                    <span className="text-[8.5px] text-slate-550 font-mono block">Uses server-side voice synthesized rendering framework</span>
                  </div>
                )}

                <div className="p-3 bg-indigo-950/20 border border-indigo-900/40 rounded-xl text-left text-[9px] text-indigo-300">
                  ⚡ **Pro Tip**: Set the language dialect selection to **"Hinglish"** in system settings to export custom regional conversational templates automatically.
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ===================== (5) GLOBAL BUSINESS LAUNCHER TAB ===================== */}
        {activeTab === "factory" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
              
              {/* Left hand prompter */}
              <div className="xl:col-span-5 bg-slate-955 border border-slate-900 p-5 rounded-2xl flex flex-col justify-between min-h-[400px]">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-black text-white uppercase tracking-wider">🏢 One-Click App, SaaS, & Website Factory</h4>
                    <p className="text-[10px] text-slate-550 font-sans mt-0.5">Inputs parsed instantly through system sandboxes, outputs hosted instantly on Cloud Run proxies.</p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9px] font-black text-slate-400 block uppercase">App Platform Title:</span>
                    <input
                      type="text"
                      placeholder="My Epic SaaS Startup"
                      value={newLaunchName}
                      onChange={(e) => setNewLaunchName(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-900 text-xs px-3.5 py-2.5 rounded-xl text-white focus:outline-none"
                    />
                  </div>

                  {/* App category selection */}
                  <div className="grid grid-cols-3 gap-2 bg-slate-950 p-1 rounded-xl border border-slate-900">
                    {[
                      { uid: "Website", l: "Website" },
                      { uid: "Android App", l: "Android App" },
                      { uid: "SaaS Suite", l: "SaaS Suite" }
                    ].map(opt => (
                      <button
                        key={opt.uid}
                        type="button"
                        onClick={() => {
                          setLauncherType(opt.uid as any);
                          showToast(`App target matched: ${opt.uid}`);
                        }}
                        className={`py-1.5 rounded-lg text-[8.5px] font-black uppercase text-center transition-all ${
                          launcherType === opt.uid 
                            ? 'bg-indigo-650 text-white' 
                            : 'text-slate-500 hover:text-slate-200'
                        }`}
                      >
                        {opt.l}
                      </button>
                    ))}
                  </div>

                  {/* Databases sync indicator */}
                  <div className="space-y-1">
                    <span className="text-[9px] font-black text-slate-400 block uppercase">Default Persisted Schema Layer:</span>
                    <select
                      value={dbBackupState}
                      onChange={(e) => setDbBackupState(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-900 text-xs p-2.5 rounded-xl text-white focus:outline-none font-mono"
                    >
                      <option value="Auto PostgreSQL Sync">Auto PostgreSQL Sync (Drizzle ORM)</option>
                      <option value="Firebase Firestore Sync">Firebase Firestore Sync (Persistent Cloud)</option>
                      <option value="SQLite Client Mode">SQLite Client Mode (Transient Local)</option>
                    </select>
                  </div>

                  <div className="p-3 bg-slate-950 border border-slate-900/50 rounded-xl text-left text-[9px] text-slate-450 leading-relaxed space-y-1">
                    <span className="font-bold text-slate-350 block uppercase">Domain & Hosting setup assistant:</span>
                    <p>
                      Configures auto wildcard DNS proxy domains at `*.jsj.ai` immediately using server-side TLS handshake automation.
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={handleLaunchEnterprise}
                    disabled={isLauncherDeploying}
                    className="w-full py-4.5 bg-gradient-to-r from-emerald-400 to-[#00e5ff] text-slate-950 text-xs font-black uppercase rounded-xl hover:scale-[1.01] transition-all"
                  >
                    📦 Synthesize App Scaffolding
                  </button>
                </div>
              </div>

              {/* Mounted deployed list on right */}
              <div className="xl:col-span-7 bg-slate-955 border border-slate-900 p-5 rounded-2xl flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-black uppercase text-[#00e5ff] tracking-wider">📡 Active Hosted Deployment Hub</h4>
                  <p className="text-[10px] text-slate-550 font-sans mt-0.5">Micro platforms successfully running on live virtual server clusters</p>
                </div>

                {isLauncherDeploying ? (
                  <div className="my-12 text-center space-y-3">
                    <RefreshCw className="w-10 h-10 text-emerald-400 animate-spin mx-auto" />
                    <span className="text-[10px] text-emerald-300 font-mono block animate-pulse">DEPLOYING IN CHEATER SANDBOX CONTEXT...</span>
                  </div>
                ) : (
                  <div className="my-4 space-y-3 max-h-72 overflow-y-auto pr-1 text-left">
                    {deployedApps.map(app => (
                      <div key={app.id} className="p-4 bg-slate-950 border border-slate-900 rounded-xl relative space-y-2 flex flex-col justify-between">
                        <div className="flex justify-between items-center border-b border-slate-910/60 pb-1.5">
                          <div>
                            <span className="text-[8px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded uppercase font-mono font-bold mr-2">
                              {app.type.toUpperCase()}
                            </span>
                            <span className="text-xs font-black text-white">{app.appName}</span>
                          </div>

                          <span className="text-[7.5px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded font-black uppercase">
                            {app.status}
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-[9px] font-mono">
                          <span className="text-slate-500">LIVE WEBSITE:</span>
                          <a href={app.hostingUrl} target="_blank" rel="noreferrer" className="text-cyan-400 hover:underline">{app.hostingUrl}</a>
                        </div>

                        <div className="flex items-center justify-between text-[9px] font-mono">
                          <span className="text-slate-500">DATA LEDGER MODEL:</span>
                          <span className="text-teal-400 font-bold">{app.dbType}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="text-[9.5px] text-slate-450 border-t border-slate-900 pt-3">
                  All systems standard with SSL TLS configurations managed via standard reverse proxies.
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ===================== (6) AI MARKETPLACE 3.0 TAB ===================== */}
        {activeTab === "marketplace" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            {/* Creator earning dashboard widgets */}
            <div className="p-4 bg-gradient-to-r from-[#030615] to-[#0d1c3a] border border-blue-900/30 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-left">
                <h4 className="text-sm font-black text-white">🛒 AI Marketplace v3.0 Hub</h4>
                <p className="text-[10px] text-slate-450 font-sans mt-0.5">Explore community agents, midjourney prompts, code blocks, and custom automation templates.</p>
              </div>

              {/* Earnings tracker dashboard */}
              <div className="p-3 bg-slate-950/80 border border-slate-900 rounded-xl min-w-[200px] text-left">
                <span className="text-[8px] font-mono text-slate-500 block">CREATOR EARNINGS LEDGER</span>
                <span className="text-base font-mono font-black text-cyan-400 block mt-0.5">
                  ${creatorEarnings.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD
                </span>
                <span className="text-[7.5px] font-mono text-slate-500 block mt-1">
                  100% payout via automated Delaware LLC integration contracts.
                </span>
              </div>
            </div>

            {/* List and searches */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
              
              {/* Product contribution left (5/12) */}
              <div className="xl:col-span-5 bg-slate-955 border border-slate-900 p-5 rounded-2xl flex flex-col justify-between">
                <form onSubmit={handlePublishListing3} className="space-y-4">
                  <div>
                    <h4 className="text-xs font-black uppercase text-indigo-400">Publish New Creator Asset</h4>
                    <p className="text-[9px] text-slate-550 font-sans mt-0.5">List custom workflows, templates, or prompts instantly</p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9px] font-black text-slate-400 block uppercase">Product Title:</span>
                    <input
                      type="text"
                      placeholder="e.g. Real Estate lead conversion automate hook"
                      value={newMarketTitle}
                      onChange={(e) => setNewMarketTitle(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-900 text-xs px-3.5 py-2 placeholder-slate-650 rounded-xl text-slate-100"
                    />
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9px] font-black text-slate-400 block uppercase">Billing Value Tag:</span>
                    <input
                      type="text"
                      placeholder="e.g. $19 or Free"
                      value={newMarketPrice}
                      onChange={(e) => setNewMarketPrice(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-900 text-xs px-3.5 py-2 rounded-xl text-slate-100"
                    />
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9px] font-black text-slate-400 block uppercase">Asset Category Type:</span>
                    <select
                      value={newMarketType}
                      onChange={(e) => setNewMarketType(e.target.value as any)}
                      className="w-full bg-slate-950 border border-slate-900 text-xs px-2 py-2.5 rounded-xl text-slate-100 font-mono"
                    >
                      <option value="AI Agent">AI Agent (Virtual Worker)</option>
                      <option value="Prompt">Prompt Suite (Generative art)</option>
                      <option value="Workflow">Connected API Workflow</option>
                      <option value="Automation Template">Automation Template</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-gradient-to-r from-[#00e5ff] to-indigo-600 text-slate-950 font-black text-xs uppercase rounded-xl"
                  >
                    🚀 Publish Asset Listing
                  </button>
                </form>
              </div>

              {/* Listings right (7/12) */}
              <div className="xl:col-span-7 bg-slate-955 border border-slate-900 p-5 rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-900/60">
                    <h4 className="text-xs font-black uppercase text-white">Standard v71 Listings Matrix</h4>
                    
                    <input
                      type="text"
                      placeholder="Filter listings..."
                      value={marketSearch}
                      onChange={(e) => setMarketSearch(e.target.value)}
                      className="bg-slate-950 border border-slate-900 text-[9px] px-2.5 py-1.5 rounded-lg text-white"
                    />
                  </div>

                  <div className="mt-4 space-y-3 max-h-64 overflow-y-auto pr-1">
                    {marketItems.filter(p => !marketSearch || p.title.toLowerCase().includes(marketSearch.toLowerCase())).map(item => (
                      <div key={item.id} className="p-3 bg-slate-955 border border-slate-900/60 rounded-xl relative flex justify-between items-center text-left">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[8px] bg-deep-blue-950 text-cyan-400 font-mono p-0.5 rounded border border-cyan-800/30 font-bold">
                              {item.type}
                            </span>
                            <span className="text-[10.5px] font-black text-white">{item.title}</span>
                          </div>
                          
                          <p className="text-[8px] font-mono text-slate-500">
                            Creator Author ID: <strong className="text-slate-300 font-bold">{item.author}</strong> • Verified Standard
                          </p>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="text-xs font-mono font-bold text-emerald-400 block">{item.price}</span>
                          <button
                            type="button"
                            onClick={() => {
                              showToast(`Mock buy process verified for ${item.title}`);
                              setCreatorEarnings(prev => prev + 15);
                            }}
                            className="text-[8.5px] bg-indigo-650 hover:bg-indigo-550 text-white font-bold px-2 py-0.5 rounded mt-1 transition"
                          >
                            Buy Tag
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="text-[9.5px] text-slate-550 border-t border-slate-900 pt-3 flex justify-between font-mono">
                  <span>Listings count: {marketItems.length}</span>
                  <span>Network protocol standard active</span>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ===================== (7) MONEY ENGINE INTEL (FINANCE) ===================== */}
        {activeTab === "finance" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
              
              {/* Expense Tracker left (5/12) */}
              <div className="xl:col-span-5 bg-slate-955 border border-slate-900 p-5 rounded-2xl flex flex-col justify-between">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-black uppercase text-indigo-400">Expense Auditor Logs</h4>
                    <p className="text-[9px] text-slate-550 font-sans mt-0.5">Audit cost overheads, Stripe API taxes, and computing infrastructure payments.</p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9px] font-black text-slate-400 block uppercase">Expense Item Title:</span>
                    <input
                      type="text"
                      placeholder="e.g., AWS Cluster Scaling"
                      value={newExpTitle}
                      onChange={(e) => setNewExpTitle(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-900 text-xs px-3 py-2 rounded-xl text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9px] font-black text-slate-400 block uppercase">Amount USD Value:</span>
                    <input
                      type="number"
                      placeholder="e.g. 450"
                      value={newExpAmount}
                      onChange={(e) => setNewExpAmount(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-900 text-xs px-3 py-2 rounded-xl text-white font-mono"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleAddExpenseLocal}
                    className="w-full py-3 bg-indigo-650 hover:bg-indigo-550 text-white font-black text-xs uppercase rounded-xl"
                  >
                    Audit Overheads
                  </button>
                </div>
              </div>

              {/* Financial Dashboard live display (7/12) */}
              <div className="xl:col-span-7 bg-slate-955 border border-slate-900 p-5 rounded-2xl flex flex-col justify-between min-h-[400px]">
                <div>
                  <h4 className="text-xs font-black uppercase text-[#00e5ff] tracking-wide">💼 Dynamic Ledger Audit Timeline</h4>
                  <p className="text-[10px] text-slate-550 font-sans mt-0.5">Live computed business expenses and overall targets sync</p>

                  <div className="mt-4 space-y-2 max-h-48 overflow-y-auto pr-1">
                    {expensesList.map(item => (
                      <div key={item.id} className="p-3 bg-slate-950 border border-slate-900 rounded-xl flex justify-between items-center text-xs">
                        <div>
                          <strong className="text-white block font-sans">{item.title}</strong>
                          <span className="text-[8.5px] font-mono text-slate-500">PROCESSED ON: {item.date}</span>
                        </div>

                        <strong className="text-rose-400 font-mono font-bold">-${item.amount.toLocaleString()}</strong>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 p-3.5 bg-indigo-950/20 border border-indigo-900/40 rounded-xl space-y-1 font-sans text-xs">
                  <div className="flex justify-between font-mono font-bold text-slate-350">
                    <span>FINANCIAL HEALTH SCORE:</span>
                    <span className="text-emerald-400">98.42% Efficient</span>
                  </div>

                  <p className="text-[9.5px] text-slate-450 leading-relaxed pt-1.5 border-t border-slate-900 mt-1.5">
                    *Delaware Delaware AI LLC parameters state zero tax liabilities for high prioritisation micro-agents sandbox. Cumulative investments matched correctly.*
                  </p>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ===================== (8) ENTERPRISE SECURITY LAYER TAB ===================== */}
        {activeTab === "security" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            <div className="p-4 bg-slate-955 border border-slate-900 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-black text-white">🛡️ Enterprise Security Command Layer</h4>
                <p className="text-[10px] text-slate-550 font-sans">Multi-user workspace access, active audit controls, backup & restore portals, and encryption states.</p>
              </div>

              {/* Encryption toggle */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-slate-400">Data Encryption Suite:</span>
                <button
                  type="button"
                  onClick={() => {
                    setDataEncryptionActive(!dataEncryptionActive);
                    showToast(dataEncryptionActive ? "Encryption deactivated. Use caution." : "AES-256 system encryption reactivated.");
                  }}
                  className={`px-3 py-1 text-[8.5px] font-black uppercase font-mono rounded-lg transition-all ${
                    dataEncryptionActive 
                      ? 'bg-emerald-500 text-slate-950' 
                      : 'bg-rose-500 text-white'
                  }`}
                >
                  {dataEncryptionActive ? "AES-256 ACTIVE" : "DISABLED"}
                </button>
              </div>
            </div>

            {/* Audit Logs list */}
            <div className="p-5 bg-slate-955 border border-slate-900 rounded-3xl space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-[#00e5ff] block">📑 Real-Time Audit Logs Feed</span>
              
              <div className="bg-slate-950 border border-slate-900 rounded-xl p-3 h-48 overflow-y-auto space-y-2 font-mono text-[9.5px]">
                {securityLogs.map(log => {
                  let alertCol = "text-emerald-400";
                  if (log.status === "BLOCKED") alertCol = "text-rose-400 font-extrabold";
                  else if (log.status === "ENCRYPTED") alertCol = "text-[#00e5ff] font-bold";

                  return (
                    <div key={log.id} className="p-2 bg-slate-955 border border-slate-900/60 rounded flex justify-between items-center text-slate-350">
                      <div>
                        <span className="text-[8px] text-slate-500 mr-2">[{log.timestamp}]</span>
                        <span>{log.action}</span>
                      </div>

                      <strong className={`uppercase ${alertCol}`}>{log.status}</strong>
                    </div>
                  );
                })}
              </div>

              {/* Quick snapshot backup button restore */}
              <div className="grid grid-cols-2 gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    showToast("Workspace snapshot compiled into ZIP download container.");
                  }}
                  className="py-3 bg-slate-950 hover:bg-slate-900 border border-slate-850 rounded-xl font-bold font-mono text-[10px] text-slate-200 uppercase flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4 text-emerald-400" />
                  <span>Download Backup Registry</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    showToast("Restoring system memory structure from previous operating snapshot...");
                  }}
                  className="py-3 bg-indigo-950/40 hover:bg-indigo-900/40 border border-indigo-900/50 rounded-xl font-bold font-mono text-[10px] text-indigo-300 uppercase flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-4 h-4 text-indigo-400 animate-pulse" />
                  <span>Restore Staged DB State</span>
                </button>
              </div>
            </div>

          </div>
        )}

        {/* ===================== (9) SYSTEM SETTINGS MODE TAB ===================== */}
        {activeTab === "settings" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            <div className="p-5 bg-slate-955 border border-slate-900 rounded-2xl text-left space-y-4">
              <div>
                <h4 className="text-sm font-black text-white uppercase tracking-wider">⚙️ Global Mobile & Offline Command Configuration</h4>
                <p className="text-[10px] text-slate-550 font-sans mt-0.5">Configure offline parameters, speech tones, push notifications & PWA compatibility support.</p>
              </div>

              {/* Setting switches */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between p-3 bg-slate-950 border border-slate-900 rounded-xl">
                  <div className="space-y-0.5">
                    <strong className="text-white text-xs block">Offline Command Engine Mode</strong>
                    <span className="text-[10px] text-[#00e5ff] font-sans block font-bold">Enabled via local Web Assembly runtime buffers</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={offlineModeState}
                    onChange={(e) => setOfflineModeState(e.target.checked)}
                    className="w-4 h-4 text-indigo-650"
                  />
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-950 border border-slate-900 rounded-xl">
                  <div className="space-y-0.5">
                    <strong className="text-white text-xs block">PWA Support & Service Workers</strong>
                    <span className="text-[10px] text-slate-500 block">Allows running the digital company offline directly from desktop launcher icons</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={pwaStatusActive}
                    onChange={(e) => setPwaStatusActive(e.target.checked)}
                    className="w-4 h-4 text-indigo-650"
                  />
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-950 border border-slate-900 rounded-xl">
                  <div className="space-y-0.5">
                    <strong className="text-white text-xs block">Push Notifications Simulator</strong>
                    <span className="text-[10px] text-slate-500 block">Sends automated mobile prompts on active conversions or customer complaints</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={pushNotificationSimMode}
                    onChange={(e) => setPushNotificationSimMode(e.target.checked)}
                    className="w-4 h-4 text-indigo-650"
                  />
                </div>

                {/* Dialect selector Hinglish / Hindi */}
                <div className="p-3 bg-slate-955 border border-slate-900 rounded-xl space-y-2">
                  <strong className="text-xs text-white block uppercase font-black">Voice Dialect Language Settings:</strong>
                  <div className="flex gap-2">
                    {["Hinglish", "Hindi", "English"].map(lang => (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => {
                          setSelectedLanguage(lang as any);
                          showToast(`Voice Engine dialect locked: ${lang.toUpperCase()}`);
                        }}
                        className={`px-3 py-1.5 text-[9px] font-black uppercase font-mono rounded-lg border transition-all ${
                          selectedLanguage === lang 
                            ? 'bg-gradient-to-r from-pink-500 to-indigo-600 text-white border-pink-500' 
                            : 'bg-slate-950 border-slate-900 text-slate-500 hover:text-slate-300'
                        }`}
                      >
                        {lang} mode
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
