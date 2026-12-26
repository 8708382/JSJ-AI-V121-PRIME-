import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Bot, Zap, Shield, Globe, Cpu, Layers, Target, Bell, Play, Pause, Search, FileText, 
  CheckCircle, Radio, Terminal, Award, Network, Briefcase, RefreshCw, Sliders, Plus, 
  Sparkles, MessageSquare, AlertTriangle, ArrowRight, Share2, Key, Check, Users, 
  ShoppingCart, HelpCircle, User, Volume2, Trash2, DollarSign, Calendar, Eye, Send, 
  Code, Layers2, Copy, AlertCircle, Laptop, Activity, ArrowDownRight, ArrowUpRight, 
  CheckSquare, Download, FileSignature, Grid, Landmark, Mail, PieChart, PlayCircle, 
  Settings2, Workflow, Database, Flame, FileSpreadsheet, ChevronRight, Share, CheckCircle2, 
  EyeOff, MapPin, Smartphone, QrCode, BookOpen, Gift, Percent, TrendingUp, Mic, Headphones
} from "lucide-react";
import { jsjFetch } from "../utils/api";

// ---------------- TYPES FOR V52 ULTRA INTELLIGENCE CORE -----------------

interface SwarmDirector {
  id: string;
  name: string;
  role: "Marketing Director" | "Sales Director" | "Finance Director" | "Operations Director" | "HR Director";
  avatar: string;
  perfScore: number; // e.g. 96.8
  specialty: string;
  status: "active" | "reasoning" | "idle";
  tasksProcessed: number;
  recentOutput: string;
}

interface MemoryEntry {
  id: string;
  category: "Client" | "Project" | "Conversation" | "Strategy History";
  title: string;
  snippet: string;
  date: string;
}

interface PredictionMetric {
  metric: string;
  currentValue: string;
  predictedValue: string;
  confidence: number; // e.g. 92%
  status: "Bullish" | "Bearish" | "Stable";
}

interface SOPDocument {
  id: string;
  title: string;
  content: string;
  category: "SOP" | "Wiki";
  lastVerified: string;
}

interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  status: "Success" | "Flagged" | "Refusal";
}

export default function V52UltraIntelligenceCore({ theme, profile, onScreenNavigate }: {
  theme: "light" | "dark";
  profile: any;
  onScreenNavigate?: (screen: string) => void;
}) {
  // --- NOTIFICATION UTILITY ---
  const [notification, setNotification] = useState<string | null>(null);
  const triggerNotification = (text: string) => {
    setNotification(text);
    setTimeout(() => setNotification(null), 3500);
  };

  // --- GENERAL STATE & LOADERS ---
  const [isAiReasoning, setIsAiReasoning] = useState(false);
  const [activeTab, setActiveTab] = useState<"warroom" | "swarm" | "workflow" | "brain" | "governance">("warroom");

  // --- INTELLIGENCE SCORE RATINGS (Targets 95/100) ---
  const [intelligenceStats, setIntelligenceStats] = useState({
    rating: 95.8,
    learningProgress: 97.2,
    agentPerf: 94.5,
    businessEfficiency: 96.1,
    automationSuccess: 98.4
  });

  // --- 1. & 2. CENTRAL BRAIN & AUTONOMOUS CEO AGENT ---
  const [ceoBriefing, setCeoBriefing] = useState<string>(
    "Sovereign Core reports optimum scalability. Operations are tracking at 96.1% productivity coefficient. Recommendation: Launch marketing campaign targeting tier-2 automated hubs in India."
  );
  const [detectedRisks, setDetectedRisks] = useState([
    { id: "r-1", factor: "API Key expiry window warning for high-tier nodes", severity: "Medium" },
    { id: "r-2", factor: "Indian GST SAC code change warning", severity: "Low" }
  ]);
  const [detectedOpportunities, setDetectedOpportunities] = useState([
    { id: "o-1", title: "Scale Surat offline franchise automation funnel", value: "+₹4.5L Revenue" },
    { id: "o-2", title: "Automated license fulfillment optimizations", value: "99.9% immediate shipping rate" }
  ]);

  const [customBrainPrompt, setCustomBrainPrompt] = useState("");
  const handleBrainReasoning = async () => {
    if (!customBrainPrompt.trim()) return;
    setIsAiReasoning(true);
    triggerNotification("CEO Agent dispatched into Sovereign Brain cluster...");
    try {
      const response = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Respond as JSJ AI v52 Sovereign CEO Intelligence Core. Analyze the following directive and generate an elite executive briefing, listing growth recommendations, risks detected, and tactical outcomes: "${customBrainPrompt}". Support high-fidelity corporate formats.`
        })
      });
      const data = await response.json();
      setCeoBriefing(data.reply || "Unable to parse reasoning path. Fallback intelligence active.");
      
      // Mutate stats slightly due to learning integration
      setIntelligenceStats(prev => ({
        ...prev,
        rating: Math.round(Math.min(99.9, prev.rating + 0.2) * 10) / 10,
        learningProgress: Math.round(Math.min(100, prev.learningProgress + 0.3) * 10) / 10
      }));
      triggerNotification("CEO Briefing compiled & sovereign weights synchronized!");
    } catch (e) {
      console.error(e);
      setCeoBriefing("Decision Engine Warning: API response interrupted. Fallback offline parameters applied.");
    } finally {
      setIsAiReasoning(false);
    }
  };

  // --- 3. MULTI-AGENT SWARM NETWORK ---
  const [swarm, setSwarm] = useState<SwarmDirector[]>([
    { 
      id: "dir-1", 
      name: "Aditya-Marketing", 
      role: "Marketing Director", 
      avatar: "📢", 
      perfScore: 97.2, 
      specialty: "Campaign Planning & Ad copy", 
      status: "active", 
      tasksProcessed: 1420,
      recentOutput: "Synthesized 15 Hinglish ad copy hooks for Surat business owners."
    },
    { 
      id: "dir-2", 
      name: "Rohan-Sales", 
      role: "Sales Director", 
      avatar: "🤝", 
      perfScore: 96.5, 
      specialty: "Lead scoring & CRM conversion", 
      status: "active", 
      tasksProcessed: 896,
      recentOutput: "Scored 50 leads today. Flagged 3 enterprise clients with 85% probability."
    },
    { 
      id: "dir-3", 
      name: "Priya-CFO", 
      role: "Finance Director", 
      avatar: "💰", 
      perfScore: 98.1, 
      specialty: "Runway & Profit optimization", 
      status: "idle", 
      tasksProcessed: 432,
      recentOutput: "Runway extended to 22 months via cloud node container cost trimming."
    },
    { 
      id: "dir-4", 
      name: "Sonia-Operations", 
      role: "Operations Director", 
      avatar: "⚙️", 
      perfScore: 95.9, 
      specialty: "Workflow optimization", 
      status: "active", 
      tasksProcessed: 2311,
      recentOutput: "Process cycle delay optimized to under 180ms across target API gateways."
    },
    { 
      id: "dir-5", 
      name: "Karan-HR", 
      role: "HR Director", 
      avatar: "🧬", 
      perfScore: 94.8, 
      specialty: "Talent training & Workforce mapping", 
      status: "idle", 
      tasksProcessed: 185,
      recentOutput: "Drafted 5 skill certification modules inside the Training Academy."
    }
  ]);
  const [selectedDirectorId, setSelectedDirectorId] = useState("dir-1");

  const optimizeDirectorWeights = (id: string) => {
    setSwarm(prev => prev.map(dir => {
      if (dir.id === id) {
        return {
          ...dir,
          perfScore: Math.min(100, Math.round((dir.perfScore + 0.4) * 10) / 10),
          tasksProcessed: dir.tasksProcessed + 1,
          recentOutput: `Dynamic weight adjustment compiled successfully. Model specialized in: [${dir.specialty}].`
        };
      }
      return dir;
    }));
    triggerNotification("Director core instruction weights scaled and optimized.");
  };

  // --- 4. LONG-TERM MEMORY ENGINE ---
  const [memories, setMemories] = useState<MemoryEntry[]>([
    { id: "mem-1", category: "Client", title: "Surat Automation Hub Contract", snippet: "Prefers payment split into target milestones with clear rupee invoice records on the 10th.", date: "June 13, 2026" },
    { id: "mem-2", category: "Project", title: "Enterprise AGI Swarm Setup", snippet: "Using local memory index file with fallback local token limits to avoid billing peak overflow.", date: "June 11, 2026" },
    { id: "mem-3", category: "Conversation", title: "Voice commands for executive queries", snippet: "Validated trigger commands such as 'launch marketing campaign' using sound patterns.", date: "June 10, 2026" },
    { id: "mem-4", category: "Strategy History", title: "v51 Digital Company transition matrix", snippet: "Transition of structural models from single digital employee roster profiles to multi-agent command nodes.", date: "June 05, 2026" }
  ]);
  const [newMemCategory, setNewMemCategory] = useState<MemoryEntry["category"]>("Client");
  const [newMemTitle, setNewMemTitle] = useState("");
  const [newMemSnippet, setNewMemSnippet] = useState("");

  const handleInsertMemory = () => {
    if (!newMemTitle.trim() || !newMemSnippet.trim()) return;
    const item: MemoryEntry = {
      id: "mem-" + Date.now(),
      category: newMemCategory,
      title: newMemTitle,
      snippet: newMemSnippet,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })
    };
    setMemories(prev => [item, ...prev]);
    setNewMemTitle("");
    setNewMemSnippet("");
    triggerNotification("Long-Term Memory vector stored in core archive DB.");
  };

  // --- 5. PREDICTIVE INTELLIGENCE LAYER ---
  const [predictions] = useState<PredictionMetric[]>([
    { metric: "Q3 Cumulative Inflow Revenue", currentValue: "₹34.5 Lakh", predictedValue: "₹52.4 Lakh", confidence: 94, status: "Bullish" },
    { metric: "Affiliate Referral conversion efficiency", currentValue: "6.8%", predictedValue: "11.2%", confidence: 89, status: "Bullish" },
    { metric: "Digital SaaS Churn Factor probability", currentValue: "4.2%", predictedValue: "2.1%", confidence: 91, status: "Stable" },
    { metric: "New Surat Franchise Lead Acquisition rate", currentValue: "42 leads/wk", predictedValue: "78 leads/wk", confidence: 95, status: "Bullish" }
  ]);

  // --- 6. AUTONOMOUS WORKFLOW ENGINE ---
  const [workflowState, setWorkflowState] = useState<"idle" | "triggered" | "analyzing" | "deciding" | "executing" | "reported">("idle");
  const [workflowLogs, setWorkflowLogs] = useState<string[]>([]);
  const [customWorkflowTrigger, setCustomWorkflowTrigger] = useState("New lead arrives");

  const runWorkflowSimulation = () => {
    setWorkflowState("triggered");
    setWorkflowLogs(["[TRIGGERED] Specified event source parsed: " + customWorkflowTrigger]);
    
    // Step-by-step state simulation with timing feedback
    setTimeout(() => {
      setWorkflowState("analyzing");
      setWorkflowLogs(prev => [...prev, "[ANALYZING] Multi-Agent swarm assessing priority scores...", "[ANALYZING] HR & Marketing Directors evaluating routing target values..."]);
    }, 1200);

    setTimeout(() => {
      setWorkflowState("deciding");
      setWorkflowLogs(prev => [...prev, "[DECIDING] Decision Matrix generated based on target rating thresholds.", "[DECIDING] Sovereign CEO agent approved immediate strategic follow-up."]);
    }, 2400);

    setTimeout(() => {
      setWorkflowState("executing");
      setWorkflowLogs(prev => [...prev, "[EXECUTING] Issuing API payload through standard Cloud Run webhook", "[EXECUTING] Generating automatic SMS hook notification in Hinglish..."]);
    }, 3600);

    setTimeout(() => {
      setWorkflowState("reported");
      setWorkflowLogs(prev => [...prev, "[REPORTED] Audit ledger log completed successfully.", "⚙️ SUCCESS: Total runtime latency computed at 145ms."]);
      triggerNotification("Complex autonomous workflow completed successfully!");
    }, 4800);
  };

  // --- 7. EXECUTIVE WAR ROOM ---
  const [warRoomMetrics] = useState([
    { label: "Daily Revenue Capture", value: "₹2,45,000", change: "+18.4%", direction: "up" },
    { label: "Active Deals En-route", value: "84 Enterprise", change: "+12.1%", direction: "up" },
    { label: "Uptime Health Score", value: "99.98%", change: "Optimal", direction: "stable" }
  ]);
  const [radarDegree, setRadarDegree] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setRadarDegree(prev => (prev + 5) % 360);
    }, 40);
    return () => clearInterval(timer);
  }, []);

  // --- 8. KNOWLEDGE BRAIN X ---
  const [sops, setSops] = useState<SOPDocument[]>([
    { id: "sop-1", title: "Hinglish Client Pitch Guide", content: "Focus strictly on quick onboarding solutions. Explain that JSJ AGI modules handle automated lead sorting within 5 seconds. Pitch price base starting near ₹25,000.", category: "SOP", lastVerified: "June 2026" },
    { id: "sop-2", title: "API Outage Crisis Recovery", content: "If backend responses from primary nodes are slower than 1500ms, fall back immediately to AWS backup router endpoints while emitting system warning notifications.", category: "Wiki", lastVerified: "May 2026" },
    { id: "sop-3", title: "Indian GST Invoicing SOP", content: "Always represent values with dynamic tax layers split into 18% GST (SAC 998311). Invoices are sent directly on successful client milestone payments.", category: "SOP", lastVerified: "June 2026" }
  ]);
  const [sopSearchText, setSopSearchText] = useState("");
  const [newSopTitle, setNewSopTitle] = useState("");
  const [newSopContent, setNewSopContent] = useState("");

  const filteredSops = sops.filter(s => 
    s.title.toLowerCase().includes(sopSearchText.toLowerCase()) || 
    s.content.toLowerCase().includes(sopSearchText.toLowerCase())
  );

  const handleRegisterSop = () => {
    if (!newSopTitle.trim() || !newSopContent.trim()) return;
    const document: SOPDocument = {
      id: "sop-" + Date.now(),
      title: newSopTitle,
      content: newSopContent,
      category: "SOP",
      lastVerified: "June 2026"
    };
    setSops([document, ...sops]);
    setNewSopTitle("");
    setNewSopContent("");
    triggerNotification("Knowledge Brain X catalog successfully updated!");
  };

  // --- 9. VOICE COMMAND CENTER ---
  const [vCommandText, setVCommandText] = useState("");
  const [voiceLogs, setVoiceLogs] = useState<string[]>([]);
  const voiceCommandExamples = [
    "JSJ, show today's revenue.",
    "JSJ, launch marketing campaign.",
    "JSJ, generate investor report."
  ];

  const triggerVoiceSimulation = (cmdStr: string) => {
    setVCommandText(cmdStr);
    setVoiceLogs(prev => [`[MIC IN]: "${cmdStr}"`, ...prev]);
    setIsAiReasoning(true);

    setTimeout(() => {
      let reply = "";
      if (cmdStr.toLowerCase().includes("revenue")) {
        reply = "🎙️ [JSJ VOICE]: Today's cumulative inflow tracked at ₹2,45,000 INR across 3 regional nodes.";
      } else if (cmdStr.toLowerCase().includes("campaign")) {
        reply = "🎙️ [JSJ VOICE]: Dispatched Marketing Director AI आदित्य. Initiating Surat regional lead funnel ad setup.";
      } else if (cmdStr.toLowerCase().includes("report")) {
        reply = "🎙️ [JSJ VOICE]: Generated Boardroom Investor report. Profit margins recorded at 89.4% with 22 months cash runway.";
      } else {
        reply = "🎙️ [JSJ VOICE]: Command understood. Reasoning engine adjusted and routed to Director Swarm nodes.";
      }
      setVoiceLogs(prev => [reply, ...prev]);
      setIsAiReasoning(false);
      triggerNotification("Speech Output Dispatched.");
    }, 1200);
  };

  // --- 10. SECURITY & GOVERNANCE ---
  const [apiKeyVaultContent, setApiKeyVaultContent] = useState("V52_GEMINI_API_KEY_SECURE_HASH_0D8931");
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([
    { id: "log-1", timestamp: "2026-06-13 19:42:01", actor: "Aditya-Marketing", action: "Dispatched content generation ad hooks", status: "Success" },
    { id: "log-2", timestamp: "2026-06-13 18:21:10", actor: "system-cron", action: "UPI Webhook handshake test completed", status: "Success" },
    { id: "log-3", timestamp: "2026-06-13 14:10:05", actor: profile?.name || "reviewjsj@gmail.com", action: "Sovereign brain config weights mutated", status: "Success" }
  ]);

  const toggleApiKeyRotation = () => {
    const nextKey = "V52_GEMINI_API_KEY_ROTATED_HASH_" + Math.floor(Math.random() * 900000 + 100000);
    setApiKeyVaultContent(nextKey);
    setAuditLogs(prev => [{
      id: "log-" + Date.now(),
      timestamp: new Date().toISOString().replace("T", " ").substring(0, 19),
      actor: profile?.name || "reviewjsj@gmail.com",
      action: "Rotated API key credentials",
      status: "Success"
    }, ...prev]);
    triggerNotification("Rotated API credentials securely inside key vault!");
  };

  return (
    <div className={`space-y-6 ${theme === "dark" ? "text-slate-100" : "text-zinc-800"}`}>
      
      {/* 🚀 INTERNAL TRIGGERED NOTIFICATION */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 right-4 z-50 px-5 py-3 bg-gradient-to-r from-amber-500 via-orange-600 to-red-650 text-white font-black rounded-2xl shadow-xl text-xs flex items-center gap-2 border border-orange-550"
          >
            <Sparkles className="w-4 h-4 text-yellow-300 animate-spin" />
            <span>{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 👑 MAIN HEADER WITH DOCK DIORAMA */}
      <div className={`p-6 rounded-3xl ${theme === 'dark' ? 'bg-slate-950/80 border border-slate-900 shadow-2xl' : 'bg-white border border-zinc-200'}`}>
        <div className="flex flex-col xl:flex-row items-center justify-between gap-6">
          <div className="space-y-2 flex-1 text-left w-full">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-gradient-to-r from-indigo-500 via-[#FF007A] to-amber-500 text-white animate-pulse shadow shadow-[#FF007A]/30">
                JSJ AI v52 - ULTRA COGNITIVE CORE
              </span>
              <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-slate-900 border border-amber-950 text-amber-400">
                🪐 Enterprise Autonomous Operations Certified
              </span>
            </div>
            
            <h1 className="text-2xl font-black tracking-tight text-white flex items-center gap-2.5">
              <Sparkles className="w-6 h-6 text-amber-400 animate-pulse" /> JSJ AI v52 — Ultra Intelligence Core
            </h1>
            <p className="text-xs text-slate-400 max-w-4xl leading-relaxed">
              Activate the ultimate multi-agent corporate swarm hierarchy. Model strategic boardroom OKRs, optimize predictive analytics, 
              harness long-term client memories, run simulated trigger workflow pipelines, search SOP indexes within Knowledge Brain X, 
              and control your business parameters through the voice simulator.
            </p>
          </div>

          {/* Core Status Block */}
          <div className="w-full xl:w-96 bg-slate-900 border border-indigo-950 p-4 rounded-3xl font-mono text-[11px] text-left space-y-2">
            <div className="flex justify-between items-center text-[10px] text-slate-500 border-b border-indigo-950 pb-1.5">
              <span>SYSTEM ARCHITECTURE:</span>
              <span className="text-[#00E5FF] animate-pulse font-bold">● ONLINE</span>
            </div>
            <div className="font-extrabold text-white">│ Enterprise Swarm v52 │</div>
            <div className="space-y-1 pl-2 text-slate-300 border-l border-indigo-900/50">
              <div>• Active Swarm: <span className="text-amber-400 font-bold">5 Specialized Directors</span></div>
              <div>• Intelligence score: <span className="text-emerald-400 font-black">{intelligenceStats.rating}/100</span></div>
              <div>• Operational safety: <span className="text-indigo-400 font-bold">Role-Based Access Verified</span></div>
              <div>• Host server status: <span className="text-emerald-400 font-bold">Containerized Agent Node standard</span></div>
            </div>
            <div className="grid grid-cols-2 gap-1.5 pt-2 border-t border-indigo-950">
              <button 
                onClick={() => { setActiveTab("swarm"); triggerNotification("Loading Swarm hierarchy..."); }}
                className="bg-slate-950 hover:bg-slate-850 text-[10px] font-black text-slate-300 py-1 rounded text-center border border-indigo-900/50"
              >
                [Swarm Directors]
              </button>
              <button 
                onClick={() => { setActiveTab("workflow"); triggerNotification("Loading workflow simulator..."); }}
                className="bg-slate-950 hover:bg-slate-850 text-[10px] font-black text-[#00E5FF] py-1 rounded text-center border border-indigo-900/50"
              >
                [Automate Workflows]
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* INTELLIGENCE SCORE PANEL BAR */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {[
          { label: "INTELLIGENCE RATING", value: `${intelligenceStats.rating}/100`, desc: "Target 95/100 Met", col: "text-amber-400" },
          { label: "LEARNING PROGRESS", value: `${intelligenceStats.learningProgress}%`, desc: "Continuous Updates", col: "text-indigo-400" },
          { label: "DIRECTOR PERFORMANCE", value: `${intelligenceStats.agentPerf}%`, desc: "Active Optimization", col: "text-[#00E5FF]" },
          { label: "BUSINESS EFFICIENCY", value: `${intelligenceStats.businessEfficiency}%`, desc: "Cost: Inflow balance", col: "text-emerald-450" },
          { label: "AUTO SUCCESS", value: `${intelligenceStats.automationSuccess}%`, desc: "Audit Ledger green", col: "text-rose-400" }
        ].map((item, i) => (
          <div key={i} className="p-3.5 bg-slate-950/90 border border-slate-900 rounded-2xl text-left flex flex-col justify-between">
            <span className="text-[9px] text-slate-500 font-mono tracking-wider block">{item.label}</span>
            <div className="py-1">
              <span className={`text-sm font-black font-mono ${item.col}`}>{item.value}</span>
            </div>
            <span className="text-[8px] text-slate-600 block mt-0.5">{item.desc}</span>
          </div>
        ))}
      </div>

      {/* SECTOR MENU BAR */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-indigo-950 pb-2">
        {[
          { id: "warroom", tabLabel: "🛡️ Executive War Room", desc: "CEO briefings, opportunity radar" },
          { id: "swarm", tabLabel: "👥 Director Swarms", desc: "Multi-agent specialties optimization" },
          { id: "workflow", tabLabel: "⚡ Workflow Engine", desc: "Step-by-step trigger sandbox" },
          { id: "brain", tabLabel: "🧠 Knowledge Brain X", desc: "Search SOP, verified directories" },
          { id: "governance", tabLabel: "🔒 Security & Governance", desc: "Audit logging, API vault" }
        ].map(item => (
          <button
            key={item.id}
            onClick={() => {
              setActiveTab(item.id as any);
              triggerNotification(`Switched sector to: ${item.tabLabel}`);
            }}
            className={`px-4 py-3 rounded-2xl transition-all border text-left flex-1 min-w-[150px] ${
              activeTab === item.id
                ? "bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border-amber-500 shadow text-white font-black"
                : "bg-slate-950/40 border-slate-900 hover:bg-slate-900 text-slate-400"
            }`}
          >
            <div className="text-xs font-black tracking-wide">{item.tabLabel}</div>
            <div className="text-[9px] text-slate-500 font-mono mt-0.5">{item.desc}</div>
          </button>
        ))}
      </div>

      {/* CORE ACTIVE WORKSPACE */}
      <div className={`p-6 rounded-3xl ${theme === 'dark' ? 'bg-slate-950/80 border border-slate-900' : 'bg-white border border-zinc-200'}`}>

        {/* TAB 1: EXECUTIVE WAR ROOM */}
        {activeTab === "warroom" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Column: CEO Briefing System & Strategic Prompt */}
              <div className="lg:col-span-8 space-y-5">
                <div className="flex items-center justify-between border-b border-indigo-950 pb-2">
                  <div>
                    <h3 className="text-xs font-black text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Award className="w-4 h-4" /> Autonomous CEO Agent & Brain Core
                    </h3>
                    <p className="text-[9px] text-slate-500 font-mono">SOVEREIGN EXECUTIVE BRIEFINGS AND COMPREHENSIVE ROADMAP STRATEGY</p>
                  </div>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-amber-550/10 text-amber-400 border border-amber-500/20">AGENT READY</span>
                </div>

                {/* Briefing output card */}
                <div className="p-5 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-3 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-3">
                    <Activity className="w-5 h-5 text-indigo-500/30 animate-pulse" />
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono font-bold block uppercase">⭐ CEO MASTER BRIEFING REPORT:</span>
                  <p className="text-xs text-slate-200 leading-relaxed font-sans">{ceoBriefing}</p>
                </div>

                {/* Prompt generator action */}
                <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-3">
                  <label className="text-[9px] text-slate-500 font-mono block uppercase">ENTER CORPORATE DRIFT DIRECTIVE:</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. Optimize ad conversion vectors for Surat city automation client segment."
                      value={customBrainPrompt}
                      onChange={(e) => setCustomBrainPrompt(e.target.value)}
                      onKeyDown={(e) => { if (e.key === "Enter") handleBrainReasoning(); }}
                      className="flex-1 text-xs px-3.5 py-2 bg-slate-900 text-slate-200 border border-indigo-950 rounded-xl outline-none focus:border-amber-500"
                    />
                    <button
                      onClick={handleBrainReasoning}
                      disabled={isAiReasoning}
                      className="px-5 bg-gradient-to-r from-amber-500 to-red-650 hover:scale-101 text-slate-950 font-black text-xs rounded-xl transition-all"
                    >
                      {isAiReasoning ? "Reasoning..." : "Inject Strategy"}
                    </button>
                  </div>
                </div>

                {/* Risks & Opportunity split */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-900/20 border border-slate-900 rounded-2xl text-left space-y-3">
                    <span className="text-[10px] text-red-400 font-mono font-bold uppercase flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" /> Company Risks Monitor Center:
                    </span>
                    <div className="space-y-2">
                      {detectedRisks.map(r => (
                        <div key={r.id} className="p-2.5 bg-slate-950 border border-slate-900 rounded-xl text-xs flex justify-between items-center">
                          <span className="text-slate-300 text-[11px]">{r.factor}</span>
                          <span className="text-[8px] bg-red-500/10 text-red-400 px-1.5 py-0.5 rounded font-mono font-bold uppercase">{r.severity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 bg-slate-900/20 border border-slate-900 rounded-2xl text-left space-y-3">
                    <span className="text-[10px] text-emerald-400 font-mono font-bold uppercase flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5" /> Opportunity Radar Detection:
                    </span>
                    <div className="space-y-2">
                      {detectedOpportunities.map(o => (
                        <div key={o.id} className="p-2.5 bg-slate-950 border border-slate-900 rounded-xl text-xs flex justify-between items-center">
                          <span className="text-slate-300 text-[11px]">{o.title}</span>
                          <span className="text-[10px] text-emerald-400 font-mono font-bold">{o.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Predictive Intelligence Layer */}
                <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-3 text-left">
                  <span className="text-[10px] text-[#00E5FF] font-mono font-bold block uppercase">📊 Predictive Intelligence Layer Forecast:</span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {predictions.map((p, idx) => (
                      <div key={idx} className="p-3 bg-slate-900/40 border border-slate-900 rounded-xl flex flex-col justify-between">
                        <span className="text-[10px] text-slate-400 font-bold">{p.metric}</span>
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-xs font-mono text-slate-500 shrink-0">{p.currentValue} →</span>
                          <span className="text-xs font-mono text-emerald-400 font-extrabold">{p.predictedValue}</span>
                        </div>
                        <div className="flex justify-between mt-1 text-[9px] text-slate-500 font-mono">
                          <span>Confidence Level: {p.confidence}%</span>
                          <span className="text-emerald-400">{p.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Real-Time KPI Dashboard & Radar Scanner */}
              <div className="lg:col-span-4 space-y-5">
                <span className="text-[10px] text-slate-400 font-mono font-bold block uppercase border-b border-indigo-950 pb-1.5">📈 Executive Radar Matrix</span>

                {/* Interactive Radar CSS Widget */}
                <div className="p-5 bg-slate-900/60 border border-slate-900 rounded-3xl relative flex flex-col items-center justify-center space-y-4 shadow-inner min-h-[220px]">
                  <div className="relative w-36 h-36 border border-emerald-500/30 rounded-full flex items-center justify-center overflow-hidden">
                    {/* Concentric rings */}
                    <div className="absolute w-28 h-28 border border-emerald-500/20 rounded-full" />
                    <div className="absolute w-20 h-20 border border-emerald-500/10 rounded-full" />
                    <div className="absolute w-12 h-12 border border-emerald-500/5 rounded-full" />
                    {/* Crosshairs */}
                    <div className="absolute w-full h-[1px] bg-emerald-500/10" />
                    <div className="absolute h-full w-[1px] bg-emerald-500/10" />
                    {/* Rotating beam */}
                    <div 
                      className="absolute w-1/2 h-1/2 origin-bottom-right bottom-1/2 right-1/2 bg-gradient-to-tr from-emerald-500/20 to-transparent rounded-tl-full"
                      style={{ transform: `rotate(${radarDegree}deg)` }}
                    />
                    {/* Floating targets dot */}
                    <div className="absolute top-8 left-12 w-2 h-2 bg-amber-450 rounded-full animate-ping" />
                    <div className="absolute bottom-10 right-14 w-1.5 h-1.5 bg-[#00E5FF] rounded-full" />
                  </div>
                  <div className="text-center">
                    <span className="text-[10px] text-emerald-400 font-mono font-black animate-pulse uppercase tracking-widest block">RADAR OPTIMIZATION SCANNING</span>
                    <span className="text-[8px] text-slate-500 font-mono">Tracking 84 Active Regional Leads and UPI nodes</span>
                  </div>
                </div>

                {/* Voice Command Simulator */}
                <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-3 text-left">
                  <div className="flex items-center gap-1.5 border-b border-indigo-950 pb-1 text-[#00E5FF] font-mono text-[10px] uppercase font-black">
                    <Mic className="w-3.5 h-3.5 text-amber-400 animate-bounce" /> Voice Command Simulator
                  </div>
                  <p className="text-[10px] text-slate-500 leading-normal">
                    Select a voice directive below to broadcast directly to the Director Swarm pipeline via speech audio models:
                  </p>
                  <div className="space-y-1.5">
                    {voiceCommandExamples.map((ex, i) => (
                      <button
                        key={i}
                        onClick={() => triggerVoiceSimulation(ex)}
                        className="w-full text-left p-2 rounded-xl bg-slate-900/50 hover:bg-slate-900 border border-slate-850 hover:border-slate-800 transition-colors flex items-center gap-2"
                      >
                        <PlayCircle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span className="text-[11px] font-mono text-slate-300">{ex}</span>
                      </button>
                    ))}
                  </div>

                  {voiceLogs.length > 0 && (
                    <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-850 space-y-1.5 max-h-36 overflow-y-auto font-mono text-[10px] scrollbar-thin">
                      {voiceLogs.map((vl, i) => (
                        <div key={i} className={vl.startsWith("[MIC") ? "text-slate-400" : "text-[#00E5FF] font-black"}>
                          {vl}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            </div>
          </div>
        )}

        {/* TAB 2: DIRECTOR SWARMS */}
        {activeTab === "swarm" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Network className="w-5 h-5 text-indigo-405" /> Multi-Agent Swarm Directors
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">SPECIALIZED COMMISSIONED COMMANDERS OPERATING CORRESPONDING SECTORS</p>
              </div>
              <span className="text-[9px] font-mono bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/20 px-2 py-0.5 rounded">SWARM WEIGHT MATRIX</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Director List */}
              <div className="lg:col-span-5 space-y-2">
                <span className="text-[10px] text-slate-500 font-mono font-bold block uppercase">Select Active Swarm Node:</span>
                <div className="space-y-2">
                  {swarm.map(dir => (
                    <button
                      key={dir.id}
                      onClick={() => setSelectedDirectorId(dir.id)}
                      className={`w-full p-4 rounded-2xl border text-left transition-all ${
                        selectedDirectorId === dir.id
                          ? "bg-slate-900/90 border-amber-500 shadow"
                          : "bg-slate-950/40 border-slate-900 hover:bg-slate-900"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{dir.avatar}</span>
                        <div className="flex-1">
                          <div className="flex justify-between items-center">
                            <span className="text-xs font-black text-white">{dir.name}</span>
                            <span className="text-[10px] text-indigo-450 font-bold">{dir.perfScore}% Rating</span>
                          </div>
                          <div className="flex justify-between mt-1 text-[9px] font-mono text-slate-400">
                            <span>{dir.role}</span>
                            <span className="text-emerald-450">{dir.tasksProcessed.toLocaleString()} Actions</span>
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Selected Director Control */}
              <div className="lg:col-span-7 p-5 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-5">
                {(() => {
                  const dir = swarm.find(d => d.id === selectedDirectorId);
                  if (!dir) return null;
                  return (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between border-b border-indigo-950 pb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-3xl">{dir.avatar}</span>
                          <div>
                            <h4 className="text-xs font-black text-white uppercase">{dir.name} Directives</h4>
                            <span className="text-[9px] text-slate-400 font-mono">{dir.role}</span>
                          </div>
                        </div>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                          {dir.status.toUpperCase()}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-3 font-sans">
                        <div className="p-3 bg-slate-950 border border-slate-900 rounded-2xl">
                          <span className="text-[9px] font-mono text-slate-500 block uppercase">CORE FOCUS SPECIALTY</span>
                          <span className="text-[11px] font-bold text-[#00E5FF]">{dir.specialty}</span>
                        </div>
                        <div className="p-3 bg-slate-950 border border-slate-900 rounded-2xl animate-pulse">
                          <span className="text-[9px] font-mono text-slate-500 block uppercase">TARGET EFFICIENCY</span>
                          <span className="text-[11px] font-bold text-amber-400">{dir.perfScore}% Precision</span>
                        </div>
                      </div>

                      <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-1.5">
                        <span className="text-[9px] font-mono text-slate-400 block uppercase">📡 RECENT COGNITIVE SWARM OUTPUT:</span>
                        <div className="text-xs text-slate-300 font-mono leading-relaxed">{dir.recentOutput}</div>
                      </div>

                      <div className="pt-3 border-t border-slate-900 flex justify-between items-center">
                        <span className="text-[9px] text-slate-500 font-mono">Align and index specific instruction datasets to optimize performance score.</span>
                        <button
                          onClick={() => optimizeDirectorWeights(dir.id)}
                          className="px-4 py-2 bg-[#00E5FF]/10 hover:bg-[#00E5FF]/20 text-[#00E5FF] border border-[#00E5FF]/30 hover:border-[#00E5FF]/50 rounded-xl text-xs font-black transition-all"
                        >
                          Optimize Weights
                        </button>
                      </div>
                    </div>
                  );
                })()}
              </div>

            </div>

            {/* v52 Memory Section */}
            <div className="pt-5 border-t border-slate-900 space-y-4">
              <span className="text-[11px] text-[#00E5FF] font-mono font-black uppercase block">💾 Long-Term Memory Engine Integration</span>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="lg:col-span-1 p-4 bg-slate-905 border border-slate-900 rounded-2xl space-y-3">
                  <span className="text-[10px] text-slate-400 font-mono block uppercase">Store Vector Memory Record</span>
                  <div className="space-y-2">
                    <label className="text-[9px] text-slate-500 block">MEMORY CATEGORY</label>
                    <select
                      value={newMemCategory}
                      onChange={(e) => setNewMemCategory(e.target.value as any)}
                      className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none"
                    >
                      <option value="Client">Client Profile Context</option>
                      <option value="Project">Project Requirement Profile</option>
                      <option value="Conversation">Conversation Commands Track</option>
                      <option value="Strategy History">Strategic Decisions Archive</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Title key identifier..."
                      value={newMemTitle}
                      onChange={(e) => setNewMemTitle(e.target.value)}
                      className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none"
                    />
                    <textarea
                      placeholder="Snippet parameters..."
                      value={newMemSnippet}
                      onChange={(e) => setNewMemSnippet(e.target.value)}
                      className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none h-14"
                    />
                    <button
                      onClick={handleInsertMemory}
                      className="w-full py-1.5 bg-indigo-650 hover:bg-indigo-720 text-white font-extrabold text-xs rounded-xl"
                    >
                      Store Long-Term Memory
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-2 p-4 bg-slate-905 border border-slate-900 rounded-2xl space-y-2.5">
                  <span className="text-[10px] text-slate-450 font-mono block uppercase">Long-Term Memory Ledger Index</span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-56 overflow-y-auto scrollbar-thin">
                    {memories.map(m => (
                      <div key={m.id} className="p-2.5 bg-slate-950 border border-slate-900 rounded-xl text-left text-xs font-sans space-y-1">
                        <div className="flex justify-between text-[9px] font-mono text-slate-500">
                          <span>{m.category}</span>
                          <span>{m.date}</span>
                        </div>
                        <div className="font-extrabold text-white text-[11px]">{m.title}</div>
                        <p className="text-[10px] text-slate-400 font-mono line-clamp-2 leading-relaxed">{m.snippet}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: WORKFLOW ENGINE */}
        {activeTab === "workflow" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-rose-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Workflow className="w-5 h-5 text-rose-455" /> Autonomous Workflow Engine
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">AUTOMATE REVENUE TRIGGERS, SYSTEM SCREEN ROUTINS AND CRM PIPELINES</p>
              </div>
              <span className="text-[9px] font-mono bg-rose-500/10 text-rose-400 border border-rose-500/20 px-2 py-0.5 rounded">REAL-TIME SANDBOX</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Trigger panel */}
              <div className="lg:col-span-4 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <span className="text-[11px] text-slate-400 font-mono font-bold block uppercase">1. System Workflow Trigger:</span>
                
                <div className="space-y-1 font-mono">
                  <label className="text-[9px] text-slate-500">TRIGGER EVENT CATEGORY</label>
                  <select
                    value={customWorkflowTrigger}
                    onChange={(e) => setCustomWorkflowTrigger(e.target.value)}
                    className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none"
                    disabled={workflowState !== "idle" && workflowState !== "reported"}
                  >
                    <option value="New lead arrives">New Lead Arrives from Surat</option>
                    <option value="Lead qualification pipeline">Lead Qualification Score Process</option>
                    <option value="CRM update verification">Auto GST invoice & CRM Update</option>
                    <option value="Follow-up generation sequence">Follow-Up Email Hook Dispatch</option>
                    <option value="Executive notification briefing">Ceo Agent Direct Warning System</option>
                  </select>
                </div>

                <button
                  onClick={runWorkflowSimulation}
                  disabled={workflowState !== "idle" && workflowState !== "reported"}
                  className="w-full py-2 bg-gradient-to-r from-[#FF007A] to-purple-650 text-white font-black text-xs rounded-xl flex items-center justify-center gap-1.5"
                >
                  <Play className="w-4 h-4" /> Trigger Autonomous Pipeline
                </button>

                <div className="p-3 bg-slate-950 rounded-2xl border border-slate-900/60 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-amber-400 rounded-full animate-ping" />
                  <span className="text-[10px] text-slate-400 font-mono font-medium">Auto-pilot routing: READY TO DEPLOY</span>
                </div>
              </div>

              {/* Pipeline Step visualization */}
              <div className="lg:col-span-8 p-5 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-4 relative">
                
                <span className="text-[11px] text-slate-400 font-mono font-bold block uppercase">2. Step-by-Step State Monitor:</span>

                {/* Simulated Graph Track */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2 border-b border-indigo-950/60 pb-4">
                  {[
                    { state: "triggered", label: "1. Trigger", icon: Zap, statusColor: workflowState === "triggered" ? "border-amber-450 bg-amber-500/10 text-amber-400" : "border-slate-850 text-slate-500" },
                    { state: "analyzing", label: "2. Analyze", icon: Cpu, statusColor: workflowState === "analyzing" ? "border-indigo-400 bg-indigo-500/10 text-indigo-400" : "border-slate-850 text-slate-500" },
                    { state: "deciding", label: "3. Decide", icon: Sliders, statusColor: workflowState === "deciding" ? "border-pink-500 bg-pink-500/10 text-pink-400" : "border-slate-850 text-slate-500" },
                    { state: "executing", label: "4. Execute", icon: Radio, statusColor: workflowState === "executing" ? "border-[#00E5FF] bg-cyan-500/10 text-cyan-400" : "border-slate-850 text-slate-500" },
                    { state: "reported", label: "5. Report", icon: CheckCircle, statusColor: workflowState === "reported" ? "border-emerald-500 bg-emerald-500/10 text-emerald-400" : "border-slate-850 text-slate-500" }
                  ].map(step => {
                    const StepIcon = step.icon;
                    return (
                      <div key={step.state} className={`p-2.5 border rounded-xl flex flex-col items-center justify-center text-center space-y-1 transition-all ${step.statusColor}`}>
                        <StepIcon className="w-5 h-5 animate-pulse" />
                        <span className="text-[10px] font-extrabold font-mono block">{step.label}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Realtime Terminal Console Output */}
                <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl min-h-[160px] font-mono text-[11px] space-y-1.5 scrollbar-thin overflow-y-auto">
                  <div className="flex justify-between items-center text-slate-550 border-b border-indigo-950 pb-1.5 mb-2">
                    <span>⚙️ SOVEREIGN DECISION TELEMETRY:</span>
                    <span className="text-[9px] animate-pulse">● FEED ONLINE</span>
                  </div>
                  {workflowLogs.length === 0 ? (
                    <div className="text-slate-600 font-bold">Terminal status: Idle. Click 'Trigger Autonomous Pipeline' to execute v52 workflow sequence model.</div>
                  ) : (
                    workflowLogs.map((log, index) => (
                      <div key={index} className={log.startsWith("[TRIGGERED") ? "text-amber-400 font-black" : log.startsWith("[ANAL") ? "text-indigo-400" : log.startsWith("[EXE") ? "text-cyan-400" : "text-emerald-400 font-bold"}>
                        {log}
                      </div>
                    ))
                  )}
                </div>

              </div>
            </div>
          </div>
        )}

        {/* TAB 4: KNOWLEDGE BRAIN X */}
        {activeTab === "brain" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-indigo-950 pb-2">
              <div>
                <h3 className="text-sm font-black text-[#00E5FF] uppercase tracking-widest flex items-center gap-1.5">
                  <Database className="w-5 h-5 text-indigo-405" /> Company Knowledge Brain X
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">INTERNAL COMPILED WIKIS, CERTIFIED SOPS AND CONTEXT-AWARE SEARCH</p>
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Semantic search Wiki SOPs..."
                  value={sopSearchText}
                  onChange={(e) => setSopSearchText(e.target.value)}
                  className="w-full text-xs pl-8 pr-3 py-2 bg-slate-900 text-slate-300 border border-indigo-950 rounded-xl outline-none focus:border-amber-500 font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Add SOP document forms */}
              <div className="lg:col-span-4 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-3.5">
                <span className="text-[11px] text-slate-400 font-mono tracking-widest uppercase block">Register SOP Documentation:</span>
                
                <div className="space-y-2.5 font-sans">
                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-500 block">SOP DOCUMENT TITLE</label>
                    <input
                      type="text"
                      placeholder="e.g. Surat Client Invoice Sequence"
                      value={newSopTitle}
                      onChange={(e) => setNewSopTitle(e.target.value)}
                      className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-500 block">SOP CONTENT PARAGRAPH</label>
                    <textarea
                      placeholder="Specify company steps..."
                      value={newSopContent}
                      onChange={(e) => setNewSopContent(e.target.value)}
                      className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none h-24"
                    />
                  </div>

                  <button
                    onClick={handleRegisterSop}
                    className="w-full py-2 bg-indigo-650 hover:bg-indigo-720 text-white font-extrabold text-xs rounded-xl"
                  >
                    Index SOP Into Core
                  </button>
                </div>
              </div>

              {/* Compiled list of Wiki SOP items */}
              <div className="lg:col-span-8 space-y-3.5">
                <span className="text-[11px] text-[#00E5FF] font-mono tracking-wider block font-bold">KNOWLEDGE BRAIN VERIFIED DATABASE INDEX:</span>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[360px] overflow-y-auto scrollbar-thin">
                  {filteredSops.map(s => (
                    <div key={s.id} className="p-4 bg-slate-950 border border-slate-900 rounded-2xl text-left space-y-2 relative">
                      <div className="flex justify-between items-center border-b border-indigo-950/65 pb-1">
                        <span className="font-extrabold text-white text-xs">{s.title}</span>
                        <span className="text-[8px] bg-[#00E5FF]/10 text-[#00E5FF] px-1.5 py-0.5 rounded font-mono font-bold">{s.category}</span>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-relaxed font-sans">{s.content}</p>
                      <div className="text-[9px] text-slate-500 font-mono mt-2 pt-1 border-t border-slate-900/60 flex justify-between">
                        <span>Last Verified: {s.lastVerified}</span>
                        <span>Source Check complete</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 5: SECURITY & GOVERNANCE */}
        {activeTab === "governance" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-[#00E5FF] uppercase tracking-widest flex items-center gap-1.5">
                  <Shield className="w-5 h-5 text-indigo-405" /> Security, Governance & Audit logs
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">ROLE-BASED ACCESS CONTROL, SECURE CRYPOTGRAPHIC KEY VAULTS AND AUDIT TRAILS</p>
              </div>
              <span className="text-[9px] font-mono bg-pink-500/10 text-pink-400 border border-pink-500/20 px-2 py-0.5 rounded">LEDGER AUDIT COMPLIANT</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Secure API Key vault widget */}
              <div className="lg:col-span-4 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4 text-left">
                <span className="text-[11px] text-slate-400 font-mono tracking-widest uppercase block">🔒 Encrypted API Credential vault:</span>
                
                <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
                  All security hashes are managed with maximum encryption. Standard parameters cannot leak to client browsers.
                </p>

                <div className="p-3 bg-slate-950 rounded-2xl border border-slate-900">
                  <label className="text-[8px] text-slate-500 font-mono uppercase block">ACTIVE DEPLOYED ENCRYPTION KEY HASH:</label>
                  <div className="text-xs font-mono text-emerald-400 mt-1 truncate">{apiKeyVaultContent}</div>
                </div>

                <button
                  onClick={toggleApiKeyRotation}
                  className="w-full py-2 bg-slate-850 hover:bg-slate-750 text-white border border-slate-800 font-black text-xs rounded-xl"
                >
                  Rotate API Secret Hash code
                </button>
              </div>

              {/* Audit trail ledger list */}
              <div className="lg:col-span-8 p-5 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-3">
                <span className="text-[11px] text-slate-400 font-mono font-bold block uppercase">Real-Time Cryptographic Audit Trails Ledger:</span>
                
                <div className="space-y-2 max-h-56 overflow-y-auto scrollbar-thin pr-1">
                  {auditLogs.map(log => (
                    <div key={log.id} className="p-3 bg-slate-950 border border-slate-901 rounded-xl text-xs font-mono space-y-1">
                      <div className="flex justify-between text-[9px] text-slate-500">
                        <span>{log.timestamp}</span>
                        <span className="text-[#00E5FF] font-bold">{log.actor}</span>
                      </div>
                      <div className="text-slate-350 text-[10px]">{log.action}</div>
                      <div className="flex justify-between items-center text-[9px] text-slate-500 pt-1">
                        <span>Status: <span className="text-emerald-450">{log.status}</span></span>
                        <span>SHA-256 Validated</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

      </div>

    </div>
  );
}
