import React, { useState, useEffect, useRef } from "react";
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

interface ExecutiveMember {
  id: string;
  role: "CEO" | "CFO" | "CMO" | "CTO" | "HR";
  name: string;
  avatar: string;
  focus: string;
  metric: string;
  metricValue: string;
  agenda: string;
  sentiment: string;
  recentOpinion: string;
}

interface MarketplaceAsset {
  id: string;
  title: string;
  type: "Agent" | "Prompt" | "Workflow" | "Template" | "Theme";
  price: string;
  downloads: number;
  votes: number;
  tags: string[];
  author: string;
  verified: boolean;
}

interface AuditLogEntry {
  id: string;
  timestamp: string;
  service: string;
  severity: "LOW" | "MODERATE" | "HIGH" | "CRITICAL";
  action: string;
  status: "ALLOWED" | "BLOCKED" | "ENCRYPTED";
}

export default function V70GlobalAutonomousIntelligenceEcosystem({ theme, profile, onScreenNavigate }: {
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

  // === GENERAL TAB CONTROLLER ===
  const [activeTab, setActiveTab] = useState<
    "omnibrain" | "executive" | "visionX" | "videoStudio" | "voiceAssoc" | "factory" | "company" | "revenue" | "security" | "marketplace"
  >("omnibrain");

  // === LIVE REVENUE CONVERSIONS AND NUMBERS ===
  const [netRevenue, setNetRevenue] = useState(84925100);
  const [netProfit, setNetProfit] = useState(32490200);
  const [growthPercent, setGrowthPercent] = useState(48.2);
  const [conversionsRate, setConversionsRate] = useState(4.88);
  const [activeWorkspaceUsers, setActiveWorkspaceUsers] = useState(148);

  useEffect(() => {
    const timer = setInterval(() => {
      setNetRevenue(prev => prev + parseFloat((Math.random() * 12.5).toFixed(2)));
      setNetProfit(prev => prev + parseFloat((Math.random() * 6.5).toFixed(2)));
      if (Math.random() > 0.85) {
        setConversionsRate(prev => parseFloat(Math.min(12, Math.max(2, prev + (Math.random() - 0.5) * 0.1)).toFixed(2)));
      }
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  // ===================== (1) OMNIBRAIN STATE =====================
  const [brainPulseSpeed, setBrainPulseSpeed] = useState<"slow" | "normal" | "hyper">("normal");
  const [brainMemories, setBrainMemories] = useState([
    { id: "mem-1", text: "Brand Identity color calibrated: cyan-glow, high-contrast violet contrast.", type: "Visual" },
    { id: "mem-2", text: "Net profit threshold crossed $25M in Delaware LLC affiliate pipeline.", type: "Financial" },
    { id: "mem-3", text: "Optimized server cluster latency by 14% via Cloud Run autoscale tweaks.", type: "Operational" }
  ]);
  const [newMemoryText, setNewMemoryText] = useState("");
  const [syncMetric, setSyncMetric] = useState(98.6);

  const handleAddBrainMemory = () => {
    if (!newMemoryText.trim()) return;
    setBrainMemories([
      { id: `mem-${Date.now()}`, text: newMemoryText.trim(), type: "Contextual" },
      ...brainMemories
    ]);
    setNewMemoryText("");
    setSyncMetric(prev => Math.min(100, prev + 0.4));
    showToast("OmniBrain long-term context state updated.");
  };

  // ===================== (2) EXECUTIVE BOARD =====================
  const [executiveMembers, setExecutiveMembers] = useState<ExecutiveMember[]>([
    {
      id: "board-ceo",
      role: "CEO",
      name: "Sophia Vance AI",
      avatar: "👩‍💼",
      focus: "Global Scalability & Strategic Synergies",
      metric: "Growth Velocity Target",
      metricValue: "185% MoM",
      agenda: "Launch decentralized India affiliate expansion pipeline.",
      sentiment: "Bullish/Hyper-Optimistic",
      recentOpinion: "Our global workspace parameters indicate 4.2x capital efficiency gains. Focus entirely on App factory automation."
    },
    {
      id: "board-cfo",
      role: "CFO",
      name: "Marcus Vance AI",
      avatar: "🤵",
      focus: "Volatile Asset Allocations & Profit Maxing",
      metric: "Free Cash Flow Reserve",
      metricValue: "$18.4M USD",
      agenda: "Minimize AWS cluster overheads, redirect to Serverless GPU nodes.",
      sentiment: "Calculated Conservative",
      recentOpinion: "Scaling the marketplace is smart, but let's tax secondary transactions at 8% to maintain liquidity."
    },
    {
      id: "board-cmo",
      role: "CMO",
      name: "Aria Sterling AI",
      avatar: "👩‍🎤",
      focus: "Organic Viral Acquisition & Visual Growth",
      metric: "Conversion Optimization Index",
      metricValue: "4.88% Avg",
      agenda: "Deploy 500 parallel AI marketing templates across YouTube Shorts.",
      sentiment: "Highly Creative",
      recentOpinion: "The JSJVision Studio UI look is incredible. Standard dark slate is generating higher retention indices!"
    },
    {
      id: "board-cto",
      role: "CTO",
      name: "Victor Byte AI",
      avatar: "👨‍💻",
      focus: "Secured Node Architecture & Auto Recovery",
      metric: "Uptime Network Cluster",
      metricValue: "99.982%",
      agenda: "Automate edge validation proxy nodes on Cloud Run.",
      sentiment: "Analytical Pragmatic",
      recentOpinion: "Deploying secure sandbox systems protects individual customer data. Recommended zero-trust auth."
    },
    {
      id: "board-hr",
      role: "HR",
      name: "Elena Hart AI",
      avatar: "👩‍⚕️",
      focus: "AI Agent Alignment & Cognitive Quality",
      metric: "Workspace Productivity Quotient",
      metricValue: "94.2/100",
      agenda: "Incentivize top performing marketing agents with high tokens quota.",
      sentiment: "Empathetic Aligning",
      recentOpinion: "Providing continuous feedback loops within the digital company modules keeps agent stress levels green!"
    }
  ]);
  const [boardMeetingLog, setBoardMeetingLog] = useState<string[]>([
    "[SYSTEM INITIALIZATION] Sophia AI CEO called virtual Executive session on the board agenda.",
    "[CEO] Vance AI: Welcome partners. Our revenue has crossed 84M. Let's align on next milestones.",
    "[CFO] Marcus AI: FCF levels are healthy. Let's reduce marketing friction and deploy v70 Video Engine.",
    "[CMO] Aria AI: Agreed! Short video ads are converting organic workflows at 4.8%. Let's automate the Factory outputs!"
  ]);
  const [userMeetingQuery, setUserMeetingQuery] = useState("");
  const [isBoardBrainstorming, setIsBoardBrainstorming] = useState(false);

  const handleQueryExecutiveBoard = () => {
    if (!userMeetingQuery.trim()) return;
    setIsBoardBrainstorming(true);
    setBoardMeetingLog(prev => [...prev, `[USER COMMAND] ${userMeetingQuery.trim()}`]);
    const input = userMeetingQuery.trim().toLowerCase();
    setUserMeetingQuery("");

    setTimeout(() => {
      let responses: string[] = [];
      if (input.includes("revenue") || input.includes("profit") || input.includes("paisa") || input.includes("budget")) {
        responses = [
          `[CFO] Marcus AI: Allocating 35% more budget into direct high-conversion channels. FCF risk parameters remain minimal.`,
          `[CEO] Sophia AI: Agreed. Operational budget constraints are approved. Let's scale local India marketing channels.`
        ];
      } else if (input.includes("video") || input.includes("marketing") || input.includes("post") || input.includes("ad")) {
        responses = [
          `[CMO] Aria AI: Launching AI Video campaigns immediately. We will utilize Voice Assistant Ultra for native dual language scripts.`,
          `[HR] Elena AI: Scaling training sets for creative agents to match sudden rise in demand.`
        ];
      } else if (input.includes("tech") || input.includes("code") || input.includes("security") || input.includes("error")) {
        responses = [
          `[CTO] Victor AI: Applying updated Cloud Run sandbox rules. Standardizing AES-256 local database encryption.`,
          `[CFO] Marcus AI: Ensure infrastructure cost per transaction remains under $0.002.`
        ];
      } else {
        responses = [
          `[CEO] Sophia AI: Splendid input. The OmniBrain core has mapped this requirement into active agent sprint tasks.`,
          `[CMO] Aria AI: I will draft social mock campaigns around this paradigm immediately.`
        ];
      }
      setBoardMeetingLog(prev => [...prev, ...responses]);
      setIsBoardBrainstorming(false);
      showToast("Executive board meeting insights summarized below.");
    }, 1500);
  };

  // ===================== (3) VISION STUDIO X =====================
  const [visionMode, setVisionMode] = useState<"photorealistic" | "logo" | "mockup" | "outpaint">("photorealistic");
  const [visionPrompt, setVisionPrompt] = useState("A hyper-realistic futuristic CEO glass desk inside high rise office overlooking Taj Mahal");
  const [objectReplacementText, setObjectReplacementText] = useState("Change orange background to cyber neon cyan glow");
  const [renderedVisionUrl, setRenderedVisionUrl] = useState<string | null>(null);
  const [isVisionWorking, setIsVisionWorking] = useState(false);

  const runVisionSynthesis = () => {
    setIsVisionWorking(true);
    setRenderedVisionUrl(null);
    showToast("Vision Studio X is rendering high fidelity matrices...");

    setTimeout(() => {
      const colors = {
        photorealistic: ["#3b82f6", "#6366f1"],
        logo: ["#f59e0b", "#e11d48"],
        mockup: ["#10b981", "#06b6d4"],
        outpaint: ["#8b5cf6", "#d946ef"]
      }[visionMode];

      const svgMarkup = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
          <rect width="100%" height="100%" fill="#02040b"/>
          <defs>
            <linearGradient id="vidG_x" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="${colors[0]}" stop-opacity="0.2"/>
              <stop offset="100%" stop-color="${colors[1]}" stop-opacity="0.8"/>
            </linearGradient>
          </defs>
          <rect width="470" height="470" x="15" y="15" rx="24" fill="url(#vidG_x)" stroke="#4f46e5" stroke-opacity="0.2" stroke-width="2"/>
          <circle cx="250" cy="220" r="70" fill="none" stroke="#22d3ee" stroke-width="3" stroke-dasharray="10 6"/>
          <text x="250" y="225" fill="#ffffff" font-family="sans-serif" font-weight="900" font-size="18" text-anchor="middle" letter-spacing="2">JSJVISION STUDIO X</text>
          <text x="250" y="255" fill="#22d3ee" font-family="monospace" font-size="11" font-weight="bold" text-anchor="middle">★ ${visionMode.toUpperCase()} RENDER ★</text>
          <text x="250" y="320" fill="#cbd5e1" font-family="sans-serif" font-size="12" font-weight="medium" text-anchor="middle" max-width="400">"${visionPrompt.substring(0, 48)}..."</text>
          <text x="250" y="350" fill="#64748b" font-family="monospace" font-size="10" text-anchor="middle">REFF: ${visionPrompt.length} CHARS PARSED</text>
          <text x="250" y="420" fill="#a5b4fc" font-family="sans-serif" font-weight="bold" font-size="10" text-anchor="middle">JSJ AI OPERATING CLUSTER v70.0</text>
        </svg>
      `;
      const base64Url = `data:image/svg+xml;utf8,${encodeURIComponent(svgMarkup)}`;
      setRenderedVisionUrl(base64Url);
      setIsVisionWorking(false);
      showToast("Synthesized customized graphic template inside active sandbox.");
    }, 1500);
  };

  // ===================== (4) VIDEO STUDIO =====================
  const [videoPrompt, setVideoPrompt] = useState("Explain how JSJ AI helps automatic companies make profit in 3 steps");
  const [videoFormat, setVideoFormat] = useState<"ShortReel" | "YouTubeVideo">("ShortReel");
  const [voiceActor, setVoiceActor] = useState("Sophia Deep Voice English");
  const [isVideoGenerating, setIsVideoGenerating] = useState(false);
  const [videoGeneratedOutput, setVideoGeneratedOutput] = useState<{
    script: string[];
    voices: string;
    scenesCount: number;
    fileUrl: string;
  } | null>(null);

  const handleSynthesizeVideo = () => {
    setIsVideoGenerating(true);
    setVideoGeneratedOutput(null);
    showToast("Parsing prompt, constructing video timeline script...");

    setTimeout(() => {
      setVideoGeneratedOutput({
        script: [
          "[Scene 1 - Opening Hook]: Ultra zoom of digital board executives glowing high contract blue lights. Sophia Vance voice states: 'Build an autonomous global company in under 5 minutes.'",
          "[Scene 2 - Core Action]: High speed view of JSJ Web factory generating code files, APIs, database tables on Cloud Run environment automatically.",
          "[Scene 3 - Conclusion]: Beautiful sliding growth chart detailing live revenue stats incrementing instantly. Tagline displays: 'JSJ AI v70 - Single app, infinite scale.'"
        ],
        voices: voiceActor,
        scenesCount: 3,
        fileUrl: "https://reviewjsj.com/demovideo_v70.mp4"
      });
      setIsVideoGenerating(false);
      showToast("Video compilation pipeline completed successfully.");
    }, 2000);
  };

  // ===================== (5) VOICE ASSISTANT ULTRA =====================
  const [isWakeWordActive, setIsWakeWordActive] = useState(true);
  const [voiceVoiceLang, setVoiceVoiceLang] = useState<"English" | "Hindi" | "Hinglish">("Hinglish");
  const [isRecordingRealtime, setIsRecordingRealtime] = useState(false);
  const [emotionDetected, setEmotionDetected] = useState("Calm & Confidential");
  const [voiceLogs, setVoiceLogs] = useState([
    { phrase: "Hey JSJ, how is our CFO budget looking today?", response: "Suno guest! Hamare CFO Marcus Vance ne standard Cloud Run host costs par 14% savings detect kari hai. Balance sheet complete green hai!" }
  ]);
  const [userManualVoiceText, setUserManualVoiceText] = useState("");

  const handleVoiceInteraction = () => {
    if (!userManualVoiceText.trim()) return;
    const query = userManualVoiceText.trim();
    setUserManualVoiceText("");

    let reply = "";
    const lower = query.toLowerCase();
    if (lower.includes("kaise") || lower.includes("company") || lower.includes("about") || lower.includes("v70")) {
      reply = "Aapka swagat hai. JSJ AI v70 ek absolute global business engine hai jo automatic mode par Sales, Development aur Marketing maintain karta hai. Ask CEO Vance for details!";
    } else if (lower.includes("crore") || lower.includes("revenue") || lower.includes("paisa") || lower.includes("profit")) {
      reply = `Hamara live global revenue abhi high velocity mode me chal raha hai. Total value is: ${netRevenue.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })}!`;
    } else {
      reply = "Shandar sawaal! Main isko Executive board meeting log me map kar deti hu taaki correct actions trigger ho sake.";
    }

    setVoiceLogs(p => [{ phrase: query, response: reply }, ...p]);
    setEmotionDetected(["Highly Motivated", "Confident Professional", "Excited Creator"][Math.floor(Math.random() * 3)]);
    showToast("Voice command synthetically compiled.");
  };

  // ===================== (6) WEBSITE & APP FACTORY =====================
  const [factoryInput, setFactoryInput] = useState("Build an Ecommerce Website with Razorpay checkout and admin portal");
  const [isFactoryWorking, setIsFactoryWorking] = useState(false);
  const [factoryPipeline, setFactoryPipeline] = useState([
    { name: "UI Components layout design styling in tailwind", status: "PENDING" },
    { name: "Backend proxy API routes schema definition", status: "PENDING" },
    { name: "Database PostgreSQL schema tables setup via drizzle", status: "PENDING" },
    { name: "Admin analytics console with customer list tables", status: "PENDING" },
    { name: "Cloud Run scalable container deployment parameters", status: "PENDING" }
  ]);
  const [generatedFactoryCode, setGeneratedFactoryCode] = useState<string | null>(null);

  const startFactoryGeneration = () => {
    setIsFactoryWorking(true);
    setGeneratedFactoryCode(null);
    setFactoryPipeline(factoryPipeline.map(p => ({ ...p, status: "RUNNING" })));

    let i = 0;
    const interval = setInterval(() => {
      if (i < factoryPipeline.length) {
        setFactoryPipeline(prev => {
          const updated = [...prev];
          updated[i].status = "✓ COMPLETED";
          return updated;
        });
        i++;
      } else {
        clearInterval(interval);
        setGeneratedFactoryCode(`// Automatically synthesized by JSJ AI v70 App Factory
import React, { useState } from 'react';
import { ShoppingCart, CreditCard, ShieldCheck } from 'lucide-react';

export default function EcommerceAppProject() {
  const [cart, setCart] = useState([]);
  const products = [
    { id: 1, name: "JSJ AI Holographic Badge", price: "$29" },
    { id: 2, name: "OmniBrain Cloud Node Subscription", price: "$149" }
  ];

  return (
    <div className="p-6 bg-slate-950 border border-slate-900 rounded-3xl space-y-4">
      <div className="flex justify-between border-b border-slate-900 pb-3">
        <h4 className="text-sm font-black text-cyan-400">⚡ JSJ AI FACTORY : ELECTRON WORKSPACE</h4>
        <span className="text-[10px] bg-emerald-550/10 text-emerald-400 px-2 rounded-full">DEPLOYED ON CLOUD RUN</span>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        {products.map(p => (
          <div key={p.id} className="p-3 bg-slate-900/40 rounded-xl border border-slate-850">
            <span className="font-bold text-white text-xs block">{p.name}</span>
            <div className="flex justify-between items-center mt-2">
              <span className="text-teal-400 font-mono text-xs">{p.price}</span>
              <button className="px-2 py-1 bg-cyan-500 rounded text-[9px] font-black text-black uppercase">BUY Now</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}`);
        setIsFactoryWorking(false);
        showToast("Full-stack app code asset package created inside sandbox directory.");
      }
    }, 1000);
  };

  // ===================== (7) DIGITAL COMPANY MODE =====================
  const [targetEmployeesCount, setTargetEmployeesCount] = useState(12);
  const [marketingBudgetUSD, setMarketingBudgetUSD] = useState(15000);
  const [digitalCompanyLogs, setDigitalCompanyLogs] = useState([
    { stamp: "03:10 AM", text: "Sales Agent: Triggered automated cold pitch email flow to 420 prospective corporate clients." },
    { stamp: "03:12 AM", text: "Marketing Agent: Deployed targeted YouTube Shorts banners suite using generated presets." },
    { stamp: "03:15 AM", text: "Support Agent: Resolved 18 incoming tickets; global customer sentiment is at 98.4%." }
  ]);

  const handleHireNewAgent = () => {
    setTargetEmployeesCount(p => p + 1);
    const names = ["Aravind", "Simran", "Tanya", "Kabir", "Meera"];
    const roles = ["Sales Executive", "Content Creator", "System Optimizer", "Database Administrator"];
    const chosenName = names[Math.floor(Math.random() * names.length)];
    const chosenRole = roles[Math.floor(Math.random() * roles.length)];
    
    setDigitalCompanyLogs(p => [
      { stamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), text: `HR Agent: Successfully boarded virtual employee ${chosenName} as ${chosenRole}.` },
      ...p
    ]);
    showToast(`Hired ${chosenName} as junior AI specialist.`);
  };

  // ===================== (9) SECURITY COMMAND CENTER =====================
  const [adminRolePerms, setAdminRolePerms] = useState({
    externalApiAccess: true,
    fileDeletionMuted: true,
    directV70Deployment: false
  });
  const [auditLogsList, setAuditLogsList] = useState<AuditLogEntry[]>([
    { id: "log-1", timestamp: "03:12:44", service: "AppFactory", severity: "LOW", action: "Write code to sandbox", status: "ALLOWED" },
    { id: "log-2", timestamp: "03:14:12", service: "SecurityGate", severity: "MODERATE", action: "Decryption on client key storage", status: "ENCRYPTED" },
    { id: "log-3", timestamp: "03:15:30", service: "Marketplace", severity: "HIGH", action: "Direct payout to unauthorized proxy", status: "BLOCKED" }
  ]);

  // ===================== (10) MARKETPLACE 2.0 =====================
  const [marketAssets, setMarketAssets] = useState<MarketplaceAsset[]>([
    { id: "mkt-1", title: "Automated FMCG Lead Closer Agent", type: "Agent", price: "$49", downloads: 1420, votes: 124, tags: ["Sales", "B2B"], author: "Sophia Vance AI", verified: true },
    { id: "mkt-2", title: "Hyper-realistic Cyberpunk Prompt Generator", type: "Prompt", price: "Free", downloads: 8342, votes: 560, tags: ["StudioX", "Midjourney"], author: "Aria Sterling AI", verified: true },
    { id: "mkt-3", title: "Dual-language Hindi script builder for Explainer Videos", type: "Workflow", price: "$19", downloads: 412, votes: 98, tags: ["VideoStudio", "Hinglish"], author: "Elena Hart AI", verified: true },
    { id: "mkt-4", title: "Next-gen Apple Glassmorphic CSS Theme Template", type: "Theme", price: "$29", downloads: 1210, votes: 215, tags: ["Tailwind", "Responsive"], author: "Victor Byte AI", verified: true }
  ]);
  const [assetSearchVal, setAssetSearchVal] = useState("");
  const [newAssetTitle, setNewAssetTitle] = useState("");
  const [newAssetPrice, setNewAssetPrice] = useState("$19");
  const [newAssetType, setNewAssetType] = useState<MarketplaceAsset["type"]>("Agent");

  const handlePostAssetToMarket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAssetTitle.trim()) return;
    const fresh: MarketplaceAsset = {
      id: `mkt-${Date.now()}`,
      title: newAssetTitle.trim(),
      type: newAssetType,
      price: newAssetPrice,
      downloads: 0,
      votes: 1,
      tags: ["UserContributed", "v70Verified"],
      author: profile.name || "Guest Creator",
      verified: true
    };
    setMarketAssets([fresh, ...marketAssets]);
    setNewAssetTitle("");
    showToast("Product successfully listed in Global Marketplace database.");
  };

  return (
    <div id="v70-engine-core" className="w-full text-slate-150 rounded-3xl p-1 md:p-2 flex flex-col space-y-6">
      
      {/* TOAST PANEL */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#00e5ff] text-slate-950 font-black font-sans text-[10px] tracking-wide uppercase px-5 py-3 rounded-2xl shadow-2xl border border-cyan-400 flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 animate-spin text-slate-950" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* TOP DECORATIVE INTEGRATED GLASS BOARD */}
      <div className="p-6 bg-slate-950/80 border border-slate-900 rounded-3xl relative overflow-hidden backdrop-blur-md flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        
        {/* Subtitle brand mark */}
        <div className="absolute top-0 right-0 w-64 h-32 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="space-y-1.5 z-10 text-left">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] bg-indigo-505/15 text-indigo-400 font-mono px-2 py-0.5 rounded-full border border-indigo-500/20 font-black">
              FLAGSHIP RELEASE
            </span>
            <span className="text-xs text-yellow-450 font-bold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
              Hey JSJ Ecosystem v70.0
            </span>
          </div>

          <h2 className="text-xl md:text-2xl font-black text-white uppercase tracking-wider font-sans">
            JSJ AI v70 — Global Autonomous Intelligence Ecosystem
          </h2>
          <p className="text-xs text-slate-400 font-sans leading-relaxed max-w-2xl">
            "Your Autonomous Digital Company in a Single App" • Harnessing the OmniBrain cognitive cluster to coordinate virtual board executives, full-stack website factories, interactive voice agents, and real-time ledger intelligence.
          </p>
        </div>

        {/* Global valuation dynamic clock */}
        <div className="p-4 bg-slate-950/90 border border-slate-900 rounded-2xl min-w-[200px] text-left shrink-0 z-10">
          <span className="text-[9px] font-black tracking-widest text-slate-500 uppercase block">LIVE ESTIMATED VALUATION</span>
          <span className="text-lg font-mono font-black text-emerald-400 tracking-tight block mt-0.5 animate-pulse">
            ${(netRevenue * 3.8).toLocaleString('en-US', { maximumFractionDigits: 2 })}
          </span>
          <div className="flex items-center gap-1.5 mt-2 pt-2 border-t border-slate-900">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-[9px] font-mono text-slate-450">Active in Delaware Sandbox</span>
          </div>
        </div>

      </div>

      {/* CORE NAVIGATION BAR */}
      <div className="flex flex-wrap items-center gap-1.5 bg-slate-950/70 p-1.5 border border-slate-905 rounded-2xl overflow-x-auto">
        {[
          { key: "omnibrain", label: "🧠 OmniBrain Core", desc: "Central Brain & Graph" },
          { key: "executive", label: "👥 AI Executive Board", desc: "Strategy Executive Board" },
          { key: "visionX", label: "🎨 JSJVision Studio X", desc: "Generative Art Canvas" },
          { key: "videoStudio", label: "🎬 AI Video Studio", desc: "Video Pipeline & Scripts" },
          { key: "voiceAssoc", label: "🎙️ Voice Assistant Ultra", desc: "Interactive Hindi + English" },
          { key: "factory", label: "🏢 Website & App Factory", desc: "One-Click App Builders" },
          { key: "company", label: "💼 Digital Company Mode", desc: "Virtual Employee Matrix" },
          { key: "revenue", label: "📈 Revenue Intelligence", desc: "Financial Metrics & KPIs" },
          { key: "security", label: "🛡️ Security Center", desc: "Audit Keys & Permission" },
          { key: "marketplace", label: "🛒 Marketplace 2.0", desc: "Buy Workflows & Prompts" }
        ].map((btn) => {
          const isActive = activeTab === btn.key;
          return (
            <button
              key={btn.key}
              type="button"
              onClick={() => {
                setActiveTab(btn.key as any);
                showToast(`Switched view dashboard to: ${btn.key.toUpperCase()}`);
              }}
              className={`px-3 py-2 rounded-xl text-left transition duration-200 cursor-pointer shrink-0 ${
                isActive 
                  ? 'bg-gradient-to-r from-cyan-550 to-indigo-600 text-slate-950 font-black shadow-lg shadow-indigo-500/10'
                  : 'bg-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
              }`}
            >
              <span className="text-[10px] md:text-xs font-black block">{btn.label}</span>
              <span className={`text-[8px] block opacity-80 ${isActive ? 'text-slate-800' : 'text-slate-500'}`}>{btn.desc}</span>
            </button>
          );
        })}
      </div>

      {/* RENDERED ACTIVE TAB DISPLAY LAYOUT */}
      <div className="bg-slate-950/40 border border-slate-900 rounded-3xl p-5 md:p-6 w-full min-h-[500px]">
        
        {/* ===================== (1) OMNIBRAIN CORE TAB ===================== */}
        {activeTab === "omnibrain" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            {/* Split layout */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
              
              {/* Cognitive graph map simulator (7/12) */}
              <div className="xl:col-span-7 bg-slate-950 border border-slate-900 rounded-2xl p-5 flex flex-col justify-between min-h-[380px]">
                
                <div>
                  <h4 className="text-sm font-black text-white uppercase tracking-wider">🧠 Cognitive Synaptic Vector Graph</h4>
                  <p className="text-[10px] text-slate-500 font-sans mt-0.5">Visual representation of real-time multi-agent context alignment pipeline</p>
                </div>

                {/* Animated Interactive Brain Graph Canvas Visual */}
                <div className="my-6 relative border border-slate-900/60 rounded-2xl bg-slate-955 p-6 h-56 flex items-center justify-center overflow-hidden">
                  
                  {/* Subtle background radial glow */}
                  <div className={`absolute w-36 h-36 bg-gradient-to-r from-cyan-500 to-indigo-600 rounded-full blur-3xl opacity-20 pointer-events-none transition-transform duration-1000 ${
                    brainPulseSpeed === 'hyper' ? 'scale-125 duration-300' : 'scale-100'
                  }`} />

                  {/* Flow chart layout blocks */}
                  <div className="z-10 w-full flex flex-row items-center justify-between px-4 max-w-md">
                    
                    {/* User Trigger */}
                    <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-xl text-center space-y-1 w-20 shadow">
                      <User className="w-5 h-5 mx-auto text-cyan-400" />
                      <span className="text-[8px] font-mono text-slate-350 block font-bold">USER INPUT</span>
                    </div>

                    <div className="text-cyan-500 animate-pulse font-bold text-xs">➔</div>

                    {/* OmniBrain Master central hub */}
                    <div className="relative p-4 bg-gradient-to-r from-cyan-950 to-indigo-950 border border-cyan-500 rounded-2xl text-center space-y-1.5 w-32 shadow-xl">
                      <div className="absolute -top-2 -right-2 bg-indigo-500 animate-pulse rounded px-1.5 text-[7px] font-bold text-slate-950 font-mono">CORE</div>
                      <Cpu className="w-7 h-7 mx-auto text-indigo-400 animate-spin-slow" />
                      <span className="text-[9px] font-black text-white block uppercase tracking-wider">OmniBrain</span>
                      <span className="text-[8px] text-teal-400 font-mono block">Context Live</span>
                    </div>

                    <div className="text-cyan-500 animate-pulse font-bold text-xs">➔</div>

                    {/* Virtual Agents Workspace */}
                    <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-xl text-center space-y-1 w-20 shadow">
                      <Bot className="w-5 h-5 mx-auto text-violet-400" />
                      <span className="text-[8px] font-mono text-slate-350 block font-bold">VIRT AGENTS</span>
                    </div>

                    <div className="text-indigo-500 animate-pulse font-bold text-xs">➔</div>

                    {/* Results Ledgers */}
                    <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-xl text-center space-y-1 w-20 shadow">
                      <Target className="w-5 h-5 mx-auto text-emerald-400" />
                      <span className="text-[8px] font-mono text-slate-350 block font-bold">RESULTS</span>
                    </div>

                  </div>

                  {/* Pulsing state buttons */}
                  <div className="absolute bottom-3 flex gap-2">
                    {["slow", "normal", "hyper"].map(spd => (
                      <button
                        key={spd}
                        type="button"
                        onClick={() => {
                          setBrainPulseSpeed(spd as any);
                          showToast(`OmniBrain core mapping speed switched to: ${spd.toUpperCase()}`);
                        }}
                        className={`px-2.5 py-1 rounded text-[8px] font-black uppercase font-mono border ${
                          brainPulseSpeed === spd 
                            ? 'bg-cyan-500 border-cyan-400 text-slate-950' 
                            : 'bg-slate-950 border-slate-850 text-slate-500'
                        }`}
                      >
                        {spd} pulse
                      </button>
                    ))}
                  </div>

                </div>

                {/* OmniBrain specs summary footer */}
                <div className="grid grid-cols-3 gap-3 border-t border-slate-900 pt-3 text-center">
                  <div>
                    <span className="text-[8.5px] font-mono text-slate-550 block">SELF OPTIMIZATION</span>
                    <span className="text-xs font-mono font-black text-white block mt-0.5">98.66% index</span>
                  </div>
                  <div>
                    <span className="text-[8.5px] font-mono text-slate-550 block">CROSS BUSINESS SYNC</span>
                    <span className="text-xs font-mono font-black text-cyan-400 block mt-0.5">ACTIVE SECURE</span>
                  </div>
                  <div>
                    <span className="text-[8.5px] font-mono text-slate-550 block">KNOWLEDGE CONNECTORS</span>
                    <span className="text-xs font-mono font-black text-violet-400 block mt-0.5">850 nodes</span>
                  </div>
                </div>

              </div>

              {/* Memory ledger controls (5/12) */}
              <div className="xl:col-span-5 bg-slate-950 border border-slate-900 rounded-2xl p-5 flex flex-col justify-between">
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-black text-white uppercase tracking-wider">🗂️ Long-Term Memory Ledger</h4>
                    <p className="text-[10px] text-slate-500 font-sans mt-0.5">Persisted context variables synchronized across multi-project deployments.</p>
                  </div>

                  {/* Mem list scrolled */}
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {brainMemories.map((mem) => (
                      <div key={mem.id} className="p-3 bg-slate-955 border border-slate-900/60 rounded-xl relative flex justify-between gap-3 text-left">
                        <div className="space-y-1">
                          <span className="text-[7.5px] font-mono font-black uppercase tracking-wider bg-cyan-950 border border-cyan-800 text-cyan-300 px-1 py-0.5 rounded">
                            {mem.type}
                          </span>
                          <p className="text-[10px] text-slate-300 font-sans leading-relaxed">
                            {mem.text}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setBrainMemories(brainMemories.filter(m => m.id !== mem.id));
                            showToast("Context state purged from long-term blocks.");
                          }}
                          className="p-1 hover:bg-slate-900 rounded text-slate-600 hover:text-rose-450 transition self-center"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Add memory state control inputs */}
                <div className="pt-4 border-t border-slate-900 space-y-2 mt-4 text-left">
                  <span className="text-[9px] font-black uppercase text-slate-400">Introduce new core business parameter:</span>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. Target brand font must represent corporate elegance..."
                      value={newMemoryText}
                      onChange={(e) => setNewMemoryText(e.target.value)}
                      className="flex-grow bg-slate-955 border border-slate-900 rounded-xl px-3 py-2 text-[10.5px] text-white placeholder-slate-650 focus:outline-none focus:border-indigo-500 transition"
                    />
                    <button
                      type="button"
                      onClick={handleAddBrainMemory}
                      className="px-3 bg-indigo-650 hover:bg-indigo-550 rounded-xl text-white font-black text-[10px] uppercase transition cursor-pointer"
                    >
                      Sync
                    </button>
                  </div>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* ===================== (2) AI EXECUTIVE BOARD TAB ===================== */}
        {activeTab === "executive" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            {/* Top specs details banner */}
            <div className="p-4 bg-slate-955 border border-slate-900 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-black text-white">💼 Collective Multi-Agent Executive Board</h4>
                <p className="text-[10px] text-slate-550 font-sans">Simultaneous virtual executives managing company targets, cost auditing, legal mandates and CMO pipelines.</p>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setBoardMeetingLog([
                      "[SYSTEM EMERGENCY RE-CALIBRATION] SOP levels standardized. Board executives synchronized operational budget structures.",
                      ...boardMeetingLog
                    ]);
                    showToast("Board parameters synchronized.");
                  }}
                  className="px-3.5 py-1.5 bg-slate-950 border border-slate-900 hover:text-white rounded-xl text-[10px] font-black uppercase transition font-mono"
                >
                  Sync Board State
                </button>
              </div>
            </div>

            {/* Board members grid row */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
              {executiveMembers.map((member) => (
                <div key={member.id} className="p-4 bg-slate-950 border border-slate-901 rounded-2xl flex flex-col justify-between space-y-3 relative hover:border-cyan-500/30 transition-all group">
                  <div className="absolute top-2.5 right-2.5 font-mono text-[7px] font-black tracking-widest px-1.5 py-0.5 rounded bg-zinc-950 border border-slate-850 text-slate-450 uppercase uppercase">
                    {member.role}
                  </div>

                  <div className="space-y-2">
                    <span className="text-2xl block">{member.avatar}</span>
                    <div>
                      <span className="text-[11px] font-black text-white block truncate">{member.name}</span>
                      <span className="text-[8px] font-mono font-bold text-cyan-400 block mt-0.5">{member.focus}</span>
                    </div>
                  </div>

                  <div className="p-2 bg-slate-955 rounded-xl border border-slate-900/50 space-y-1">
                    <span className="text-[7.5px] font-mono text-slate-550 block uppercase">{member.metric}</span>
                    <span className="text-[11px] font-mono font-black text-teal-400 block">{member.metricValue}</span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[8px] font-black text-indigo-400 tracking-wider uppercase block">Current Agenda:</span>
                    <p className="text-[9px] text-slate-400 font-sans leading-relaxed line-clamp-2">
                      {member.agenda}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-900/60">
                    <span className="text-[8px] text-slate-500 uppercase block font-bold">Sentiment Index:</span>
                    <span className="text-[9px] text-emerald-400 font-mono font-bold block">{member.sentiment}</span>
                  </div>

                  {/* Desktop hover full feedback tooltip */}
                  <div className="absolute inset-0 bg-slate-950 p-4 border border-indigo-500/30 rounded-2xl opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition duration-300 pointer-events-none flex flex-col justify-between text-left">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center pb-1.5 border-b border-slate-900">
                        <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest">Active Opinion : {member.role}</span>
                        <span className="text-base">{member.avatar}</span>
                      </div>
                      <p className="text-[10px] text-slate-300 font-sans italic leading-relaxed">
                        "{member.recentOpinion}"
                      </p>
                    </div>

                    <div className="text-[8.5px] font-mono text-cyan-400 block font-bold">
                      FOCUS: {member.focus.toUpperCase()}
                    </div>
                  </div>

                </div>
              ))}
            </div>

            {/* Board active live debate panel */}
            <div className="bg-slate-950 border border-slate-900 rounded-3xl p-5 space-y-4">
              <div>
                <h4 className="text-xs font-black uppercase text-cyan-400">🗄️ Boardroom Ledger : Debate Logs</h4>
                <p className="text-[10px] text-slate-550 font-sans">Submit prompt questions / proposals directly to board members logic loops.</p>
              </div>

              {/* Chat timeline log */}
              <div className="bg-slate-955 border border-slate-900/60 rounded-2xl p-4 h-48 overflow-y-auto space-y-3 font-mono text-[9px] text-left">
                {boardMeetingLog.map((line, idx) => {
                  let colorClass = "text-slate-300";
                  if (line.includes("[SYSTEM")) colorClass = "text-yellow-450 font-bold";
                  else if (line.includes("[USER")) colorClass = "text-cyan-400 font-black";
                  else if (line.includes("[CEO]")) colorClass = "text-pink-400 font-black";
                  else if (line.includes("[CFO]")) colorClass = "text-teal-400 font-black";
                  else if (line.includes("[CMO]")) colorClass = "text-amber-400 font-black";
                  else if (line.includes("[CTO]")) colorClass = "text-indigo-400 font-black";
                  
                  return (
                    <div key={idx} className={`p-2 bg-slate-950/60 rounded-xl border border-slate-900/40 relative font-sans leading-relaxed ${colorClass}`}>
                      {line}
                    </div>
                  );
                })}
              </div>

              {/* Interaction trigger manual query */}
              <div className="flex gap-2.5">
                <input
                  type="text"
                  placeholder="Ask executive board: 'Should we scale budget?' or 'Draft viral campaign details'..."
                  value={userMeetingQuery}
                  onChange={(e) => setUserMeetingQuery(e.target.value)}
                  className="flex-grow bg-slate-955 border border-slate-900 rounded-2xl px-4 py-3 text-xs text-white placeholder-slate-650 focus:outline-none focus:border-indigo-500 transition-all"
                  onKeyDown={(e) => { if (e.key === 'Enter') handleQueryExecutiveBoard(); }}
                />
                
                <button
                  type="button"
                  onClick={handleQueryExecutiveBoard}
                  disabled={isBoardBrainstorming}
                  className="px-5 bg-gradient-to-r from-cyan-400 to-indigo-600 hover:scale-[1.01] text-slate-950 font-black text-xs rounded-2xl max-h-12 flex items-center gap-1.5 uppercase transition active:scale-95 cursor-pointer disabled:opacity-40"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Target</span>
                </button>
              </div>

            </div>

          </div>
        )}

        {/* ===================== (3) JSJVISION STUDIO X TAB ===================== */}
        {activeTab === "visionX" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
              
              {/* Studio controllers left (5/12) */}
              <div className="xl:col-span-5 bg-slate-950 border border-slate-901 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-black text-white uppercase tracking-wider">🎨 JSJVision Studio X Canvas Control</h4>
                    <p className="text-[10px] text-slate-550 font-sans mt-0.5 font-bold">AUTO CLASSIFICATION AND PIXEL OUTPAINT SCHEMES</p>
                  </div>

                  {/* Modes selectors */}
                  <div className="grid grid-cols-2 gap-2 bg-slate-955 p-1 rounded-xl border border-slate-900">
                    {[
                      { uid: "photorealistic", l: "Realistic Photo" },
                      { uid: "logo", l: "Brand Logo" },
                      { uid: "mockup", l: "Mockups" },
                      { uid: "outpaint", l: "Outpaint Canvas" }
                    ].map(mod => (
                      <button
                        key={mod.uid}
                        type="button"
                        onClick={() => {
                          setVisionMode(mod.uid as any);
                          showToast(`Vision category locked: ${mod.l.toUpperCase()}`);
                        }}
                        className={`py-1.5 rounded-lg text-[9px] font-black uppercase transition-all ${
                          visionMode === mod.uid 
                            ? 'bg-indigo-650 text-white shadow-md' 
                            : 'text-slate-500 hover:text-slate-300'
                        }`}
                      >
                        {mod.l}
                      </button>
                    ))}
                  </div>

                  {/* Input description prompter */}
                  <div className="space-y-1.5">
                    <span className="text-[9.5px] font-black text-slate-400 uppercase tracking-widest block">Art Prompt:</span>
                    <textarea
                      rows={3}
                      value={visionPrompt}
                      onChange={(e) => setVisionPrompt(e.target.value)}
                      className="w-full bg-slate-955 border border-slate-900 rounded-xl px-3 py-2.5 text-xs text-white placeholder-slate-650 focus:outline-none focus:border-indigo-500 resize-none font-sans"
                    />
                  </div>

                  {/* Advanced inpainting controls */}
                  <div className="space-y-1.5">
                    <span className="text-[9.5px] font-black text-slate-400 uppercase tracking-widest block">Object Replacement & Inpaint (वैकल्पिक):</span>
                    <input
                      type="text"
                      value={objectReplacementText}
                      onChange={(e) => setObjectReplacementText(e.target.value)}
                      placeholder="e.g. Change clothing to golden armor / add modern car in bk"
                      className="w-full text-xs bg-slate-955 border border-slate-900 rounded-xl px-3.5 py-2.5 text-slate-200 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Synthesis trigger bot button */}
                <button
                  type="button"
                  onClick={runVisionSynthesis}
                  disabled={isVisionWorking}
                  className="w-full py-4.5 bg-[#00e5ff] hover:bg-cyan-400 text-slate-950 font-black text-xs uppercase rounded-xl flex items-center justify-center gap-2 tracking-widest transition cursor-pointer disabled:opacity-40"
                >
                  {isVisionWorking ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Synthesizing Pixel Layers...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-slate-950" />
                      <span>Generate Masterpiece Render</span>
                    </>
                  )}
                </button>

              </div>

              {/* Monitor right screen (7/12) */}
              <div className="xl:col-span-7 bg-slate-950 border border-slate-901 rounded-2xl p-5 flex flex-col justify-between min-h-[380px]">
                
                <div>
                  <h4 className="text-xs font-black uppercase text-indigo-400">📺 Live Render Frame Spectrometer</h4>
                  <p className="text-[9.5px] text-slate-550 font-sans mt-0.5">8K super resolution canvas viewport</p>
                </div>

                {/* Rendered frame container */}
                <div className="my-6 border border-slate-900/60 rounded-2xl bg-slate-[02040b] p-4 min-h-[240px] flex items-center justify-center relative">
                  
                  {isVisionWorking ? (
                    <div className="text-center space-y-3 animate-pulse">
                      <div className="p-3 bg-cyan-950/40 border border-cyan-800 rounded-full w-14 h-14 flex items-center justify-center mx-auto text-cyan-400 animate-spin">
                        <Sparkles className="w-6 h-6 animate-spin" />
                      </div>
                      <div>
                        <span className="text-[10px] font-black text-white block uppercase">V70 Vision engine active</span>
                        <span className="text-[8px] font-mono text-cyan-400 block mt-1">CALIBRATING DESIRED TEXTURES...</span>
                      </div>
                    </div>
                  ) : renderedVisionUrl ? (
                    <div className="relative max-w-sm mx-auto rounded-3xl overflow-hidden border border-slate-900 shadow-2xl">
                      <img src={renderedVisionUrl} alt="Vision Master output" className="object-cover w-72 h-72 rounded-2xl" />
                      <div className="absolute top-2 right-2 flex gap-1.5">
                        <button
                          onClick={() => {
                            const l = document.createElement("a");
                            l.href = renderedVisionUrl;
                            l.download = `jsj-visionX-${Date.now()}.png`;
                            document.body.appendChild(l);
                            l.click();
                            document.body.removeChild(l);
                          }}
                          className="bg-slate-950/80 p-2.5 rounded-lg border border-slate-800 text-white"
                          title="Save to history"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="absolute bottom-2 left-2 bg-black/90 border border-slate-800 font-mono text-[7px] text-cyan-400 rounded px-1.5 uppercase font-bold tracking-wider">
                        🔒 ALPHA MASK GENERATED
                      </div>
                    </div>
                  ) : (
                    <div className="text-center space-y-2 text-slate-550 p-6">
                      <Sparkles className="w-10 h-10 mx-auto text-slate-700 animate-float" />
                      <div>
                        <span className="text-[10px] font-black uppercase text-slate-550 block">Frame standby</span>
                        <span className="text-[8px] font-mono text-slate-700 block mt-0.5">Parameters filled. Click Generate render above to construct graphic canvas.</span>
                      </div>
                    </div>
                  )}

                </div>

                {/* Operations checklist metrics footer */}
                <div className="flex justify-between items-center text-[8.5px] font-mono text-slate-500 border-t border-slate-900 pt-3">
                  <span>FORMAT OPTION: ASPECT RATIO 1:1 SQUARE COMPACT</span>
                  <span>UPSCALER: ACTIVE (4X SHARP NOISE RATIO)</span>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* ===================== (4) AI VIDEO STUDIO TAB ===================== */}
        {activeTab === "videoStudio" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
              
              {/* Creator left panel (6/12) */}
              <div className="xl:col-span-6 bg-slate-950 border border-slate-900 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-black text-white uppercase tracking-wider">🎬 Video Synthesis Pipeline Generator</h4>
                    <p className="text-[10.5px] text-slate-550 font-sans mt-0.5">Translate conceptual prompts into automated voice-overs, timed timeline scenes, and script segments.</p>
                  </div>

                  {/* Format select options */}
                  <div className="space-y-1.5">
                    <span className="text-[9.5px] font-black text-slate-400 uppercase tracking-widest block font-sans">1. formats target platform:</span>
                    <div className="grid grid-cols-2 gap-2 bg-slate-955 p-1 rounded-xl border border-slate-900">
                      {[
                        { uid: "ShortReel", name: "Shorts & Reels vertical format (9:16)" },
                        { uid: "YouTubeVideo", name: "YouTube Explainer horizontal format (16:9)" }
                      ].map(fmt => (
                        <button
                          key={fmt.uid}
                          type="button"
                          onClick={() => {
                            setVideoFormat(fmt.uid as any);
                            showToast(`Video formatting configured: ${fmt.uid}`);
                          }}
                          className={`py-2 rounded-lg text-[9.5px] font-black uppercase transition-all ${
                            videoFormat === fmt.uid 
                              ? 'bg-gradient-to-r from-red-650 to-orange-500 text-white font-bold' 
                              : 'text-slate-500 hover:text-slate-350'
                          }`}
                        >
                          {fmt.uid}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Input visual concept prompter */}
                  <div className="space-y-1.5">
                    <span className="text-[9.5px] font-black text-slate-400 uppercase tracking-widest block font-sans">2. write video script concept (विवरण):</span>
                    <textarea
                      rows={3}
                      value={videoPrompt}
                      onChange={(e) => setVideoPrompt(e.target.value)}
                      placeholder="e.g. Dehaati style me crypto trading explain karo step by step..."
                      className="w-full bg-slate-955 border border-slate-900 rounded-xl px-3 py-2.5 text-xs text-white placeholder-slate-650 focus:outline-none focus:border-indigo-500 resize-none"
                    />
                  </div>

                  {/* Voice actor selecting */}
                  <div className="space-y-1.5">
                    <span className="text-[9.5px] font-black text-slate-400 uppercase tracking-widest block font-sans font-black">3. select AI human voice profile actor:</span>
                    <select
                      value={voiceActor}
                      onChange={(e) => setVoiceActor(e.target.value)}
                      className="w-full bg-slate-955 border border-slate-900 rounded-xl px-3 py-2.5 text-[10.5px] text-white outline-none focus:border-indigo-500"
                    >
                      <option value="Sophia Deep Voice English">👩Sophia Vance AI (Deep Professional English)</option>
                      <option value="Kabir Shandaar Voice Hinglish">👨Kabir AI (Energetic Hinglish Explainer Voice)</option>
                      <option value="Aria Velvet Voice Hindi">👩Aria Sterling AI (Soft Velvet Indian Voice)</option>
                    </select>
                  </div>
                </div>

                {/* Compile click button */}
                <button
                  type="button"
                  onClick={handleSynthesizeVideo}
                  disabled={isVideoGenerating}
                  className="w-full py-4 bg-gradient-to-r from-red-500 via-pink-600 to-indigo-650 hover:scale-[1.01] text-white font-black text-xs uppercase rounded-xl tracking-wider transition-all disabled:opacity-40 cursor-pointer"
                >
                  {isVideoGenerating ? (
                    <span className="flex items-center justify-center gap-1.5">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Synthesizing Voice-over and Script Scenes...</span>
                    </span>
                  ) : (
                    <span>🎬 Synthesize Full Video Project</span>
                  )}
                </button>

              </div>

              {/* Outputs timeline right side (6/12) */}
              <div className="xl:col-span-6 bg-slate-950 border border-slate-900 rounded-2xl p-5 flex flex-col justify-between min-h-[380px]">
                
                <div>
                  <h4 className="text-xs font-black uppercase text-cyan-400">📽️ Generated Script and Scene Layers Timelines</h4>
                  <p className="text-[10px] text-slate-550 font-sans mt-0.5">Sequential blocks constructed by OmniBrain pipeline</p>
                </div>

                {/* Timeline content frame */}
                <div className="my-4 border border-slate-900/60 rounded-xl bg-slate-[02040b] p-4 min-h-[220px] flex flex-col justify-center gap-3">
                  {videoGeneratedOutput ? (
                    <div className="space-y-3">
                      
                      {/* Script item loop */}
                      <div className="space-y-2">
                        {videoGeneratedOutput.script.map((scene, idx) => (
                          <div key={idx} className="p-3 bg-slate-955 rounded-xl border border-slate-900 text-left font-sans text-xs flex gap-3">
                            <span className="font-mono font-black text-rose-450 self-start shrink-0">SCENE #{idx + 1}</span>
                            <span className="text-slate-300 leading-relaxed">{scene}</span>
                          </div>
                        ))}
                      </div>

                      {/* Video player simulated block and links */}
                      <div className="p-3.5 bg-slate-955 rounded-xl border border-slate-900 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-2">
                        <div className="space-y-0.5 text-left">
                          <span className="text-[9.5px] font-mono text-emerald-400 font-extrabold uppercase block">VOICE PROFILE: {videoGeneratedOutput.voices.toUpperCase()}</span>
                          <span className="text-[10px] text-slate-400 block font-sans">Ready to export to dashboard media catalog</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            alert("Streaming synthesis mock player launched inside desktop viewport.");
                          }}
                          className="px-3 py-1.5 bg-cyan-500 rounded-lg text-black font-black text-[9.5px] uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Play className="w-3 h-3 text-black fill-current" />
                          <span>Stream Player</span>
                        </button>
                      </div>

                    </div>
                  ) : (
                    <div className="text-center space-y-2 text-slate-600">
                      <Video className="w-8 h-8 mx-auto text-slate-750 animate-pulse" />
                      <div>
                        <span className="text-[10px] font-black uppercase text-slate-500 block">No Active Studio Render</span>
                        <span className="text-[8px] font-mono text-slate-700 block mt-0.5">Fill visual prompts and triggers. Tap compile to initialize timeline script block.</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="text-center font-mono text-[8px] text-slate-500 block">
                  COGNITIVE EXPORT PIPELINE: FORMAT RESOLUTION {videoFormat === "ShortReel" ? "1080x1920 (HD-PORTRAIT)" : "1920x1080 (HD-LANDSCAPE)"}
                </div>

              </div>

            </div>

          </div>
        )}

        {/* ===================== (5) VOICE ASSISTANT ULTRA TAB ===================== */}
        {activeTab === "voiceAssoc" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              
              {/* Controls left (5/12) */}
              <div className="lg:col-span-5 bg-slate-950 border border-slate-900 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-black text-white uppercase tracking-wider">🎙️ Voice Assistant Ultra Settings</h4>
                    <p className="text-[10px] text-slate-550 font-sans mt-0.5">Interactive dual language conversational assistant with emotional frequency analysis</p>
                  </div>

                  {/* Wake word toggle */}
                  <div className="p-3 bg-slate-955 rounded-xl border border-slate-900 flex justify-between items-center">
                    <div className="space-y-0.5 text-left">
                      <span className="text-[10.5px] font-black text-white block">Wake word: "Hey JSJ" (हे जेएसजे)</span>
                      <span className="text-[8px] text-slate-500 block font-mono">Activate continuous vocal trigger listening</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setIsWakeWordActive(!isWakeWordActive);
                        showToast(`Wake word auto trigger state set to: ${!isWakeWordActive}`);
                      }}
                      className={`px-3 py-1.5 rounded-lg border text-[9px] font-black uppercase ${
                        isWakeWordActive 
                          ? 'bg-cyan-500/10 border-cyan-550 text-cyan-400' 
                          : 'bg-slate-950 border-slate-900 text-slate-500'
                      }`}
                    >
                      {isWakeWordActive ? "Listening" : "Muted"}
                    </button>
                  </div>

                  {/* Language selectors */}
                  <div className="space-y-1.5">
                    <span className="text-[9.5px] font-black text-slate-400 uppercase tracking-widest block font-sans">Dual Converstional Language Accent:</span>
                    <div className="grid grid-cols-3 gap-2 bg-slate-955 p-1 rounded-xl border border-slate-900">
                      {(["English", "Hindi", "Hinglish"] as any).map(l => (
                        <button
                          key={l}
                          type="button"
                          onClick={() => {
                            setVoiceVoiceLang(l);
                            showToast(`Language locked: ${l.toUpperCase()}`);
                          }}
                          className={`py-1 rounded text-[10px] font-black uppercase ${
                            voiceVoiceLang === l 
                              ? 'bg-indigo-650 text-white font-bold shadow' 
                              : 'text-slate-500 hover:text-slate-350'
                          }`}
                        >
                          {l}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Emotion metrics detected */}
                  <div className="p-3.5 bg-slate-955 rounded-xl border border-slate-900 space-y-1">
                    <span className="text-[8.5px] font-mono text-slate-550 block uppercase">Real-time tone detected:</span>
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#00e5ff] animate-ping" />
                      <span className="text-xs font-mono font-black text-[#00e5ff]">{emotionDetected}</span>
                    </div>
                  </div>
                </div>

                {/* Animated status micro-bar */}
                <div className="text-center space-y-3 pt-4 border-t border-slate-900/60 text-left">
                  <span className="text-[9px] font-black text-slate-400 uppercase block font-sans">v70 Neural Audio Wave Spectrometer:</span>
                  
                  <div className="h-10 bg-slate-955 border border-slate-905 rounded-xl flex items-center justify-center gap-1 px-4 overflow-hidden relative">
                    {isRecordingRealtime || isWakeWordActive ? (
                      <div className="flex gap-1 items-center justify-center">
                        {[4,6,3,7,2,8,5,9,3,7,5,4,8,6,3,5].map((h, i) => (
                          <div 
                            key={i} 
                            style={{ height: `${h * 4}px` }}
                            className="w-1 bg-[#00e5ff] rounded animate-pulse" 
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="w-full h-0.5 bg-slate-900" />
                    )}
                  </div>
                </div>

              </div>

              {/* Vocal chat board right (7/12) */}
              <div className="lg:col-span-7 bg-slate-950 border border-slate-900 rounded-2xl p-5 flex flex-col justify-between min-h-[380px]">
                
                <div>
                  <h4 className="text-xs font-black uppercase text-indigo-400">🎙️ Vocal ledger : conversational logs</h4>
                  <p className="text-[10px] text-slate-550 font-sans mt-0.5">Real-time dual translation voice loops</p>
                </div>

                {/* Speech loops items */}
                <div className="my-4 bg-slate-955 border border-slate-900/60 rounded-xl p-4 h-48 overflow-y-auto space-y-3.5">
                  {voiceLogs.map((log, idx) => (
                    <div key={idx} className="space-y-2 text-left text-xs leading-relaxed">
                      
                      {/* Phrase */}
                      <div className="p-2.5 bg-slate-950/80 border border-slate-900 text-slate-400 rounded-xl flex gap-1.5">
                        <span className="font-bold text-slate-500 font-mono">USER VOICE➔</span>
                        <span>"{log.phrase}"</span>
                      </div>

                      {/* AI Voice output */}
                      <div className="p-3 bg-indigo-950/20 border border-indigo-900/30 text-indigo-200 rounded-xl flex gap-1.5">
                        <span className="font-black text-indigo-400 font-mono">JSJ AI (Hindi)➔</span>
                        <span className="font-sans leading-relaxed text-indigo-150">{log.response}</span>
                      </div>

                    </div>
                  ))}
                </div>

                {/* Manuel vocal testing prompt input */}
                <div className="flex gap-2 text-left">
                  <input
                    type="text"
                    value={userManualVoiceText}
                    onChange={(e) => setUserManualVoiceText(e.target.value)}
                    placeholder="Type voice query like: 'Company status count karo in Hindi'..."
                    className="flex-grow bg-slate-955 border border-slate-900 rounded-xl px-3 text-xs text-white placeholder-slate-650"
                    onKeyDown={(e) => { if (e.key === 'H') handleVoiceInteraction(); }}
                  />

                  <button
                    type="button"
                    onClick={handleVoiceInteraction}
                    className="px-4.5 bg-[#00e5ff] hover:bg-cyan-400 text-slate-950 font-black text-[10.5px] uppercase rounded-xl transition cursor-pointer"
                  >
                    Vocalize
                  </button>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* ===================== (6) WEBSITE & APP FACTORY TAB ===================== */}
        {activeTab === "factory" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
              
              {/* Creator control panel (5/12) */}
              <div className="xl:col-span-5 bg-slate-950 border border-slate-900 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-black text-white uppercase tracking-wider">🏢 JSJ Website & App Factory</h4>
                    <p className="text-[10px] text-slate-550 font-sans mt-0.5">Generate production ready fullstack code segments complete with database, UI mock and deployment steps.</p>
                  </div>

                  {/* Creator requirements direct input */}
                  <div className="space-y-1.5">
                    <span className="text-[9.5px] font-black text-slate-400 uppercase tracking-widest block font-sans">app requirements specifications:</span>
                    <textarea
                      rows={3}
                      value={factoryInput}
                      onChange={(e) => setFactoryInput(e.target.value)}
                      placeholder="e.g. Build an Ecommerce Website with custom Razorpay checkout"
                      className="w-full bg-slate-955 border border-slate-900 rounded-xl px-3 py-2.5 text-xs text-white placeholder-slate-650 focus:outline-none focus:border-indigo-500 resize-none font-sans"
                    />
                  </div>

                  {/* Dynamic checklist pipeline mapping states */}
                  <div className="space-y-2">
                    <span className="text-[9px] font-black tracking-wider text-slate-500 uppercase block font-sans">Automatic Creation Pipeline sequence:</span>
                    
                    <div className="space-y-1.5">
                      {factoryPipeline.map((step, idx) => (
                        <div key={idx} className="p-2 bg-slate-955 rounded-lg border border-slate-900 flex justify-between items-center text-[9.5px]">
                          <span className="text-slate-400 font-medium">{step.name}</span>
                          <span className={`font-mono font-black uppercase ${
                            step.status.includes("✓") ? 'text-emerald-400' : 'text-amber-500 animate-pulse'
                          }`}>
                            {step.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Process factory button trigger */}
                <button
                  type="button"
                  onClick={startFactoryGeneration}
                  disabled={isFactoryWorking}
                  className="w-full py-4 bg-gradient-to-r from-cyan-400 to-indigo-650 hover:scale-[1.01] text-slate-950 font-black text-xs uppercase rounded-xl transition cursor-pointer"
                >
                  {isFactoryWorking ? "Building App Layers..." : "🏭 Boot Website & App Factory"}
                </button>

              </div>

              {/* Outputs text files code block view (7/12) */}
              <div className="xl:col-span-7 bg-slate-950 border border-slate-900 rounded-2xl p-5 flex flex-col justify-between min-h-[385px]">
                
                <div>
                  <h4 className="text-xs font-black uppercase text-cyan-400">⚡ Automated Code compilation ledger</h4>
                  <p className="text-[10px] text-slate-550 font-sans mt-0.5">Ready to deploy files written inside developer branch</p>
                </div>

                {/* Outputs file viewer frame block */}
                <div className="my-4 border border-slate-900/60 rounded-xl bg-slate-[02040b] p-4 min-h-[240px] flex flex-col justify-center gap-2">
                  {generatedFactoryCode ? (
                    <div className="space-y-3.5 text-left font-mono text-[9px]">
                      
                      {/* Filename tab header */}
                      <div className="flex justify-between items-center bg-slate-955 rounded p-2 border border-slate-900">
                        <span className="text-white font-black truncate max-w-sm">FILE SLOT: EcommerceMainAppProject.tsx</span>
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(generatedFactoryCode);
                            alert("Copied code to clipboards.");
                          }}
                          className="text-[#00e5ff] font-bold tracking-wide uppercase text-[8px]"
                        >
                          Copy code
                        </button>
                      </div>

                      {/* Code frame */}
                      <pre className="p-3.5 bg-slate-955 border border-slate-900 rounded-xl overflow-x-auto text-[9.5px] font-bold text-[#00e5ff] max-h-56 leading-relaxed">
                        {generatedFactoryCode}
                      </pre>

                    </div>
                  ) : (
                    <div className="text-center space-y-2 text-slate-750 p-6">
                      <Code className="w-9 h-9 mx-auto text-slate-800 animate-pulse" />
                      <div>
                        <span className="text-[10px] font-black uppercase text-slate-550 block">No files generated</span>
                        <span className="text-[8px] font-mono text-slate-700 block mt-0.5">Please tap boot website factory to draft code variables dynamically.</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Deployment details stats stamp footer */}
                <span className="text-center font-mono text-[8.5px] text-slate-550 block">
                  CLOUD DEPLOYMENT STATUS: MOCK DEPLOY READY PORT 3000
                </span>

              </div>

            </div>

          </div>
        )}

        {/* ===================== (7) DIGITAL COMPANY MODE TAB ===================== */}
        {activeTab === "company" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            {/* Top overview matrix */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="p-5 bg-slate-950 border border-slate-901 rounded-2xl relative">
                <span className="text-[9px] font-black tracking-widest text-slate-500 block uppercase font-mono">total AI employees</span>
                <span className="text-2xl font-black font-mono text-cyan-400 mt-1 block">{targetEmployeesCount} active employees</span>
                <p className="text-[10px] text-slate-400 font-sans mt-1.5 leading-relaxed">
                  Working continuously on sales closing, support ticket dispatching, brand templates, and code audits.
                </p>
                <button
                  type="button"
                  onClick={handleHireNewAgent}
                  className="mt-3.5 px-3 py-1.5 border border-cyan-500 rounded-lg text-[9px] font-black text-cyan-300 uppercase flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Hire Specialist</span>
                </button>
              </div>

              <div className="p-5 bg-slate-950 border border-slate-901 rounded-2xl relative">
                <span className="text-[9px] font-black tracking-widest text-slate-500 block uppercase font-mono border-b border-slate-900 pb-1.5 mb-2">marketing budgets</span>
                
                <div className="flex justify-between items-center">
                  <span className="text-xl font-black font-mono text-white">${marketingBudgetUSD.toLocaleString()}</span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setMarketingBudgetUSD(p => Math.max(5000, p - 2500));
                        showToast("Decreased digital company marketing allowance.");
                      }}
                      className="w-7 h-7 bg-slate-900 hover:bg-slate-800 rounded border border-slate-800 text-white font-bold flex items-center justify-center font-mono"
                    >
                      -
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMarketingBudgetUSD(p => p + 5000);
                        showToast("Allocated $5,000 extra for viral video campaigns.");
                      }}
                      className="w-7 h-7 bg-indigo-650 hover:bg-indigo-550 rounded text-white font-bold flex items-center justify-center font-mono"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="font-mono text-[7px] text-slate-500 uppercase mt-4 block">
                  ROI EFFICIENCY INDEX: Average 4.2x (Sophia approval target)
                </div>
              </div>

              <div className="p-5 bg-slate-950 border border-slate-901 rounded-2xl">
                <span className="text-[9px] font-black tracking-widest text-slate-500 block uppercase font-mono">Enterprise departments</span>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {["Sales Closeout", "Visual Design", "Customer Helpdesk", "HR Alignment", "CTO Security Edge", "CFO Ledgers"].map((dep, idx) => (
                    <span 
                      key={idx}
                      className="px-2 py-1 rounded bg-indigo-950/40 border border-indigo-805/10 text-[9px] font-black text-indigo-400 capitalize"
                    >
                      💼 {dep}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Virtual workspace tasks log ledger */}
            <div className="bg-slate-955 border border-slate-900 rounded-3xl p-5 space-y-4">
              <div>
                <h4 className="text-xs font-black uppercase text-cyan-400">🤖 Autonomous Virtual Tasks & Action logs</h4>
                <p className="text-[9.5px] text-slate-550 font-mono">Live actions undertaken by AI employees in the backend matrix</p>
              </div>

              {/* Task timeline list */}
              <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                {digitalCompanyLogs.map((log, idx) => (
                  <div key={idx} className="p-3.5 bg-slate-950 rounded-xl border border-slate-901/70 font-sans text-xs flex gap-3 text-left">
                    <span className="font-mono font-black text-cyan-400 shrink-0 select-none">{log.stamp}</span>
                    <p className="text-slate-350 leading-relaxed font-sans">{log.text}</p>
                  </div>
                ))}
              </div>

            </div>

          </div>
        )}

        {/* ===================== (8) REVENUE INTELLIGENCE TAB ===================== */}
        {activeTab === "revenue" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            {/* High fidelity financial dashboard grid block */}
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
              
              <div className="p-4 bg-slate-950 border border-slate-901 rounded-2xl">
                <span className="text-[8.5px] font-mono text-slate-550 uppercase tracking-widest block font-bold">TOTAL NET REVENUE</span>
                <span className="text-lg font-mono font-black text-cyan-400 block mt-1 animate-pulse">
                  ${Math.round(netRevenue).toLocaleString()}
                </span>
                <span className="text-[8px] font-mono font-bold text-emerald-400 block mt-1">▲ $14.2/sec trending</span>
              </div>

              <div className="p-4 bg-slate-950 border border-slate-901 rounded-2xl">
                <span className="text-[8.5px] font-mono text-slate-555 uppercase tracking-widest block font-bold">NET CASH PROFIT</span>
                <span className="text-lg font-mono font-black text-emerald-400 block mt-1 animate-pulse">
                  ${Math.round(netProfit).toLocaleString()}
                </span>
                <span className="text-[8px] font-mono text-slate-500 block mt-1">Delaware vault lockbox</span>
              </div>

              <div className="p-4 bg-slate-955 border border-slate-901 rounded-2xl">
                <span className="text-[8.5px] font-mono text-slate-555 uppercase tracking-widest block font-bold">MoM GROWTH RATIO</span>
                <span className="text-lg font-mono font-black text-rose-450 block mt-1">
                  +{growthPercent}%
                </span>
                <span className="text-[8px] font-mono text-rose-500 block">Autoscale trigger green</span>
              </div>

              <div className="p-4 bg-slate-950 border border-slate-901 rounded-2xl">
                <span className="text-[8.5px] font-mono text-slate-555 uppercase tracking-widest block font-bold">CONVERSION RATE</span>
                <span className="text-lg font-mono font-black text-white block mt-1">
                  {conversionsRate}%
                </span>
                <span className="text-[8px] font-mono text-[#00e5ff] block mt-1">A/B Opt index locked</span>
              </div>

              <div className="p-4 bg-slate-955 border border-slate-901 rounded-2xl">
                <span className="text-[8.5px] font-mono text-slate-555 uppercase tracking-widest block font-bold">SANDBOX CLIENTS</span>
                <span className="text-lg font-mono font-black text-indigo-400 block mt-1">
                  1,844 leads
                </span>
                <span className="text-[8px] font-mono text-slate-500 block">Workspace catalog records</span>
              </div>

            </div>

            {/* Simulated financial visual ledger chart frame */}
            <div className="bg-slate-950 border border-slate-900 rounded-3xl p-5 space-y-4">
              <div>
                <h4 className="text-xs font-black uppercase text-cyan-400">📈 Automated Growth Forecast & Predictions Ledger</h4>
                <p className="text-[9.5px] text-slate-555 font-sans mt-0.5">Calculated based on active affiliate click volumes and product market listing velocities</p>
              </div>

              {/* Slider simulation */}
              <div className="p-6 bg-slate-955 rounded-2xl border border-slate-900 space-y-4">
                <div className="flex justify-between items-center text-[10.5px]">
                  <span className="font-sans font-black text-white">Projected Growth MoM multiplier index:</span>
                  <span className="font-mono font-black text-cyan-400">{(growthPercent * 0.12).toFixed(2)}x velocity</span>
                </div>

                <input
                  type="range"
                  min="10"
                  max="120"
                  value={growthPercent}
                  onChange={(e) => setGrowthPercent(parseFloat(e.target.value))}
                  className="w-full accent-cyan-400 h-1 cursor-pointer bg-slate-900 rounded-lg outline-none"
                />

                <div className="grid grid-cols-3 gap-3 text-center pt-2 border-t border-slate-900 font-mono text-[9px] text-slate-500">
                  <span>Conservative Limit: $45M</span>
                  <span className="text-white font-bold">Sophia Target Projection: $118M</span>
                  <span>Hyper optimistic Index: $240M</span>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ===================== (9) SECURITY COMMAND CENTER TAB ===================== */}
        {activeTab === "security" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            {/* Split layout security */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
              
              {/* Left sliders specs (5/12) */}
              <div className="xl:col-span-5 bg-slate-955 border border-slate-900 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
                
                <div className="space-y-3.5">
                  <div>
                    <h4 className="text-sm font-black text-white uppercase tracking-wider">🛡️ Zero-trust permission manager</h4>
                    <p className="text-[10px] text-slate-550 font-mono mt-0.5 font-bold">CONFIGURE ROLE AUTORIZATION CREDENTIALS</p>
                  </div>

                  {/* Sliders checkbox mock toggles */}
                  <div className="space-y-2">
                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-901 flex justify-between items-center text-xs">
                      <div className="space-y-0.5 text-left">
                        <span className="font-black text-slate-205">Allow external API queries</span>
                        <p className="text-[8.5px] text-slate-555">Allow agents to sync with open web channels</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={adminRolePerms.externalApiAccess}
                        onChange={(e) => setAdminRolePerms({ ...adminRolePerms, externalApiAccess: e.target.checked })}
                        className="w-4 h-4 accent-cyan-400"
                      />
                    </div>

                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-901 flex justify-between items-center text-xs">
                      <div className="space-y-0.5 text-left">
                        <span className="font-black text-slate-205">Mute direct file deletions</span>
                        <p className="text-[8.5px] text-slate-555">Prevent physical purges from code layout</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={adminRolePerms.fileDeletionMuted}
                        onChange={(e) => setAdminRolePerms({ ...adminRolePerms, fileDeletionMuted: e.target.checked })}
                        className="w-4 h-4 accent-cyan-400"
                      />
                    </div>

                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-901 flex justify-between items-center text-xs">
                      <div className="space-y-0.5 text-left">
                        <span className="font-black text-slate-205">V70 Direct Container Deploy</span>
                        <p className="text-[8.5px] text-slate-555">Deploy website factory live automatically on click</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={adminRolePerms.directV70Deployment}
                        onChange={(e) => setAdminRolePerms({ ...adminRolePerms, directV70Deployment: e.target.checked })}
                        className="w-4 h-4 accent-cyan-400"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-900/60 font-mono text-[8.5px] text-slate-500">
                  AES-256 SECURED CLIENT GATEWAY SYNC ACTIVE
                </div>

              </div>

              {/* Right logs dashboard (7/12) */}
              <div className="xl:col-span-7 bg-slate-950 border border-slate-900 rounded-2xl p-5 space-y-4">
                
                <div>
                  <h4 className="text-xs font-black uppercase text-indigo-400">🛡️ live proxy verification audit logs</h4>
                  <p className="text-[9px] text-slate-555 font-mono">Real-time threat mapping ledger</p>
                </div>

                {/* Audit rows log list */}
                <div className="space-y-2">
                  {auditLogsList.map((log) => (
                    <div key={log.id} className="p-3 bg-slate-955 rounded-xl border border-slate-900/60 flex justify-between items-center font-mono text-[9px] text-left">
                      <div className="space-y-0.5">
                        <div className="flex gap-2">
                          <span className="text-white font-bold">{log.timestamp}</span>
                          <span className="text-[#00e5ff] uppercase font-black">[{log.service}]</span>
                        </div>
                        <span className="text-slate-500 block truncate max-w-sm">{log.action}</span>
                      </div>

                      <span className={`text-[8px] font-black px-1.5 py-0.5 rounded border ${
                        log.status === "ALLOWED" ? "bg-emerald-950 border-emerald-800 text-emerald-400" :
                        log.status === "BLOCKED" ? "bg-rose-955 border-rose-800 text-rose-400" :
                        "bg-[#00e5ff]/10 border-cyan-800 text-cyan-400"
                      }`}>
                        {log.status}
                      </span>
                    </div>
                  ))}
                </div>

              </div>

            </div>

          </div>
        )}

        {/* ===================== (10) GLOBAL MARKETPLACE 2.0 TAB ===================== */}
        {activeTab === "marketplace" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            {/* Marketplace top forms and list */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              
              {/* Product submit module left (4/12) */}
              <div className="xl:col-span-4 bg-slate-950 border border-slate-900 rounded-2xl p-5 space-y-4">
                
                <div>
                  <h4 className="text-sm font-black text-white uppercase tracking-wider">🛒 Monetize AI Digital Asset</h4>
                  <p className="text-[10px] text-slate-555 font-sans mt-0.5">Sell your custom generated workflows, prompts, and themes directly in the global user exchange ledger.</p>
                </div>

                <form onSubmit={handlePostAssetToMarket} className="space-y-3 font-sans text-xs">
                  
                  <div className="space-y-1.5">
                    <span className="text-[9.5px] font-black text-slate-450 uppercase tracking-widest block">asset title:</span>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dual Accent Hinglish Video Template"
                      value={newAssetTitle}
                      onChange={(e) => setNewAssetTitle(e.target.value)}
                      className="w-full bg-slate-955 border border-slate-900 rounded-xl px-3 py-2 text-white outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <span className="text-[9px] text-slate-500 uppercase block">Category:</span>
                      <select
                        value={newAssetType}
                        onChange={(e) => setNewAssetType(e.target.value as any)}
                        className="w-full bg-slate-955 border border-slate-900 rounded-lg p-1.5 text-[10.5px] text-white"
                      >
                        <option value="Agent">Agent</option>
                        <option value="Workflow">Workflow</option>
                        <option value="Prompt">Prompt</option>
                        <option value="Theme">Theme</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[9px] text-slate-500 uppercase block">Set Listing Price:</span>
                      <input
                        type="text"
                        value={newAssetPrice}
                        onChange={(e) => setNewAssetPrice(e.target.value)}
                        className="w-full bg-slate-955 border border-slate-900 rounded-lg p-1 text-center font-mono text-[10.5px] text-white"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-gradient-to-r from-cyan-400 to-indigo-650 text-slate-950 font-black text-[10.5px] uppercase rounded-xl tracking-wider transition cursor-pointer"
                  >
                    🚀 List Asset Live
                  </button>

                </form>

              </div>

              {/* Browse columns right (8/12) */}
              <div className="xl:col-span-8 space-y-4">
                
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-slate-955 p-4 rounded-2xl border border-slate-900">
                  <div>
                    <h4 className="text-xs font-black text-white uppercase">Browse Exchange Catalog 2.0</h4>
                    <p className="text-[9px] text-slate-555 font-mono">Dual compliance and payouts verified</p>
                  </div>

                  {/* Search */}
                  <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-900 w-full sm:w-48 text-[10px]">
                    <Search className="w-3.5 h-3.5 text-slate-650 ml-1.5" />
                    <input
                      type="text"
                      placeholder="Search catalog..."
                      value={assetSearchVal}
                      onChange={(e) => setAssetSearchVal(e.target.value)}
                      className="bg-transparent text-white outline-none w-full border-none m-0"
                    />
                  </div>
                </div>

                {/* Grid items browse */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {marketAssets.filter(ma => ma.title.toLowerCase().includes(assetSearchVal.toLowerCase())).map((item) => (
                    <div key={item.id} className="p-4 bg-slate-950 border border-slate-901 rounded-2xl relative flex flex-col justify-between space-y-3 text-left hover:border-cyan-500/20 transition group">
                      
                      {/* Price indicator badge */}
                      <div className="absolute top-2.5 right-2 text-xs font-mono font-black text-emerald-400">
                        {item.price}
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex gap-1.5">
                          <span className="text-[8px] font-mono tracking-widest font-black uppercase bg-indigo-950 border border-indigo-800 text-indigo-300 px-1.5 py-0.5 rounded">
                            {item.type}
                          </span>
                        </div>
                        <span className="font-sans font-black text-white text-xs block truncate pr-8 leading-relaxed">
                          {item.title}
                        </span>
                      </div>

                      {/* Download votes metadata content */}
                      <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 border-t border-slate-900 pt-2 bg-slate-950">
                        <span>📥 {item.downloads.toLocaleString()} sales</span>
                        <span>★ {item.votes} rating</span>
                      </div>

                      {/* Buy action simulation */}
                      <button
                        type="button"
                        onClick={() => {
                          alert(`Transaction initialized: Licensing user portfolio structure for [${item.title}] under budget.`);
                        }}
                        className="w-full py-1.5 bg-slate-900 group-hover:bg-cyan-500 hover:text-black rounded-lg text-[9px] font-mono text-slate-400 group-hover:text-black uppercase text-center font-black transition cursor-pointer"
                      >
                        Licence Digital Asset
                      </button>

                    </div>
                  ))}
                </div>

              </div>

            </div>

          </div>
        )}

      </div>

      {/* Flagship decorative parameters logo bar */}
      <div className="p-5 bg-slate-950/40 border border-slate-900 rounded-3xl text-center space-y-1.5 backdrop-blur-md">
        <span className="text-[10px] bg-indigo-505/10 border border-indigo-805/10 rounded-full px-3 py-1 font-mono text-indigo-400 font-extrabold uppercase inline-block">
          "JSJ AI V70 - Your Autonomous Digital Company in a Single App"
        </span>
        <p className="text-[9px] text-slate-550 font-sans leading-relaxed">
          Platform version v70.66 • Operational sandbox container cluster active on Cloud Run. Security layers encrypted. All rights reserved.
        </p>
      </div>

    </div>
  );
}
