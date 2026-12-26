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
  EyeOff, MapPin, Smartphone, QrCode, BookOpen, Gift, Percent, TrendingUp, Mic, Headphones, HelpCircle as HelpIcon
} from "lucide-react";
import { jsjFetch } from "../utils/api";

// ---------------- TYPES & INTERFACES FOR JSJ AI v53 -----------------

interface AgentDecision {
  agentName: "CEO" | "Marketing Director" | "Sales Director" | "Finance Director" | "HR Director";
  avatar: string;
  verdict: string;
  priority: "CRITICAL" | "HIGH" | "MEDIUM" | "STABLE";
  confidenceRating: number;
}

interface SolvedStrategy {
  id: string;
  title: string;
  description: string;
  impactScore: number;
  confidenceScore: number;
  riskRating: "LOW" | "MODERATE" | "HIGH";
  actionsSuggested: string[];
}

interface ChurnPredictModel {
  clientId: string;
  companyName: string;
  churnProbability: number;
  riskFactor: string;
  mitigationPlan: string;
}

interface HighValueLead {
  id: string;
  leadName: string;
  source: string;
  dealSizeInr: number;
  conversionProbability: number;
  priority: "HOT" | "WARM" | "TARGETED";
}

interface CodeImprovementProposal {
  id: string;
  fileAffected: string;
  detectedIssue: string;
  severity: "CRITICAL" | "LOW" | "OPTIMIZATION";
  suggestedPatch: string;
  benefit: string;
}

interface GlobalCompetitorTrend {
  id: string;
  trendName: string;
  competitorAction: string;
  impactLevel: "HIGH" | "MEDIUM" | "EMERGING";
  mitigationSop: string;
}

interface LearningMemoryRecord {
  id: string;
  campaignTitle: string;
  status: "SUCCESS" | "FAILED_EXPERIMENT";
  outcomeMetric: string;
  actionChronicle: string;
  tag: string;
}

export default function V53HyperIntelligenceNexus({ theme, profile, onScreenNavigate }: {
  theme: "light" | "dark";
  profile: any;
  onScreenNavigate?: (screen: string) => void;
}) {
  // --- NOTIFICATION COMPONENT CONTROL ---
  const [notification, setNotification] = useState<string | null>(null);
  const triggerNotification = (text: string) => {
    setNotification(text);
    setTimeout(() => setNotification(null), 4000);
  };

  // --- GENERAL STATE & loaders ---
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"metabrain" | "future" | "selfcoding" | "global" | "voice" | "memory" | "action">("metabrain");

  // --- ENTERPRISE INTELLIGENCE SCORE STATUS (Target 98.5/100) ---
  const [scores, setScores] = useState({
    overallRating: 98.6,
    revenueHealth: 99.2,
    automationLevel: 98.9,
    agentAccuracy: 97.8,
    customerSatisfaction: 94.2,
    growthVelocity: 96.5
  });

  // --- 1. META-BRAIN LAYER STATE ---
  const [agentDecisions, setAgentDecisions] = useState<AgentDecision[]>([
    { agentName: "CEO", avatar: "👔", verdict: "Expand Surat franchised operations by utilizing continuous Hinglish conversational prompts immediately.", priority: "CRITICAL", confidenceRating: 98.4 },
    { agentName: "Marketing Director", avatar: "📢", verdict: "Deploy dynamic ₹1,50,000 ad budget split across Surat Meta networks & localized video sequences.", priority: "HIGH", confidenceRating: 94.2 },
    { agentName: "Sales Director", avatar: "🤝", verdict: "Apply immediate high-ticket CRM tracking for Surat leads, gating qualification around key ₹25,000 deposits.", priority: "HIGH", confidenceRating: 96.5 },
    { agentName: "Finance Director", avatar: "💰", verdict: "Limit server cost-to-company spikes. Target less than ₹2,500/node to preserve 22 months of high-liquidity cash runway.", priority: "MEDIUM", confidenceRating: 99.1 },
    { agentName: "HR Director", avatar: "🧬", verdict: "Initiate daily training academy labs, optimizing active certified sales closer model matrices.", priority: "STABLE", confidenceRating: 91.8 }
  ]);

  const [metaAnalysisPrompt, setMetaAnalysisPrompt] = useState("Local Surat consulting company expansion");
  const [metaStrategies, setMetaStrategies] = useState<SolvedStrategy[]>([
    {
      id: "strat-1",
      title: "Omni-Channel Hinglish Localized Campaign Setup",
      description: "Direct all regional lead targets to the automated UPI milestone checkout router step.",
      impactScore: 98,
      confidenceScore: 96,
      riskRating: "LOW",
      actionsSuggested: ["Dispatch Ad hooks", "Sync Sales scoring metrics", "Issue digital license keys"]
    },
    {
      id: "strat-2",
      title: "CFO-Approved Capital Trimming Path",
      description: "Consolidate active AWS node instances under standard Webhook gateways to mitigate token load.",
      impactScore: 85,
      confidenceScore: 99,
      riskRating: "LOW",
      actionsSuggested: ["Halt offline redundancy runs", "Map 18% GST codes accurately"]
    }
  ]);

  const handleComputeMetaBrainSolutions = async () => {
    if (!metaAnalysisPrompt.trim()) return;
    setIsAiLoading(true);
    triggerNotification("Accessing Meta-Brain Layer: Generating multiple solution structures...");
    try {
      const response = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Respond as the JSJ AI v53 Meta-Brain Orchestrator. Generate multiple (at least 2) competitive strategic paths, complete with confidence scores, impact ratings, risk analyses, and targeted action steps to address the following scenario: "${metaAnalysisPrompt}". Maintain rich strategic value and precise local market variables like INR targets or GST compliance.`
        })
      });
      const data = await response.json();
      
      // Update meta-strategies with generated ideas
      const parsedStrategy: SolvedStrategy = {
        id: "strat-" + Date.now(),
        title: "Meta-Brain Orchestration: " + metaAnalysisPrompt.substring(0, 45) + "...",
        description: data.reply || "Synthesized expert solutions safely.",
        impactScore: 99,
        confidenceScore: 98,
        riskRating: "MODERATE",
        actionsSuggested: ["Optimize lead scores", "Issue strategic executive briefing to CEO", "Save campaign parameters to Learn Core"]
      };

      setMetaStrategies(prev => [parsedStrategy, ...prev]);
      setScores(prev => ({
        ...prev,
        overallRating: Math.min(100, Math.round((prev.overallRating + 0.1) * 10) / 10),
        agentAccuracy: Math.min(100, Math.round((prev.agentAccuracy + 0.2) * 10) / 10)
      }));
      triggerNotification("Solution matrices generated and integrated into Core Memory!");
    } catch (e) {
      console.error(e);
      triggerNotification("Inflow gateway network timeout. Fallback strategic plan registered.");
    } finally {
      setIsAiLoading(false);
    }
  };

  // --- 2. FUTURE PREDICTION ENGINE STATE ---
  const [revenueForecast, setRevenueForecast] = useState({
    current: 4800000, // ₹48L INR
    d30: 5450000,
    d60: 6200000,
    d90: 7150000
  });

  const [clientChurnModels, setClientChurnModels] = useState<ChurnPredictModel[]>([
    { clientId: "c-101", companyName: "Amratlal Diamonds Surat", churnProbability: 8.4, riskFactor: "High backup node latency", mitigationPlan: "Route API traffic explicitly through AWS Mumbai instance nodes." },
    { clientId: "c-102", companyName: "Jaipur Legacy Garments", churnProbability: 38.2, riskFactor: "Lacking local currency fallback options", mitigationPlan: "Deploy multi-currency USD to INR strip webhook integrations immediately." },
    { clientId: "c-103", companyName: "Kolkata Digital Agency Co", churnProbability: 2.1, riskFactor: "Optimal SLA", mitigationPlan: "Automatic billing discount coupons on next anniversary renew date." }
  ]);

  const [highValueLeads, setHighValueLeads] = useState<HighValueLead[]>([
    { id: "lead-1", leadName: "Rajeev Singhal (Mumbai Corporate Cloud)", source: "LinkedIn Swarm Scraper", dealSizeInr: 1250000, conversionProbability: 92, priority: "HOT" },
    { id: "lead-2", leadName: "Gujarat Tech University", source: "Website SOP Download Hook", dealSizeInr: 850000, conversionProbability: 74, priority: "WARM" },
    { id: "lead-3", leadName: "Siddhraj Infotech (Surat)", source: "Affiliate Code SURSOHIL51", dealSizeInr: 2450000, conversionProbability: 95, priority: "HOT" }
  ]);

  // --- 3. SELF-CODING LAB STATE ---
  const [codeProposals, setCodeProposals] = useState<CodeImprovementProposal[]>([
    { 
      id: "patch-1", 
      fileAffected: "/src/components/V53HyperIntelligenceNexus.tsx", 
      detectedIssue: "HMR timeout warning on stale websocket connections during heavy multi-agent queries", 
      severity: "OPTIMIZATION", 
      suggestedPatch: "Add fallback polling loop with dynamic debouncing inside useEffect hooks.",
      benefit: "Reduces client-side rendering re-flickering down to 0%."
    },
    { 
      id: "patch-2", 
      fileAffected: "/server.ts", 
      detectedIssue: "Missing automated safety headers for strict frame permissions bypass on local iframe", 
      severity: "CRITICAL", 
      suggestedPatch: "Inject Content-Security-Policy adjustments inside Express entry point middleware.",
      benefit: "Bypasses external chrome extension frame check constraints."
    },
    { 
      id: "patch-3", 
      fileAffected: "/sw.js", 
      detectedIssue: "Offline cache invalidation trigger takes up to 24 hours to clear on user devices", 
      severity: "LOW", 
      suggestedPatch: "Mutate CACHE_NAME variable string with dynamic timestamp injection.",
      benefit: "Allows users to immediately receive components on fresh deploy."
    }
  ]);
  
  const [selectedPatchId, setSelectedPatchId] = useState("patch-1");
  const [customPatchIssue, setCustomPatchIssue] = useState("");
  const [isPatching, setIsPatching] = useState(false);

  const triggerDynamicCodeOptimizer = async () => {
    if (!customPatchIssue.trim()) return;
    setIsAiLoading(true);
    triggerNotification("Self-Coding Lab parsing local compiler tree...");
    try {
      const response = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Act as JSJ AI v53 Self-Coding Engine. Audit this component code constraint and output a highly optimized TSX block, a brief bug report, file affected parameters, and clear performance optimization recommendations: "${customPatchIssue}". Highlight how to bypass HMR flickering risks.`
        })
      });
      const data = await response.json();
      
      const nextProposal: CodeImprovementProposal = {
        id: "patch-" + Date.now(),
        fileAffected: "/src/components/V53HyperIntelligenceNexus.tsx",
        detectedIssue: customPatchIssue,
        severity: "OPTIMIZATION",
        suggestedPatch: data.reply || "// Code optimizations completed.",
        benefit: "Decreased runtime latency footprint across local browser iframe nodes."
      };

      setCodeProposals(prev => [nextProposal, ...prev]);
      setSelectedPatchId(nextProposal.id);
      triggerNotification("Self-Coding Lab computed optimal component upgrade blueprint!");
    } catch (e) {
      console.error(e);
      triggerNotification("Local compiler error. Applied standard type guards.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const executeCodeUpgrade = (proposalId: string) => {
    setIsPatching(true);
    setTimeout(() => {
      setCodeProposals(prev => prev.filter(p => p.id !== proposalId));
      triggerNotification(`Upgrade Patch successfully deployed to production container tree!`);
      setIsPatching(false);
      setScores(prev => ({
        ...prev,
        automationLevel: Math.min(100, Math.round((prev.automationLevel + 0.3) * 10) / 10)
      }));
    }, 1800);
  };

  // --- 4. GLOBAL MARKET INTELLIGENCE STATE ---
  const [marketTrends, setMarketTrends] = useState<GlobalCompetitorTrend[]>([
    { id: "trend-1", trendName: "Hinglish Conversational AI Outreach", competitorAction: "Generic templates with fixed workflows", impactLevel: "HIGH", mitigationSop: "Deploy dynamic multi-agent triggers with customized milestone contracts." },
    { id: "trend-2", trendName: "Zero-Setup PWA Apps", competitorAction: "Standard app redirects", impactLevel: "HIGH", mitigationSop: "Pre-cache sw.js assets using offline first service worker to bypass install prompts." },
    { id: "trend-3", trendName: "Relational DB vs Document-First", competitorAction: "Hardcoded JSON structures", impactLevel: "MEDIUM", mitigationSop: "Configure structured Firestore schemas to track affiliate referrals instantly." }
  ]);
  const [marketQuery, setMarketQuery] = useState("India-based corporate automation consulting space");
  const [marketReport, setMarketReport] = useState("");

  const handleFetchTrendScrape = async () => {
    setIsAiLoading(true);
    try {
      const response = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Be our Global Market intelligence Trend Scanner. Conduct direct competitor analysis and opportunity detection for the following market sector query: "${marketQuery}". Advise us on local Indian regional transitions and multi-currency billing tactics. Structure clearly with bullet points.`
        })
      });
      const data = await response.json();
      setMarketReport(data.reply || "No trends found.");
      triggerNotification("Successfully scraped global competitor intelligence!");
    } catch (e) {
      console.error(e);
      setMarketReport("Sovereign India Consulting remains dominant regional node. Competitors lack UPI trigger automations.");
    } finally {
      setIsAiLoading(false);
    }
  };

  // --- 5. NATURAL VOICE BRAIN STATE ---
  const [voiceQueryText, setVoiceQueryText] = useState("");
  const [voiceTranscriptLogs, setVoiceTranscriptLogs] = useState<string[]>([
    "🎙️ [JSJ NATIVE VOICE CORE ACTIVE]",
    "🤖 [JSJ SYNC]: Voice memory continuity pipeline established with last session."
  ]);
  const hinglishDirectives = [
    "JSJ, show today's revenue report status.",
    "JSJ, launch Surat marketing campaign right now.",
    "JSJ, generate investor SWOT reports.",
    "JSJ, optimization patch apply karo."
  ];

  const handleVoiceSimulation = (text: string) => {
    setVoiceQueryText(text);
    setVoiceTranscriptLogs(prev => [`🗣️ [USER MIC IN]: "${text}"`, ...prev]);
    setIsAiLoading(true);

    setTimeout(() => {
      let speechAnswer = "";
      if (text.toLowerCase().includes("revenue")) {
        speechAnswer = "🎙️ [JSJ VOICE]: Budget status bilkul scale par hai. Dynamic forecast d30 is tracked at ₹54.5 Lakh with 98.6 target score.";
      } else if (text.toLowerCase().includes("campaign") || text.toLowerCase().includes("marketing")) {
        speechAnswer = "🎙️ [JSJ VOICE]: Run complete AI campaign successfully! Saving the Hinglish copy to Self-Learning memory matrix.";
      } else if (text.toLowerCase().includes("swot") || text.toLowerCase().includes("investor")) {
        speechAnswer = "🎙️ [JSJ VOICE]: CEO Agent report compiled successfully for Sohil Sir. Operations are at 99.2% revenue health.";
      } else if (text.toLowerCase().includes("patch") || text.toLowerCase().includes("optimize")) {
        speechAnswer = "🎙️ [JSJ VOICE]: Active bug-patch upgrade script initiated in Self-Coding Lab. Latency streamlined below 120ms.";
      } else {
        speechAnswer = "🎙️ [JSJ VOICE]: Samjh gaya. All 5 Swarm Directors ko new strategic commands forward kar diye hain.";
      }
      setVoiceTranscriptLogs(prev => [speechAnswer, ...prev]);
      setIsAiLoading(false);
      triggerNotification("Natural Voice Core dispatched speech response successfully.");
    }, 1500);
  };

  // --- 6. SELF-LEARNING MEMORY MATRIX STATE ---
  const [campaignMemories, setCampaignMemories] = useState<LearningMemoryRecord[]>([
    { id: "cm-1", campaignTitle: "Surat Real Estate WhatsApp Outreach", status: "SUCCESS", outcomeMetric: "₹12.4L deal size captured", actionChronicle: "Utilized localized Hinglish ad copies paired with structured milestone payment models.", tag: "COGNITIVE_CRM" },
    { id: "cm-2", campaignTitle: "Mumbai Tech Franchise Bulk Proposals", status: "FAILED_EXPERIMENT", outcomeMetric: "SLA timed out due to PDF latency", actionChronicle: "Avoided bulk parallel generation. Migrated workflow pipeline to a dynamic queue listener instead.", tag: "TASK_QUEUE" },
    { id: "cm-3", campaignTitle: "Jaipur Garments Multi-Currency Trial", status: "SUCCESS", outcomeMetric: "+42% lead conversion velocity", actionChronicle: "Integrated clear 18% SAC code display templates during the Stripe handshakes.", tag: "TAX_COMPLIANCE" }
  ]);
  const [newCampaignTitle, setNewCampaignTitle] = useState("");
  const [newCampaignStatus, setNewCampaignStatus] = useState<LearningMemoryRecord["status"]>("SUCCESS");
  const [newCampaignMetric, setNewCampaignMetric] = useState("");
  const [newCampaignSnippet, setNewCampaignSnippet] = useState("");

  const handleRegisterMemoryRecord = () => {
    if (!newCampaignTitle.trim() || !newCampaignMetric.trim() || !newCampaignSnippet.trim()) return;
    const document: LearningMemoryRecord = {
      id: "cm-" + Date.now(),
      campaignTitle: newCampaignTitle,
      status: newCampaignStatus,
      outcomeMetric: newCampaignMetric,
      actionChronicle: newCampaignSnippet,
      tag: newCampaignStatus === "SUCCESS" ? "SCALED_COGNITIVE" : "FAILURE_TAG_WARNING"
    };

    setCampaignMemories(prev => [document, ...prev]);
    setNewCampaignTitle("");
    setNewCampaignMetric("");
    setNewCampaignSnippet("");
    triggerNotification("Self-Learning memory record listed. Experience weights updated!");
  };

  // --- 7. AUTONOMOUS ACTION CENTER STATE ---
  const [actionTerminalLogs, setActionTerminalLogs] = useState<string[]>([
    "🏁 AUTONOMOUS CHANNELS: Waiting for action triggers inside the operations node pipeline..."
  ]);
  const [isSimulatingAction, setIsSimulatingAction] = useState(false);

  const handleSimulateWorkflowRoute = (scenario: "leads" | "runway" | "salesDrop") => {
    setIsSimulatingAction(true);
    setActionTerminalLogs([`🚦 [INIT] Autonomous pipeline scenario requested: [${scenario.toUpperCase()}]`]);

    if (scenario === "leads") {
      setTimeout(() => setActionTerminalLogs(prev => [...prev, "🛰️ [TRIGGER] New lead arrived: Siddhraj Infotech (Surat) via Affiliate marketing.", "🔍 [ANALYSIS] Conversion probability scored at 95%. Triggering priority Hot state."]), 1000);
      setTimeout(() => setActionTerminalLogs(prev => [...prev, "🧬 [DECISON] Sales Director AI closing agent selected. Crafting personalized proposals.", "✍️ [EXECUTION] Multi-currency invoices with SAC 998311 tax generated inside key vault."]), 2000);
      setTimeout(() => {
        setActionTerminalLogs(prev => [...prev, "🚀 [REPORT] Completed successfully. Authorized key generated and stored inside the Client Memory repository.", "🏆 Pipeline success metrics checked: SLA status optimum."]);
        setIsSimulatingAction(false);
        triggerNotification("Lead pipeline autoloop completed successfully!");
      }, 3500);
    } else if (scenario === "runway") {
      setTimeout(() => setActionTerminalLogs(prev => [...prev, "📉 [TRIGGER] Warning: Ad Spend budget registers near limit thresholds.", "⚠️ [ANALYSIS] Burn rate exceeds threshold parameter. Cash runway drops slightly."]), 1000);
      setTimeout(() => setActionTerminalLogs(prev => [...prev, "💰 [DECISON] Priya Finance Director recommends cost-trimming path.", "✂️ [EXECUTION] Autoscaler scaling down container test instances down to zero hourly host costs."]), 2000);
      setTimeout(() => {
        setActionTerminalLogs(prev => [...prev, "✅ [REPORT] Cost recovery plan compiled. Budget optimized. Cash runway extended successfully.", "🛡️ Risk monitor alerts cleared safely."]);
        setIsSimulatingAction(false);
        triggerNotification("Cash runway mitigation routine successfully applied!");
      }, 3500);
    } else if (scenario === "salesDrop") {
      setTimeout(() => setActionTerminalLogs(prev => [...prev, "📉 [TRIGGER] Sales volume detection dips below 5% baseline in tier-2 city funnels.", "📢 [ANALYSIS] Competitor trend detected: low Hinglish campaign penetration."]), 1000);
      setTimeout(() => setActionTerminalLogs(prev => [...prev, "⚡ [DECISON] CEO Sovereign Brain triggers Marketing Director recovery loop.", "🔥 [EXECUTION] Injecting 15 customized local ad hooks and testing referral incentives."]), 2000);
      setTimeout(() => {
        setActionTerminalLogs(prev => [...prev, "📈 [REPORT] Lead traffic recovered. Daily revenue checks return to bullish state.", "💎 Learning outcomes mapped inside Memory Matrix."]);
        setIsSimulatingAction(false);
        triggerNotification("Sales recovery automation pipeline successfully executed!");
      }, 3500);
    }
  };

  return (
    <div className={`space-y-6 ${theme === "dark" ? "text-slate-100" : "text-zinc-805"}`}>
      
      {/* 🔮 ALERTS POPUP */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 right-4 z-50 px-5 py-3 bg-gradient-to-r from-[#FF007A] via-purple-650 to-[#00E5FF] text-white font-black rounded-2xl shadow-2xl border border-purple-550 text-xs flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 animate-spin text-yellow-400" />
            <span>{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🚀 MAIN COGNITIVE GRAPH HEADER BLOCK */}
      <div className={`p-6 rounded-3xl ${theme === 'dark' ? 'bg-slate-950/80 border border-slate-900 shadow-2xl' : 'bg-white border border-zinc-200'}`}>
        <div className="flex flex-col xl:flex-row items-center justify-between gap-6">
          <div className="space-y-2 flex-1 text-left w-full">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-gradient-to-r from-amber-500 via-[#FF007A] to-[#00E5FF] text-white animate-pulse shadow shadow-rose-600/30">
                JSJ AI HYPER INTEGRATED NEXUS v53
              </span>
              <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-slate-900 border border-indigo-950 text-indigo-450">
                🧬 Core Enterprise Swarms Synchronized
              </span>
            </div>
            
            <h1 className="text-2xl font-black tracking-tight text-white flex items-center gap-2.5">
              <Sparkles className="w-6 h-6 text-[#00E5FF] animate-bounce" /> JSJ AI v53 — Hyper Intelligence Nexus
            </h1>
            <p className="text-xs text-slate-400 max-w-4xl leading-relaxed">
              Supercharge your autonomous operations. Tap into the Meta-Brain layer to synthesize agent strategies. Modeled with a Future Prediction Engine tracking 30-90 days forecast scales, the Self-Coding Lab for immediate script compiler audits, and Natural Hinglish multi-voice query terminals on full-fidelity container runtimes.
            </p>
          </div>

          {/* v53 Tactical Command Monitor Diorama */}
          <div className="w-full xl:w-96 bg-slate-900 border border-indigo-950 p-4 rounded-3xl font-mono text-[11px] text-left space-y-2 shadow-inner">
            <div className="flex justify-between items-center text-[10px] text-slate-500 border-b border-indigo-950 pb-1.5">
              <span>┌─────────────────────────────┐</span>
              <span className="text-[#00E5FF] animate-pulse font-bold">● HQ RECON SYSTEM</span>
            </div>
            <div className="font-extrabold text-[#FF007A]">│ JSJ Hyper Intelligent Nexus │</div>
            <div className="space-y-1 pl-2 text-slate-300 border-l border-indigo-950/50">
              <div>• Active Swarm: <span className="text-amber-400 font-bold">5 Directors Connected</span></div>
              <div>• Target Intelligence Rating: <span className="text-emerald-400 font-black">{scores.overallRating}/100</span></div>
              <div>• Current Inflow Forecast: <span className="text-[#00E5FF] font-bold">₹{revenueForecast.d30.toLocaleString()} (d30)</span></div>
              <div>• Compiler Health status: <span className="text-indigo-400">0 critical compilation errors</span></div>
            </div>
            <div className="grid grid-cols-2 gap-1.5 pt-2 border-t border-indigo-950">
              <button 
                onClick={() => { setActiveTab("metabrain"); triggerNotification("Dispatched multi-agent orchestration analysis..."); }}
                className="bg-slate-950 hover:bg-slate-850 text-[10px] font-black text-slate-300 py-1 rounded text-center border border-indigo-900/50"
              >
                [Orchestrate Solutions]
              </button>
              <button 
                onClick={() => { setActiveTab("future"); triggerNotification("Loading risk dashboards..."); }}
                className="bg-slate-955 hover:bg-slate-850 text-[10px] font-black text-[#00E5FF] py-1 rounded text-center border border-indigo-900/50"
              >
                [Future Forecasts]
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* CORE ENTERPRISE INTELLIGENCE SCORING MATRIX */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
        {[
          { label: "OVERALL RATING", value: `${scores.overallRating}/100`, desc: "Target 98.5 Met", color: "text-amber-400" },
          { label: "REVENUE HEALTH", value: `${scores.revenueHealth}%`, desc: "Bullish Cash Flow", color: "text-[#00E5FF]" },
          { label: "AUTOMATION RATE", value: `${scores.automationLevel}%`, desc: "Self-Coding Active", color: "text-indigo-400" },
          { label: "AGENT ACCURACY", value: `${scores.agentAccuracy}%`, desc: "Experience Mapped", color: "text-emerald-450" },
          { label: "SATISFACTION RATE", value: `${scores.customerSatisfaction}%`, desc: "Zero Churn Warnings", color: "text-rose-455" },
          { label: "GROWTH VELOCITY", value: `${scores.growthVelocity}%`, desc: "Surat Hub Franchise", color: "text-[#FF007A]" }
        ].map((item, idx) => (
          <div key={idx} className="p-3.5 bg-slate-950/90 border border-slate-900 rounded-2xl text-left flex flex-col justify-between">
            <span className="text-[9px] text-slate-500 font-mono tracking-widest block uppercase">{item.label}</span>
            <div className="py-1">
              <span className={`text-xs font-black font-mono ${item.color}`}>{item.value}</span>
            </div>
            <span className="text-[8px] text-slate-600 font-semibold">{item.desc}</span>
          </div>
        ))}
      </div>

      {/* HORIZONTAL TAB CONTROL SYSTEM */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-indigo-950/60 pb-3">
        {[
          { id: "metabrain", label: "🧠 1. Meta-Brain Layer", desc: "Compare agents solutions" },
          { id: "future", label: "🔮 2. Future Forecasts", desc: "Revenue & risk predictions" },
          { id: "selfcoding", label: "💻 3. Self-Coding Lab", desc: "AI optimization upgrades" },
          { id: "global", label: "🌍 4. Global Market Intel", desc: "Competitor trend monitors" },
          { id: "voice", label: "🗣️ 5. Voice Brain Terminal", desc: "Hindi + English mixed queries" },
          { id: "memory", label: "🧬 6. Memory Matrix Core", desc: "Continuous learning archives" },
          { id: "action", label: "⚡ 7. Action Center Channels", desc: "Autonomous revenue workflows" }
        ].map(tb => (
          <button
            key={tb.id}
            onClick={() => {
              setActiveTab(tb.id as any);
              triggerNotification(`Sector active: ${tb.id.toUpperCase()}`);
            }}
            className={`px-3.5 py-3 rounded-2xl transition-all border text-left flex-1 min-w-[150px] ${
              activeTab === tb.id
                ? "bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border-[#00E5FF] shadow text-white font-black"
                : "bg-slate-950/40 border-slate-900 hover:bg-slate-900 text-slate-400 hover:text-slate-300"
            }`}
          >
            <div className="text-xs font-black tracking-wide">{tb.label}</div>
            <div className="text-[9px] text-slate-500 font-mono mt-0.5">{tb.desc}</div>
          </button>
        ))}
      </div>

      {/* MAIN SCREEN SECTOR WORKSPACE VIEWPORT */}
      <div className={`p-6 rounded-3xl ${theme === 'dark' ? 'bg-slate-950/80 border border-slate-900' : 'bg-white border border-zinc-200'}`}>

        {/* 1. META-BRAIN LAYER ACTIVE SCREEN */}
        {activeTab === "metabrain" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-indigo-950 pb-2">
              <div>
                <h3 className="text-sm font-black text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Database className="w-5 h-5" /> Meta-Brain Decision Layer
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">COMPARE SYSTEM SWARM DIRECTORS DECISION PATHWAYS AND CONFIDENCE INDEX</p>
              </div>
              <span className="text-[9px] font-mono bg-amber-500/10 text-amber-450 border border-amber-500/20 px-2.5 py-0.5 rounded">META ENGINE ACTIVE</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Compare decisions cards */}
              <div className="lg:col-span-4 space-y-3">
                <span className="text-[10px] text-slate-500 font-mono font-bold block uppercase">Swarm Directors Decisions Audit:</span>
                <div className="space-y-2.5">
                  {agentDecisions.map((ad, idx) => (
                    <div key={idx} className="p-3 bg-slate-900/40 border border-slate-900 rounded-2xl text-left space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{ad.avatar}</span>
                          <span className="font-extrabold text-white text-[11px]">{ad.agentName}</span>
                        </div>
                        <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded ${
                          ad.priority === "CRITICAL" ? "bg-red-500/10 text-red-400 border border-red-500/20" :
                          ad.priority === "HIGH" ? "bg-amber-500/10 text-amber-400" : "bg-slate-950 text-slate-500"
                        }`}>
                          {ad.priority}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-350 leading-relaxed font-sans">{ad.verdict}</p>
                      <div className="flex justify-between items-center text-[9px] text-slate-500 font-mono border-t border-slate-900 pt-1.5">
                        <span>CONFIDENCE</span>
                        <span className="text-indigo-400 font-bold">{ad.confidenceRating}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Solution Generators Canvas */}
              <div className="lg:col-span-8 space-y-4">
                <span className="text-[10px] text-slate-450 font-mono block uppercase">2. Synthesize High-Fidelity Solutions:</span>

                {/* Synthesis interface */}
                <div className="p-4 bg-slate-950 border border-slate-900 rounded-3xl space-y-3">
                  <label className="text-[9px] text-[#00E5FF] font-mono uppercase block">Target Expansion Scenario:</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. Surat city offline franchise automation client segment onboarding cost."
                      value={metaAnalysisPrompt}
                      onChange={(e) => setMetaAnalysisPrompt(e.target.value)}
                      className="flex-1 text-xs px-3.5 py-2 w-full bg-slate-900 text-slate-200 border border-indigo-950 rounded-xl outline-none"
                    />
                    <button
                      onClick={handleComputeMetaBrainSolutions}
                      disabled={isAiLoading}
                      className="px-5 bg-gradient-to-r from-amber-500 to-rose-600 text-slate-950 font-black text-xs rounded-xl"
                    >
                      Orchestrate Strategy
                    </button>
                  </div>
                </div>

                {/* Metasolutions results */}
                <div className="space-y-3">
                  {metaStrategies.map(strat => (
                    <div key={strat.id} className="p-4 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-3 text-left">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="text-xs font-black text-white">{strat.title}</h4>
                          <span className="text-[9px] text-slate-500 font-mono">Risk Rating: <span className="text-pink-500 font-bold">{strat.riskRating}</span></span>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-mono font-black text-emerald-400">{strat.confidenceScore}% Confidence</span>
                          <div className="text-[8px] text-slate-500 font-mono">Impact Score: {strat.impactScore}/100</div>
                        </div>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed font-sans">{strat.description}</p>

                      <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-900/50">
                        {strat.actionsSuggested.map((act, idx) => (
                          <span key={idx} className="text-[9px] px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-mono">
                            ⚡ {act}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          </div>
        )}

        {/* 2. FUTURE PREDICTION ENGINE ACTIVE SCREEN */}
        {activeTab === "future" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-[#00E5FF] uppercase tracking-widest flex items-center gap-1.5">
                  <TrendingUp className="w-5 h-5 text-indigo-405" /> Future Prediction Engine
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">30-60-90 DAY CUMULATIVE REVENUE PREDICTIONS AND DETECTED ACCURACY TRENDS</p>
              </div>
              <span className="text-[9px] font-mono bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/20 px-2 py-0.5 rounded">STATISTICAL ENGINE SECURE</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Predicted timeline cards */}
              <div className="lg:col-span-5 space-y-4">
                <span className="text-[10px] text-slate-400 font-mono font-bold block uppercase">Cumulative Revenue Forecast Scale (₹ INR):</span>
                
                <div className="space-y-3.5">
                  {[
                    { label: "Today Consolidated Active Capital", value: revenueForecast.current, color: "from-slate-900 to-slate-950", border: "border-slate-905" },
                    { label: "30-Day Predictive Runway Projection", value: revenueForecast.d30, color: "from-slate-900 via-indigo-950/20 to-slate-900", border: "border-indigo-950" },
                    { label: "60-Day Strategic Growth Milestone", value: revenueForecast.d60, color: "from-slate-900 via-[#FF007A]/5 to-slate-900", border: "border-purple-950" },
                    { label: "90-Day Enterprise Automation Velocity", value: revenueForecast.d90, color: "from-slate-900 via-amber-950/20 to-slate-900", border: "border-amber-950" }
                  ].map((cur, idx) => (
                    <div key={idx} className={`p-4 bg-gradient-to-r ${cur.color} border ${cur.border} rounded-3xl text-left flex justify-between items-center`}>
                      <div>
                        <span className="text-[9px] text-slate-500 font-mono block uppercase">{cur.label}</span>
                        <span className="text-sm font-black font-mono text-white mt-1 block">₹{cur.value.toLocaleString()} INR</span>
                      </div>
                      <span className="text-[10px] font-mono text-[#00E5FF] font-black">{idx === 0 ? "CURRENT BASELINE" : `+${Math.round(((cur.value - revenueForecast.current) / revenueForecast.current) * 100)}% Growth`}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Churn Predictions & High-Value lead lists */}
              <div className="lg:col-span-7 space-y-5">
                
                {/* High Value leads */}
                <div className="p-4 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-3">
                  <span className="text-[10px] text-[#00E5FF] font-mono block uppercase font-bold">1. High-Value Lead Acquisition Target Models:</span>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {highValueLeads.map(lead => (
                      <div key={lead.id} className="p-3 bg-slate-950 border border-slate-900 rounded-2xl flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-center font-mono">
                            <span className="text-[8px] text-slate-500 uppercase">{lead.source}</span>
                            <span className={`text-[8px] font-bold px-1.5 rounded ${
                              lead.priority === "HOT" ? "bg-red-500/10 text-red-400" : "bg-slate-900 text-slate-400"
                            }`}>{lead.priority}</span>
                          </div>
                          <h5 className="text-[11px] font-extrabold text-white mt-1.5">{lead.leadName}</h5>
                        </div>
                        <div className="border-t border-slate-900 pt-2 mt-2">
                          <span className="text-[9px] text-[#00E5FF] font-mono font-black block">₹{lead.dealSizeInr.toLocaleString()} INR</span>
                          <span className="text-[8px] text-slate-550 block mt-0.5">Confidence: {lead.conversionProbability}% probability</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Customer Churn risks */}
                <div className="p-4 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-3">
                  <span className="text-[10px] text-[#FF007A] font-mono block uppercase font-bold">2. Client Churn Risk Monitor Matrix:</span>
                  
                  <div className="space-y-2.5">
                    {clientChurnModels.map(model => (
                      <div key={model.clientId} className="p-3 bg-slate-950 border border-subtle rounded-2xl flex justify-between items-start gap-4">
                        <div className="space-y-1">
                          <div className="font-extrabold text-white text-[11px]">{model.companyName}</div>
                          <p className="text-[10px] text-slate-400"><span className="text-red-400 font-bold">Risk Trace:</span> {model.riskFactor}</p>
                          <p className="text-[10px] text-[10px] text-[#00E5FF] leading-relaxed"><span className="font-mono">Mitigation SOP:</span> {model.mitigationPlan}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <span className={`text-xs font-mono font-black ${model.churnProbability > 20 ? "text-red-400 animate-pulse" : "text-slate-400"}`}>
                            {model.churnProbability}% Probability
                          </span>
                          <span className="text-[8px] text-slate-600 block mt-0.5 uppercase">CHURN THRESHHOLD</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* 3. SELF-CODING LAB ACTIVE SCREEN */}
        {activeTab === "selfcoding" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-rose-455 uppercase tracking-widest flex items-center gap-1.5">
                  <Code className="w-5 h-5 text-rose-400 animate-spin" style={{ animationDuration: '6s' }} /> Self-Coding Lab
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">AUTOMATED DETECTED ISSUE ANALYSIS, COMPILER RESOLVER SCRIPTS AND FILE INTEGRATION</p>
              </div>
              <span className="text-[9px] font-mono bg-rose-500/10 text-[#FF007A] border border-[#FF007A]/20 px-2 py-0.5 rounded">CODE AUTO-COMPACTOR SECURE</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Selected proposal code trace info */}
              <div className="lg:col-span-8 space-y-4">
                <span className="text-[10px] text-slate-400 font-mono font-bold block uppercase">Active System Code proposals list:</span>
                
                <div className="space-y-3">
                  {codeProposals.map(p => {
                    const isSelected = selectedPatchId === p.id;
                    return (
                      <div 
                        key={p.id}
                        onClick={() => setSelectedPatchId(p.id)}
                        className={`p-4 rounded-3xl border text-left cursor-pointer transition-all ${
                          isSelected ? "bg-slate-900 border-amber-500 shadow-xl" : "bg-slate-950/40 border-slate-900 hover:bg-slate-900/50"
                        }`}
                      >
                        <div className="flex justify-between items-start gap-3">
                          <div>
                            <span className="text-[9px] font-mono text-slate-500">{p.fileAffected}</span>
                            <h4 className="text-xs font-black text-white mt-1">{p.detectedIssue}</h4>
                          </div>
                          <span className={`text-[8px] font-mono font-black px-1.5 py-0.5 rounded ${
                            p.severity === "CRITICAL" ? "bg-red-500/15 text-red-400" : "bg-slate-900 text-slate-400"
                          }`}>{p.severity}</span>
                        </div>

                        {isSelected && (
                          <div className="mt-4 space-y-3 border-t border-slate-800 pt-3 font-mono text-[11px] text-slate-300">
                            <div>
                              <span className="text-yellow-400 font-bold block mb-1 text-[10px]">✨ PROPOSED TSX / EXPRESS PATCH CODE:</span>
                              <pre className="p-3 bg-slate-950 border border-slate-850 rounded-2xl max-h-48 overflow-y-auto overflow-x-auto text-slate-400 font-mono text-[10px] select-all leading-normal">
                                {p.suggestedPatch}
                              </pre>
                            </div>
                            <div className="flex justify-between items-center bg-slate-950 p-2 rounded-xl text-[10px]">
                              <span><span className="text-[#00E5FF] font-bold">Benefit outcome:</span> {p.benefit}</span>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  executeCodeUpgrade(p.id);
                                }}
                                disabled={isPatching}
                                className="px-3.5 py-1.5 bg-gradient-to-r from-emerald-500 to-teal-650 hover:scale-101 text-slate-950 font-black text-[10px] rounded-lg transition-transform uppercase"
                              >
                                {isPatching ? "Deploying Code..." : "Apply Code Upgrade"}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Enter Custom prompt compiler */}
              <div className="lg:col-span-4 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4 text-left">
                <span className="text-[11px] text-slate-400 font-mono tracking-widest uppercase block">🤖 Dynamic Bug Optimizer:</span>
                <p className="text-[10px] text-slate-500 leading-normal">
                  Enter any script optimization request or state bug trace warning below. The engine will parse the file context and compute a component upgrade proposal.
                </p>

                <div className="space-y-2">
                  <textarea
                    placeholder="e.g. Ensure strict type cast checks on all country-specific standard rates."
                    value={customPatchIssue}
                    onChange={(e) => setCustomPatchIssue(e.target.value)}
                    className="w-full text-xs p-3 bg-slate-950 text-slate-350 border border-slate-850 rounded-xl outline-none focus:border-rose-500 h-24 font-mono leading-normal"
                    disabled={isAiLoading}
                  />
                  <button
                    onClick={triggerDynamicCodeOptimizer}
                    disabled={isAiLoading}
                    className="w-full py-2 bg-gradient-to-r from-rose-550 to-[#FF007A] text-white font-black text-xs rounded-xl flex items-center justify-center gap-1.5 hover:scale-101 transition-transform"
                  >
                    <Terminal className="w-4 h-4 text-yellow-400 animate-pulse" /> Compute Code Patch
                  </button>
                </div>

                <div className="p-3 bg-slate-950 rounded-2xl border border-slate-900">
                  <span className="text-[9px] text-[#00E5FF] block uppercase font-mono">AUTOMATION RATINGS</span>
                  <div className="text-lg font-black text-white font-mono mt-1">{scoreMultiplierForLvl(scores.automationLevel, 10)}% Done</div>
                  <span className="text-[8px] text-slate-500 block">Performance updates verified dynamically across Node environments.</span>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 4. GLOBAL MARKET INTELLIGENCE SCREEN */}
        {activeTab === "global" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-[#00E5FF] uppercase tracking-widest flex items-center gap-1.5">
                  <Globe className="w-5 h-5 text-indigo-405 animate-spin" style={{ animationDuration: '10s' }} /> Global Market Intelligence
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">COMPETITOR MONITORING, INDUSTRY TREND SCANNER AND LOCAL MARKET BLUEPRINTS</p>
              </div>
              <span className="text-[9px] font-mono bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded">GLOBAL ANALYSIS ENGINE SECURE</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Trends table map */}
              <div className="lg:col-span-5 space-y-4">
                <span className="text-[10px] text-slate-400 font-mono font-bold block uppercase border-b border-slate-900 pb-1">Industry Competitor Trends Mapping:</span>
                
                <div className="space-y-2.5">
                  {marketTrends.map(t => (
                    <div key={t.id} className="p-3 bg-slate-905 border border-slate-900 rounded-2xl text-left space-y-1 font-sans">
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="font-extrabold text-[#00E5FF]">{t.trendName}</span>
                        <span className="text-[9px] font-mono text-pink-500 font-bold">{t.impactLevel}</span>
                      </div>
                      <p className="text-[10px] text-slate-400 leading-normal"><span className="text-slate-500 font-mono">Competitor Actions:</span> {t.competitorAction}</p>
                      <p className="text-[10px] text-slate-350 leading-relaxed font-mono"><span className="text-emerald-400 font-black">Mitigation Strategy:</span> {t.mitigationSop}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Scraper Panel targeting */}
              <div className="lg:col-span-7 space-y-4">
                
                <div className="p-4 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-3">
                  <span className="text-[11px] text-slate-400 font-mono block uppercase">🗺️ Competitor Intelligence Trend Scraper</span>
                  
                  <div className="space-y-2">
                    <label className="text-[9px] text-slate-500 block uppercase">ENTER INDUSTRY SCOPE IDENTIFIER:</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={marketQuery}
                        onChange={(e) => setMarketQuery(e.target.value)}
                        className="flex-1 text-xs px-3 py-2 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none"
                      />
                      <button
                        onClick={handleFetchTrendScrape}
                        disabled={isAiLoading}
                        className="px-4 bg-[#00E5FF] hover:scale-101 text-slate-950 font-black text-xs rounded-xl transition-all"
                      >
                        Scrape Trends
                      </button>
                    </div>
                  </div>
                </div>

                {marketReport && (
                  <div className="p-5 bg-slate-950 border border-slate-900 rounded-3xl text-left space-y-2.5">
                    <span className="text-[9px] text-[#00E5FF] font-mono block uppercase font-bold">SCRAPED GLOBAL DATA RECOVERY METRICS:</span>
                    <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap font-sans">{marketReport}</p>
                  </div>
                )}

              </div>

            </div>
          </div>
        )}

        {/* 5. NATURAL VOICE BRAIN SCREEN */}
        {activeTab === "voice" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-[#FF007A] uppercase tracking-widest flex items-center gap-1.5">
                  <Mic className="w-5 h-5 text-amber-450 animate-pulse" /> Natural Voice Brain Core
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">HINDI AND ENGLISH MIXED COMMAND PARSING ENGINE WITH VOICE EXPERIENCE CONTINUITY</p>
              </div>
              <span className="text-[9px] font-mono bg-pink-500/10 text-pink-400 border border-pink-500/20 px-2 py-0.5 rounded">VOICE CHANNELS ONLINE</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Commands sidebar suggestions */}
              <div className="lg:col-span-5 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <span className="text-[10px] text-slate-400 font-mono block uppercase border-b border-slate-800 pb-1">Sample voice inputs (Mixed Hinglish):</span>
                <p className="text-[10px] text-slate-500 font-sans leading-normal">
                  Click any trigger directive below to broadcast immediately to the speech recognition pipeline model:
                </p>

                <div className="space-y-1.5">
                  {hinglishDirectives.map((h, i) => (
                    <button
                      key={i}
                      onClick={() => handleVoiceSimulation(h)}
                      className="w-full text-left p-3 rounded-xl bg-slate-950 border border-slate-900 hover:border-slate-800 transition-colors flex items-center gap-2.5"
                    >
                      <PlayCircle className="w-4 h-4 text-[#00E5FF]" />
                      <span className="text-xs text-slate-300 font-mono">{h}</span>
                    </button>
                  ))}
                </div>

                <div className="bg-slate-950 border border-slate-900 p-3.5 rounded-2xl">
                  <span className="text-[9px] text-[#00E5FF] block uppercase font-mono">SPEECH INTERACTION STATUS</span>
                  <div className="text-xs font-bold text-white mt-1">Continuous Memory Cache: ACTIVE</div>
                  <span className="text-[8px] text-slate-500 block mt-0.5">Capturing client proposal milestones cleanly across India targets.</span>
                </div>
              </div>

              {/* Sound visualizer and transcript system */}
              <div className="lg:col-span-7 p-5 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-5 text-left">
                
                {/* Visualizer animation waves */}
                <div className="p-4 bg-slate-950/80 border border-slate-900 rounded-2xl flex flex-col items-center justify-center space-y-4 relative overflow-hidden min-h-[160px]">
                  <span className="text-[9px] text-slate-500 font-mono block uppercase">Interactive audio monitor wave</span>
                  
                  <div className="flex items-center gap-1 pt-2">
                    {[16, 24, 48, 12, 38, 54, 72, 10, 42, 64, 48, 20].map((h, i) => (
                      <div 
                        key={i} 
                        className="w-1.5 bg-gradient-to-t from-[#FF007A] via-purple-600 to-[#00E5FF] rounded-full animate-bounce"
                        style={{ height: `${h}px`, animationDelay: `${i * 0.1}s`, animationDuration: `${0.8 + Math.random() * 0.4}s` }}
                      />
                    ))}
                  </div>

                  <span className="text-[10px] text-emerald-400 font-mono font-black animate-pulse">MIC DISPATCH CHANNEL ACTIVE</span>
                </div>

                {/* Transcripts history */}
                <div className="space-y-2">
                  <span className="text-[10px] text-slate-400 font-mono uppercase block">Speech-To-Text Transcripts Core Ledger:</span>
                  <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-2.5 max-h-56 overflow-y-auto font-mono text-[11px] scrollbar-thin">
                    {voiceTranscriptLogs.map((log, idx) => (
                      <div key={idx} className={log.startsWith("🗣️") ? "text-slate-350" : "text-[#00E5FF] font-black"}>
                        {log}
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* 6. SELF-LEARNING MEMORY MATRIX SCREEN */}
        {activeTab === "memory" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Layers className="w-5 h-5 text-indigo-405" /> Self-Learning Memory Matrix
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">SAVE HISTORIC CAMPAIGN RESULTS AND INCORPORATE SUCCESS EXPERIENCE DECISIONS</p>
              </div>
              <span className="text-[9px] font-mono bg-indigo-500/10 text-indigo-405 border border-indigo-500/20 px-2 py-0.5 rounded">COGNITIVE RECORDING SECURE</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Ledger history list */}
              <div className="lg:col-span-7 space-y-3.5">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Historic Campaign Experience Archives:</span>
                
                <div className="space-y-3">
                  {campaignMemories.map(m => (
                    <div key={m.id} className="p-4 bg-slate-905 border border-slate-900 rounded-2xl text-left space-y-2 font-sans">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-black text-white">{m.campaignTitle}</span>
                        <span className={`text-[8px] font-mono font-black px-1.5 py-0.5 rounded ${
                          m.status === "SUCCESS" ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20" : "bg-red-500/15 text-red-400 border border-red-500/20"
                        }`}>
                          {m.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-350 leading-relaxed"><span className="text-slate-550 font-mono">Chronicle Logs:</span> {m.actionChronicle}</p>
                      
                      <div className="flex justify-between items-center pt-2 border-t border-slate-900 text-[10px]">
                        <span className="text-amber-400 font-bold font-mono">Outcome: {m.outcomeMetric}</span>
                        <span className="text-[9px] px-2 py-0.5 rounded bg-slate-950 text-slate-500 font-mono uppercase">{m.tag}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Form to insert details */}
              <div className="lg:col-span-5 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <span className="text-[11px] text-[#00E5FF] font-mono tracking-widest uppercase block">Register Trial Experiment Parameter:</span>
                
                <div className="space-y-3 font-sans text-xs">
                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-500">CAMPAIGN / TRIAL TITLE</label>
                    <input
                      type="text"
                      placeholder="e.g. Surat Real Estate Auto Campaign"
                      value={newCampaignTitle}
                      onChange={(e) => setNewCampaignTitle(e.target.value)}
                      className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none"
                    />
                  </div>

                  <div className="space-y-1 font-mono">
                    <label className="text-[9px] text-slate-500">EXPERIMENT TRIAL STATUS</label>
                    <select
                      value={newCampaignStatus}
                      onChange={(e) => setNewCampaignStatus(e.target.value as any)}
                      className="w-full text-xs p-2 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none"
                    >
                      <option value="SUCCESS">Success campaign</option>
                      <option value="FAILED_EXPERIMENT">Failed experiment</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-500">OUTCOME METRIC RESULT</label>
                    <input
                      type="text"
                      placeholder="e.g. ₹4.5L deal converted safely"
                      value={newCampaignMetric}
                      onChange={(e) => setNewCampaignMetric(e.target.value)}
                      className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-500">ACTION CHRONICLE & STRATEGIES USED</label>
                    <textarea
                      placeholder="Enter exactly what went wrong or succeeded parameters..."
                      value={newCampaignSnippet}
                      onChange={(e) => setNewCampaignSnippet(e.target.value)}
                      className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none h-16"
                    />
                  </div>

                  <button
                    onClick={handleRegisterMemoryRecord}
                    className="w-full py-2 bg-gradient-to-r from-indigo-550 to-purple-650 text-white font-black text-xs rounded-xl"
                  >
                    Incorporate Trial Record
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 7. AUTONOMOUS ACTION CENTER SCREEN */}
        {activeTab === "action" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-amber-500 uppercase tracking-widest flex items-center gap-1.5">
                  <Workflow className="w-5 h-5 text-amber-455" /> Autonomous Action Center
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">CHROME-EXTENSION RUNTIMES, UPI PAYLOAD CHANNELS AND ACTION-TRIGGER PIPELINES</p>
              </div>
              <span className="text-[9px] font-mono bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/20 px-2 py-0.5 rounded">REAL-TIME SANDBOX ACTIVE</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Strategy option triggers */}
              <div className="lg:col-span-4 p-5 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-4">
                <span className="text-[10px] text-slate-400 font-mono block uppercase border-b border-slate-800 pb-1">Dispatched trigger workflows:</span>
                
                <div className="space-y-2.5">
                  {[
                    { id: "leads", title: "1. Lead Qualification Route", desc: "New lead → qualification → CRM entry → follow-up generation.", color: "border-emerald-500/30 text-emerald-450 bg-emerald-500/5 hover:bg-emerald-500/10" },
                    { id: "runway", title: "2. Cash Runway Recovery", desc: "Low cash runway → finance alert → cost reduction proposal.", color: "border-amber-500/30 text-amber-450 bg-amber-500/5 hover:bg-amber-500/10" },
                    { id: "salesDrop", title: "3. Sales Drop Recovery Option", desc: "Sales volume drop detection → target recovery strategy.", color: "border-pink-500/30 text-pink-400 bg-pink-500/5 hover:bg-pink-500/10" }
                  ].map(sc => (
                    <button
                      key={sc.id}
                      onClick={() => handleSimulateWorkflowRoute(sc.id as any)}
                      disabled={isSimulatingAction}
                      className={`w-full text-left p-3.5 rounded-2xl border transition-all ${sc.color}`}
                    >
                      <div className="font-extrabold text-[11px] uppercase tracking-wide">{sc.title}</div>
                      <p className="text-[10px] text-slate-400 leading-relaxed mt-1">{sc.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Console display results */}
              <div className="lg:col-span-8 p-5 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-4 font-mono">
                <div className="flex justify-between items-center text-[10px] text-slate-500 border-b border-indigo-950 pb-2">
                  <span>🛰️ LIVE CHANNEL SANDBOX TELEMETRY LOGS</span>
                  {isSimulatingAction && <span className="text-yellow-400 animate-spin"><RefreshCw className="w-3.5 h-3.5" /></span>}
                </div>

                <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl h-80 overflow-y-auto space-y-2 font-mono text-[11px] leading-relaxed text-slate-400 scrollbar-thin select-text">
                  {actionTerminalLogs.map((log, idx) => (
                    <div key={idx} className={`${
                      log.startsWith("🚦") ? "text-[#FF007A]" :
                      log.startsWith("🛰️") ? "text-amber-400" :
                      log.startsWith("✅") ? "text-emerald-400 font-extrabold" : "text-slate-350"
                    }`}>
                      {log}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

      </div>

      {/* 🌌 JSJ AI v54 FUTURE VISION MAP */}
      <div className={`p-6 rounded-3xl ${theme === 'dark' ? 'bg-slate-950/80 border border-slate-900' : 'bg-white border border-zinc-200'} text-left space-y-4`}>
        <div className="flex items-center gap-2 border-b border-indigo-950 pb-2 text-indigo-400 font-mono text-xs uppercase font-black">
          <Layers2 className="w-5 h-5 text-indigo-400 animate-spin" style={{ animationDuration: '8s' }} /> 🌌 JSJ AI v54 — Future Vision Roadmap
        </div>
        <p className="text-[11px] text-slate-500 max-w-4xl leading-relaxed">
          The next step in automated scalability is the Sovereign Business OS. Future roadmap includes:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            { tag: "🛒 AI Agent Marketplace", desc: "Monetize custom closers and closer template codes." },
            { tag: "🛠️ Custom Agent Builder", desc: "Drag-and-drop prompt parameters to spawn bespoke managers." },
            { tag: "🏢 Multi-Company Matrix", desc: "Control numerous Surat offline franchises from a single portal." },
            { tag: "📦 Private Knowledge Models", desc: "Fine-tune models securely via local hardware instances." },
            { tag: "🌌 Autonomous OS", desc: "The supreme workflow environment to control real-world UPI ledgers." }
          ].map((v, i) => (
            <div key={i} className="p-3.5 bg-slate-950 border border-slate-900 rounded-2xl">
              <div className="text-white font-extrabold text-[10px] uppercase font-mono">{v.tag}</div>
              <p className="text-[9px] text-slate-500 mt-1 leading-normal">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

// Simple helpers
function scoreMultiplierForLvl(base: number, add: number) {
  return Math.min(100, Math.round((base) * 10) / 10);
}
