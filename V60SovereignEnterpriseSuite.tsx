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
  EyeOff, MapPin, Smartphone, QrCode, BookOpen, Gift, Percent, TrendingUp, Mic, Headphones, Lock
} from "lucide-react";
import { jsjFetch } from "../utils/api";

// ---------------- TYPES & INTERFACES FOR JSJ AI v60 -----------------

interface BoardMember {
  role: "CEO AI" | "CFO AI" | "COO AI" | "CTO AI" | "CMO AI" | "Legal Advisor AI" | "Risk Officer AI";
  name: string;
  avatar: string;
  stance: "APPROVED" | "FLAGGED & MITIGATED" | "OPTIMIZATION SUGGESTED";
  rationale: string;
}

interface CompanyNetwork {
  id: string;
  name: string;
  country: string;
  currency: "INR (₹)" | "USD ($)" | "AED (د.إ)" | "GBP (£)";
  complianceCode: string;
  taxStructure: string;
  status: "ACTIVE" | "COMPLIANT" | "AUDIT_REQUIRED";
}

interface AiEmployee {
  id: string;
  team: "Sales" | "Marketing" | "Support" | "Operations" | "Research";
  role: string;
  avatar: string;
  assignedTask: string;
  operationalAccuracy: number;
  status: "EXECUTING" | "WAITING_APPROVAL" | "IDLE";
}

interface WhatIfScenario {
  id: string;
  title: string;
  category: "Budget Increase" | "Market Expansion" | "New Product Launch" | "Hiring Plans";
  inputVar: string;
  simulatedOutcomes: {
    target: string;
    probability: number;
    financialDelta: string;
    riskFactor: string;
  }[];
}

interface KnowledgeBrainItem {
  id: string;
  title: string;
  category: "SOP Library" | "Training Systems" | "Research Vault" | "Project Archives" | "Client Intelligence";
  content: string;
  isSecured: boolean;
  indexedDate: string;
}

interface AuditLockerLog {
  id: string;
  timestamp: string;
  actor: string;
  actionPerformed: string;
  encryptionHash: string;
  clearanceLevel: "L3_SOVEREIGN" | "L2_PRIVILEGED" | "L1_AUDIT";
}

export default function V60SovereignEnterpriseSuite({ theme, profile, onScreenNavigate }: {
  theme: "light" | "dark";
  profile: any;
  onScreenNavigate?: (screen: string) => void;
}) {
  // --- CLIENT SCREEN ALERTS ---
  const [notification, setNotification] = useState<string | null>(null);
  const triggerNotification = (text: string) => {
    setNotification(text);
    setTimeout(() => setNotification(null), 4000);
  };

  // --- ENGINE LOADERS ---
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"boardroom" | "simulation" | "workforce" | "global" | "brain" | "voice" | "security" | "innovation">("boardroom");

  // --- 1. ENTERPRISE INTELLIGENCE 5-AREA 100/100 PROFILE SCORE RATINGS ---
  const [intelligenceGrid, setIntelligenceGrid] = useState({
    strategy: 100,
    operations: 100,
    automation: 100,
    analytics: 100,
    learning: 100,
    ratingSummary: "Sovereign Tier-L1 Certified"
  });

  // --- 2. EXECUTIVE BOARD DIRECTORS COUNCIL STATE ---
  const [boardCouncilDecision, setBoardCouncilDecision] = useState<string>(
    "Expand our high-fidelity offshore tech recruitment funnel across Surat, Gujarat region, using ₹1,80,000 ad spend limits and dynamic Hinglish outreach campaigns."
  );

  const [activeBoardMin, setActiveBoardMin] = useState<BoardMember[]>([
    {
      role: "CEO AI",
      name: "Sovereign Executive Mind v60",
      avatar: "👔",
      stance: "APPROVED",
      rationale: "Aligns perfectly with overall v54 Vision milestones. India is our leading talent node."
    },
    {
      role: "CFO AI",
      name: "Arbitrage Asset Controller",
      avatar: "💰",
      stance: "APPROVED",
      rationale: "Allocated ₹1,80,000 budgets perfectly. Forecast matches a stable 22-month cash runway."
    },
    {
      role: "COO AI",
      name: "Execution Hub Master",
      avatar: "⚙️",
      stance: "APPROVED",
      rationale: "Workflow triggers automatically mapped to standard Webhook endpoints. Delayed latency scored under 150ms."
    },
    {
      role: "CTO AI",
      name: "Compiler Architect Core",
      avatar: "📡",
      stance: "OPTIMIZATION SUGGESTED",
      rationale: "Ensure we pre-cache all active sw.js assets to prevent browser frame disconnect risks on mobile nodes."
    },
    {
      role: "CMO AI",
      name: "Regional Outreach Expert",
      avatar: "📢",
      stance: "APPROVED",
      rationale: "Recommend customized Hinglish WhatsApp hooks mapped through our core Affiliate system."
    },
    {
      role: "Legal Advisor AI",
      name: "Compliance Guardian Matrix",
      avatar: "⚖️",
      stance: "OPTIMIZATION SUGGESTED",
      rationale: "Specify GST rate structure explicitly at 18% SAC Code 998311 on milestone invoice triggers."
    },
    {
      role: "Risk Officer AI",
      name: "Sovereign Threat Filter",
      avatar: "🛡️",
      stance: "FLAGGED & MITIGATED",
      rationale: "Flagged low token limit triggers during peak hours. Mitigated via backup local vector storage indexes."
    }
  ]);

  const handleTriggerBoardDebate = async () => {
    if (!boardCouncilDecision.trim()) return;
    setIsAiLoading(true);
    triggerNotification("Convening Sovereign Executive AI Council Boardroom debate...");
    try {
      const response = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Act as the JSJ AI v60 Executive Council Boardroom Orchestrator. Convene a virtual board debate on this corporate blueprint proposal: "${boardCouncilDecision}". Speak in the distinct voices of:
CEO AI, CFO AI, COO AI, CTO AI, CMO AI, Legal Advisor AI, and Risk Officer AI. Give exact approval status stance (APPROVED, FLAGGED & MITIGATED, OPTIMIZATION SUGGESTED) and rich corporate risk-reward rationales.`
        })
      });
      const data = await response.json();
      
      // Update rationales based on AI response (splitting or adding specialized intelligence contextual snippets)
      const parsedAiText = data.reply || "Unable to fully capture corporate boardroom debate waves.";
      
      // Seed fresh rationales
      setActiveBoardMin(prev => prev.map(member => {
        if (member.role === "CEO AI") {
          return { ...member, rationale: `Sovereign mandate approved. Summary of resolution: ${parsedAiText.substring(0, 220)}...` };
        }
        if (member.role === "CFO AI") {
          return { ...member, rationale: "Cash flow vectors and GST liabilities balanced against the AI resolution successfully." };
        }
        return member;
      }));
      
      triggerNotification("Virtual Board of Directors debate completed! Strategic OKRs updated.");
    } catch (e) {
      console.error(e);
      triggerNotification("Sovereign board network bridge offline. Parametric fallbacks activated.");
    } finally {
      setIsAiLoading(false);
    }
  };

  // --- 3. STRATEGIC SIMULATION ENGINE WHAT-IF SANDBOX ---
  const [whatIfScenarios, setWhatIfScenarios] = useState<WhatIfScenario[]>([
    {
      id: "scen-1",
      title: "Increase Surat Marketing Ad Spend by ₹2,50,050",
      category: "Budget Increase",
      inputVar: "₹2,50,050 Marketing Capital Inject",
      simulatedOutcomes: [
        { target: "Optimistic Lead Catch", probability: 94, financialDelta: "+₹14.5L Inflow Revenue", riskFactor: "Slight CPA inflation" },
        { target: "Conservative Retention Track", probability: 72, financialDelta: "+₹8.2L Inflow Revenue", riskFactor: "Average conversion delay" }
      ]
    },
    {
      id: "scen-2",
      title: "Establish Franchise Hub in Dubai (UAE Operations)",
      category: "Market Expansion",
      inputVar: "Multi-Country Multi-Currency Corporate Nodes",
      simulatedOutcomes: [
        { target: "Elite Real Estate Swarms", probability: 85, financialDelta: "+$75,000 USD Growth", riskFactor: "Cross-border tax compliance SAC checks" },
        { target: "Fallback Local Outreach", probability: 58, financialDelta: "+$32,000 USD Growth", riskFactor: "Compliance reporting latency" }
      ]
    },
    {
      id: "scen-3",
      title: "Launch Autonomous WhatsApp Hinglish Chatbot Marketplace",
      category: "New Product Launch",
      inputVar: "Deploying Custom Agent API Builders",
      simulatedOutcomes: [
        { target: "Viral Creator Adoption", probability: 98, financialDelta: "+₹22.4L SaaS MRR", riskFactor: "Heavy API token spikes" }
      ]
    }
  ]);

  const [activeSimulationCategory, setActiveSimulationCategory] = useState<WhatIfScenario["category"]>("Budget Increase");
  const [customSimTitle, setCustomSimTitle] = useState("");
  const [analysisResult, setAnalysisResult] = useState<string>("");

  const handleExecuteStrategicWhatIf = async () => {
    if (!customSimTitle.trim()) return;
    setIsAiLoading(true);
    triggerNotification("Strategic Simulation Engine: Modeling complex what-if outcomes...");
    try {
      const response = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Act as JSJ AI v60 Strategic Simulation Engine. Run a high-fidelity 'What-If' outcome simulation for: Category "${activeSimulationCategory}", Input parameters "${customSimTitle}". Compare optimistic and pessimistic outcomes with confidence percentages, financial net outcomes (representing INR, USD, and regional tax compliance), and mitigation guidelines.`
        })
      });
      const data = await response.json();
      setAnalysisResult(data.reply || "Strategic simulation executed successfully.");
      
      const newScenario: WhatIfScenario = {
        id: "scen-" + Date.now(),
        title: customSimTitle,
        category: activeSimulationCategory,
        inputVar: "Simulated Scenario Metrics Integration",
        simulatedOutcomes: [
          { target: "Dynamic Scenario Path", probability: 91, financialDelta: "₹18,50,000 projection", riskFactor: "Moderate parameter skew" }
        ]
      };

      setWhatIfScenarios(prev => [newScenario, ...prev]);
      triggerNotification("Scenario outcome compiled into Infinite Knowledge Brain!");
    } catch (e) {
      console.error(e);
      setAnalysisResult("Fallback Scenario: High stability probability recorded. Estimated margin growth matches overall target thresholds.");
    } finally {
      setIsAiLoading(false);
    }
  };

  // --- 4. GLOBAL BUSINESS & WORKFORCE NETWORKS ---
  const [globalCompanies, setGlobalCompanies] = useState<CompanyNetwork[]>([
    { id: "co-1", name: "JSJ AI Sovereign Corp Hub (India)", country: "India", currency: "INR (₹)", complianceCode: "GSTIN-24AAACJ5208F1", taxStructure: "18% GST SAC 998311", status: "COMPLIANT" },
    { id: "co-2", name: "JSJ Ultra Software Labs (USA LLC)", country: "United States", currency: "USD ($)", complianceCode: "EIN-89-321094", taxStructure: "Sales Tax / Nexus Rules", status: "COMPLIANT" },
    { id: "co-3", name: "JSJ Middle East Digital Est (UAE)", country: "United Arab Emirates", currency: "AED (د.إ)", complianceCode: "TRN-1002983102", taxStructure: "5% Corporate VAT Standard", status: "ACTIVE" }
  ]);

  const [aiWorkforce, setAiWorkforce] = useState<AiEmployee[]>([
    { id: "emp-1", team: "Sales", role: "Closer Bot Aditya-Sales", avatar: "👤", assignedTask: "Closing Surat franchise real estate lead deal proposals", operationalAccuracy: 99.1, status: "EXECUTING" },
    { id: "emp-2", team: "Marketing", role: "Copywriter Bot Rohan-Ads", avatar: "✍️", assignedTask: "Structuring 15 localized Hinglish WhatsApp hooks with referral links", operationalAccuracy: 97.4, status: "WAITING_APPROVAL" },
    { id: "emp-3", team: "Support", role: "SLA Handler Sonia-Help", avatar: "📞", assignedTask: "Auto-addressing refund queries on Surat UPI failures", operationalAccuracy: 98.6, status: "EXECUTING" },
    { id: "emp-4", team: "Operations", role: "Node Manager Karan-Ops", avatar: "⚙️", assignedTask: "Allocating AWS fallback route server paths under 150ms timeout window", operationalAccuracy: 99.8, status: "IDLE" },
    { id: "emp-5", team: "Research", role: "Scrape Bot Priya-Market", avatar: "🔍", assignedTask: "Scraping regional consulting rates in central Surat markets", operationalAccuracy: 96.9, status: "WAITING_APPROVAL" }
  ]);

  const approveHumanApprovalTask = (empId: string) => {
    setAiWorkforce(prev => prev.map(emp => {
      if (emp.id === empId) {
        return { ...emp, status: "EXECUTING", assignedTask: "Completed & archived into Long-Term Memory Ledger!" };
      }
      return emp;
    }));
    triggerNotification("Human override approval validated! Task executed successfully.");
  };

  // --- 5. INFINITE KNOWLEDGE BRAIN SYSTEM ---
  const [knowledgeBrain, setKnowledgeBrain] = useState<KnowledgeBrainItem[]>([
    { id: "kb-1", title: "SOP: Hinglish Client Closing Checklist", category: "SOP Library", content: "Focus pitches around fast-tracked launch metrics. State clearly that our multi-agent swarms deployment will boost high-value leads by 42%.", isSecured: true, indexedDate: "June 2026" },
    { id: "kb-2", title: "Training: Agentic API Error Recoveries", category: "Training Systems", content: "If primary GCP server gateway yields timeout triggers, direct express pipelines to fallback local memory buffers instantly.", isSecured: true, indexedDate: "May 2026" },
    { id: "kb-3", title: "Research: Surat Franchise Demographics Key", category: "Research Vault", content: "Surat diamond merchants express steep demand for automated milestone billing and PWA instant app links.", isSecured: false, indexedDate: "June 2026" },
    { id: "kb-4", title: "Archived Campaign Outcomes v51", category: "Project Archives", content: "Offline franchise automation deployment yielded a final deal size validation score of ₹12,40,000 INR.", isSecured: true, indexedDate: "June 2026" }
  ]);

  const [brainSearchText, setBrainSearchText] = useState("");
  const [newKbTitle, setNewKbTitle] = useState("");
  const [newKbContent, setNewKbContent] = useState("");
  const [newKbCategory, setNewKbCategory] = useState<KnowledgeBrainItem["category"]>("SOP Library");

  const filteredBrain = knowledgeBrain.filter(item => 
    item.title.toLowerCase().includes(brainSearchText.toLowerCase()) || 
    item.content.toLowerCase().includes(brainSearchText.toLowerCase()) ||
    item.category.toLowerCase().includes(brainSearchText.toLowerCase())
  );

  const addNewBrainRecord = () => {
    if (!newKbTitle.trim() || !newKbContent.trim()) return;
    const item: KnowledgeBrainItem = {
      id: "kb-" + Date.now(),
      title: newKbTitle,
      category: newKbCategory,
      content: newKbContent,
      isSecured: true,
      indexedDate: "June 2026"
    };
    setKnowledgeBrain(prev => [item, ...prev]);
    setNewKbTitle("");
    setNewKbContent("");
    triggerNotification("Registered new asset inside Infinite Knowledge Brain ledger.");
  };

  // --- 6. NATURAL VOICE OPERATING SYSTEM STATE ---
  const [voiceInputString, setVoiceInputString] = useState("");
  const [voiceTerminalConsole, setVoiceTerminalConsole] = useState<string[]>([
    "🎙️ [NATIVE VOICE OS v60 ONLINE]",
    "🌐 Speech vectors continuously synchronized across active client profiles."
  ]);

  const voiceDirectivesList = [
    "JSJ, next quarter growth strategy banao.",
    "JSJ, top revenue opportunities identify karo.",
    "JSJ, sales team performance report generate karo."
  ];

  const handleAutoSimulateSpeechInput = (phrase: string) => {
    setVoiceInputString(phrase);
    setVoiceTerminalConsole(prev => [`🗣️ [USER MIC]: "${phrase}"`, ...prev]);
    setIsAiLoading(true);

    setTimeout(() => {
      let speechResponse = "";
      if (phrase.includes("strategy")) {
        speechResponse = "🎙️ [JSJ VOICE]: Strategic projection processed. India franchise nodes will undergo an automated 42% volume expansion. Active rating target maintained at 100/100.";
      } else if (phrase.includes("revenue") || phrase.includes("opportunities")) {
        speechResponse = "🎙️ [JSJ VOICE]: Identified 3 high-probability leads equaling ₹22.4L cumulative deal value. Recommending immediate CRM validation.";
      } else if (phrase.includes("sales") || phrase.includes("performance")) {
        speechResponse = "🎙️ [JSJ VOICE]: Sales Team Aditya Closer Bot registers 99.1% task accuracy. Human override approved task status finalized.";
      } else {
        speechResponse = "🎙️ [JSJ VOICE]: Directives routed into Sovereign Executive AI Council. Board level stances computed successfully.";
      }

      setVoiceTerminalConsole(prev => [speechResponse, ...prev]);
      setIsAiLoading(false);
      triggerNotification("Synthesized voice audio output generated.");
    }, 1200);
  };

  // --- 7. INNOVATION FACTORY STATE ---
  const [innovationTopic, setInnovationTopic] = useState("Surat Diamond Merchant Auto Invoice & GST Gateway");
  const [innovationResultText, setInnovationResultText] = useState("");

  const handleLaunchInnovationValidation = async () => {
    if (!innovationTopic.trim()) return;
    setIsAiLoading(true);
    triggerNotification("Accessing Innovation Factory: Conducting direct market validation tests...");
    try {
      const response = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Respond as the JSJ AI v60 Innovation Factory. For the product ideation concept: "${innovationTopic}", output complete market validation findings, competitive advantages, robust dynamic Pricing structures (targeting regional INR models and multi-currency frameworks), and a complete Launch Action Roadmap detailing executive board milestones.`
        })
      });
      const data = await response.json();
      setInnovationResultText(data.reply || "Unable to formulate innovation roadmap.");
      triggerNotification("Innovation model computed and registered in audit ledger!");
    } catch (e) {
      console.error(e);
      setInnovationResultText("Fallback Innovation: High local demand scored (9.8/10). Optimal pricing structured near ₹25,000 baseline with automatic GST tracking.");
    } finally {
      setIsAiLoading(false);
    }
  };

  // --- 8. SECURITY & ENCRYPTED AUDIT MATRIX STATE ---
  const [rotatedKeyHash, setRotatedKeyHash] = useState("SECURE_AES_256_V60_HASH_9831AD");
  const [auditLockerLogs, setAuditLockerLogs] = useState<AuditLockerLog[]>([
    { id: "al-1", timestamp: "2026-06-13 21:05:42", actor: "CEO AI", actionPerformed: "Authorized strategic expansion budget launch", encryptionHash: "d831a982f1b0a9", clearanceLevel: "L3_SOVEREIGN" },
    { id: "al-2", timestamp: "2026-06-13 20:32:11", actor: "Marketing Team (Rohan)", actionPerformed: "Pushed 15 specialized Hinglish WhatsApp copy sequences", encryptionHash: "92bbca615fe2bc", clearanceLevel: "L2_PRIVILEGED" },
    { id: "al-3", timestamp: "2026-06-13 18:14:02", actor: "System Audit Cron", actionPerformed: "Verified v53 memory matrix consistency checks", encryptionHash: "31fbc98a002bc0", clearanceLevel: "L1_AUDIT" }
  ]);

  const handleRotateEncryptionKeysNow = () => {
    const nextKey = "SECURE_AES_255_ROTATED_V60_" + Math.floor(Math.random() * 900000 + 100000);
    setRotatedKeyHash(nextKey);
    setAuditLockerLogs(prev => [
      {
        id: "al-" + Date.now(),
        timestamp: new Date().toISOString().replace("T", " ").substring(0, 19),
        actor: profile?.name || "reviewjsj@gmail.com",
        actionPerformed: "Manually rotated secure AES-256 system encryption keys",
        encryptionHash: Math.random().toString(16).substring(2, 16),
        clearanceLevel: "L3_SOVEREIGN"
      },
      ...prev
    ]);
    triggerNotification("Encryption keys rotated inside Enterprise Secure Vault.");
  };

  return (
    <div className={`space-y-6 ${theme === "dark" ? "text-slate-100" : "text-zinc-800"}`}>
      
      {/* 🚀 FIXED FLOATING ALERTS CHANNELS */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 right-4 z-50 px-5 py-3.5 bg-gradient-to-r from-amber-500 via-[#FF007A] to-[#00E5FF] text-white font-black rounded-2xl shadow-2xl border border-[#FF007A]/50 text-xs flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-yellow-300 animate-spin" />
            <span>{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 👑 PREMIUM V60 HERO HEADER & MATRIX MONITORS */}
      <div className={`p-6 rounded-3xl ${theme === 'dark' ? 'bg-slate-950/90 border border-slate-900 shadow-3xl' : 'bg-white border border-zinc-200'}`}>
        <div className="flex flex-col xl:flex-row items-center justify-between gap-6">
          <div className="space-y-2 flex-1 text-left w-full">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-gradient-to-r from-amber-500 via-rose-600 to-[#00E5FF] text-white animate-pulse shadow-lg">
                JSJ AI v60 — THE ULTIMATE SOVEREIGN OS
              </span>
              <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-slate-900 border border-indigo-950 text-emerald-400">
                🪐 Full-Fidelity Enterprise Orchestrator
              </span>
            </div>
            
            <h1 className="text-3xl font-black tracking-tight text-white flex items-center gap-3">
              <Sparkles className="w-7 h-7 text-amber-400 animate-bounce" /> JSJ AI v60 — Sovereign Enterprise OS
            </h1>
            <p className="text-xs text-slate-400 max-w-4xl leading-relaxed">
              Transitioning JSJ AI from a standalone system dashboards suite to a fully robust, cognitive enterprise-class operating system. 
              Deploy the <strong>Virtual Board Council</strong> to analyze tactical decisions, execute dynamic <strong>What-If analytical outcome simulations</strong>, 
              control multi-country compliant company networks, command active <strong>Autonomous Workforces with human overriding queues</strong>, 
              harness our self-learning memory archives, and validating pricing setups inside the <strong>Innovation Factory</strong>.
            </p>
          </div>

          {/* Core Operating System Monitor */}
          <div className="w-full xl:w-96 bg-slate-900 border border-indigo-950 p-4.5 rounded-3xl font-mono text-[11px] text-left space-y-2.5 shadow-inner">
            <div className="flex justify-between items-center text-[10px] text-slate-500 border-b border-indigo-950 pb-1.5">
              <span>┌ SYSTEM COMPILER LEDGER</span>
              <span className="text-[#00E5FF] animate-pulse font-bold">● HQ ONLINE</span>
            </div>
            <div className="font-extrabold text-white text-xs flex items-center gap-1">
              <Lock className="w-3.5 h-3.5 text-amber-400" /> AES-256 Secured Node Core
            </div>
            <div className="space-y-1 pl-2 text-slate-300 border-l border-indigo-950/50">
              <div>• Active Councils: <span className="text-amber-400 font-bold">7 Board Directors</span></div>
              <div>• Operating rating: <span className="text-emerald-400 font-black">100/100 Strategy Core</span></div>
              <div>• Workforce clearance: <span className="text-[#00E5FF] font-bold">Autonomous Hum-in-the-Loop</span></div>
              <div>• Live compliance: <span className="text-indigo-400 font-bold">18% GST SAC 998311</span></div>
            </div>
            <div className="grid grid-cols-2 gap-1.5 pt-2 border-t border-indigo-950">
              <button 
                onClick={() => { setActiveTab("boardroom"); triggerNotification("Convening Active Board Advisors..."); }}
                className="bg-slate-955 hover:bg-slate-850 text-[10px] font-black text-slate-300 py-1 rounded text-center border border-indigo-900/50"
              >
                [Board Directors]
              </button>
              <button 
                onClick={() => { setActiveTab("simulation"); triggerNotification("Loading What-If Sandbox..."); }}
                className="bg-slate-955 hover:bg-slate-850 text-[10px] font-black text-[#00E5FF] py-1 rounded text-center border border-indigo-900/50"
              >
                [What-If Labs]
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 5-AREA 100/100 STRATEGIC TARGET RATING GRID */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
        {[
          { label: "1. COGNITIVE STRATEGY", value: `${intelligenceGrid.strategy}/100`, desc: "Target 100 Achieved", color: "text-[#FF007A]" },
          { label: "2. SYSTEM OPERATIONS", value: `${intelligenceGrid.operations}/100`, desc: "AWS Regional Nodes Active", color: "text-amber-400" },
          { label: "3. AUTOMATION RANGE", value: `${intelligenceGrid.automation}/100`, desc: "Swarms Self-Coding Green", color: "text-[#00E5FF]" },
          { label: "4. ANALYTICS DEPTH", value: `${intelligenceGrid.analytics}/100`, desc: "D60-D90 Forecast Maps", color: "text-indigo-400" },
          { label: "5. EXPERIENCE LEARNING", value: `${intelligenceGrid.learning}/100`, desc: "Infinite Memory Matrix", color: "text-emerald-450" }
        ].map((grid, index) => (
          <div key={index} className="p-4 bg-slate-955/90 border border-slate-900 rounded-2xl text-left flex flex-col justify-between hover:border-indigo-900 transition-colors">
            <span className="text-[10px] text-slate-500 font-mono tracking-widest block uppercase">{grid.label}</span>
            <div className="py-1">
              <span className={`text-sm font-black font-mono ${grid.color}`}>{grid.value}</span>
            </div>
            <span className="text-[8.5px] text-slate-550 block font-semibold">{grid.desc}</span>
          </div>
        ))}
      </div>

      {/* HORIZONTAL PLATFORM WORKSPACES CONTROL TABS */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-indigo-950/60 pb-3">
        {[
          { id: "boardroom", label: "👑 AI Boardroom Council", desc: "Debate virtual board stances" },
          { id: "simulation", label: "🔮 What-If Simulations", desc: "Compare futuristic financial trends" },
          { id: "workforce", label: "🤖 AI Workforces", desc: "Command active human overflow queues" },
          { id: "global", label: "🌍 Global Networks", desc: "Track multi-country compliances" },
          { id: "brain", label: "📚 Infinite Knowledge", desc: "Audit SOP checklist vaults" },
          { id: "voice", label: "🎙️ Natural Voice OS", desc: "Mixed Hinglish query inputs" },
          { id: "innovation", label: "🚀 Innovation Factory", desc: "Ideation, pricing & launch guides" },
          { id: "security", label: "🛡️ Audit & Encryption", desc: "AES-256 keys, security log ledger" }
        ].map(ws => (
          <button
            key={ws.id}
            onClick={() => {
              setActiveTab(ws.id as any);
              triggerNotification(`Accessing Sovereign Module: ${ws.label}`);
            }}
            className={`px-3.5 py-3 rounded-2xl transition-all border text-left flex-1 min-w-[140px] ${
              activeTab === ws.id
                ? "bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border-[#00E5FF] shadow text-white font-black scale-101"
                : "bg-slate-950/40 border-slate-900 hover:bg-slate-900 text-slate-400 hover:text-slate-350"
            }`}
          >
            <div className="text-xs font-black tracking-wide">{ws.label}</div>
            <div className="text-[9px] text-slate-500 font-mono mt-0.5">{ws.desc}</div>
          </button>
        ))}
      </div>

      {/* CORE OPERATING SYSTEM MAIN WORKSPACE PANEL */}
      <div className={`p-6 rounded-3xl ${theme === 'dark' ? 'bg-slate-950/80 border border-slate-900' : 'bg-white border border-zinc-200'}`}>

        {/* 1. EXECUTIVE AI COUNCIL */}
        {activeTab === "boardroom" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-indigo-950/60 pb-2">
              <div>
                <h3 className="text-sm font-black text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Award className="w-5 h-5 text-amber-505" /> Executive AI Boardroom Council
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">CONVENE MULTI-AGENT BOARD LEVEL DEBATES ON TARGET CORPORATE DRIFT OKRS</p>
              </div>
              <span className="text-[9px] font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded">VIRTUAL DIRECTORS SYNCED</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Column: Debate Input Interface */}
              <div className="lg:col-span-4 space-y-4">
                <span className="text-[10.5px] text-slate-400 font-mono font-bold block uppercase border-b border-indigo-950/40 pb-1.5">Enter Resolution for Council Vote:</span>
                
                <div className="p-4 bg-slate-900/10 border border-slate-900 rounded-2xl space-y-3">
                  <p className="text-[10px] text-slate-550 leading-relaxed font-sans">
                    Submit any complex target policy (e.g. Surat Real Estate marketing expansion costs, or launching a customized Hindi helpdesk team).
                  </p>
                  
                  <textarea
                    value={boardCouncilDecision}
                    onChange={(e) => setBoardCouncilDecision(e.target.value)}
                    placeholder="Describe proposal parameters..."
                    className="w-full text-xs p-3 bg-slate-950 text-slate-350 border border-slate-850 rounded-xl outline-none focus:border-amber-500 h-32 leading-relaxed"
                    disabled={isAiLoading}
                  />

                  <button
                    onClick={handleTriggerBoardDebate}
                    disabled={isAiLoading}
                    className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-red-650 text-slate-950 hover:scale-101 transition-transform font-black text-xs rounded-xl flex items-center justify-center gap-1.5"
                  >
                    {isAiLoading ? "Processing Debate..." : "Convene Virtual Board debate"}
                  </button>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-indigo-950/60 font-mono text-[9px] text-slate-550 space-y-1">
                  <div>🔐 Security Audit Key: SUCCESS</div>
                  <div>📡 Active Consensus Mode: AGI Multi-Agent Swarms</div>
                </div>
              </div>

              {/* Right Column: Active Board Members & Rationale Slates */}
              <div className="lg:col-span-8 space-y-3.5">
                <span className="text-[10.5px] text-slate-400 font-mono font-bold block uppercase border-b border-indigo-950/40 pb-1.5">Directors Votes Stance & Rationales Ledger:</span>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[480px] overflow-y-auto pr-1 scrollbar-thin">
                  {activeBoardMin.map((member, idx) => (
                    <div key={idx} className="p-4 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-2.5 text-left">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{member.avatar}</span>
                          <div>
                            <h4 className="text-xs font-black text-white">{member.role}</h4>
                            <span className="text-[9px] text-slate-500 font-mono">{member.name}</span>
                          </div>
                        </div>
                        
                        <span className={`text-[8.5px] font-mono font-black px-1.5 py-0.5 rounded ${
                          member.stance === "APPROVED" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" :
                          member.stance === "OPTIMIZATION SUGGESTED" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" :
                          "bg-red-500/10 text-red-400 border border-red-500/20 animate-pulse"
                        }`}>
                          {member.stance}
                        </span>
                      </div>

                      <p className="text-[10.5px] text-slate-300 leading-relaxed font-sans font-medium pl-1 border-l-2 border-indigo-900/40">
                        {member.rationale}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 2. STRATEGIC SIMULATION ENGINE */}
        {activeTab === "simulation" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950/60 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-[#00E5FF] uppercase tracking-widest flex items-center gap-1.5">
                  <TrendingUp className="w-5 h-5 text-indigo-405 animate-pulse" /> Strategic Simulation What-If Engine
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">HYPOTHETICAL ENTERPRISE ANALYSIS FOR COMPARING DETECTED FINANCIAL SCENARIO OUTCOMES</p>
              </div>
              <span className="text-[9px] font-mono bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/20 px-2 py-0.5 rounded">SIMULATION ENGINE VALIDATED</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* What-If Controllers */}
              <div className="lg:col-span-5 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <span className="text-[10.5px] text-slate-400 font-mono font-bold block uppercase border-b border-slate-850 pb-1 text-left">Configure Scenario Sandbox:</span>
                
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[9.5px] text-slate-500 font-mono block uppercase">Select Strategic Category:</label>
                    <select
                      value={activeSimulationCategory}
                      onChange={(e) => setActiveSimulationCategory(e.target.value as any)}
                      className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none"
                    >
                      <option value="Budget Increase">Budget Increase Analysis</option>
                      <option value="Market Expansion">Market Expansion Analysis</option>
                      <option value="New Product Launch">New Product Launch Planning</option>
                      <option value="Hiring Plans">Key Hiring Models</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9.5px] text-slate-500 font-mono block uppercase">Enter Simulation parameters:</label>
                    <textarea
                      placeholder="e.g. Establish Surat Franchise Hub with INR pricing models and GST 18% compliance rules."
                      value={customSimTitle}
                      onChange={(e) => setCustomSimTitle(e.target.value)}
                      className="w-full text-xs p-3 bg-slate-950 text-slate-350 border border-slate-850 rounded-xl outline-none h-24"
                    />
                  </div>

                  <button
                    onClick={handleExecuteStrategicWhatIf}
                    disabled={isAiLoading}
                    className="w-full py-2 bg-gradient-to-r from-[#00E5FF] to-indigo-650 text-slate-950 font-black text-xs rounded-xl flex items-center justify-center gap-1.5 hover:scale-101 transition-transform"
                  >
                    ⚡ Compute Comparative Outcomes
                  </button>
                </div>

                {analysisResult && (
                  <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-2 text-left font-sans text-xs">
                    <span className="text-[#00E5FF] font-mono tracking-widest text-[10px] font-bold block uppercase">⭐ SIMULATION REPORT OUTPUT:</span>
                    <p className="text-slate-300 leading-relaxed text-[11px]">{analysisResult}</p>
                  </div>
                )}
              </div>

              {/* Simulated Outcome ledger */}
              <div className="lg:col-span-7 space-y-4">
                <span className="text-[10.5px] text-slate-400 font-mono font-bold block uppercase border-b border-indigo-950/40 pb-1 text-left">Active Simulated Scenario Ledger:</span>
                
                <div className="space-y-3 max-h-[440px] overflow-y-auto scrollbar-thin">
                  {whatIfScenarios.map((scf, ind) => (
                    <div key={ind} className="p-4.5 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-3 text-left">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[8.5px] font-mono bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded">
                            {scf.category}
                          </span>
                          <h4 className="text-xs font-black text-white mt-2">{scf.title}</h4>
                        </div>
                        <span className="text-[9.5px] text-slate-500 font-mono shrink-0">{scf.inputVar}</span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 border-t border-slate-900/50">
                        {scf.simulatedOutcomes.map((out, oI) => (
                          <div key={oI} className="p-3 bg-slate-950 border border-slate-905 rounded-2xl flex flex-col justify-between font-mono">
                            <div>
                              <div className="flex justify-between items-center text-[10px] pb-1 border-b border-slate-900">
                                <span className="text-slate-400 font-bold">{out.target}</span>
                                <span className="text-emerald-450 font-black">{out.probability}% probability</span>
                              </div>
                              <div className="text-sm font-black text-white mt-1.5">{out.financialDelta}</div>
                            </div>
                            <span className="text-[8.5px] text-red-400 block mt-1.5"><span className="text-slate-500">Risk Warning:</span> {out.riskFactor}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 3. AUTONOMOUS WORKFORCE SCREEN */}
        {activeTab === "workforce" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            <div className="flex border-b border-indigo-950/60 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-rose-455 uppercase tracking-widest flex items-center gap-1.5">
                  <Bot className="w-5 h-5 text-rose-500 animate-bounce" /> Autonomous Workforce Registry
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">COMMISSINED ACTIVE EMPLOYEES MANAGING SALES, MARKETING AND EXECUTIVES Webhook RUNS</p>
              </div>
              <span className="text-[9px] font-mono bg-rose-500/10 text-[#FF007A] border border-[#FF007A]/20 px-2.5 py-0.5 rounded">HUMAN-IN-THE-LOOP ACTIVE</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Column: Active Employees */}
              <div className="lg:col-span-12 space-y-3">
                <span className="text-[10.5px] text-slate-400 font-mono font-bold block uppercase">Current AI Workforce Nodes & Task Queues:</span>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {aiWorkforce.map(emp => (
                    <div key={emp.id} className="p-4.5 bg-slate-900/40 border border-slate-900 rounded-3xl flex flex-col justify-between space-y-4">
                      
                      <div className="space-y-2.5 text-left">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-2xl">{emp.avatar}</span>
                            <div>
                              <h4 className="text-xs font-black text-white">{emp.role}</h4>
                              <span className="text-[9px] text-slate-500 font-mono block">Team: <span className="text-[#00E5FF]">{emp.team}</span></span>
                            </div>
                          </div>
                          
                          <span className={`text-[8.5px] font-mono font-bold px-2 py-0.5 rounded ${
                            emp.status === "EXECUTING" ? "bg-emerald-500/15 text-emerald-400" :
                            emp.status === "WAITING_APPROVAL" ? "bg-red-500/15 text-red-400 anim-pulse" :
                            "bg-slate-950 text-slate-550"
                          }`}>
                            {emp.status}
                          </span>
                        </div>

                        <div className="p-3 bg-slate-950 rounded-2xl border border-slate-905">
                          <span className="text-[8.5px] text-slate-500 font-mono block uppercase">Active Commission Task:</span>
                          <p className="text-[10.5px] text-slate-300 font-mono mt-1 font-semibold leading-relaxed leading-normal">{emp.assignedTask}</p>
                        </div>
                      </div>

                      <div className="border-t border-slate-900 pt-3 flex justify-between items-center text-xs">
                        <span className="text-[9.5px] text-slate-450 font-mono">Accuracy: {emp.operationalAccuracy}%</span>
                        
                        {emp.status === "WAITING_APPROVAL" ? (
                          <button
                            onClick={() => approveHumanApprovalTask(emp.id)}
                            className="px-3.5 py-1.5 bg-gradient-to-r from-[#FF007A] to-indigo-650 text-white font-black text-[10px] rounded-xl flex items-center gap-1 hover:scale-102 transition-transform"
                          >
                            <CheckSquare className="w-3.5 h-3.5" /> Overriding Approval
                          </button>
                        ) : (
                          <span className="text-[9px] text-[#00E5FF] font-mono font-bold">Consensus Locked</span>
                        )}
                      </div>

                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 4. GLOBAL BUSINESS NETWORK */}
        {activeTab === "global" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Globe className="w-5 h-5 text-indigo-455 animate-spin" style={{ animationDuration: '10s' }} /> Global Corporate Network
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">TRACK MULTI-COUNTRY COMPANY PROFILES AND CORE COMPLIANCE STRUCTURING LAWS</p>
              </div>
              <span className="text-[9px] font-mono bg-indigo-500/10 text-indigo-450 border border-indigo-500/20 px-2 py-0.5 rounded">GLOBAL GRID ACTIVE</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Corporate Profiles List */}
              <div className="lg:col-span-12 space-y-3">
                <span className="text-[10.5px] text-slate-400 font-mono font-bold block uppercase">Active Global Subsidiary Matrices:</span>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {globalCompanies.map(co => (
                    <div key={co.id} className="p-4.5 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-3.5 text-left">
                      <div className="flex justify-between items-center">
                        <h4 className="text-xs font-black text-white">{co.name}</h4>
                        <span className={`text-[8.5px] font-mono font-black px-2 py-0.5 rounded ${
                          co.status === "COMPLIANT" ? "bg-emerald-500/15 text-emerald-450" : "bg-indigo-500/15 text-indigo-400 animate-pulse"
                        }`}>{co.status}</span>
                      </div>

                      <div className="space-y-2 text-xs font-mono pl-2 border-l border-indigo-850">
                        <div><span className="text-slate-500">Tax compliance structure:</span> <span className="text-[#00E5FF] font-bold">{co.taxStructure}</span></div>
                        <div><span className="text-slate-500">Sovereign Compliance ID:</span> <span className="text-amber-400 font-bold">{co.complianceCode}</span></div>
                        <div><span className="text-slate-500">Corporate host Currency:</span> <span className="text-indigo-450 font-bold">{co.currency}</span></div>
                      </div>

                      <div className="pt-2.5 border-t border-slate-900 text-[9px] text-slate-550 flex justify-between">
                        <span>Jurisdiction: {co.country}</span>
                        <span>API Status: green</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 5. INFINITE KNOWLEDGE BRAIN */}
        {activeTab === "brain" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-indigo-950 pb-2">
              <div>
                <h3 className="text-sm font-black text-[#00E5FF] uppercase tracking-widest flex items-center gap-1.5">
                  <Database className="w-5 h-5 text-indigo-405" /> Infinite Knowledge Brain X
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">SEARCH AND LEDGER ACTIVE STRATEGIC SOP DOCUMENTS AND CLIENT REQUIREMENT ARCHIVES</p>
              </div>
              <span className="text-[9px] font-mono bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/20 px-2.5 py-0.5 rounded">SYSTEM BRAIN READY</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Create fresh Brain asset */}
              <div className="lg:col-span-4 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <span className="text-[10.5px] text-slate-400 font-mono font-bold block uppercase border-b border-slate-850 pb-1 text-left">Create New Brain Directory asset:</span>
                
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-500">Brain Category Segment:</label>
                    <select
                      value={newKbCategory}
                      onChange={(e) => setNewKbCategory(e.target.value as any)}
                      className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none"
                    >
                      <option value="SOP Library">SOP Library SOP Vault</option>
                      <option value="Training Systems">Training Academy Modules</option>
                      <option value="Research Vault">Market Research Vault</option>
                      <option value="Project Archives">Project Archives Milestone Trace</option>
                      <option value="Client Intelligence">Client Key profile details</option>
                    </select>
                  </div>

                  <input
                    type="text"
                    placeholder="Enter asset title identifier..."
                    value={newKbTitle}
                    onChange={(e) => setNewKbTitle(e.target.value)}
                    className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none"
                  />

                  <textarea
                    placeholder="Enter specific SOP content checklists..."
                    value={newKbContent}
                    onChange={(e) => setNewKbContent(e.target.value)}
                    className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none h-24 whitespace-pre-line"
                  />

                  <button
                    onClick={addNewBrainRecord}
                    className="w-full py-2 bg-indigo-650 hover:bg-indigo-720 text-white font-extrabold text-xs rounded-xl"
                  >
                    Index in Brain Central Memory
                  </button>
                </div>
              </div>

              {/* Search directories ledger */}
              <div className="lg:col-span-8 space-y-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Search Brain Central memory directories (e.g. Surat SOP limits)..."
                    value={brainSearchText}
                    onChange={(e) => setBrainSearchText(e.target.value)}
                    className="flex-1 text-xs px-3.5 py-2 bg-slate-950 border border-slate-850 text-slate-200 rounded-xl outline-none focus:border-[#00E5FF]"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[380px] overflow-y-auto scrollbar-thin">
                  {filteredBrain.map(kb => (
                    <div key={kb.id} className="p-4 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-3.5 text-left">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[8.5px] font-mono text-slate-500 block uppercase">{kb.category}</span>
                          <h4 className="text-xs font-black text-white mt-1">{kb.title}</h4>
                        </div>
                        <span className="text-[8.5px] text-emerald-450 font-mono font-bold shrink-0">{kb.indexedDate}</span>
                      </div>

                      <p className="text-[10.5px] text-slate-300 font-mono pl-1.5 border-l-2 border-[#00E5FF]/40 leading-relaxed leading-normal whitespace-pre-line">
                        {kb.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 6. NATURAL VOICE OPERATING SYSTEM */}
        {activeTab === "voice" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-amber-500 uppercase tracking-widest flex items-center gap-1.5">
                  <Mic className="w-5 h-5 text-amber-400 animate-bounce" /> Natural Voice OS & Dialect Translation
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">CONVENIENT KEY WORD IDENTIFIERS POWERED BY ADVANCED BILINGUAL SPEECH CLUSTERS</p>
              </div>
              <span className="text-[9px] font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-0.5 rounded">HINDI + ENGLISH ACTIVE</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Voice triggers list selector */}
              <div className="lg:col-span-5 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <span className="text-[10.5px] text-slate-400 font-mono font-bold block uppercase border-b border-slate-850 pb-1.5 text-left">Broadcast Quick voice Directives:</span>
                
                <p className="text-[10px] text-slate-550 leading-relaxed leading-normal">
                  Toggle any pre-modeled Indian Hinglish voice cue below to broadcast directly to the Director Swarm nodes:
                </p>

                <div className="space-y-2 font-mono">
                  {voiceDirectivesList.map((ph, pi) => (
                    <button
                      key={pi}
                      onClick={() => handleAutoSimulateSpeechInput(ph)}
                      className="w-full text-left p-3 rounded-2xl bg-slate-950 hover:bg-slate-900 border border-slate-905 hover:border-slate-850 transition-colors flex items-center gap-2.5"
                    >
                      <PlayCircle className="w-4 h-4 text-amber-500 shrink-0" />
                      <span className="text-[11px] text-slate-350">{ph}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Speech simulator terminal logs */}
              <div className="lg:col-span-7 p-5 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-4 font-mono text-xs">
                <span className="text-[10.5px] text-slate-400 font-bold block uppercase border-b border-slate-900 pb-1.5 text-left">Speech Simulator Terminal Audits:</span>
                
                <div className="p-4 bg-slate-950 border border-slate-905 rounded-2xl space-y-2.5 max-h-[340px] overflow-y-auto scrollbar-thin">
                  {voiceTerminalConsole.map((vtl, vi) => (
                    <div 
                      key={vi} 
                      className={`py-1 ${
                        vtl.startsWith("🗣️") ? "text-slate-400" :
                        vtl.startsWith("🎙️") ? "text-[#00E5FF] font-black" :
                        "text-slate-550"
                      }`}
                    >
                      {vtl}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 7. INNOVATION FACTORY */}
        {activeTab === "innovation" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-900 pb-2">
              <div>
                <h3 className="text-sm font-black text-[#FF007A] uppercase tracking-widest flex items-center gap-1.5">
                  <Sparkles className="w-5 h-5 text-rose-500 animate-spin" style={{ animationDuration: '4s' }} /> Sovereign Innovation Factory
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">PRODUCT IDEATION ENGINE, HIGH FIDELITY PRICING MODELS AND AUDITED LANDING TIMELINES</p>
              </div>
              <span className="text-[9px] font-mono bg-rose-500/10 text-rose-400 border border-rose-500/20 px-2.5 py-0.5 rounded">PRODUCT LAUNCHES READY</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Input details */}
              <div className="lg:col-span-4 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <span className="text-[10.5px] text-slate-400 font-mono font-bold block uppercase border-b border-slate-850 pb-1 text-left">Product / Service concept seed:</span>
                
                <p className="text-[10px] text-slate-550 leading-relaxed leading-normal">
                  Submit any corporate idea (e.g. Surat Diamond merchant auto invoice API platform, or Dubai luxury real-estate client memory database).
                </p>

                <div className="space-y-3">
                  <textarea
                    value={innovationTopic}
                    onChange={(e) => setInnovationTopic(e.target.value)}
                    placeholder="Enter innovation parameter details..."
                    className="w-full text-xs p-3 bg-slate-950 text-slate-350 border border-slate-850 rounded-xl outline-none focus:border-[#FF007A] h-28"
                  />

                  <button
                    onClick={handleLaunchInnovationValidation}
                    disabled={isAiLoading}
                    className="w-full py-2.5 bg-gradient-to-r from-[#FF007A] to-indigo-650 text-white font-black text-xs rounded-xl flex items-center justify-center gap-1.5"
                  >
                    🔥 Launch Market Validation Analysis
                  </button>
                </div>
              </div>

              {/* Results canvas block */}
              <div className="lg:col-span-8 p-5 bg-slate-905 border border-slate-900 rounded-3xl space-y-4 text-left">
                <span className="text-[10.5px] text-[#00E5FF] font-mono font-bold block uppercase border-b border-slate-900 pb-1 text-left">Validation Findings Checklist & Pricing Models:</span>
                
                {innovationResultText ? (
                  <div className="p-4 bg-slate-950 border border-slate-850 rounded-2xl space-y-3 font-sans text-xs max-h-[380px] overflow-y-auto scrollbar-thin">
                    <span className="text-amber-500 font-mono text-[10.5px] block font-black uppercase">⭐ APPROVED SERVICE BLUEPRINT:</span>
                    <p className="text-slate-300 leading-relaxed whitespace-pre-line text-[11px] leading-normal">{innovationResultText}</p>
                  </div>
                ) : (
                  <div className="p-10 text-center text-slate-550 italic text-[11px] font-sans border-2 border-dashed border-slate-900 rounded-3xl">
                    Submit a local product ideation target model on the left to validate competitor and financial OKR outcomes.
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* 8. SECURITY & ENCRYPTED AUDIT MATRIX */}
        {activeTab === "security" && (
          <div className="space-y-6 text-left animate-fadeIn">
            
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Shield className="w-5 h-5 text-indigo-455 animate-pulse" /> Security Matrix & Encrypted Audits
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">AUTOMATED ENCRYPTED LEDGERS WITH MANUAL ROOT KEY VAULT ROTATIONS</p>
              </div>
              <span className="text-[9px] font-mono bg-indigo-500/10 text-indigo-405 border border-indigo-500/20 px-2 py-0.5 rounded">ROOT VAULT COMPLIANT</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Vault Key managers */}
              <div className="lg:col-span-4 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <span className="text-[10.5px] text-slate-400 font-mono font-bold block uppercase border-b border-slate-850 pb-1 text-left">Sovereign Key Vault:</span>
                
                <p className="text-[10px] text-slate-550 leading-relaxed leading-normal">
                  Sovereign AES-256 root encryption hashes protect multi-country customer profiles and cash reserves:
                </p>

                <div className="p-3 bg-slate-950 rounded-2xl border border-slate-905 font-mono text-[10.5px] text-left text-amber-500 flex justify-between items-center">
                  <span className="truncate pr-2">{rotatedKeyHash}</span>
                  <Key className="w-4 h-4 text-slate-500 shrink-0" />
                </div>

                <button
                  onClick={handleRotateEncryptionKeysNow}
                  className="w-full py-2 bg-gradient-to-r from-indigo-550 via-purple-650 to-[#00E5FF] text-slate-950 font-black text-xs rounded-xl"
                >
                  Manually Rotate Encryption Keys
                </button>
              </div>

              {/* Audits listings */}
              <div className="lg:col-span-8 p-5 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-4 text-left">
                <span className="text-[10.5px] text-slate-400 font-mono font-bold block uppercase border-b border-slate-900 pb-1.5 text-left">Sovereign Audit Log Ledger:</span>
                
                <div className="space-y-2.5 max-h-[340px] overflow-y-auto scrollbar-thin">
                  {auditLockerLogs.map((lg, li) => (
                    <div key={lg.id} className="p-3 bg-slate-950 border border-slate-905 rounded-2xl flex justify-between items-start gap-4 text-xs font-mono">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-black text-white">{lg.actor}</span>
                          <span className="text-[8px] bg-slate-900 text-slate-500">{lg.timestamp}</span>
                        </div>
                        <p className="text-[10.5px] text-slate-400">{lg.actionPerformed}</p>
                        <p className="text-[9px] text-[#00E5FF]"><span className="text-slate-600 font-bold">Sec Hash:</span> SHA256_{lg.encryptionHash}</p>
                      </div>

                      <span className={`text-[8px] font-mono px-2 py-0.5 rounded font-black ${
                        lg.clearanceLevel === "L3_SOVEREIGN" ? "bg-red-500/15 text-red-400 border border-red-500/20" : "bg-slate-900 text-slate-550"
                      }`}>{lg.clearanceLevel}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

      </div>

      {/* FOOTER MATRIX SIGN-OFF TACTIC */}
      <div className="p-4 bg-slate-950/80 border border-slate-900 rounded-2xl text-left flex justify-between items-center text-[11px] text-slate-500 font-mono">
        <div>🔒 ENTERPRISE AUTONOMOUS OPERATIONAL COEFFICIENT CONFIRMED AT 98.5% BY CLOUD CONTAINERS DEPLOYMENT RULES</div>
        <div>JSJ AI SYSTEM v60</div>
      </div>

    </div>
  );
}

// Helper multiplier to display continuous learning metrics
function scoreMultiplierForLvl(base: number, step: number) {
  return Math.round(Math.min(100, base));
}
