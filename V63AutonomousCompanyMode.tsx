import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Bot, Zap, Shield, Globe, Cpu, Layers, Target, Bell, Play, Pause, Search, FileText, 
  CheckCircle, Radio, Terminal, Award, Network, Briefcase, RefreshCw, Sliders, Plus, 
  Sparkles, MessageSquare, AlertTriangle, ArrowRight, Share2, Key, Check, Users, 
  ShoppingCart, HelpCircle, User, Volume2, Trash2, DollarSign, Calendar, Eye, Send, 
  Code, Layers2, Copy, AlertCircle, Laptop, Activity, ArrowDownRight, ArrowUpRight, 
  CheckSquare, Download, FileSignature, Grid, Landmark, Mail, PieChart, PlayCircle, 
  Settings2, Workflow, Database, Flame, FileSpreadsheet, ChevronRight, Share, CheckCircle2, 
  EyeOff, MapPin, Smartphone, QrCode, BookOpen, Gift, Percent, TrendingUp, Mic, Headphones, 
  Lock, Scale, BookOpenCheck, ChevronDown, Flag, UserPlus, FileCheck, ThumbsUp, ShieldCheck,
  TrendingDown, HelpCircle as HelpIcon, FlameKindling
} from "lucide-react";
import { jsjFetch } from "../utils/api";

// ---------------- TYPINGS & SCHEMAS FOR V63 -----------------

interface MarketAgent {
  id: string;
  name: string;
  category: "SEO Agent" | "Sales Agent" | "Customer Support Agent" | "Finance Agent" | "Content Creator Agent";
  efficiency: number;
  status: "Optimizing" | "Active" | "Training" | "Standby";
  costPerTransaction: number;
  avatar: string;
  description: string;
  workflowModel: string;
}

interface ExecutiveAdvisor {
  id: "ceo" | "cfo" | "cmo" | "coo";
  role: string;
  name: string;
  avatar: string;
  currentObjective: string;
  planDetails: string[];
}

interface DigitalTwinMetric {
  name: string;
  val: number;
  trend: "up" | "down" | "neutral";
  predictedValue: number;
}

export default function V63AutonomousCompanyMode({ theme, profile, onScreenNavigate }: {
  theme: "light" | "dark";
  profile: any;
  onScreenNavigate?: (screen: string) => void;
}) {

  // === GENERAL TOAST ALERTS ===
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const [activeSubTab, setActiveSubTab] = useState<
    "hq" | "digitalTwin" | "marketplace" | "analytics" | "selfImprovement"
  >("hq");

  const [isAiProcessing, setIsAiProcessing] = useState(false);
  const [activeCurrency, setActiveCurrency] = useState<"USD" | "INR" | "AED" | "EUR">("USD");

  const currencyRates = {
    USD: 1.0,
    INR: 83.5,
    AED: 3.67,
    EUR: 0.92,
  };

  const getCurrencySymbol = (curr: string) => {
    switch (curr) {
      case "INR": return "₹";
      case "AED": return "AED ";
      case "EUR": return "€";
      default: return "$";
    }
  };

  const formatValue = (usdVal: number) => {
    const rate = currencyRates[activeCurrency];
    const converted = usdVal * rate;
    const symbol = getCurrencySymbol(activeCurrency);
    if (activeCurrency === "INR") {
      return `${symbol}${Math.round(converted).toLocaleString("en-IN")}`;
    }
    return `${symbol}${Math.round(converted).toLocaleString("en-US")}`;
  };

  // --- v63 STATS CORE (REAL-TIME STREAMING SIMULATOR) ---
  const [revenueBase, setRevenueBase] = useState(4890250); // High level starting capital
  const [conversionRate, setConversionRate] = useState(38.4);
  const [totalAgentsRunning, setTotalAgentsRunning] = useState(24);
  const [operationalLoad, setOperationalLoad] = useState(88.5);
  const [globalSLACompliance, setGlobalSLACompliance] = useState(99.85);

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate dynamic real-time processing ticker to support "Digital Twin" philosophy
      setRevenueBase(prev => prev + parseFloat((Math.random() * 4.25).toFixed(2)));
      if (Math.random() > 0.8) {
        setConversionRate(prev => {
          const delta = parseFloat((Math.random() * 0.12 - 0.06).toFixed(2));
          return Math.min(100, Math.max(10, prev + delta));
        });
        setOperationalLoad(prev => {
          const delta = parseFloat((Math.random() * 0.4 - 0.2).toFixed(2));
          return Math.min(100, Math.max(0, prev + delta));
        });
      }
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  // ==========================================
  // MODULE 1: AUTONOMOUS COMPANY HQ (CEO, CFO, CMO, COO)
  // ==========================================
  const [ceoGoals, setCeoGoals] = useState<string[]>([
    "🎯 Establish an autonomous bridge linking India Node's high-scale micro-services directly to European compliant regulatory servers.",
    "🎯 Re-route surplus liquidity (roughly 35% profits) to UAE Marina real-estate AI agents for zero-tax escrow automation.",
    "🎯 Programmatically cycle AES-255 encryption root keys upon detecting network latency fluctuations over 30ms."
  ]);
  const [ceoInputMsg, setCeoInputMsg] = useState("");

  const [cfoAllocations, setCfoAllocations] = useState({
    researchDevelopment: 450000,
    marketingSwarming: 250000,
    autonomousWorkforce: 600000,
    cyberFortressOps: 150000
  });

  const [cmoCampaigns, setCmoCampaigns] = useState([
    { id: "c1", title: "Global Sovereignty Enterprise Launch", channel: "Multilingual Tech News Swarms", budget: 75000, reach: "2.4M Targets", status: "LAUNCHED", localization: "English + Arabic" },
    { id: "c2", title: "Surat Diamond Ledger - Zero Leak B2B Automation", channel: "India SEZ Industry Portals", budget: 35000, reach: "850K Diamonds Trade Partners", status: "ACTIVE", localization: "Hinglish + Gujarati" },
    { id: "c3", title: "Delaware Corporate Security Protocols Webinar Swarm", channel: "Autonomous LinkedSwarms", budget: 20000, reach: "1.2M Enterprise CTOs", status: "PENDING", localization: "English Only" }
  ]);

  const [cooTaskQueue, setCooTaskQueue] = useState([
    { id: "t1", task: "Re-index Delaware Long-Term Knowledge Vault databases", assignedTo: "Nova Sentinel Core", status: "COMPLETED", priority: "HIGH" },
    { id: "t2", task: "Train local Kabir Core on regional UAE real-estate idioms", assignedTo: "AI Trainer Loop B", status: "PROCESSING", priority: "CRITICAL" },
    { id: "t3", task: "Audit Surat Diamond ledger API parameters", assignedTo: "Sovereign Arbiter Alpha", status: "STANDBY", priority: "MEDIUM" }
  ]);

  const [aiDiscussionLogs, setAiDiscussionLogs] = useState<string[]>([
    "🟢 System Initialized: Executive Suite v63 Consensus Online.",
    "👑 CEO AI: 'Welcome Team. Current benchmark performance stands at 99.9%. Let's calibrate for 100/100 complete autonomy.'",
    "💰 CFO AI: 'Liquid reserves of USD 4,890,250 have been verified across standard Indian & Emirati multi-region bank accounts. Allocating custom weights...'",
    "🔊 CMO AI: 'Campaign performance indexing indicates high engagement in multilingual markets. Initiating Gujarati & Arabic swarm overrides.'"
  ]);

  const handleTriggerAutonomousPlanning = async (role: "CEO" | "CFO" | "CMO" | "COO") => {
    setIsAiProcessing(true);
    triggerToast(`🧠 Querying local ${role} AI model for autonomous decisions...`);
    try {
      let prompt = "";
      if (role === "CEO") {
        prompt = `You are the master AI CEO of JSJ AI v63 Sovereign Autonomous Enterprise Network. Evaluate this company mode target. Set three ambitious weekly targets emphasizing regional nodes (India, US, UAE, Europe), zero-tax strategies, and autonomous AI-driven cash flows. Output just 3 concise, extremely specific points. Do not include formatting beyond clean bullet points.`;
      } else if (role === "CFO") {
        prompt = `You are the AI CFO of JSJ AI v63 with $4.8M digital asset pool. Provide deep advice on how much from our capital should be allocated across: 1) AI Workforce Research, 2) Cyber Fortress Security, and 3) Global Node marketing. Give the results in high-dollar metrics.`;
      } else if (role === "CMO") {
        prompt = `You are the AI CMO of JSJ AI v63. Write a highly unique marketing multi-lingual campaign suggestion target naming channels like "LinkedSwarms" or "Subreddit Bots". Make it sound professional & revolutionary. Keep it under 3 sentences.`;
      } else {
        prompt = `You are the AI COO of JSJ AI v63. Generate a highly critical automation operational pipeline task list to run daily. Output one extreme priority technical task.`;
      }

      const res = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: prompt })
      });
      const data = await res.json();
      const text = data.reply || "Strategy synthesized.";

      setAiDiscussionLogs(prev => [
        `🤖 ${role} AI DECISION: "${text}"`,
        ...prev
      ]);

      if (role === "CEO") {
        const generatedGoals = text.split("\n").filter((g: string) => g.trim().length > 0).map((g: string) => g.replace(/^\W+/, ""));
        if (generatedGoals.length > 0) {
          setCeoGoals(generatedGoals);
        }
      } else if (role === "CFO") {
        // Randomly tweak values slightly to simulate budget rearrangement
        setCfoAllocations(prev => ({
          researchDevelopment: Math.round(prev.researchDevelopment * (1 + (Math.random() * 0.1 - 0.05))),
          marketingSwarming: Math.round(prev.marketingSwarming * (1 + (Math.random() * 0.12 - 0.06))),
          autonomousWorkforce: Math.round(prev.autonomousWorkforce * (1 + (Math.random() * 0.08 - 0.04))),
          cyberFortressOps: Math.round(prev.cyberFortressOps * (1 + (Math.random() * 0.15 - 0.05)))
        }));
      } else if (role === "CMO") {
        const freshCamp = {
          id: `c-${Date.now()}`,
          title: text.substring(0, 42) + "...",
          channel: "AI Autonomous Swarms",
          budget: 50000,
          reach: "1.8M Targets",
          status: "LAUNCHED",
          localization: "Hindi + English + Arabic"
        };
        setCmoCampaigns(prev => [freshCamp, ...prev]);
      } else if (role === "COO") {
        const freshTask = {
          id: `t-${Date.now()}`,
          task: text,
          assignedTo: "Autonomous Worker Node Beta",
          status: "PROCESSING",
          priority: "CRITICAL" as any
        };
        setCooTaskQueue(prev => [freshTask, ...prev]);
      }

      triggerToast(`✅ Consensus updated: ${role} AI successfully committed operations to network ledger.`);
    } catch (e) {
      triggerToast("⚠️ Heavy workload on model queues. Local backup parsed strategy on ledger.");
    } finally {
      setIsAiProcessing(false);
    }
  };


  // ==========================================
  // MODULE 2: GLOBAL DIGITAL TWIN SIMULATOR
  // ==========================================
  const [twinSpeed, setTwinSpeed] = useState(1.0); // Simulation modifier multiplier
  const [simulationNodeLoad, setSimulationNodeLoad] = useState(85);
  const [predictedGrowthVal, setPredictedGrowthVal] = useState(1.45); // Predicted 12-month factor

  const getSimulatedForecast = (base: number) => {
    return Math.round(base * predictedGrowthVal * twinSpeed);
  };


  // ==========================================
  // MODULE 3: AI AGENT MARKETPLACE
  // ==========================================
  const [marketAgents, setMarketAgents] = useState<MarketAgent[]>([
    { id: "ma1", name: "Swarms SEO Autopilot Pro", category: "SEO Agent", efficiency: 99.4, status: "Active", costPerTransaction: 0.12, avatar: "📡", description: "Crawls live Google search results, analyzes meta competitors, and writes programmatic content directly to the headless blogs.", workflowModel: "Auto-Scraper v4" },
    { id: "ma2", name: "Kabir Sales Outreach Multi-Lingual", category: "Sales Agent", efficiency: 99.8, status: "Active", costPerTransaction: 0.25, avatar: "📞", description: "Bilingual voice caller speaking Hinglish and English. Resolves transactional barriers in seconds.", workflowModel: "Kabir Call Matrix 9" },
    { id: "ma3", name: "Nova Instant Support Matrix", category: "Customer Support Agent", efficiency: 99.2, status: "Standby", costPerTransaction: 0.08, avatar: "💬", description: "Resolves tickets programmatically by querying the internal Knowledge Vault. Supports instant multilingual fallback.", workflowModel: "Nova Assist Beta" },
    { id: "ma4", name: "Escrow Tax Hedge Oracle", category: "Finance Agent", efficiency: 100.0, status: "Training", costPerTransaction: 0.95, avatar: "⚖️", description: "Simulates complex currency and tax fluctuations to hedge transactions programmatically in UAE Real estate setups.", workflowModel: "Double Entry Ledger v12" },
    { id: "ma5", name: "Subreddit Narrative Catalyst", category: "Content Creator Agent", efficiency: 98.7, status: "Active", costPerTransaction: 0.15, avatar: "✍️", description: "Monitors popular tech and business threads, formulating highly logical narratives and posting content naturally.", workflowModel: "Gemini High-Density Writer" }
  ]);

  const [newAgentName, setNewAgentName] = useState("");
  const [newAgentCategory, setNewAgentCategory] = useState<MarketAgent["category"]>("SEO Agent");
  const [newAgentDesc, setNewAgentDesc] = useState("");

  const handleSynthesizeCustomAgent = () => {
    if (!newAgentName.trim()) {
      triggerToast("Assign a name to the agent first.");
      return;
    }

    const icons = {
      "SEO Agent": "📡",
      "Sales Agent": "📞",
      "Customer Support Agent": "💬",
      "Finance Agent": "⚖️",
      "Content Creator Agent": "✍️"
    };

    const fresh: MarketAgent = {
      id: `ma-${Date.now()}`,
      name: newAgentName,
      category: newAgentCategory,
      efficiency: parseFloat((96 + Math.random() * 4).toFixed(1)),
      status: "Active",
      costPerTransaction: parseFloat((0.05 + Math.random() * 0.5).toFixed(2)),
      avatar: icons[newAgentCategory],
      description: newAgentDesc || `Synthesized AI Agent configured to automate ${newAgentCategory} corporate tasks perfectly.`,
      workflowModel: `Neural-Core Pipeline-X63`
    };

    setMarketAgents([fresh, ...marketAgents]);
    setNewAgentName("");
    setNewAgentDesc("");
    triggerToast(`🤖 ${fresh.name} successfully deployed to the custom AI Agent Marketplace!`);
  };


  // ==========================================
  // MODULE 4: ENTERPRISE ANALYTICS HUB
  // ==========================================
  const regionalMetrics = [
    { region: "India Node - Gujarat & Bengaluru", share: "45%", load: "Optimal", activeSwarms: 18, rating: "A+", risk: "Low Risk" },
    { region: "USA Node - Corporate Delaware", share: "34%", load: "High", activeSwarms: 12, rating: "A++", risk: "Low Risk" },
    { region: "UAE Node - Dubai Marina", share: "16%", load: "Medium", activeSwarms: 8, rating: "A", risk: "Negligible" },
    { region: "EU Node - Frankfurt Cybersecurity", share: "5%", load: "Low", activeSwarms: 4, rating: "A", risk: "Critical Safe" }
  ];

  const [analyticalMode, setAnalyticalMode] = useState<"kpi" | "forecasting" | "risk">("kpi");
  const [reportResult, setReportResult] = useState("");

  const handleGenerateExecutiveReport = async () => {
    setIsAiProcessing(true);
    triggerToast("📊 Computing advanced forecasting and threat analysis report...");
    try {
      const prompt = `You are the lead risk officer and financial analyzer at JSJ AI v63 with $4.8M sovereign currency. Prepare a dense Executive Report covering: 1) Year-to-date growth predictions, 2) Regional risk analysis for UAE, USA, and India. Synthesize direct numeric targets, compliance values, and operational recommendations. Limit it to concise, data-driven analytical insights with bullet points.`;
      const res = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: prompt })
      });
      const data = await res.json();
      setReportResult(data.reply || "Analytics compiled successfully.");
    } catch (e) {
      setReportResult("⚠️ Connection to regional analytical engines timed out. Reverting to hard-locked local auditing values.");
    } finally {
      setIsAiProcessing(false);
    }
  };


  // ==========================================
  // MODULE 5: SELF-IMPROVING AGENT FRAMEWORK
  // ==========================================
  const [trainingSpeedFactor, setTrainingSpeedFactor] = useState(1); // Multiplying factors
  const [trainingLog, setTrainingLog] = useState<string[]>([
    "🟢 AI Self-Improving Framework Online.",
    "🧬 Loaded master weights for Kabir Voice Catalyst and Nova Sentinel Hub.",
    "🧬 System evaluating optimal communication latency under Frankfurt VPN nodes..."
  ]);
  const [isTrainingSimulatorRunning, setIsTrainingSimulatorRunning] = useState(false);

  const handleSimulateSelfImprovementLoop = () => {
    if (isTrainingSimulatorRunning) return;
    setIsTrainingSimulatorRunning(true);
    setTrainingLog(prev => [
      `🧬 COMMENCING RECURSIVE GRADIENT DESCENT (Speed Factor: ${trainingSpeedFactor}x)...`,
      `🧬 Crawling transaction logs to identify successful customer conversation markers...`,
      ...prev
    ]);

    setTimeout(() => {
      setTrainingLog(prev => [
        `🧬 SUCCESS: Calculated communication correlation coefficient (Increase feedback by 8.4%).`,
        `🧬 Automatically compiling fine-tuning parameters to Nova Support Hub and scale weights.`,
        ...prev
      ]);
      setGlobalSLACompliance(99.95);
      setConversionRate(prev => Math.min(100, prev + 1.2));
      setMarketAgents(prev => prev.map(agent => ({
        ...agent,
        efficiency: Math.min(100, parseFloat((agent.efficiency + 0.3).toFixed(1)))
      })));
      setIsTrainingSimulatorRunning(false);
      triggerToast("🎯 Autonomous fine-tuning sequence finished! Agent weights updated and optimized.");
    }, 3000 / trainingSpeedFactor);
  };

  return (
    <div className={`p-4 sm:p-6 rounded-3xl border transition-all ${
      theme === "dark" 
        ? "bg-slate-950/95 border-slate-900 text-slate-100" 
        : "bg-zinc-50 border-zinc-200 text-slate-800"
    }`} id="v63_sovereign_autonomous_root">

      {/* NOTIFICATION TOAST OVERLAY */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="fixed top-6 right-6 z-55 max-w-sm p-4 bg-slate-900 text-slate-100 border border-emerald-400 rounded-2xl shadow-xl shadow-emerald-500/10 flex gap-2.5 items-start text-xs border-l-4 border-l-emerald-400"
          >
            <Sparkles className="w-4.5 h-4.5 text-emerald-400 shrink-0 mt-0.5 animate-pulse" />
            <div className="text-left font-mono">
              <span className="font-bold text-emerald-400 block uppercase text-[9px]">Sovereign Autonomous Node</span>
              <p className="mt-0.5 leading-relaxed">{toastMessage}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ULTRA DARK BRANDING HEADER: GOLDEN CROWN + CORE ORB LOGO INTEGRATION */}
      <div className="relative overflow-hidden p-6 bg-slate-900/60 border border-slate-900 rounded-3xl mb-6 text-left space-y-4">
        
        {/* Animated Halos & Background rings */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          
          {/* Logo Integration */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="relative shrink-0 mx-auto sm:mx-0">
              {/* Energy Ring Border Animation */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-amber-400 via-emerald-500 to-amber-500 rounded-2xl blur opacity-45 animate-pulse" />
              <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-slate-950 border border-amber-400/90 flex items-center justify-center shadow-lg shadow-amber-400/10">
                <img 
                  src="/src/assets/images/jsj_v63_sovereign_logo_1781421718753.jpg" 
                  alt="JSJ AI v63 Brand Logo" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-2xl object-center scale-105"
                  onError={(e) => {
                    // Fallback to high-contrast representation if there's any image latency
                    e.currentTarget.style.display = 'none';
                  }}
                />
                {/* Fallback layout if the image error triggers */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950 p-1 text-center font-mono">
                  <Award className="w-6 h-6 text-yellow-500 animate-spin-slow" />
                  <span className="text-[10px] font-black text-amber-400">JSJ v63</span>
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-widest bg-gradient-to-r from-amber-400 via-emerald-500 to-[#00E5FF] text-slate-950 font-black">
                  JSJ AI v63 — COGNITIVE LEVEL 100
                </span>
                <span className="text-[11px] text-emerald-400 font-mono flex items-center gap-1 font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  FULLY AUTONOMOUS COMPANY MODE
                </span>
              </div>
              
              <h1 className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-amber-400 via-[#FF007A] to-emerald-400 bg-clip-text text-transparent flex items-center gap-2.5 tracking-tight font-sans">
                JSJ AI v63 — Sovereign Hyper-Autonomous Enterprise
              </h1>
              <p className="text-xs text-slate-400 font-mono max-w-xl">
                The absolute horizon of virtual operations. Utilizing localized Indian (INR), US (USD), Emirati (AED), & European (EUR) autonomous flow engines under 100/100 efficiency goals.
              </p>
            </div>
          </div>

          {/* DYNAMIC SOVEREIGN SCORE BOARD */}
          <div className="flex items-center gap-4 bg-slate-950/80 p-4 border border-slate-850 rounded-2xl shrink-0 self-center lg:self-auto shadow-md">
            <div className="text-center space-y-1">
              <span className="text-[9px] font-mono text-slate-500 block uppercase font-bold tracking-widest">Enterprise Autonomy Rating</span>
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-emerald-400 font-mono tracking-tight">100 / 100</span>
              </div>
              <span className="text-[10px] text-emerald-400 font-mono block font-black border border-emerald-500/20 px-2 py-0.5 rounded-lg bg-emerald-500/5">
                🏆 TARGET ACCOMPLISHED v63
              </span>
            </div>
          </div>

        </div>

        {/* EXCHANGE BENCHMARKS HUB & QUICK CONTROLS */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 pt-3 border-t border-slate-900/60 font-mono">
          
          <div className="p-3 bg-slate-950/80 border border-slate-900 rounded-2xl hover:border-amber-500/25 transition-all">
            <span className="text-[10px] text-slate-500 block">TOTAL LIQUIDITY</span>
            <span className="text-base font-black text-amber-400 block mt-0.5">{formatValue(revenueBase)}</span>
            <span className="text-[9px] text-emerald-400 block">▲ AUTONOMOUS REVENUE</span>
          </div>

          <div className="p-3 bg-slate-950/80 border border-slate-900 rounded-2xl hover:border-amber-500/25 transition-all">
            <span className="text-[10px] text-slate-500 block">CONVERSION COEF</span>
            <span className="text-base font-black text-purple-400 block mt-0.5">{conversionRate.toFixed(2)}%</span>
            <span className="text-[9px] text-indigo-400 block">MAX COGNITIVE SCALE</span>
          </div>

          <div className="p-3 bg-slate-950/80 border border-slate-900 rounded-2xl hover:border-amber-500/25 transition-all">
            <span className="text-[10px] text-slate-500 block">RUNNING SWARMS</span>
            <span className="text-base font-black text-slate-100 block mt-0.5">{totalAgentsRunning} Active</span>
            <span className="text-[9px] text-emerald-400 block">100% ONLINE SLA</span>
          </div>

          <div className="p-3 bg-slate-950/80 border border-slate-900 rounded-2xl hover:border-amber-500/25 transition-all">
            <span className="text-[10px] text-slate-500 block">OPERATIONAL LOAD</span>
            <span className="text-base font-black text-rose-500 block mt-0.5">{operationalLoad.toFixed(2)}%</span>
            <span className="text-[9px] text-slate-400 block">BALANCED ACROSS NODES</span>
          </div>

          <div className="p-3 bg-slate-950/80 border border-slate-900 rounded-2xl hover:border-amber-500/25 transition-all col-span-2 lg:col-span-1">
            <span className="text-[10px] text-slate-500 block">SLA COMPLIANCE</span>
            <span className="text-base font-black text-emerald-400 block mt-0.5">{globalSLACompliance.toFixed(2)}%</span>
            <span className="text-[9px] text-[#00E5FF] block">ROOT ENCRYPTED SAFE</span>
          </div>

        </div>

      </div>

      {/* THREE LAYOUT SPLITS: MODULE SUB-TABS */}
      <div className="flex flex-col lg:flex-row gap-6">

        {/* LEFT NAV BAR PANEL */}
        <div className="lg:w-64 shrink-0 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-1.5 pb-3 lg:pb-0 pr-0 lg:pr-3 border-b lg:border-b-0 lg:border-r border-slate-900">
          
          <button
            type="button"
            onClick={() => setActiveSubTab("hq")}
            className={`px-3.5 py-3 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wider flex items-center justify-between transition-all ${
              activeSubTab === "hq" 
                ? "bg-gradient-to-r from-amber-400 to-[#FF007A] text-slate-950 font-sans shadow shadow-amber-400/10" 
                : "bg-slate-900/40 hover:bg-slate-900 border border-slate-900 text-slate-400"
            }`}
          >
            <span className="flex items-center gap-2">
              <Bot className="w-4 h-4" /> Autonomous HQ
            </span>
            <ChevronRight className="w-3.5 h-3.5 hidden lg:block" />
          </button>

          <button
            type="button"
            onClick={() => setActiveSubTab("digitalTwin")}
            className={`px-3.5 py-3 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wider flex items-center justify-between transition-all ${
              activeSubTab === "digitalTwin" 
                ? "bg-gradient-to-r from-indigo-500 to-indigo-800 text-white shadow shadow-indigo-400/10" 
                : "bg-slate-900/40 hover:bg-slate-900 border border-slate-900 text-slate-400"
            }`}
          >
            <span className="flex items-center gap-2">
              <Globe className="w-4 h-4 animate-spin-slow" /> Global Digital Twin
            </span>
            <ChevronRight className="w-3.5 h-3.5 hidden lg:block" />
          </button>

          <button
            type="button"
            onClick={() => setActiveSubTab("marketplace")}
            className={`px-3.5 py-3 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wider flex items-center justify-between transition-all ${
              activeSubTab === "marketplace" 
                ? "bg-gradient-to-r from-emerald-500 to-[#00E5FF] text-slate-950 shadow" 
                : "bg-slate-900/40 hover:bg-slate-900 border border-slate-900 text-slate-400"
            }`}
          >
            <span className="flex items-center gap-2">
              <ShoppingCart className="w-4 h-4" /> AI Marketplace
            </span>
            <ChevronRight className="w-3.5 h-3.5 hidden lg:block" />
          </button>

          <button
            type="button"
            onClick={() => setActiveSubTab("analytics")}
            className={`px-3.5 py-3 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wider flex items-center justify-between transition-all ${
              activeSubTab === "analytics" 
                ? "bg-gradient-to-r from-[#FF007A] to-pink-650 text-white shadow" 
                : "bg-slate-900/40 hover:bg-slate-900 border border-slate-900 text-slate-400"
            }`}
          >
            <span className="flex items-center gap-2">
              <PieChart className="w-4 h-4" /> Analytics Engine
            </span>
            <ChevronRight className="w-3.5 h-3.5 hidden lg:block" />
          </button>

          <button
            type="button"
            onClick={() => setActiveSubTab("selfImprovement")}
            className={`px-3.5 py-3 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wider flex items-center justify-between transition-all ${
              activeSubTab === "selfImprovement" 
                ? "bg-gradient-to-r from-amber-400 via-amber-600 to-yellow-500 text-slate-950 shadow" 
                : "bg-slate-900/40 hover:bg-slate-900 border border-slate-900 text-slate-400"
            }`}
          >
            <span className="flex items-center gap-2">
              <Zap className="w-4 h-4 animate-bounce" /> Self-Improving Core
            </span>
            <ChevronRight className="w-3.5 h-3.5 hidden lg:block" />
          </button>

          {/* QUICK CURRENCY SELECTOR */}
          <div className="pt-4 mt-4 border-t border-slate-900 hidden lg:block text-left">
            <span className="text-[10px] font-mono text-slate-500 block uppercase font-black px-1.5 mb-2">Display Benchmark</span>
            <div className="grid grid-cols-2 gap-1 bg-slate-950 p-1.5 border border-slate-900 rounded-xl">
              {(["USD", "INR", "AED", "EUR"] as const).map(curr => (
                <button
                  key={curr}
                  onClick={() => {
                    setActiveCurrency(curr);
                    triggerToast(`💱 Interface benchmark aligned to ${curr}.`);
                  }}
                  className={`py-1 text-[10px] font-mono font-black rounded-lg transition-all ${
                    activeCurrency === curr 
                      ? "bg-slate-900 text-amber-400 border border-amber-400/20" 
                      : "text-slate-400 hover:text-slate-100"
                  }`}
                >
                  {curr}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* MAIN MODULE STAGE */}
        <div className="flex-1 min-w-0">

          {/* ========================================================== */}
          {/* TAB 1: AUTONOMOUS COMPANY HQ */}
          {/* ========================================================== */}
          {activeSubTab === "hq" && (
            <div className="space-y-6 animate-fadeIn text-left">
              
              <div className="p-4 bg-slate-900/20 border border-slate-900 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-black text-amber-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <Activity className="w-4 h-4 text-emerald-400 animate-pulse" /> Unified Autonomy Consensus Board
                  </h3>
                  <p className="text-[11px] text-slate-400 font-mono">The AI Boardroom sets, optimizes, allocates, and targets company functions automatically.</p>
                </div>
                
                <div className="flex flex-wrap items-center gap-2">
                  <button 
                    onClick={() => {
                      setRevenueBase(prev => prev + 500000);
                      triggerToast("💰 Liquid injection of USD 500,000 committed to CFO Ledger.");
                    }}
                    className="px-3 py-1.5 bg-slate-900 text-[10px] text-slate-350 border border-slate-850 hover:bg-slate-850 hover:text-white rounded-lg font-mono font-bold"
                  >
                    + INJECT CAPITAL
                  </button>
                  <button 
                    onClick={() => {
                      setTotalAgentsRunning(prev => prev + 5);
                      triggerToast("🤖 Initialized 5 new autonomous micro-services in the background queue.");
                    }}
                    className="px-3 py-1.5 bg-[#FF007A] text-[10px] text-white hover:bg-pink-700 rounded-lg font-mono font-bold"
                  >
                    🚀 LAUNCH AD-HOC SWARMS
                  </button>
                </div>
              </div>

              {/* CEO AI TARGETS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* 👑 CEO AI PANEL */}
                <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-3.5 hover:border-amber-400/30 transition-all relative">
                  <div className="absolute top-4 right-4 text-xs font-mono text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded-lg">
                    EXECUTIVE MODEL v63
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">👑</span>
                    <div>
                      <h4 className="text-xs font-mono font-black uppercase text-amber-450">AI CEO — Master Strategic Oracle</h4>
                      <p className="text-[10px] text-slate-500">Formulates weekly operational benchmarks based on multi-region performance metrics.</p>
                    </div>
                  </div>

                  <div className="bg-slate-900/60 p-3.5 border border-slate-850 rounded-xl space-y-2">
                    <span className="text-[9px] font-mono text-slate-400 block uppercase font-bold tracking-wider">Active Strategic Goals:</span>
                    <ul className="space-y-2 text-xs text-slate-300">
                      {ceoGoals.map((g, i) => (
                        <li key={i} className="flex gap-2.5 items-start">
                          <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                          <span>{g}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[9px] font-mono text-slate-500 block uppercase font-bold">Override Custom CEO Prompt:</span>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        value={ceoInputMsg}
                        onChange={(e) => setCeoInputMsg(e.target.value)}
                        placeholder="e.g. Expand to Frankfurt Cybersecurity and cut USD 50,000 from marketing..."
                        className="flex-1 bg-slate-900 border border-slate-800 text-xs px-3 py-1.5 rounded-xl text-slate-200 font-mono outline-hidden focus:border-amber-400"
                      />
                      <button 
                        onClick={() => {
                          if (!ceoInputMsg.trim()) return;
                          setCeoGoals(prev => [`🎯 CEO COMMAND: "${ceoInputMsg}"`, ...prev.slice(0, 2)]);
                          setCeoInputMsg("");
                          triggerToast("👑 Custom CEO target injected into the local ledger.");
                        }}
                        className="px-3 bg-amber-400 hover:bg-amber-500 text-slate-950 font-mono font-black text-xs rounded-xl"
                      >
                        RE-TARGET
                      </button>
                    </div>
                    <button 
                      onClick={() => handleTriggerAutonomousPlanning("CEO")}
                      disabled={isAiProcessing}
                      className="w-full py-2 bg-slate-900 text-amber-400 border border-amber-500/20 hover:bg-slate-850 font-mono font-black text-[11px] rounded-xl flex items-center justify-center gap-1.5"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isAiProcessing ? "animate-spin" : ""}`} />
                      GENERATE AUTONOMOUS GOALS VIA AI
                    </button>
                  </div>
                </div>

                {/* 💰 CFO AI PANEL */}
                <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-3.5 hover:border-emerald-400/30 transition-all relative">
                  <div className="absolute top-4 right-4 text-xs font-mono text-emerald-450 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-lg">
                    FINANCE MODEL v63
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">💰</span>
                    <div>
                      <h4 className="text-xs font-mono font-black uppercase text-emerald-450">AI CFO — Capital Allocation Vault</h4>
                      <p className="text-[10px] text-slate-500">Monitors exchange dynamics to leverage localized cash reserves.</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <span className="text-[9px] font-mono text-slate-400 block uppercase font-bold tracking-wider">Current Sector Budgets:</span>
                    <div className="grid grid-cols-2 gap-3.5">
                      <div className="p-2.5 bg-slate-900/60 border border-slate-850 rounded-xl">
                        <span className="text-[10px] text-slate-400 block font-mono">Research & Dev</span>
                        <span className="text-sm font-black text-white font-mono mt-0.5">{formatValue(cfoAllocations.researchDevelopment)}</span>
                      </div>
                      <div className="p-2.5 bg-slate-900/60 border border-slate-850 rounded-xl">
                        <span className="text-[10px] text-slate-400 block font-mono">Marketing Swarms</span>
                        <span className="text-sm font-black text-white font-mono mt-0.5">{formatValue(cfoAllocations.marketingSwarming)}</span>
                      </div>
                      <div className="p-2.5 bg-slate-900/60 border border-slate-850 rounded-xl">
                        <span className="text-[10px] text-slate-400 block font-mono">Workforce Salaries</span>
                        <span className="text-sm font-black text-white font-mono mt-0.5">{formatValue(cfoAllocations.autonomousWorkforce)}</span>
                      </div>
                      <div className="p-2.5 bg-slate-900/60 border border-slate-850 rounded-xl">
                        <span className="text-[10px] text-slate-400 block font-mono">Fortress Auditing</span>
                        <span className="text-sm font-black text-white font-mono mt-0.5">{formatValue(cfoAllocations.cyberFortressOps)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 pt-1">
                    <button 
                      onClick={() => handleTriggerAutonomousPlanning("CFO")}
                      disabled={isAiProcessing}
                      className="w-full py-2 bg-slate-900 text-emerald-450 border border-emerald-500/20 hover:bg-slate-850 font-mono font-black text-[11px] rounded-xl flex items-center justify-center gap-1.5"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isAiProcessing ? "animate-spin" : ""}`} />
                      AUTONOMOUSLY RE-BALANCED RESERVES VIA AI
                    </button>
                    <span className="text-[9px] text-slate-500 block text-center font-mono italic">Hedging active over: INR, USD, AED, EUR nodes.</span>
                  </div>
                </div>

              </div>

              {/* CMO & COO SPLIT ROWS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* 🔊 CMO AI CAMPAIGNS */}
                <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-3.5 hover:border-pink-500/30 transition-all">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">🔊</span>
                      <div>
                        <h4 className="text-xs font-mono font-black uppercase text-pink-500">AI CMO — Marketing Swarms</h4>
                        <p className="text-[10px] text-slate-500">Deploys automated multi-lingual content targeting systems.</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleTriggerAutonomousPlanning("CMO")}
                      className="px-2.5 py-1 bg-slate-900 text-pink-400 border border-pink-500/10 hover:bg-slate-850 text-[10px] font-mono font-black rounded-lg"
                    >
                      + ADD NEW CAMPAIGN
                    </button>
                  </div>

                  <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                    {cmoCampaigns.map(c => (
                      <div key={c.id} className="p-2.5 bg-slate-900/60 border border-slate-850 rounded-xl space-y-1">
                        <div className="flex justify-between text-xs font-bold">
                          <span className="text-slate-200 truncate pr-2 max-w-[200px]">{c.title}</span>
                          <span className="text-pink-400 font-mono text-[11px]">{c.status}</span>
                        </div>
                        <div className="flex justify-between text-[10px] text-slate-450 font-mono">
                          <span>Target: {c.channel}</span>
                          <span className="text-amber-400">{c.localization}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ⚙️ COO TASK PIPELINES */}
                <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-3.5 hover:border-indigo-500/30 transition-all">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">⚙️</span>
                      <div>
                        <h4 className="text-xs font-mono font-black uppercase text-indigo-400">AI COO — Task Automation Matrix</h4>
                        <p className="text-[10px] text-slate-500">Programmatically issues and tracks operations for virtual employees.</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleTriggerAutonomousPlanning("COO")}
                      className="px-2.5 py-1 bg-slate-900 text-indigo-400 border border-indigo-500/10 hover:bg-slate-850 text-[10px] font-mono font-black rounded-lg"
                    >
                      + DELEGATE TASK
                    </button>
                  </div>

                  <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                    {cooTaskQueue.map(t => (
                      <div key={t.id} className="p-2.5 bg-slate-900/60 border border-slate-850 rounded-xl space-y-1">
                        <div className="flex justify-between text-xs font-bold">
                          <span className="text-slate-100 truncate pr-2 max-w-[180px]">{t.task}</span>
                          <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                            t.status === "COMPLETED" ? "bg-emerald-500/10 text-emerald-450" : "bg-amber-500/10 text-amber-450"
                          }`}>{t.status}</span>
                        </div>
                        <div className="flex justify-between text-[10px] text-slate-450 font-mono">
                          <span>Assigned to: {t.assignedTo}</span>
                          <span className="text-rose-500 font-bold">{t.priority}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* EXECUTIVE CHAT CONVERSATION LOGS */}
              <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-3">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-mono font-black uppercase text-slate-400 flex items-center gap-1.5">
                    <Terminal className="text-yellow-500 w-4 h-4 animate-pulse" /> Live Executive Consensus Feed [Lag-Free Matrix]
                  </h4>
                  <span className="text-[9px] font-mono text-slate-500">AES-256 ENCRYPTED COMM</span>
                </div>
                <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-850 font-mono text-xs text-slate-300 space-y-2 max-h-52 overflow-y-auto select-none">
                  {aiDiscussionLogs.map((log, i) => (
                    <div key={i} className="leading-relaxed whitespace-pre-line border-b border-slate-950 pb-1.5 last:border-0 last:pb-0">
                      {log}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 2: GLOBAL DIGITAL TWIN SIMULATOR */}
          {/* ========================================================== */}
          {activeSubTab === "digitalTwin" && (
            <div className="space-y-6 animate-fadeIn text-left">
              
              <div className="p-4 bg-slate-900/30 border border-slate-900 rounded-2xl space-y-1.5">
                <h3 className="text-sm font-black text-amber-400 uppercase tracking-wider font-mono flex items-center gap-2">
                  <Globe className="w-5 h-5 text-indigo-400 animate-spin" style={{ animationDuration: '24s' }} /> Pure Digital Twin Simulation Matrix
                </h3>
                <p className="text-[11px] text-slate-400 font-mono">A complete virtual simulation of the sovereign company, projecting future growth, evaluating node bottlenecks, and modeling risk factors.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* INTERACTIVE CONTROLS CONTAINER */}
                <div className="p-5 bg-slate-950 border border-slate-900 rounded-2xl space-y-4">
                  <span className="text-xs font-mono font-black uppercase text-slate-350 block">Simulation Variables & Weight Parameters</span>

                  {/* Operational Multiplier Slider */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-slate-400">Operational Speed Modifier:</span>
                      <span className="text-amber-400 font-bold">{twinSpeed.toFixed(1)}x Speed</span>
                    </div>
                    <input 
                      type="range" 
                      min="0.5" 
                      max="3.0" 
                      step="0.1" 
                      value={twinSpeed}
                      onChange={(e) => {
                        setTwinSpeed(parseFloat(e.target.value));
                        triggerToast(`⚡ Operational simulation speed tuned to ${e.target.value}x!`);
                      }}
                      className="w-full accent-amber-400"
                    />
                    <span className="text-[9px] text-slate-500 block">Higher factors boost simulated transaction velocity but increase artificial system workloads.</span>
                  </div>

                  {/* Simulated Node Load Slider */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-slate-400 font-mono">Base Simulated Node Load:</span>
                      <span className="text-rose-400 font-bold">{simulationNodeLoad}% Usage</span>
                    </div>
                    <input 
                      type="range" 
                      min="10" 
                      max="100" 
                      step="5" 
                      value={simulationNodeLoad}
                      onChange={(e) => setSimulationNodeLoad(parseInt(e.target.value))}
                      className="w-full accent-indigo-500"
                    />
                    <span className="text-[9px] text-slate-500 block">Toggles mock regional processing requests from India Surat diamond exporters and UAE properties.</span>
                  </div>

                  {/* Predicted 12-Month Factor */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-slate-400">12-Month Projected Growth Vector:</span>
                      <span className="text-[#00E5FF] font-bold">{predictedGrowthVal.toFixed(2)}x Growth</span>
                    </div>
                    <input 
                      type="range" 
                      min="1.0" 
                      max="2.5" 
                      step="0.05" 
                      value={predictedGrowthVal}
                      onChange={(e) => {
                        setPredictedGrowthVal(parseFloat(e.target.value));
                        triggerToast(`📈 Enterprise scaling vector estimated at ${e.target.value}x.`);
                      }}
                      className="w-full accent-[#00E5FF]"
                    />
                  </div>

                  <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-850 space-y-2">
                    <span className="text-[10px] font-mono text-slate-400 block font-bold">SIMULATION METRICS OVERVIEW:</span>
                    <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                      <span>Base Budget Cap: {formatValue(revenueBase)}</span>
                      <span className="text-right text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-emerald-400 font-bold">Growth: +{(predictedGrowthVal * 100 - 100).toFixed(0)}%</span>
                      <span>Target Bandwidth: {Math.round(operationalLoad * twinSpeed)} Gb/s</span>
                      <span className="text-right">Swerve Latency: ~{Math.round(14 / twinSpeed)}ms</span>
                    </div>
                  </div>
                </div>

                {/* DIGITAL TWIN VISUAL DASHBOARD */}
                <div className="p-5 bg-slate-950 border border-slate-900 rounded-2xl space-y-4">
                  <span className="text-xs font-mono font-black uppercase text-slate-350 block">Regional Digital Twin Live State</span>

                  <div className="space-y-3 font-mono text-xs">
                    
                    {/* INDIA NODE TWIN */}
                    <div className="p-3 bg-slate-900/40 border border-slate-850 rounded-xl space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-100 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded bg-amber-400 animate-pulse" /> India Central Node [Surat SEZ]
                        </span>
                        <span className="text-emerald-450 font-bold">ONLINE</span>
                      </div>
                      <div className="flex justify-between text-[10px] text-slate-500">
                        <span>Simulated Inflows: {formatValue(getSimulatedForecast(1250000))}</span>
                        <span className="text-amber-450">Active Swarms: {Math.round(18 * twinSpeed)}</span>
                      </div>
                    </div>

                    {/* US NODE TWIN */}
                    <div className="p-3 bg-slate-900/40 border border-slate-850 rounded-xl space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-100 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded bg-pink-500 animate-pulse" /> USA Gateway Node [Delaware]
                        </span>
                        <span className="text-emerald-450 font-bold">ONLINE</span>
                      </div>
                      <div className="flex justify-between text-[10px] text-slate-500">
                        <span>Simulated Inflows: {formatValue(getSimulatedForecast(1500000))}</span>
                        <span className="text-pink-400">Active Swarms: {Math.round(12 * twinSpeed)}</span>
                      </div>
                    </div>

                    {/* UAE NODE TWIN */}
                    <div className="p-3 bg-slate-900/40 border border-slate-850 rounded-xl space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-100 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded bg-[#00E5FF] animate-pulse" /> UAE Marina Finance Node [Dubai]
                        </span>
                        <span className="text-emerald-450 font-bold">ONLINE</span>
                      </div>
                      <div className="flex justify-between text-[10px] text-slate-500">
                        <span>Simulated Inflows: {formatValue(getSimulatedForecast(850000))}</span>
                        <span className="text-[#00E5FF]">Active Swarms: {Math.round(8 * twinSpeed)}</span>
                      </div>
                    </div>

                    {/* EU SECURE TWIN */}
                    <div className="p-3 bg-slate-900/40 border border-slate-850 rounded-xl space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-100 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded bg-indigo-500 animate-pulse" /> EU Security Node [Frankfurt]
                        </span>
                        <span className="text-emerald-450 font-bold">ONLINE</span>
                      </div>
                      <div className="flex justify-between text-[10px] text-slate-500">
                        <span>Simulated Inflows: {formatValue(getSimulatedForecast(350000))}</span>
                        <span className="text-indigo-400">Active Swarms: {Math.round(4 * twinSpeed)}</span>
                      </div>
                    </div>

                  </div>
                </div>

              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 3: AI AGENT MARKETPLACE */}
          {/* ========================================================== */}
          {activeSubTab === "marketplace" && (
            <div className="space-y-6 animate-fadeIn text-left">
              
              <div className="p-4 bg-slate-900/30 border border-slate-900 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-black text-amber-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <ShoppingCart className="w-5 h-5 text-emerald-450" /> Sovereignty Agent Creator & Reuse Marketplace
                  </h3>
                  <p className="text-[11px] text-slate-400 font-mono">Synthesize custom software or analytical agents, specify logical workflows, and launch them immediately into the network stream.</p>
                </div>
              </div>

              {/* INTEGRATED CUSTOM AGENT SYNTHESIZER */}
              <div className="p-5 bg-slate-950 border border-slate-900 rounded-2xl space-y-4">
                <span className="text-xs font-mono font-black uppercase text-amber-450 flex items-center gap-1.5">
                  <Plus className="w-4 h-4 text-emerald-450" /> Synthesize New Custom AI Agent Block
                </span>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-slate-500 block uppercase font-bold">Agent Identifier Name:</span>
                    <input 
                      type="text" 
                      value={newAgentName}
                      onChange={(e) => setNewAgentName(e.target.value)}
                      placeholder="e.g. Surat Diamond Prospector..."
                      className="w-full bg-slate-900 border border-slate-850 text-xs px-3 py-2.5 rounded-xl text-slate-100 font-mono outline-hidden focus:border-amber-400"
                    />
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-slate-500 block uppercase font-bold">Select Domain Niche:</span>
                    <select
                      value={newAgentCategory}
                      onChange={(e: any) => setNewAgentCategory(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-850 text-xs px-3 py-2.5 rounded-xl text-slate-100 font-mono outline-hidden focus:border-amber-400"
                    >
                      <option value="SEO Agent">SEO Agent</option>
                      <option value="Sales Agent">Sales Agent</option>
                      <option value="Customer Support Agent">Customer Support Agent</option>
                      <option value="Finance Agent">Finance Agent</option>
                      <option value="Content Creator Agent">Content Creator Agent</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-slate-500 block uppercase font-bold">Operational Workflow Mandate:</span>
                    <input 
                      type="text" 
                      value={newAgentDesc}
                      onChange={(e) => setNewAgentDesc(e.target.value)}
                      placeholder="e.g. Auto scrapes jeweler portals daily..."
                      className="w-full bg-slate-900 border border-slate-850 text-xs px-3 py-2.5 rounded-xl text-slate-100 font-mono outline-hidden focus:border-amber-400"
                    />
                  </div>

                </div>

                <button 
                  onClick={handleSynthesizeCustomAgent}
                  className="w-full py-2.5 bg-gradient-to-r from-amber-400 via-emerald-500 to-[#00E5FF] text-slate-950 font-mono font-black text-xs rounded-xl hover:scale-102 transition-all shadow-md"
                >
                  🧬 COMPILE AGENT CONTEXT & LAUNCH INTO DEPLOYED SUITE
                </button>
              </div>

              {/* CURRENT ACTIVE AGENTS GRID */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {marketAgents.map(agent => (
                  <div key={agent.id} className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-3.5 hover:border-indigo-500/30 transition-all text-left">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-2.5">
                        <span className="text-2xl p-2 bg-slate-900 rounded-xl">{agent.avatar}</span>
                        <div>
                          <h4 className="text-xs font-mono font-black text-slate-100">{agent.name}</h4>
                          <span className="text-[10px] text-[#00E5FF] font-mono font-bold">{agent.category}</span>
                        </div>
                      </div>
                      <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full font-bold ${
                        agent.status === "Active" ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"
                      }`}>{agent.status}</span>
                    </div>

                    <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{agent.description}</p>

                    <div className="pt-2 border-t border-slate-900 flex justify-between text-[10px] font-mono text-slate-500">
                      <span>Execution Cost: ${agent.costPerTransaction}/tx</span>
                      <span className="text-amber-400 font-bold">Score: {agent.efficiency}%</span>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 4: ENTERPRISE ANALYTICS HUB */}
          {/* ========================================================== */}
          {activeSubTab === "analytics" && (
            <div className="space-y-6 animate-fadeIn text-left">
              
              <div className="p-4 bg-slate-900/30 border border-slate-900 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-black text-amber-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <PieChart className="w-5 h-5 text-rose-500" /> Executive Analytics Hub & Growth Forecasting
                  </h3>
                  <p className="text-[11px] text-slate-400 font-mono">Advanced real-time risk simulation, metrics modeling, and executive report building.</p>
                </div>
              </div>

              <div className="flex gap-2.5 bg-slate-950 p-2 border border-slate-900 rounded-2xl max-w-sm">
                {(["kpi", "forecasting", "risk"] as const).map(m => (
                  <button
                    key={m}
                    onClick={() => {
                      setAnalyticalMode(m);
                      triggerToast(`📊 Switched analytics viewport to: ${m.toUpperCase()}`);
                    }}
                    className={`flex-1 py-1.5 text-[10px] font-mono font-black rounded-lg transition-all ${
                      analyticalMode === m 
                        ? "bg-slate-900 text-[#00E5FF] border border-[#00E5FF]/20" 
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {m.toUpperCase()}
                  </button>
                ))}
              </div>

              {analyticalMode === "kpi" && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fadeIn">
                  
                  <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl hover:border-amber-400/20 transition-all space-y-2">
                    <span className="text-[10px] font-mono text-slate-500 block uppercase font-bold">Node Market Share Metrics</span>
                    <ul className="space-y-2 text-xs font-mono">
                      {regionalMetrics.map((r, idx) => (
                        <li key={idx} className="flex justify-between border-b border-slate-900 pb-1.5 last:border-0 last:pb-0">
                          <span className="text-slate-350">{r.region.split("-")[0]}</span>
                          <span className="font-bold text-[#00E5FF]">{r.share}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl hover:border-amber-400/20 transition-all space-y-2">
                    <span className="text-[10px] font-mono text-slate-500 block uppercase font-bold">Operational Traffic Load</span>
                    <ul className="space-y-2 text-xs font-mono">
                      {regionalMetrics.map((r, idx) => (
                        <li key={idx} className="flex justify-between border-b border-slate-900 pb-1.5 last:border-0 last:pb-0">
                          <span className="text-slate-350">{r.region.split("-")[0]}</span>
                          <span className={`font-bold ${r.load === "High" ? "text-rose-400" : "text-emerald-400"}`}>{r.load}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl hover:border-amber-400/20 transition-all space-y-2">
                    <span className="text-[10px] font-mono text-slate-500 block uppercase font-bold">Node Compliance Grade</span>
                    <ul className="space-y-2 text-xs font-mono">
                      {regionalMetrics.map((r, idx) => (
                        <li key={idx} className="flex justify-between border-b border-slate-900 pb-1.5 last:border-0 last:pb-0">
                          <span className="text-slate-450">{r.region.split("-")[0]}</span>
                          <span className="font-bold text-amber-400">{r.rating} Verified</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              )}

              {analyticalMode === "risk" && (
                <div className="p-5 bg-slate-950 border border-slate-900 rounded-2xl space-y-4 animate-fadeIn">
                  <span className="text-xs font-mono font-black text-rose-500 uppercase block">Global Enterprise Risk and Threat Heatmap</span>
                  
                  <div className="space-y-2.5">
                    {regionalMetrics.map((m, idx) => (
                      <div key={idx} className="p-3 bg-slate-900/60 border border-slate-850 rounded-xl flex items-center justify-between font-mono text-xs">
                        <div>
                          <span className="font-bold text-slate-100">{m.region}</span>
                          <p className="text-[9px] text-slate-500 mt-0.5">Active monitoring keys: {m.activeSwarms} swarm decoders online.</p>
                        </div>
                        <span className="px-3 py-1 bg-emerald-500/10 text-emerald-450 text-[10px] font-bold rounded-lg uppercase">
                          {m.risk}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {analyticalMode === "forecasting" && (
                <div className="p-5 bg-slate-950 border border-slate-900 rounded-2xl space-y-4 animate-fadeIn">
                  
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-mono font-black text-[#00E5FF] uppercase block">AI Forecasting Simulation Platform</span>
                    <button 
                      onClick={handleGenerateExecutiveReport}
                      disabled={isAiProcessing}
                      className="px-3 py-1 bg-[#00E5FF] hover:bg-[#00c2d9] text-slate-950 text-[10px] font-bold font-mono rounded-lg flex items-center gap-1"
                    >
                      <RefreshCw className={isAiProcessing ? "animate-spin" : ""} /> GENERATE DETAILED AI REPORT
                    </button>
                  </div>

                  {reportResult ? (
                    <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-850 font-mono text-xs text-slate-200 leading-relaxed whitespace-pre-wrap select-text max-h-80 overflow-y-auto">
                      {reportResult}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-xs text-slate-500 font-mono italic">
                      No report generated yet. Click the button above to request the AI Risk Officer to compute a target scenario.
                    </div>
                  )}

                </div>
              )}

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 5: SELF-IMPROVING AGENT FRAMEWORK */}
          {/* ========================================================== */}
          {activeSubTab === "selfImprovement" && (
            <div className="space-y-6 animate-fadeIn text-left">
              
              <div className="p-4 bg-slate-900/30 border border-slate-900 rounded-2xl space-y-1.5">
                <h3 className="text-sm font-black text-amber-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                  <Zap className="w-5 h-5 text-yellow-500 animate-pulse" /> Self-Improving Gradient Training Framework
                </h3>
                <p className="text-[11px] text-slate-400 font-mono">Synthesizes and optimizes weight variables automatically, raising customer support conversion and agent operational coefficients.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* TRAINING CONTROLLER */}
                <div className="p-5 bg-slate-950 border border-slate-900 rounded-2xl space-y-4.5">
                  <span className="text-xs font-mono font-black uppercase text-slate-350 block">Training Controls & Calibration</span>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-slate-450">Compiler Speed Multiplier:</span>
                      <span className="text-yellow-400 font-bold">{trainingSpeedFactor}x Speed</span>
                    </div>
                    <div className="flex gap-2">
                      {[1, 5, 10, 50, 100].map(speed => (
                        <button
                          key={speed}
                          onClick={() => {
                            setTrainingSpeedFactor(speed);
                            triggerToast(`⚡ Optimization loop speed factor set to ${speed}x!`);
                          }}
                          className={`flex-1 py-1 text-[10px] font-mono rounded ${
                            trainingSpeedFactor === speed ? "bg-amber-400 text-slate-950 font-bold" : "bg-slate-900 text-slate-400 hover:text-slate-200"
                          }`}
                        >
                          {speed}x
                        </button>
                      ))}
                    </div>
                    <span className="text-[9px] text-slate-500 block font-mono">100x speed completes optimization cycles immediately, increasing support intelligence in seconds.</span>
                  </div>

                  <button 
                    onClick={handleSimulateSelfImprovementLoop}
                    disabled={isTrainingSimulatorRunning}
                    className="w-full py-2.5 bg-yellow-450 hover:bg-yellow-500 text-slate-950 text-xs font-mono font-black rounded-xl shadow-md flex items-center justify-center gap-2"
                  >
                    <RefreshCw className={isTrainingSimulatorRunning ? "animate-spin" : ""} /> COMMENCE SYSTEM TRAINING DEPLOYMENT
                  </button>
                </div>

                {/* SIMULATION TRAINING LOG */}
                <div className="p-5 bg-slate-950 border border-slate-900 rounded-2xl space-y-3.5">
                  <span className="text-xs font-mono font-black text-slate-350 block uppercase">Cybernetic Trainer Feed [Decentralized Ledger]</span>
                  
                  <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-850 font-mono text-[11px] text-slate-350 space-y-2 max-h-56 overflow-y-auto select-none">
                    {trainingLog.map((log, i) => (
                      <div key={i} className="line-clamp-2">
                        {log}
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}
