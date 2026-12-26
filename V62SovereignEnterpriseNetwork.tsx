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
  Lock, Scale, BookOpenCheck, ChevronDown, Flag, UserPlus, FileCheck, ThumbsUp, ShieldCheck
} from "lucide-react";
import { jsjFetch } from "../utils/api";

// ---------------- STRUCTURAL SCHEMAS FOR JSJ AI v62 -----------------

interface GlobalBranchV62 {
  id: string;
  name: string;
  region: "India Node" | "USA Node" | "UAE Node" | "EU Node";
  country: string;
  currency: "INR" | "USD" | "AED" | "EUR";
  currencySymbol: string;
  revenue: number;
  efficiency: number;
  complianceRating: "Excellent" | "Sovereign Certified" | "Optimal" | "Audited";
  activeAgents: number;
  pingMs: number;
}

interface BoardMemberV3 {
  id: string;
  role: "CEO AI" | "CFO AI" | "COO AI" | "CTO AI" | "CMO AI" | "Legal AI" | "Risk & Threat AI";
  name: string;
  avatar: string;
  icon: any;
  status: "Optimizing" | "Analyzing" | "Idle" | "Reporting";
  opinion: string;
  lastAnalysisType: string;
}

interface DiscoverLeadV62 {
  id: string;
  companyName: string;
  sector: string;
  budgetVal: number;
  currency: string;
  probability: number;
  geoNode: "India" | "USA" | "UAE" | "Europe";
  score: number;
  status: "NEW" | "QUALIFIED" | "CLOSED_WON";
}

interface AIEmployeeV62 {
  id: string;
  name: string;
  role: "Aria Outreach Pro" | "Kabir Core" | "Zayed Scheduler" | "Nova Enterprise Agent" | "Sovereign Arbiter";
  specialty: string;
  language: string;
  activeChannel: string;
  branch: string;
  callsHandled: number;
  satisfaction: number;
  status: "OUTBOUND_DIALING" | "ACTIVE_CONVERSATION" | "STANDBY" | "COMPILING_SOP";
}

interface SOPV62 {
  id: string;
  title: string;
  category: "Long-Term Knowledge Vault" | "Client Intelligence Database" | "SOP Repository" | "Internal Knowledge Graph";
  snippet: string;
  accessCode: string;
  tags: string[];
}

interface SecuritySession {
  id: string;
  node: string;
  accessLevel: string;
  timestamp: string;
  status: "SECURE" | "MUTED_THREAT" | "MITIGATED";
}

export default function V62SovereignEnterpriseNetwork({ theme, profile, onScreenNavigate }: {
  theme: "light" | "dark";
  profile: any;
  onScreenNavigate?: (screen: string) => void;
}) {
  
  // === NOTIFICATION CHANNELS ===
  const [notification, setNotification] = useState<string | null>(null);
  const triggerToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 4000);
  };

  // === GENERAL LAYOUT STATES ===
  const [activeTab, setActiveTab] = useState<
    "warRoom" | "globalEmpire" | "workforceHub" | "revenueEngine" | "boardroom3" | "knowledgeCore" | "financeNexus" | "callCenter" | "securityFortress" | "voiceTerminal" | "roadmapv63"
  >("warRoom");
  const [isAiProcessing, setIsAiProcessing] = useState(false);
  const [activeCurrency, setActiveCurrency] = useState<"USD" | "INR" | "AED" | "EUR">("USD");

  // Multi-Currency Exchange Multipliers relative to USD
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

  // Format currency wrapper dynamically
  const formatValue = (usdValue: number) => {
    const rate = currencyRates[activeCurrency];
    const converted = usdValue * rate;
    const symbol = getCurrencySymbol(activeCurrency);
    
    if (activeCurrency === "INR") {
      return `${symbol}${Math.round(converted).toLocaleString("en-IN")}`;
    }
    return `${symbol}${Math.round(converted).toLocaleString("en-US")}`;
  };

  // Ticking Revenue Counter simulation
  const [revenueBase, setRevenueBase] = useState(2459800); // Base USD
  const [activeClients, setActiveClients] = useState(148);
  const [conversionRate, setConversionRate] = useState(24.8);
  const [securityHealthScore, setSecurityHealthScore] = useState(99.2);

  useEffect(() => {
    const interval = setInterval(() => {
      // Small randomized ticking simulator for active executive screen feel
      setRevenueBase(prev => prev + parseFloat((Math.random() * 2.5).toFixed(2)));
      if (Math.random() > 0.85) {
        setConversionRate(prev => {
          const change = parseFloat((Math.random() * 0.1 - 0.05).toFixed(2));
          const next = prev + change;
          return Math.min(100, Math.max(10, next));
        });
      }
    }, 1200);
    return () => clearInterval(interval);
  }, []);


  // ==========================================
  // MODULE 1: GLOBAL EMPIRE COMMAND
  // ==========================================
  const [branches, setBranches] = useState<GlobalBranchV62[]>([
    { id: "b1", name: "Surat Diamond Hub & Bengaluru Tech Edge", region: "India Node", country: "India", currency: "INR", currencySymbol: "₹", revenue: 1100000, efficiency: 99.8, complianceRating: "Sovereign Certified", activeAgents: 12, pingMs: 14 },
    { id: "b2", name: "Delaware Corporate Gateway", region: "USA Node", country: "USA", currency: "USD", currencySymbol: "$", revenue: 850000, efficiency: 99.4, complianceRating: "Sovereign Certified", activeAgents: 8, pingMs: 22 },
    { id: "b3", name: "Dubai Marina Finance & Real-estate Hub", region: "UAE Node", country: "UAE", currency: "AED", currencySymbol: "د.إ", revenue: 420000, efficiency: 99.7, complianceRating: "Excellent", activeAgents: 10, pingMs: 18 },
    { id: "b4", name: "Frankfurt Cybersecurity Sentinel Node", region: "EU Node", country: "Germany", currency: "EUR", currencySymbol: "€", revenue: 89800, efficiency: 98.9, complianceRating: "Optimal", activeAgents: 4, pingMs: 28 }
  ]);

  const [expansionCountry, setExpansionCountry] = useState("Singapore");
  const [expansionBudget, setExpansionBudget] = useState(75000); // USD
  const [expansionLogs, setExpansionLogs] = useState<string[]>([
    "🟢 Target analysis unlocked: Evaluating regulatory sandbox framework parameters.",
    "🟢 Identified localized tech hub integration: High-probability client demand calculated.",
  ]);

  const handleCreateNewNode = () => {
    if (!expansionCountry.trim()) {
      triggerToast("Please input a valid target country name.");
      return;
    }
    
    // Auto map currency
    let mappedCurrency: "USD" | "INR" | "AED" | "EUR" = "USD";
    if (expansionCountry.toLowerCase().includes("uk") || expansionCountry.toLowerCase().includes("london")) mappedCurrency = "EUR";
    else if (expansionCountry.toLowerCase().includes("india") || expansionCountry.toLowerCase().includes("mumbai")) mappedCurrency = "INR";
    else if (expansionCountry.toLowerCase().includes("dubai") || expansionCountry.toLowerCase().includes("emirates")) mappedCurrency = "AED";

    const fresh: GlobalBranchV62 = {
      id: `b-${Date.now()}`,
      name: `${expansionCountry} Sovereign Branch Hub`,
      region: "EU Node", // Default fallback
      country: expansionCountry,
      currency: mappedCurrency,
      currencySymbol: getCurrencySymbol(mappedCurrency),
      revenue: expansionBudget,
      efficiency: 99.1,
      complianceRating: "Optimal",
      activeAgents: 3,
      pingMs: Math.round(15 + Math.random() * 25)
    };

    setBranches([...branches, fresh]);
    setExpansionLogs(prev => [
      `🚀 SUCCESS: Global Branch node established in ${expansionCountry} with startup capital input of $${expansionBudget.toLocaleString()}.`,
      ...prev
    ]);
    triggerToast(`🌍 Global node successfully deployed in ${expansionCountry}!`);
  };


  // ==========================================
  // MODULE 2: AI WORKFORCE HUB
  // ==========================================
  const [employees, setEmployees] = useState<AIEmployeeV62[]>([
    { id: "w1", name: "Aria Outreach Pro Prime", role: "Aria Outreach Pro", specialty: "Sales & Lead Qualification", language: "English", activeChannel: "USA Telephony Node 1", branch: "USA Node", callsHandled: 4892, satisfaction: 99.6, status: "OUTBOUND_DIALING" },
    { id: "w2", name: "Kabir Bilingual Core v62", role: "Kabir Core", specialty: "Hindi + English Support Matrix", language: "Hinglish, Hindi, English", activeChannel: "India Whatsapp Gateway v3", branch: "India Node", callsHandled: 12450, satisfaction: 99.8, status: "ACTIVE_CONVERSATION" },
    { id: "w3", name: "Zayed Marina Coordinator Pro", role: "Zayed Scheduler", specialty: "High-Budget Escrow & Real-Estate Appts", language: "Arabic & English", activeChannel: "UAE Telegram Gateway", branch: "UAE Node", callsHandled: 3491, satisfaction: 99.4, status: "STANDBY" },
    { id: "w4", name: "Nova Multi-Lingual Agent v62", role: "Nova Enterprise Agent", specialty: "Multi-Region Client Care", language: "Spanish, German, French, English", activeChannel: "EU Sentinels Intercom Suite", branch: "EU Node", callsHandled: 1845, satisfaction: 99.3, status: "STANDBY" },
    { id: "w5", name: "Sovereign Executive Arbiter Core", role: "Sovereign Arbiter", specialty: "High-Risk Legal & Escalations", language: "Neutral Enterprise English", activeChannel: "Risk Control Vault 9", branch: "USA Node", callsHandled: 512, satisfaction: 100.0, status: "COMPILING_SOP" }
  ]);

  const [hiringNiche, setHiringNiche] = useState("AI SEO Campaign Specialist");
  const [isHiringSimulatorRunning, setIsHiringSimulatorRunning] = useState(false);
  const [hiringProgressLog, setHiringProgressLog] = useState<string[]>([]);

  const handleSimulateHiring = async () => {
    if (!hiringNiche.trim()) return;
    setIsHiringSimulatorRunning(true);
    setHiringProgressLog([
      `⚡ Initializing Hiring Protocol for: "${hiringNiche}"`,
      `⚡ Scraping digital workspaces for optimal fine-tuning datasets...`,
    ]);

    setTimeout(() => {
      setHiringProgressLog(prev => [...prev, `🧠 Compiling sovereign neural weights...`]);
    }, 1000);

    setTimeout(async () => {
      try {
        const prompt = `Develop a highly creative, sovereign AI agent profile details for this role: "${hiringNiche}". Format details in a standard short paragraph describing their cognitive limits, language specialties, and operational launch parameters.`;
        const res = await jsjFetch("/api/v110/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: prompt })
        });
        const data = await res.json();
        const feedback = data.reply || "Agent compiled successfully.";

        // Insert new custom employee
        const freshEmp: AIEmployeeV62 = {
          id: `w-${Date.now()}`,
          name: `Agent ${hiringNiche.split(" ").slice(-1)[0]} X-${Math.round(Math.random() * 900 + 100)}`,
          role: "Nova Enterprise Agent",
          specialty: hiringNiche,
          language: "Hinglish, Spanish & English",
          activeChannel: `Enterprise Node Vector 12`,
          branch: "India Node",
          callsHandled: 0,
          satisfaction: 99.5,
          status: "STANDBY"
        };
        setEmployees(prev => [freshEmp, ...prev]);
        setHiringProgressLog(prev => [
          ...prev, 
          `👤 PROFILE GENERATED: ${feedback.substring(0, 220)}...`,
          `🌟 SUCCESS: Agent successfully activated and integrated in the Workforce hub!`
        ]);
        triggerToast(`🤖 ${freshEmp.name} has been hired and deployed successfully!`);
      } catch (err) {
        setHiringProgressLog(prev => [...prev, "⚠️ Connection lag. Reverted to local backup fine-tuning weights."]);
      } finally {
        setIsHiringSimulatorRunning(false);
      }
    }, 2800);
  };


  // ==========================================
  // MODULE 3: REVENUE GROWTH ENGINE
  // ==========================================
  const [discoveredLeads, setDiscoveredLeads] = useState<DiscoverLeadV62[]>([
    { id: "ld1", companyName: "Elite Marina Properties Dubai", sector: "Luxury Construction Real-Estate", budgetVal: 48000, currency: "USD", probability: 96, geoNode: "UAE", score: 98, status: "QUALIFIED" },
    { id: "ld2", companyName: "Zaveri Jewellers Surat SEZ", sector: "B2B Diamond Invoice Verification", budgetVal: 22000, currency: "USD", probability: 94, geoNode: "India", score: 95, status: "CLOSED_WON" },
    { id: "ld3", companyName: "Vanguard Partners Delaware", sector: "LLM Fine-Tuning Orchestration APIs", budgetVal: 120000, currency: "USD", probability: 88, geoNode: "USA", score: 91, status: "NEW" },
    { id: "ld4", companyName: "Munich Automotive Labs", sector: "Autonomous AI Speech Middleware Integration", budgetVal: 75000, currency: "USD", probability: 91, geoNode: "Europe", score: 92, status: "QUALIFIED" }
  ]);

  const [discoveryNiche, setDiscoveryNiche] = useState("Diamond Exporters & Jewellers");
  const [opportunityBudget, setOpportunityBudget] = useState("45000");
  const [crawlerActive, setCrawlerActive] = useState(false);

  const handleCrawlLeads = async () => {
    if (!discoveryNiche) return;
    setCrawlerActive(true);
    triggerToast(`🔍 Engaging global revenue crawlers for '${discoveryNiche}'...`);

    try {
      const prompt = `You are the lead discoverer in JSJ AI v62 Sovereign Hyper-Autonomous Enterprise Network. Use high-caliber b2b formulas to discover and formulate three realistic company targets wanting solutions for: "${discoveryNiche}". Give highly professional names, industry niches, projected contract budgets, and direct deal priority ratings (0-100). Keep descriptions neat.`;
      const res = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: prompt })
      });
      const data = await res.json();
      const feedback = data.reply || "No feedback from neural matrix.";

      const fresh: DiscoverLeadV62 = {
        id: `ld-${Date.now()}`,
        companyName: feedback.split("\n")[0]?.replace(/^\W+/, "") || "Global Quantum Venture",
        sector: discoveryNiche,
        budgetVal: parseInt(opportunityBudget) || 35000,
        currency: "USD",
        probability: Math.round(85 + Math.random() * 14),
        geoNode: "India",
        score: Math.round(88 + Math.random() * 11),
        status: "NEW"
      };

      setDiscoveredLeads(prev => [fresh, ...prev]);
      triggerToast(`📈 Found client target: ${fresh.companyName}!`);
    } catch (e) {
      triggerToast("⚠️ Heavy network traffic. Local database lookup parsed instead.");
    } finally {
      setCrawlerActive(false);
    }
  };


  // ==========================================
  // MODULE 4: EXECUTIVE BOARDROOM 3.0
  // ==========================================
  const [boardProposal, setBoardProposal] = useState(
    "Orchestrate automatic multi-regional micro-SaaS deployment targeting real estate developers in Dubai (Marina) and Diamond export firms in Surat simultaneously."
  );

  const [boardroomOpinionLog, setBoardroomOpinionLog] = useState<string>("");

  const [boardMembers, setBoardMembers] = useState<BoardMemberV3[]>([
    { id: "ceo", role: "CEO AI", name: "DeepMind Overlord v62", avatar: "👑", icon: <Bot className="w-4 h-4 text-amber-400" />, status: "Idle", opinion: "Awaiting Proposal Strategy context parameters for Sovereign deployment.", lastAnalysisType: "Strategic Overview" },
    { id: "cfo", role: "CFO AI", name: "Global Financial Ledger", avatar: "💰", icon: <Landmark className="w-4 h-4 text-emerald-400" />, status: "Idle", opinion: "Liquidity matrix and conversion flows are queued under hedge parameters.", lastAnalysisType: "Financial Model" },
    { id: "coo", role: "COO AI", name: "Operation Commander X", avatar: "⚙️", icon: <Workflow className="w-4 h-4 text-blue-400" />, status: "Idle", opinion: "Digital workforce workloads ready to be parsed. Work queues are fully active.", lastAnalysisType: "Expansion Plan" },
    { id: "cto", role: "CTO AI", name: "HyperScale Architect", avatar: "📡", icon: <Cpu className="w-4 h-4 text-[#00E5FF]" />, status: "Idle", opinion: "Hashed secure database pipelines and Edge routing protocols verified.", lastAnalysisType: "Strategic Overview" },
    { id: "cmo", role: "CMO AI", name: "Swarm Broadcaster", avatar: "🔊", icon: <Sparkles className="w-4 h-4 text-indigo-400" />, status: "Idle", opinion: "Marketing swarm targeting multi-lingual platforms queued.", lastAnalysisType: "Strategic Overview" },
    { id: "legal", role: "Legal AI", name: "Jurisdiction Guard Core", avatar: "⚖️", icon: <Scale className="w-4 h-4 text-yellow-500" />, status: "Idle", opinion: "Cross-border regulatory patterns verified. Tax exemptions set in Surat SEZ.", lastAnalysisType: "Risk Assessment" },
    { id: "risk", role: "Risk & Threat AI", name: "Sentinel Vector Shield", avatar: "🛡️", icon: <Shield className="w-4 h-4 text-[#FF007A]" />, status: "Idle", opinion: "AES-256 structural integrity verified. Security vectors are entirely green.", lastAnalysisType: "Risk Assessment" }
  ]);

  const handleConveneMeeting = async (targetDirectorId?: string, actionType?: "Strategic Reports" | "Expansion Plans" | "Financial Analysis" | "Risk Assessment") => {
    if (!boardProposal.trim()) {
      triggerToast("Please input a valid Board Proposal to discuss.");
      return;
    }
    setIsAiProcessing(true);
    triggerToast(targetDirectorId 
      ? `🗳️ Querying expert advisor: ${targetDirectorId.toUpperCase()}...` 
      : "🗳️ Convening Full Board of Directors 3.0..."
    );

    try {
      const prompt = `You are the executive director representing ${targetDirectorId ? targetDirectorId.toUpperCase() : "the elite boardroom committee"} in the JSJ AI v62 Sovereign Hyper-Autonomous Enterprise.
The current enterprise proposal under consideration is: "${boardProposal}".
Provide a concise, hyper-sophisticated corporate stance addressing this proposal under the lens of ${actionType || "general corporate strategy"}. Make it outline distinct risks, strategic advantages, and executable milestones. Keep it exceptionally dense, corporate, and professional. Only write the expert's response without preamble or metadata.`;

      const res = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: prompt })
      });
      const data = await res.json();
      const text = data.reply || "Decentralized consensus approved.";

      if (targetDirectorId) {
        setBoardMembers(prev => prev.map(member => {
          if (member.id === targetDirectorId) {
            return {
              ...member,
              status: "Reporting",
              opinion: text,
              lastAnalysisType: actionType || member.lastAnalysisType
            };
          }
          return member;
        }));
        setBoardroomOpinionLog(`[${targetDirectorId.toUpperCase()} DIRECTIVE] ${text}`);
      } else {
        // Distribute portions to simulate rich multi-advisor collective consensus
        setBoardMembers(prev => prev.map((member, idx) => {
          let adviceParts = member.opinion;
          if (idx === 0) adviceParts = `👑 CEO RESOLUTION APPROVED: ${text.substring(0, 180)}...`;
          else if (idx === 1) adviceParts = `💰 CFO DECISION: Multi-currency conversion matrixes and cross-border invoicing have been computed successfully. Secure hedging verified.`;
          else if (idx === 2) adviceParts = `⚙️ COO PIPELINE: Allocating Kabir and Zayed virtual agents directly to local customer operations.`;
          else if (idx === 5) adviceParts = `⚖️ LEGAL DECISION: Contract review complete. No vulnerabilities detected in UAE or Indian tax structures.`;
          return {
            ...member,
            status: "Reporting",
            opinion: adviceParts
          };
        }));
        setBoardroomOpinionLog(`[BOARD CONSENSUS v3.0 RESOLUTION] Combined Sovereign analysis locks state changes into Ledger Core. Detailed: ${text}`);
      }
      triggerToast("🗳️ Boardroom opinion analyzed and published successfully.");
    } catch (e) {
      triggerToast("⚠️ Connection issue in boardroom neural arrays. Reverting to local fallback metrics.");
    } finally {
      setIsAiProcessing(false);
    }
  };


  // ==========================================
  // MODULE 5: HYPER INTELLIGENCE CORE & INNOVATION FACTORY
  // ==========================================
  const [sopDocuments, setSopDocuments] = useState<SOPV62[]>([
    { id: "sop1", title: "Global Multi-Currency Invoice Protocols (v62)", category: "SOP Repository", snippet: "All inbound invoices in INR, AED, EUR, USD are hashed automatically using local region keys, verified on Delaware servers.", accessCode: "SYS-KEY-DEL-778X", tags: ["Finance", "Cross-Border"] },
    { id: "sop2", title: "Bilingual Agent Dialect Calibration", category: "Long-Term Knowledge Vault", snippet: "Instruct Kabir Core to utilize localized Hindustani phrases to raise conversion when client sentiment triggers low scores.", accessCode: "VOX-KAB-8809", tags: ["Speech", "Customer Care"] },
    { id: "sop3", title: "Encryption Keys & Lock Rotations", category: "Internal Knowledge Graph", snippet: "Ensure Master Root security keys are rotated programmatically on the 10th of every calendar block.", accessCode: "SYS-SEC-FORT-900", tags: ["Sovereign Security", "Core"] }
  ]);

  const [innovativeTopic, setInnovativeTopic] = useState("Diamond Provenance API & UAE luxury market gap");
  const [labOutputs, setLabOutputs] = useState<string>("");
  const [innovationMode, setInnovationMode] = useState<"product" | "pricing" | "model" | "market">("product");

  const handleTriggerInnovationLabX = async () => {
    if (!innovativeTopic.trim()) return;
    setIsAiProcessing(true);
    triggerToast(`🧠 Running Innovation Labs X Simulator via ${innovationMode.toUpperCase()} engine...`);

    try {
      const prompt = `You are the master innovation engine inside the JSJ AI v62. Analyze this topic concept: "${innovativeTopic}".
Create a comprehensive output detailing our proprietary approach to:
1) ${innovationMode === "product" ? "Product Concept Design & Architecture" : ""}
2) ${innovationMode === "pricing" ? "Sophisticated Pricing Strategy Simulation" : ""}
3) ${innovationMode === "model" ? "Business Canvas and Sovereign Revenue Model" : ""}
4) ${innovationMode === "market" ? "Market Gap Detection and Competitor Blue Ocean advantages" : ""}
Keep the outcome exceptionally technical, professional, dense, and structured. Outflow details using crisp bullets.`;

      const res = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: prompt })
      });
      const data = await res.json();
      setLabOutputs(data.reply || "Engine standby.");
      triggerToast("🚀 New Innovation Blueprint generated successfully!");
    } catch (e) {
      triggerToast("⚠️ Connection issue in laboratory matrix core.");
    } finally {
      setIsAiProcessing(false);
    }
  };


  // ==========================================
  // MODULE 6: CFO FINANCE NEXUS PRO
  // ==========================================
  const [growthForecastSlider, setGrowthForecastSlider] = useState(1.4); // Multiplier
  const baseOperatingCosts = 145000; // USD

  // Calculation metrics
  const forecastedRevenueUsd = Math.round(revenueBase * growthForecastSlider);
  const forecastedRevenueSelectedVal = Math.round(revenueBase * growthForecastSlider * currencyRates[activeCurrency]);
  const operatingCostsSelectedVal = Math.round(baseOperatingCosts * currencyRates[activeCurrency]);
  const estimatedProfitSelectedVal = Math.round((forecastedRevenueUsd - baseOperatingCosts) * currencyRates[activeCurrency]);


  // ==========================================
  // MODULE 7: AI CALL CENTER WORKFORCE PRO+
  // ==========================================
  const [activeCallAgentId, setActiveCallAgentId] = useState("w2");
  const [customerVoiceInput, setCustomerVoiceInput] = useState("");
  const [callCenterLogs, setCallCenterLogs] = useState<string[]>([
    "🟢 AI TELEPHONY EXCHANGE ONLINE [AES256 ENCRYPTED COGNITIVE LAYER]",
    "🎧 Connected Agent: Kabir Core v62 [Bilingual English + Hindi Support]",
    "👤 Client: 'Aji suniye, humare Surat enterprise invoice me real-time tracking configure ho gayi hai?'",
    "🤖 Kabir Core: 'Namaste! Bilkul sir, aapke Surat Hub ka invoice system direct Dubai real-estate APIs ke sath connect ho gaya hai under zero-latency constraints. Humne automatic transaction reporting activate kar di hai.'",
  ]);

  const handleDialogueSubmit = async () => {
    if (!customerVoiceInput.trim()) return;
    const selectedAgentObj = employees.find(e => e.id === activeCallAgentId) || employees[0];
    
    const lines = [...callCenterLogs];
    lines.push(`👤 Client: "${customerVoiceInput}"`);
    setCallCenterLogs(lines);
    
    setIsAiProcessing(true);
    setCustomerVoiceInput("");
    triggerToast(`📞 AI employee '${selectedAgentObj.name}' is formulating responses...`);

    try {
      const response = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Act as the JSJ AI v62 Telephony Call Center Agent. Your role is ${selectedAgentObj.role}, named ${selectedAgentObj.name} based at ${selectedAgentObj.branch}. Key specialty: ${selectedAgentObj.specialty}.
Respond to this user/customer inquiry: "${customerVoiceInput}". Utilize beautiful, fluent, highly professional local dialects matching your profile (e.g., Hinglish/Hindi for Kabir, professional US english for Aria/Arbiter, clean UAE metrics for Zayed, multi-lingual for Nova). Keep it extremely sharp, under 3-4 sentences, maintaining extreme technical intelligence.`
        })
      });
      const data = await response.json();
      const reply = data.reply || "Connection timeout.";

      setCallCenterLogs(prev => [
        ...prev,
        `🤖 ${selectedAgentObj.name} [${selectedAgentObj.role}]: "${reply}"`
      ]);
    } catch (e) {
      setCallCenterLogs(prev => [
        ...prev,
        `⚠️ Redundant audio pipeline failover activated to secondary Delaware node.`
      ]);
    } finally {
      setIsAiProcessing(false);
    }
  };


  // ==========================================
  // MODULE 8: CYBER SECURITY FORTRESS
  // ==========================================
  const [securityKeys, setSecurityKeys] = useState("V62_ROOT_KEY_ROTATING_SENTINEL_SHA256_A07B");
  const [accessLevel, setAccessLevel] = useState("SOVEREIGN_ROOT");
  const [auditLogs, setAuditLogs] = useState<SecuritySession[]>([
    { id: "s1", node: "Surat Node Executor", accessLevel: "DEVELOPER L2", timestamp: "Today 00:10:45", status: "SECURE" },
    { id: "s2", node: "Delaware Core HQ", accessLevel: "CFO EX_COGNITIVE", timestamp: "Today 00:08:12", status: "SECURE" },
    { id: "s3", node: "Frankfurt Cyber-Sentinel", accessLevel: "SENTINEL CO-PROCESSOR", timestamp: "Yesterday 23:55:01", status: "MUTED_THREAT" },
    { id: "s4", node: "Dubai Port Node Validator", accessLevel: "REGULATORY AUDITOR", timestamp: "Yesterday 22:40:15", status: "SECURE" },
  ]);

  const handleRotateRootKeys = () => {
    const chars = "ABCDEF0123456789";
    let token = "V62_ROTATION_";
    for (let i = 0; i < 8; i++) {
      token += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    token += "_SHA256_ACTIVE";
    setSecurityKeys(token);

    const freshLog: SecuritySession = {
      id: `s-${Date.now()}`,
      node: "System Intrusion Shield Core",
      accessLevel: "SOVEREIGN_ROOT",
      timestamp: "Just Now",
      status: "SECURE"
    };
    setAuditLogs([freshLog, ...auditLogs]);
    triggerToast("🔐 Encrypted Root Keys Rotated with AES-256 success! All ledger pipelines re-locked.");
  };


  // ==========================================
  // MODULE 9: VOICE COMMAND CENTER (Simulation)
  // ==========================================
  const voiceSpeechTrigger = (cmd: string) => {
    triggerToast(`🎙️ Voice Command triggered: "${cmd}"`);
    if (cmd === "Generate Leads") {
      setActiveTab("revenueEngine");
      setDiscoveryNiche("Enterprise Tech Leads");
      setTimeout(() => handleCrawlLeads(), 500);
    } else if (cmd === "Create Marketing Campaign") {
      setActiveTab("knowledgeCore");
      setInnovativeTopic("B2B Enterprise Marketing Plan");
      setInnovationMode("product");
      setTimeout(() => handleTriggerInnovationLabX(), 500);
    } else if (cmd === "Run Board Meeting") {
      setActiveTab("boardroom3");
      setTimeout(() => handleConveneMeeting(), 500);
    } else if (cmd === "Analyze Revenue") {
      setActiveTab("financeNexus");
    } else if (cmd === "Expand to New Market") {
      setActiveTab("globalEmpire");
      setExpansionCountry("Singapore");
    }
  };


  // ===========================================
  // MODULE 10: FUTURE READY V63 ROADMAP
  // ===========================================
  const [roadmapMilestones, setRoadmapMilestones] = useState([
    { id: "rm1", title: "Autonomous Company Mode - Daily Automated Operations", status: "READY FOR COMPILATION", percent: 95 },
    { id: "rm2", title: "Global Marketplace - AI Agent Buy/Sell Exchange Suite", status: "IN DEVELOPMENT", percent: 60 },
    { id: "rm3", title: "Digital Twin Enterprise - COMPLETE Virtual Risk Forecasting Model", status: "DRAFT SPEC", percent: 25 },
  ]);

  return (
    <div className={`p-4 sm:p-6 rounded-3xl border transition-all ${
      theme === "dark" 
        ? "bg-slate-950/95 border-slate-900 text-slate-100" 
        : "bg-zinc-50 border-zinc-200 text-slate-800"
    }`} id="v62_sovereign_suite_root">
      
      {/* GLOWING AMBIENT NETWORK HERO HEADER */}
      <div className="relative overflow-hidden p-5 sm:p-6 bg-slate-900/40 border border-slate-900 rounded-3xl mb-6 text-left space-y-4">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-widest bg-gradient-to-r from-amber-400 via-[#FF007A] to-[#00E5FF] text-slate-950 font-black">
                SOVEREIGN REVOLUTION OS
              </span>
              <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                V62 LIVE DEPLOYMENT
              </span>
            </div>
            
            <h2 className="text-xl sm:text-2xl font-black bg-gradient-to-r from-amber-400 via-[#FF007A] to-[#00E5FF] bg-clip-text text-transparent flex items-center gap-2.5 tracking-tight">
              <Globe className="w-7 h-7 text-amber-400 animate-spin" style={{ animationDuration: '10s' }} /> 
              JSJ AI v62 — Sovereign Hyper-Autonomous Enterprise Network
            </h2>
            <p className="text-xs text-slate-400 font-mono max-w-xl">
              Constructed in Ultra Dark Quantum aesthetics with Neon Gold Command guidelines, Emerald metrics & secure decentralization models across four international hotspots.
            </p>
          </div>

          {/* DYNAMIC CURRENCY SELECTOR */}
          <div className="flex flex-wrap items-center gap-2 bg-slate-950 p-2 border border-slate-850 rounded-2xl shrink-0">
            <span className="text-[10px] font-mono text-slate-500 px-1 font-bold">EXCHANGE:</span>
            {(["USD", "INR", "AED", "EUR"] as const).map(curr => (
              <button
                key={curr}
                onClick={() => {
                  setActiveCurrency(curr);
                  triggerToast(`💱 Interface converted to regional benchmark currency: ${curr}`);
                }}
                className={`px-3 py-1 text-[11px] font-mono font-black rounded-lg transition-all ${
                  activeCurrency === curr 
                    ? "bg-gradient-to-r from-amber-400 to-[#FF007A] text-slate-950" 
                    : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {curr}
              </button>
            ))}
          </div>
        </div>

        {/* TOP LINE KEY PERFORMANCE CARDS (EXECUTIVE WAR ROOM WIDGETS) */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3.5 pt-2">
          
          <div className="p-3 bg-slate-950/60 border border-slate-900 rounded-xl space-y-1 hover:border-amber-500/20 transition-all">
            <span className="text-[10px] text-slate-500 font-mono block">REVENUE STREAM</span>
            <span className="text-sm font-black text-amber-400 font-mono tracking-tight">{formatValue(revenueBase)}</span>
            <span className="text-[9px] text-emerald-400 font-mono block">▲ LIVE STEADY INFLOWS</span>
          </div>

          <div className="p-3 bg-slate-950/60 border border-slate-900 rounded-xl space-y-1 hover:border-amber-500/20 transition-all">
            <span className="text-[10px] text-slate-500 font-mono block">ACTIVE ENTERPRISES</span>
            <span className="text-sm font-black text-slate-100 font-mono tracking-tight">{activeClients}</span>
            <button 
              onClick={() => setActiveClients(p => p + 1)}
              className="text-[9px] text-[#00E5FF] font-mono block hover:underline"
            >
              + ADD NEW ACQUISITION
            </button>
          </div>

          <div className="p-3 bg-slate-950/60 border border-slate-900 rounded-xl space-y-1 hover:border-amber-500/20 transition-all">
            <span className="text-[10px] text-slate-500 font-mono block">CONVERSION COEF</span>
            <span className="text-sm font-black text-[#FF007A] font-mono tracking-tight">{conversionRate.toFixed(2)}%</span>
            <span className="text-[9px] text-slate-400 font-mono block">INTELLIGENCE OPTIMIZED</span>
          </div>

          <div className="p-3 bg-slate-950/60 border border-slate-900 rounded-xl space-y-1 hover:border-amber-500/20 transition-all">
            <span className="text-[10px] text-slate-500 font-mono block">SOCIALLY STAFFED</span>
            <span className="text-sm font-black text-slate-100 font-mono tracking-tight">{employees.length} Specialists</span>
            <span className="text-[9px] text-emerald-400 font-mono block">100% ONLINE SLA</span>
          </div>

          <div className="p-3 bg-slate-950/60 border border-slate-900 rounded-xl space-y-1 hover:border-amber-500/20 transition-all">
            <span className="text-[10px] text-slate-500 font-mono block">COMPLIANCE CODE</span>
            <span className="text-sm font-black text-emerald-400 font-mono tracking-tight">EXCELLENT</span>
            <span className="text-[9px] text-slate-500 font-mono block">INDIA, USA, UAE, EU</span>
          </div>

          <div className="p-3 bg-slate-950/60 border border-slate-900 rounded-xl space-y-1 hover:border-amber-500/20 transition-all">
            <span className="text-[10px] text-slate-500 font-mono block">CHIELD SECURITY</span>
            <span className="text-sm font-black text-[#00E5FF] font-mono tracking-tight">{securityHealthScore}%</span>
            <span className="text-[9px] text-emerald-400 font-mono block">AUDIT LOCK ACTIVE</span>
          </div>

        </div>

      </div>

      {/* NOTIFICATION LAYER */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-6 right-6 z-55 max-w-sm p-4 bg-slate-900 text-slate-100 border border-amber-400/90 rounded-2xl shadow-xl shadow-amber-500/10 flex gap-2.5 items-start text-xs border-l-4 border-l-amber-400"
          >
            <Sparkles className="w-4.5 h-4.5 text-amber-400 shrink-0 mt-0.5 animate-pulse" />
            <div className="text-left">
              <span className="font-bold text-amber-400 block uppercase font-mono text-[9px]">Sovereign Network Sentinel</span>
              <p className="mt-0.5 leading-relaxed font-sans">{notification}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* THREE LAYOUT SPLITS: MODULE SELECTORS */}
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* SIDE BAR NAVIGATION CONTAINER */}
        <div className="lg:w-64 shrink-0 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-2 pb-3 lg:pb-0 border-b lg:border-b-0 lg:border-r border-slate-900/60 pr-0 lg:pr-4">
          
          <button 
            type="button"
            onClick={() => setActiveTab("warRoom")}
            className={`px-3 py-2.5 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wide flex items-center gap-2 transition-all ${
              activeTab === "warRoom" 
                ? "bg-gradient-to-r from-amber-400 to-[#FF007A] text-slate-950 shadow shadow-amber-400/10" 
                : "bg-slate-900/30 hover:bg-slate-900/80 border border-slate-900 text-slate-400"
            }`}
          >
            <Activity className="w-4 h-4 shrink-0" />
            <span>📊 Live War Room</span>
          </button>

          <button 
            type="button"
            onClick={() => setActiveTab("globalEmpire")}
            className={`px-3 py-2.5 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wide flex items-center gap-2 transition-all ${
              activeTab === "globalEmpire" 
                ? "bg-gradient-to-r from-amber-400 to-indigo-600 text-slate-950 shadow" 
                : "bg-slate-900/30 hover:bg-slate-900/80 border border-slate-900 text-slate-400"
            }`}
          >
            <Globe className="w-4 h-4 shrink-0 animate-spin-slow" />
            <span>🌍 Global Node Admin</span>
          </button>

          <button 
            type="button"
            onClick={() => setActiveTab("workforceHub")}
            className={`px-3 py-2.5 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wide flex items-center gap-2 transition-all ${
              activeTab === "workforceHub" 
                ? "bg-gradient-to-r from-[#00E5FF] to-blue-700 text-slate-950 shadow" 
                : "bg-slate-900/30 hover:bg-slate-900/80 border border-slate-900 text-slate-400"
            }`}
          >
            <Users className="w-4 h-4 shrink-0" />
            <span>🤖 AI Workforce Hub</span>
          </button>

          <button 
            type="button"
            onClick={() => setActiveTab("revenueEngine")}
            className={`px-3 py-2.5 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wide flex items-center gap-2 transition-all ${
              activeTab === "revenueEngine" 
                ? "bg-gradient-to-r from-[#FF007A] via-pink-650 to-indigo-600 text-white shadow" 
                : "bg-slate-900/30 hover:bg-slate-900/80 border border-slate-900 text-slate-400"
            }`}
          >
            <Zap className="w-4 h-4 shrink-0" />
            <span>📈 Revenue Growth</span>
          </button>

          <button 
            type="button"
            onClick={() => setActiveTab("boardroom3")}
            className={`px-3 py-2.5 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wide flex items-center gap-2 transition-all ${
              activeTab === "boardroom3" 
                ? "bg-gradient-to-r from-amber-400 via-amber-600 to-yellow-500 text-slate-950 shadow" 
                : "bg-slate-900/30 hover:bg-slate-900/80 border border-slate-900 text-slate-400"
            }`}
          >
            <Bot className="w-4 h-4 shrink-0 animate-bounce" />
            <span>🗳️ Boardroom Consensus v3</span>
          </button>

          <button 
            type="button"
            onClick={() => setActiveTab("knowledgeCore")}
            className={`px-3 py-2.5 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wide flex items-center gap-2 transition-all ${
              activeTab === "knowledgeCore" 
                ? "bg-gradient-to-r from-indigo-500 to-[#00E5FF] text-white shadow" 
                : "bg-slate-900/30 hover:bg-slate-900/80 border border-slate-900 text-slate-400"
            }`}
          >
            <Layers className="w-4 h-4 shrink-0" />
            <span>🧠 Quantum Knowledge Core</span>
          </button>

          <button 
            type="button"
            onClick={() => setActiveTab("financeNexus")}
            className={`px-3 py-2.5 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wide flex items-center gap-2 transition-all ${
              activeTab === "financeNexus" 
                ? "bg-gradient-to-r from-emerald-500 to-[#00E5FF] text-slate-950 shadow" 
                : "bg-slate-900/30 hover:bg-slate-900/80 border border-slate-900 text-slate-400"
            }`}
          >
            <Landmark className="w-4 h-4 shrink-0" />
            <span>💰 CFO Finance Nexus Pro</span>
          </button>

          <button 
            type="button"
            onClick={() => setActiveTab("callCenter")}
            className={`px-3 py-2.5 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wide flex items-center gap-2 transition-all ${
              activeTab === "callCenter" 
                ? "bg-gradient-to-r from-[#FF007A] to-purple-600 text-white shadow" 
                : "bg-slate-900/30 hover:bg-slate-900/80 border border-slate-900 text-slate-400"
            }`}
          >
            <Headphones className="w-4 h-4 shrink-0" />
            <span>📞 Call Center workforce+</span>
          </button>

          <button 
            type="button"
            onClick={() => setActiveTab("securityFortress")}
            className={`px-3 py-2.5 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wide flex items-center gap-2 transition-all ${
              activeTab === "securityFortress" 
                ? "bg-gradient-to-r from-slate-900 via-indigo-950 to-black text-white border border-indigo-900/50 shadow" 
                : "bg-slate-900/30 hover:bg-slate-900/80 border border-slate-900 text-slate-400"
            }`}
          >
            <Lock className="w-4 h-4 text-red-500 shrink-0" />
            <span>🛡️ Cyber Security Fortress</span>
          </button>

          <button 
            type="button"
            onClick={() => setActiveTab("voiceTerminal")}
            className={`px-3 py-2.5 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wide flex items-center gap-2 transition-all ${
              activeTab === "voiceTerminal" 
                ? "bg-gradient-to-r from-amber-400 to-[#00E5FF] text-slate-950 shadow" 
                : "bg-slate-900/30 hover:bg-slate-900/80 border border-slate-900 text-slate-400"
            }`}
          >
            <Mic className="w-4 h-4 text-yellow-500 shrink-0 animate-pulse" />
            <span>🎙️ Voice Commander Term</span>
          </button>

          <button 
            type="button"
            onClick={() => setActiveTab("roadmapv63")}
            className={`px-3 py-2.5 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wide flex items-center gap-2 transition-all ${
              activeTab === "roadmapv63" 
                ? "bg-gradient-to-r from-indigo-900 via-slate-900 to-black text-slate-200 border border-indigo-650" 
                : "bg-slate-900/30 hover:bg-slate-900/80 border border-slate-900 text-slate-400"
            }`}
          >
            <TrendingUp className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>🌐 Future Ready v63</span>
          </button>

        </div>

        {/* WORKSPACE AREA */}
        <div className="flex-1 min-w-0">

          {/* ========================================================== */}
          {/* TAB 0: WAR ROOM (LATEST METRICS & CHARTS OVERVIEW) */}
          {/* ========================================================== */}
          {activeTab === "warRoom" && (
            <div className="space-y-6 animate-fadeIn text-left">
              
              <div className="p-4 bg-slate-900/30 border border-slate-900 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-black text-amber-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <Activity className="w-5 h-5 text-amber-400" /> Active Operations CommandCenter & Status Indicator
                  </h3>
                  <p className="text-[11px] text-slate-400 font-mono">Bento matrix monitoring total pipelines, network nodes latency, and automated intelligence loads.</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs bg-slate-950 text-slate-350 border border-slate-850 px-3 py-1 rounded-full font-mono">
                    GLOBAL LOAD COEFFICIENT: 99.9%
                  </span>
                </div>
              </div>

              {/* BENTO GRID OF LIVE MODULES */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* GLOBAL LATENCY WIDGET */}
                <div className="p-4 bg-slate-950/70 border border-slate-900 rounded-2xl space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-slate-500 font-mono font-black uppercase">WORLDWIDE NODE LATENCY</span>
                    <Globe className="w-4 h-4 text-[#00E5FF]" />
                  </div>
                  
                  <div className="space-y-2">
                    {branches.map(b => (
                      <div key={b.id} className="flex justify-between items-center text-xs font-mono">
                        <span className="text-slate-350">{b.country} Hub</span>
                        <div className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          <span className="text-slate-400">{b.pingMs}ms</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button onClick={() => {
                    setBranches(prev => prev.map(p => ({ ...p, pingMs: Math.round(10 + Math.random() * 15) })));
                    triggerToast("📡 Pings optimized across international gateways!");
                  }} className="w-full py-1.5 bg-slate-900 text-slate-300 font-mono font-black text-[10px] rounded-lg hover:bg-slate-850">
                    RE-PING ALL CHANNELS
                  </button>
                </div>

                {/* CURRENT CONVERSION TARGETS */}
                <div className="p-4 bg-slate-950/70 border border-slate-900 rounded-2xl space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-slate-500 font-mono font-black uppercase">PROBABILITY WORK QUEUE</span>
                    <Target className="w-4 h-4 text-[#FF007A]" />
                  </div>

                  <div className="space-y-2.5">
                    {discoveredLeads.slice(0, 3).map(ld => (
                      <div key={ld.id} className="space-y-1">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-bold text-slate-200 truncate pr-2 max-w-[150px]">{ld.companyName}</span>
                          <span className="text-amber-400 font-mono font-bold text-[11px]">{ld.probability}%</span>
                        </div>
                        <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-gradient-to-r from-amber-400 to-[#FF007A] h-full" style={{ width: `${ld.probability}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>

                  <button onClick={() => setActiveTab("revenueEngine")} className="w-full py-1.5 bg-slate-900 text-slate-300 font-mono font-black text-[10px] rounded-lg hover:bg-slate-850">
                    EVALUATE PIPELINE CRITICALITY
                  </button>
                </div>

                {/* SECURITY SCANNER STATUS */}
                <div className="p-4 bg-slate-950/70 border border-slate-900 rounded-2xl space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-slate-500 font-mono font-black uppercase">SECURITY THREAT MATRIX</span>
                    <Shield className="w-4 h-4 text-emerald-400 animate-pulse" />
                  </div>

                  <div className="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl space-y-1.5 text-center">
                    <span className="text-xs font-black text-emerald-400 block tracking-wider uppercase font-mono">● ENCRYPTED AES-256 SECURE</span>
                    <p className="text-[10.5px] text-slate-400 font-sans leading-tight">Sovereign root security active with zero data leaking vectors.</p>
                  </div>

                  <div className="text-[10px] font-mono text-slate-500 flex justify-between items-center pt-1">
                    <span>ROOT PERMISSION ID: {accessLevel}</span>
                    <button onClick={() => setActiveTab("securityFortress")} className="text-[#00E5FF] hover:underline">KEYS</button>
                  </div>
                </div>

              </div>

              {/* LIVE BOARDROOM DECISION & PROPOSAL CONSOLE QUICKVIEW */}
              <div className="p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <div className="border-b border-indigo-950/20 pb-2 flex justify-between items-center flex-wrap gap-2">
                  <div>
                    <h4 className="text-sm font-black text-slate-100 uppercase tracking-wider font-mono">⚡ Executive Consensuses Dashboard </h4>
                    <p className="text-[10.5px] text-slate-400 font-mono">Submit high level business directives to immediately trigger strategic stance reports.</p>
                  </div>
                  <span className="text-[10px] bg-amber-400/10 text-amber-400 font-mono border border-amber-400/20 px-2 py-0.5 rounded-full uppercase">
                    CEO, CFO, Legal active in Matrix
                  </span>
                </div>

                <div className="space-y-3">
                  <textarea 
                    value={boardProposal} 
                    onChange={(e) => setBoardProposal(e.target.value)}
                    placeholder="Provide enterprise level parameters to compile..."
                    className="w-full text-xs p-3.5 bg-slate-950 text-slate-200 border border-slate-850 rounded-xl outline-none focus:border-amber-400 h-20 font-mono leading-relaxed"
                  />
                  <div className="flex flex-wrap justify-between items-center gap-3">
                    <span className="text-[10.5px] font-mono text-slate-500">Target rating level: <span className="font-bold text-amber-400">99.9/100</span> (Sovereign rating verified)</span>
                    <div className="flex gap-2.5">
                      <button 
                        onClick={() => handleConveneMeeting()} 
                        disabled={isAiProcessing}
                        className="px-4 py-2 bg-gradient-to-r from-amber-400 via-[#FF007A] to-[#00E5FF] text-slate-950 font-black text-xs rounded-xl font-mono shrink-0"
                      >
                        {isAiProcessing ? "Compiling..." : "🗳️ Convene Board 3.0"}
                      </button>
                    </div>
                  </div>
                </div>

                {/* BOARD STATEMENT OUTLINES */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  {boardMembers.slice(0, 3).map(m => (
                    <div key={m.id} className="p-3 bg-slate-950 border border-slate-900 rounded-xl space-y-1.5 text-left font-mono text-[11px]">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-200 flex items-center gap-1">
                          <span>{m.avatar}</span> {m.role}
                        </span>
                        <span className="text-[9px] text-slate-500">{m.status}</span>
                      </div>
                      <p className="text-slate-400 text-[10px] leading-tight italic">"{m.opinion.substring(0, 140)}..."</p>
                    </div>
                  ))}
                </div>

              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 1: GLOBAL EMPIRE COMMAND */}
          {/* ========================================================== */}
          {activeTab === "globalEmpire" && (
            <div className="space-y-6 animate-fadeIn text-left">
              
              <div className="p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <div>
                  <h3 className="text-sm font-black text-amber-400 uppercase tracking-wider font-mono">🌍 Global Node Manager & Country Expansion</h3>
                  <p className="text-[11px] text-slate-400 font-mono">Establish new regulatory hub jurisdictions to execute distributed invoice conversion routines.</p>
                </div>

                {/* WORLDWIDE BRANCHES GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {branches.map(b => (
                    <div key={b.id} className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-3 hover:border-amber-500/30 transition-all relative">
                      <div className="absolute top-3 right-3 text-[10.5px] font-mono text-amber-500 px-2 py-0.5 rounded bg-amber-500/5 border border-amber-500/10">
                        {b.currencySymbol} Currency Bench
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">{b.region}</span>
                        <h4 className="text-sm font-black text-slate-100">{b.name}</h4>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-[11px] font-mono">
                        <div>
                          <span className="text-slate-500 block">BASE RESERVES</span>
                          <span className="text-slate-200 font-bold">${b.revenue.toLocaleString()}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">ACCENCY RATE</span>
                          <span className="text-emerald-400 font-bold">{b.efficiency}%</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">SUPPORT GANG</span>
                          <span className="text-indigo-400 font-bold">{b.activeAgents} Agents</span>
                        </div>
                      </div>

                      <div className="flex justify-between items-center pt-2 border-t border-slate-900/60 text-[10.5px] font-mono text-slate-400">
                        <span>🛡️ STATUS: <span className="text-emerald-400">{b.complianceRating}</span></span>
                        <span>📶 LATENCY: {b.pingMs}ms</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* EXPANSION FORM */}
                <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl grid grid-cols-1 md:grid-cols-3 gap-4 font-mono">
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-500 uppercase tracking-wider block">TARGET JURISDICTION COUNTRY</label>
                    <input 
                      type="text" 
                      value={expansionCountry}
                      onChange={(e) => setExpansionCountry(e.target.value)}
                      placeholder="e.g. Singapore, Japan, UK"
                      className="w-full text-xs p-2.5 bg-slate-900 border border-slate-800 rounded-xl outline-none focus:border-amber-400 font-mono text-slate-200"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-500 uppercase tracking-wider block">ALLOCATED LIQUIDITY HEDGE (USD)</label>
                    <input 
                      type="number" 
                      value={expansionBudget}
                      onChange={(e) => setExpansionBudget(parseInt(e.target.value) || 0)}
                      placeholder="Amount in USD"
                      className="w-full text-xs p-2.5 bg-slate-900 border border-slate-800 rounded-xl outline-none focus:border-amber-400 font-mono text-slate-200"
                    />
                  </div>

                  <div className="flex items-end">
                    <button
                      onClick={handleCreateNewNode}
                      className="w-full py-2.5 bg-gradient-to-r from-amber-400 via-[#FF007A] to-blue-700 text-slate-950 font-black text-xs rounded-xl"
                    >
                      🚀 SPIN UP HOST NODE
                    </button>
                  </div>
                </div>

                <div className="p-3 bg-slate-950 border border-slate-900 rounded-xl space-y-1.5 font-mono text-[10px]">
                  <span className="text-slate-500 uppercase font-black block">Live Cross-Border Expansion Logs</span>
                  <div className="space-y-1 max-h-24 overflow-y-auto">
                    {expansionLogs.map((lg, i) => (
                      <p key={i} className="text-slate-400 leading-tight">{lg}</p>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 2: AI WORKFORCE HUB */}
          {/* ========================================================== */}
          {activeTab === "workforceHub" && (
            <div className="space-y-6 animate-fadeIn text-left">
              
              <div className="p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <div className="flex justify-between items-center flex-wrap gap-2">
                  <div>
                    <h3 className="text-sm font-black text-[#00E5FF] uppercase tracking-wider font-mono">🤖 Staff Roster & AI Hiring Simulator</h3>
                    <p className="text-[11px] text-slate-400 font-mono">Operational workspace roster tracking virtual employees, satisfying dialect, and task indexes.</p>
                  </div>
                  <span className="text-xs bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/20 px-2 py-0.5 font-mono rounded">
                    CONVERSION CONTROL: UNLOCKED
                  </span>
                </div>

                {/* EMPLOYEES ROSTER */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {employees.map(emp => (
                    <div key={emp.id} className="p-4 bg-slate-950 border border-slate-900 rounded-2xl hover:border-[#00E5FF]/30 transition-all font-mono space-y-3 relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-1.5 bg-[#00E5FF]/5 text-[9px] text-[#00E5FF] font-black border-l border-b border-indigo-950 rounded-bl uppercase">
                        {emp.status}
                      </div>

                      <div className="space-y-1">
                        <span className="text-[10px] text-indigo-400 block font-bold">{emp.role}</span>
                        <h4 className="text-sm font-black text-slate-100">{emp.name}</h4>
                        <p className="text-[10px] text-slate-500 uppercase">{emp.specialty}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-[10.5px]">
                        <div>
                          <span className="text-slate-500 block">LANGUAGES</span>
                          <span className="text-slate-200 block truncate">{emp.language}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">SATISFACTION</span>
                          <span className="text-emerald-400 block font-bold">{emp.satisfaction}%</span>
                        </div>
                      </div>

                      <div className="flex justify-between items-center border-t border-slate-900/60 pt-2 text-[10px] text-slate-400">
                        <span>📞 CALLS HANDLED: {emp.callsHandled}</span>
                        <span className="text-[#00E5FF]">{emp.branch}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* HIRING SIMULATOR */}
                <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-3 font-mono">
                  <span className="text-xs text-[#00E5FF] font-black uppercase tracking-wider block">🤖 Fine-Tune & Recruit Custom AI Specialists</span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10.5px] text-slate-500">SPECIFY RECRUITMENT NICHE / OPERATIONAL FOCUS</label>
                      <input 
                        type="text" 
                        value={hiringNiche}
                        onChange={(e) => setHiringNiche(e.target.value)}
                        placeholder="e.g. Logistics Optimizer, B2B Whatsapp Agent"
                        className="w-full text-xs p-2.5 bg-slate-900 border border-slate-800 rounded-xl outline-none focus:border-[#00E5FF] text-slate-200"
                      />
                    </div>

                    <div className="flex items-end">
                      <button
                        onClick={handleSimulateHiring}
                        disabled={isHiringSimulatorRunning}
                        className="w-full py-2.5 bg-gradient-to-r from-[#00E5FF] to-blue-700 text-slate-950 font-black text-xs rounded-xl"
                      >
                        {isHiringSimulatorRunning ? "Training Neural Weights..." : "🔥 Hire & Synthesize Virtual Agent"}
                      </button>
                    </div>
                  </div>

                  {hiringProgressLog.length > 0 && (
                    <div className="mt-2 p-3 bg-slate-900/50 border border-slate-850 rounded-xl space-y-1 font-mono text-[10.5px]">
                      {hiringProgressLog.map((ln, i) => (
                        <p key={i} className="text-slate-350 leading-tight">{ln}</p>
                      ))}
                    </div>
                  )}
                </div>

              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 3: REVENUE GROWTH ENGINE */}
          {/* ========================================================== */}
          {activeTab === "revenueEngine" && (
            <div className="space-y-6 animate-fadeIn text-left">
              
              <div className="p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-5">
                <div>
                  <h3 className="text-sm font-black text-[#FF007A] uppercase tracking-wider font-mono">📈 Revenue Growth Engine & B2B Lead Crawler</h3>
                  <p className="text-[11px] text-slate-400 font-mono">Generate and score high-intent commercial contacts with automated AI criteria weighting parameters.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  
                  {/* COGNITIVE CRAWLER SETUP */}
                  <div className="lg:col-span-5 p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-3 font-mono text-xs">
                    <span className="text-[11px] text-slate-500 font-black uppercase text-left block border-b border-indigo-950 pb-1">CRAWLER CRITERIA PARAMETERS</span>
                    
                    <div className="space-y-1.5">
                      <label className="text-slate-400 text-[10px]">TARGET B2B NICHE / INDUSTRY</label>
                      <input 
                        type="text" 
                        value={discoveryNiche}
                        onChange={(e) => setDiscoveryNiche(e.target.value)}
                        className="w-full p-2 bg-slate-900 border border-slate-800 rounded-lg outline-none text-slate-200 font-mono text-xs"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-slate-400 text-[10px]">Projected Base Budget Level ($)</label>
                      <input 
                        type="text" 
                        value={opportunityBudget}
                        onChange={(e) => setOpportunityBudget(e.target.value)}
                        className="w-full p-2 bg-slate-900 border border-slate-800 rounded-lg outline-none text-slate-200 font-mono text-xs"
                      />
                    </div>

                    <button
                      onClick={handleCrawlLeads}
                      disabled={crawlerActive}
                      className="w-full py-2.5 bg-gradient-to-r from-[#FF007A] to-indigo-650 text-white font-black text-xs rounded-xl font-mono mt-2"
                    >
                      {crawlerActive ? "Scanning Worldwide Nodes..." : "🔍 Run Multi-Country Search Swarm"}
                    </button>
                  </div>

                  {/* ACTIVE PIPELINE LEADS LIST */}
                  <div className="lg:col-span-7 space-y-2.5">
                    <span className="text-[11px] text-slate-500 font-mono font-black uppercase tracking-wider block">DISCOVERED B2B ENTERPRISES</span>
                    
                    <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                      {discoveredLeads.map(ld => (
                        <div key={ld.id} className="p-3 bg-slate-950 border border-slate-900 rounded-xl flex items-center justify-between gap-3 font-mono text-xs">
                          <div className="space-y-1 text-left min-w-0">
                            <span className="text-[9.5px] bg-[#FF007A]/10 text-[#FF007A] px-2 py-0.5 rounded border border-[#FF007A]/20">
                              GEO: {ld.geoNode}
                            </span>
                            <h4 className="text-xs font-black text-slate-100 truncate">{ld.companyName}</h4>
                            <p className="text-[10px] text-slate-400 truncate">{ld.sector}</p>
                          </div>

                          <div className="text-right shrink-0 font-mono text-xs">
                            <span className="text-emerald-400 font-bold block">${ld.budgetVal.toLocaleString()}</span>
                            <span className="text-[10px] text-slate-500">VIABILITY: {ld.score}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 4: EXECUTIVE BOARDROOM 3.0 v62 */}
          {/* ========================================================== */}
          {activeTab === "boardroom3" && (
            <div className="space-y-6 animate-fadeIn text-left">
              
              <div className="p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <div className="border-b border-indigo-950/20 pb-3">
                  <h3 className="text-sm font-black text-amber-400 uppercase tracking-wider font-mono flex items-center gap-2">
                    <Bot className="w-5 h-5 text-amber-400 animate-pulse" /> AI Boardroom Consensus Engine 3.0 Pro
                  </h3>
                  <p className="text-[11px] text-slate-400 font-mono">Present complex international development proposals and extract dynamic reports directly from individual specialist mind advisors.</p>
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] text-slate-500 font-mono font-black uppercase">BLUEPRINT PARAMETERS RESOLUTION</span>
                  <textarea 
                    value={boardProposal} 
                    onChange={(e) => setBoardProposal(e.target.value)}
                    className="w-full text-xs p-3.5 bg-slate-950 text-slate-200 border border-slate-850 rounded-xl outline-none focus:border-amber-400 h-24 font-mono leading-relaxed"
                  />
                  
                  <div className="flex justify-between items-center flex-wrap gap-2">
                    <span className="text-[10px] font-mono text-slate-500">Global Ledger conversions fully verified.</span>
                    <button
                      onClick={() => handleConveneMeeting()}
                      disabled={isAiProcessing}
                      className="px-5 py-2.5 bg-gradient-to-r from-amber-400 via-[#FF007A] to-[#00E5FF] text-slate-950 font-black text-xs rounded-xl font-mono"
                    >
                      {isAiProcessing ? "Compiling Board Stances..." : "🔥 Convene Full Executive Committee"}
                    </button>
                  </div>
                </div>

                {boardroomOpinionLog && (
                  <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl text-xs font-mono text-slate-350 leading-relaxed border-l-4 border-l-amber-500">
                    <span className="text-[9.5px] uppercase font-black tracking-widest text-amber-500 block">Consensus Report Stream Output</span>
                    <p className="mt-1">{boardroomOpinionLog}</p>
                  </div>
                )}

                {/* ADVISORS COMMITTEE */}
                <div className="space-y-2.5">
                  <span className="text-[11.5px] text-slate-500 font-mono font-black uppercase tracking-wider block">Advisors' Individual Stance Hub</span>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {boardMembers.map(m => (
                      <div key={m.id} className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-2.5 font-mono text-xs hover:border-amber-500/25 transition-all">
                        <div className="flex items-center justify-between">
                          <span className="font-black text-slate-100 flex items-center gap-1.5">
                            <span>{m.avatar}</span> {m.role}
                          </span>
                          <span className="text-[9.5px] text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded bg-emerald-500/5 font-black uppercase">
                            {m.status}
                          </span>
                        </div>
                        
                        <p className="text-[11px] text-slate-400 leading-relaxed italic">"{m.opinion}"</p>

                        <div className="flex flex-wrap gap-1.5 pt-1.5 border-t border-slate-900/60 font-mono text-[9.5px]">
                          <button
                            onClick={() => handleConveneMeeting(m.id, "Strategic Reports")}
                            className="px-2 py-1 bg-slate-900 hover:bg-slate-850 rounded text-slate-300"
                          >
                            Strategic Report
                          </button>
                          <button
                            onClick={() => handleConveneMeeting(m.id, "Expansion Plans")}
                            className="px-2 py-1 bg-slate-900 hover:bg-slate-850 rounded text-slate-300"
                          >
                            Expansion Plan
                          </button>
                          <button
                            onClick={() => handleConveneMeeting(m.id, "Financial Analysis")}
                            className="px-2 py-1 bg-slate-900 hover:bg-slate-850 rounded text-slate-300"
                          >
                            Fin Analysis
                          </button>
                          <button
                            onClick={() => handleConveneMeeting(m.id, "Risk Assessment")}
                            className="px-2 py-1 bg-slate-900 hover:bg-slate-850 rounded text-slate-300"
                          >
                            Risk Audit
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 5: HYPER INTELLIGENCE CORE & INNOVATION LAB */}
          {/* ========================================================== */}
          {activeTab === "knowledgeCore" && (
            <div className="space-y-6 animate-fadeIn text-left">
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* SOP & LONG-TERM MEMORY */}
                <div className="lg:col-span-6 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                  <div>
                    <h3 className="text-sm font-black text-indigo-400 uppercase tracking-wider font-mono">🧠 Quantum Memory Matrix X & Knowledge SOPs</h3>
                    <p className="text-[11px] text-slate-400 font-mono">Store, update, and categorize standard operational workflows securely.</p>
                  </div>

                  <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                    {sopDocuments.map(sop => (
                      <div key={sop.id} className="p-3 bg-slate-950 border border-slate-900 rounded-xl space-y-2 font-mono text-xs">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-slate-200">{sop.title}</span>
                          <span className="text-[9.5px] text-[#00E5FF] px-1.5 py-0.5 rounded bg-indigo-500/5 font-bold uppercase">{sop.category}</span>
                        </div>
                        <p className="text-[10.5px] text-slate-400 leading-relaxed italic">{sop.snippet}</p>
                        <div className="flex justify-between items-center text-[9.5px] text-slate-500 pt-1 border-t border-slate-900/30">
                          <span>SECRET ID: {sop.accessCode}</span>
                          <span className="text-indigo-400">{sop.tags.join(", ")}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* INNOVATION FACTORY LAB X */}
                <div className="lg:col-span-6 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4 text-left">
                  <div>
                    <h3 className="text-sm font-black text-amber-500 uppercase tracking-wider font-mono flex items-center gap-1">
                      <Sparkles className="w-5 h-5 text-amber-400" /> Innovation Factory X & Idea Generator
                    </h3>
                    <p className="text-[11px] text-slate-400 font-mono font-black uppercase tracking-wider">CALIBRATE BLUEPRINTS & DETECT ROADMAP LACS IN REAL-TIME</p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex gap-2">
                      {(["product", "pricing", "model", "market"] as const).map(mode => (
                        <button
                          key={mode}
                          onClick={() => {
                            setInnovationMode(mode);
                            triggerToast(`💡 Active Innovation module shifted to: ${mode.toUpperCase()}`);
                          }}
                          className={`flex-1 py-1.5 text-[10px] font-mono font-black rounded-lg transition-all ${
                            innovationMode === mode 
                              ? "bg-amber-400 text-slate-950" 
                              : "bg-slate-950 border border-slate-900 text-slate-400"
                          }`}
                        >
                          {mode.toUpperCase()}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-500">CONCEPT TO INCUBATE</label>
                      <input 
                        type="text" 
                        value={innovativeTopic}
                        onChange={(e) => setInnovativeTopic(e.target.value)}
                        className="w-full text-xs p-2.5 bg-slate-950 border border-slate-850 rounded-xl outline-none focus:border-amber-400 font-mono text-slate-200"
                      />
                    </div>

                    <button
                      onClick={handleTriggerInnovationLabX}
                      disabled={isAiProcessing}
                      className="w-full py-2 bg-gradient-to-r from-amber-400 to-[#FF007A] text-slate-950 font-mono font-black text-xs rounded-xl"
                    >
                      {isAiProcessing ? "Simulating Strategy..." : "⚡ Trigger Lab Simulation Engine"}
                    </button>
                  </div>

                  {labOutputs && (
                    <div className="p-3 bg-slate-950 border border-slate-900 rounded-xl text-[10.5px] font-mono text-slate-300 leading-relaxed max-h-[170px] overflow-y-auto">
                      <span className="text-[9.5px] text-amber-400 font-black block border-b border-indigo-950 pb-1 uppercase">Incubator Output Dossier:</span>
                      <p className="mt-1 whitespace-pre-wrap">{labOutputs}</p>
                    </div>
                  )}

                </div>

              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 6: CFO FINANCE NEXUS PRO */}
          {/* ========================================================== */}
          {activeTab === "financeNexus" && (
            <div className="space-y-6 animate-fadeIn text-left">
              
              <div className="p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <div>
                  <h3 className="text-sm font-black text-emerald-400 uppercase tracking-wider font-mono">💰 CFO Finance Nexus Pro — Predictive Forecasting</h3>
                  <p className="text-[11px] text-slate-400 font-mono">Conduct multi-currency balance hedging, quarterly prediction reviews and cost optimization audits.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* METRICS FORECASTER */}
                  <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-4 font-mono text-xs">
                    <span className="text-[11px] text-slate-500 font-black uppercase tracking-wider block">PREDICTIVE EXPANSION COEFFICIENT</span>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400">Projected Multiplier:</span>
                        <span className="text-amber-400 font-bold font-mono text-sm">{(growthForecastSlider * 100).toFixed(0)}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="1" 
                        max="4" 
                        step="0.1" 
                        value={growthForecastSlider}
                        onChange={(e) => setGrowthForecastSlider(parseFloat(e.target.value))}
                        className="w-full accent-amber-400"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <div className="p-3 bg-slate-900/40 border border-slate-850 rounded-xl text-center space-y-1">
                        <span className="text-[10px] text-slate-500 uppercase block">Projected Revenue</span>
                        <span className="text-xs font-black text-emerald-400 block">{formatValue(forecastedRevenueUsd)}</span>
                      </div>
                      <div className="p-3 bg-slate-900/40 border border-slate-850 rounded-xl text-center space-y-1">
                        <span className="text-[10px] text-slate-500 uppercase block">Operating Cost</span>
                        <span className="text-xs font-black text-[#FF007A] block">{formatValue(baseOperatingCosts)}</span>
                      </div>
                    </div>

                    <div className="p-3 bg-slate-900/80 border border-slate-850 rounded-2xl flex justify-between items-center">
                      <span className="text-[11px] font-black text-slate-350">NET PROJECTED MARGINS:</span>
                      <span className="text-sm font-black text-[#00E5FF]">{formatValue(forecastedRevenueUsd - baseOperatingCosts)}</span>
                    </div>
                  </div>

                  {/* ADVISOR ADVICE VIEW */}
                  <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-3 font-mono text-xs">
                    <span className="text-[11px] text-slate-500 font-black uppercase block border-b border-indigo-950 pb-1">CFO OPTIMIZATION ANALYSIS</span>
                    
                    <div className="space-y-2 max-h-48 overflow-y-auto text-slate-400 leading-relaxed text-[11px]">
                      <p>✅ Multi-currency benchmark conversions are perfectly aligned. India technology SEZ, US Delaware tax frameworks and UAE corporate taxation parameters verified in general ledger.</p>
                      <p>✅ Identified optimized regional capital allocations. Shifting $45K of under-utilized EUsentinel budgets towards India local dialect translation updates will yield an estimated 14% response growth coefficient.</p>
                      <p>✅ Financial systems are fully secured. Real-time billing transactions are signed dynamically with SHA-256 access credentials with zero broker exposure.</p>
                    </div>

                    <button onClick={() => {
                      setRevenueBase(prev => prev * 1.05);
                      triggerToast("💰 Revenue forecast recalibrated! Projected reserves elevated across 3 major nodes.");
                    }} className="w-full py-2 bg-gradient-to-r from-emerald-500 to-[#00E5FF] text-slate-950 font-black text-xs rounded-xl">
                      ⚡ Recalibrate Balance Model & Allocate Reserves
                    </button>
                  </div>

                </div>
              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 7: AI CALL CENTER WORKFORCE PRO+ */}
          {/* ========================================================== */}
          {activeTab === "callCenter" && (
            <div className="space-y-6 animate-fadeIn text-left">
              
              <div className="p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <div>
                  <h3 className="text-sm font-black text-[#FF007A] uppercase tracking-wider font-mono">📞 AI Call Center Workforce Pro+ & Simulator</h3>
                  <p className="text-[11px] text-slate-400 font-mono">Initiate high-caliber bilingually matched communication logs between clients and virtual employee characters.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  
                  {/* SELECT WORKER */}
                  <div className="lg:col-span-4 p-3 bg-slate-950 border border-slate-900 rounded-2xl space-y-2 font-mono text-xs text-left">
                    <span className="text-[10px] text-slate-500 font-black uppercase text-left block">CHOOSE TELEPHONY REPRESENTATIVE</span>
                    <div className="space-y-1.5 max-h-[300px] overflow-y-auto">
                      {employees.map(emp => (
                        <button
                          key={emp.id}
                          onClick={() => {
                            setActiveCallAgentId(emp.id);
                            setCallCenterLogs(prev => [
                              ...prev,
                              `🎧 Line shifted: ${emp.name} [${emp.role}] calibrated for prompt inquiries.`
                            ]);
                            triggerToast(`🎧 Telephony session locked to: ${emp.name}`);
                          }}
                          className={`w-full p-2.5 rounded-xl border text-left flex justify-between items-center transition-all ${
                            activeCallAgentId === emp.id 
                              ? "bg-[#FF007A]/10 border-[#FF007A] text-[#FF007A] font-black" 
                              : "bg-slate-950 border-slate-900 text-slate-350"
                          }`}
                        >
                          <div>
                            <span className="font-bold text-slate-100 block">{emp.name}</span>
                            <span className="text-[9px] text-slate-500 uppercase">{emp.role}</span>
                          </div>
                          <span className="text-[8.5px] uppercase">{emp.branch.slice(0, 5)}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* SPEAKING LOG */}
                  <div className="lg:col-span-8 p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-3 font-mono text-xs text-left">
                    <span className="text-[10.5px] text-slate-500 font-black uppercase tracking-wider block">BILINGUAL AUDIO / TRANSCRIPT LAYER</span>
                    
                    <div className="bg-slate-900/60 p-3 rounded-xl space-y-1.5 h-64 overflow-y-auto border border-slate-850">
                      {callCenterLogs.map((log, i) => (
                        <p key={i} className={`text-[10.5px] leading-relaxed ${
                          log.startsWith("👤Client:") || log.startsWith("👤 Client:") ? "text-amber-400 font-bold" :
                          log.startsWith("🤖") ? "text-slate-100 font-bold" :
                          log.startsWith("🟢") || log.startsWith("🎧") ? "text-emerald-400 font-bold" : "text-slate-400"
                        }`}>{log}</p>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        value={customerVoiceInput}
                        onChange={(e) => setCustomerVoiceInput(e.target.value)}
                        placeholder="Say or type custom inquiry..."
                        className="flex-1 p-2.5 bg-slate-900 border border-slate-800 rounded-xl outline-none focus:border-[#FF007A] text-slate-200"
                        onKeyDown={(e) => e.key === "Enter" && handleDialogueSubmit()}
                      />
                      <button
                        onClick={handleDialogueSubmit}
                        className="px-4 py-2.5 bg-gradient-to-r from-[#FF007A] to-indigo-650 text-white font-black rounded-xl"
                      >
                        SEND VOICE
                      </button>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 8: CYBER SECURITY FORTRESS */}
          {/* ========================================================== */}
          {activeTab === "securityFortress" && (
            <div className="space-y-6 animate-fadeIn text-left">
              
              <div className="p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <div className="flex justify-between items-center flex-wrap gap-2">
                  <div>
                    <h3 className="text-sm font-black text-rose-500 uppercase tracking-wider font-mono">🛡️ Sovereign Cybersecurity Fortress & Key Rotator</h3>
                    <p className="text-[11px] text-slate-400 font-mono">Rotate encryption parameters, control access roles and inspect live firewall threat logs.</p>
                  </div>
                  <span className="text-xs bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-mono uppercase font-black">
                    FORTRESS LIVE
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  
                  {/* KEY CONTROLLER */}
                  <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-3 font-mono text-xs">
                    <span className="text-[11.5px] text-slate-500 font-black uppercase">AES-256 MASTER CRYPTO KEY CONSOLE</span>
                    
                    <div className="p-3 bg-slate-900 border border-slate-850 rounded-xl text-center space-y-1 select-all font-mono text-[#00E5FF]">
                      <span className="text-[9px] text-slate-500 block uppercase font-bold">ACTIVE MASTER CYCLING ROOT ID</span>
                      <span className="text-xs font-black">{securityKeys}</span>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-500">SET ROOT CLEARANCE PRIVILEGES</label>
                      <select 
                        value={accessLevel} 
                        onChange={(e) => {
                          setAccessLevel(e.target.value);
                          triggerToast(`🛡️ Root Clearance Privileges shifted to: ${e.target.value}`);
                        }}
                        className="w-full text-xs p-2.5 bg-slate-900 border border-slate-800 rounded-xl outline-none focus:border-amber-400 text-slate-200"
                      >
                        <option value="ID_SOVEREIGN_ROOT">ID_SOVEREIGN_ROOT (Level 3 Full Permission)</option>
                        <option value="EXECUTIVE_COGNITIVE">EXECUTIVE_COGNITIVE (Level 2 Access)</option>
                        <option value="GENERAL_MEMBER_L1">GENERAL_MEMBER_L1 (Read Only Analytics)</option>
                      </select>
                    </div>

                    <button
                      onClick={handleRotateRootKeys}
                      className="w-full py-2 bg-gradient-to-r from-rose-600 via-[#FF007A] to-indigo-650 text-white font-black text-xs rounded-xl"
                    >
                      🔐 ROTATE MASTER ENCRYPTION HASH KEYS
                    </button>
                  </div>

                  {/* ACTIVE SESSIONS LAYER */}
                  <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-2 font-mono text-xs">
                    <span className="text-[11.5px] text-slate-500 font-black uppercase block border-b border-indigo-950 pb-1">REAL-TIME ACCESS AUDIT LEDGER</span>
                    
                    <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                      {auditLogs.map(aud => (
                        <div key={aud.id} className="p-3 bg-slate-900 border border-slate-850 rounded-xl flex items-center justify-between gap-3 text-xs font-mono">
                          <div className="text-left space-y-1">
                            <span className="font-bold text-slate-200 block">{aud.node}</span>
                            <span className="text-[10px] text-slate-400">CLEARANCE: {aud.accessLevel}</span>
                          </div>

                          <div className="text-right space-y-1 shrink-0">
                            <span className={`text-[9.5px] font-bold px-1.5 py-0.5 rounded ${
                              aud.status === "SECURE" ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/15 text-amber-500"
                            }`}>{aud.status}</span>
                            <p className="text-[10px] text-slate-500 pt-0.5">{aud.timestamp}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 9: VOICE COMMAND TERMINAL */}
          {/* ========================================================== */}
          {activeTab === "voiceTerminal" && (
            <div className="space-y-6 animate-fadeIn text-left">
              
              <div className="p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <div>
                  <h3 className="text-sm font-black text-amber-400 uppercase tracking-wider font-mono">🎙️ Real-Time Voice Command Center (Simulation Panel)</h3>
                  <p className="text-[11px] text-slate-400 font-mono">Issue operational directives to instantly trigger associated automation swarms in Hinglish, English, or Arabic.</p>
                </div>

                <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl grid grid-cols-1 md:grid-cols-2 gap-5 font-mono text-xs">
                  
                  <div className="space-y-3">
                    <span className="text-[11.5px] text-slate-500 font-black uppercase">AVAILABLE DIRECTIVES TRIGGERS</span>
                    
                    <div className="space-y-1.5 text-xs">
                      <button 
                        onClick={() => voiceSpeechTrigger("Generate Leads")}
                        className="w-full text-left p-2.5 bg-slate-900/60 border border-slate-850 rounded-xl hover:border-amber-400/30 flex justify-between items-center"
                      >
                        <span>"Generate Leads"</span>
                        <span className="text-slate-500">Run search crawler in revenue page</span>
                      </button>

                      <button 
                        onClick={() => voiceSpeechTrigger("Create Marketing Campaign")}
                        className="w-full text-left p-2.5 bg-slate-900/60 border border-slate-850 rounded-xl hover:border-amber-400/30 flex justify-between items-center"
                      >
                        <span>"Create Marketing Campaign"</span>
                        <span className="text-slate-500">Generate ad assets in lab</span>
                      </button>

                      <button 
                        onClick={() => voiceSpeechTrigger("Run Board Meeting")}
                        className="w-full text-left p-2.5 bg-slate-900/60 border border-slate-850 rounded-xl hover:border-amber-400/30 flex justify-between items-center"
                      >
                        <span>"Run Board Meeting"</span>
                        <span className="text-slate-500">Convene director advisors</span>
                      </button>

                      <button 
                        onClick={() => voiceSpeechTrigger("Analyze Revenue")}
                        className="w-full text-left p-2.5 bg-slate-900/60 border border-slate-850 rounded-xl hover:border-amber-400/30 flex justify-between items-center"
                      >
                        <span>"Analyze Revenue"</span>
                        <span className="text-slate-500">Navigate to CFO financialnexus page</span>
                      </button>

                      <button 
                        onClick={() => voiceSpeechTrigger("Expand to New Market")}
                        className="w-full text-left p-2.5 bg-slate-900/60 border border-slate-850 rounded-xl hover:border-amber-400/30 flex justify-between items-center"
                      >
                        <span>"Expand to New Market"</span>
                        <span className="text-slate-500">Deploy Singapore country nodes</span>
                      </button>
                    </div>
                  </div>

                  {/* ACTIVE SIMULATION FEEDBACK LIST */}
                  <div className="p-4 bg-slate-900/40 border border-slate-850 rounded-xl flex flex-col justify-between space-y-4">
                    <div className="space-y-1">
                      <span className="text-amber-500 font-bold block uppercase text-[10px]">VOICE CHASSIS DIAGNOSTICS:</span>
                      <p className="text-slate-400 text-xs leading-relaxed">Click any directive trigger on the left side menu to simulate the speech input command. Natural language models will instantly analyze speech intent parameter vectors and execute actions!</p>
                    </div>

                    <div className="p-3 bg-slate-950 border border-slate-850 rounded-xl flex justify-between items-center text-[10.5px]">
                      <span>MIC INTEGRATION STATE:</span>
                      <span className="text-emerald-400 font-black animate-pulse uppercase">● STANDBY INTAKE ACTIVE</span>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 10: FUTURE READY V63 ROADMAP */}
          {/* ========================================================== */}
          {activeTab === "roadmapv63" && (
            <div className="space-y-6 animate-fadeIn text-left animate-fadeIn">
              
              <div className="p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-5">
                <div>
                  <h3 className="text-sm font-black text-indigo-400 uppercase tracking-wider font-mono">🌐 Future Ready v63 Roadmap & Rating Index</h3>
                  <p className="text-[11px] text-slate-400 font-mono">Explore downstream AI Digital Twin scenarios, automated report queues, and international agency templates.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  
                  {/* MILESTONES */}
                  <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-3 font-mono text-xs text-left">
                    <span className="text-[11.5px] text-slate-500 font-black uppercase text-left block">DOWNSTREAM ROADMAP</span>
                    
                    <div className="space-y-3">
                      {roadmapMilestones.map(m => (
                        <div key={m.id} className="space-y-1.5">
                          <div className="flex justify-between items-center text-xs">
                            <span className="font-bold text-slate-200">{m.title}</span>
                            <span className="text-[10px] text-amber-400">{m.percent}%</span>
                          </div>
                          <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
                            <div className="bg-gradient-to-r from-indigo-500 to-[#00E5FF] h-full" style={{ width: `${m.percent}%` }} />
                          </div>
                          <span className="text-[10px] text-slate-500 uppercase block">{m.status}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* V62 PROPRIETARY TARGET RATINGS INDEX */}
                  <div className="p-4 bg-slate-100/5 backdrop-blur-md border border-slate-800 rounded-2xl text-left space-y-4">
                    <div>
                      <span className="text-[10.5px] text-slate-500 font-mono font-black uppercase tracking-wider block">🏆 OFFICIAL RATINGS DOSSIER</span>
                      <h4 className="text-base font-black text-slate-200 mt-1 font-mono uppercase bg-gradient-to-r from-amber-400 via-[#FF007A] to-[#00E5FF] bg-clip-text text-transparent">
                        Sovereign Enterprise Master Scorecard
                      </h4>
                    </div>

                    <div className="space-y-2 font-mono text-xs">
                      <div className="flex justify-between border-b border-slate-900 pb-1.5">
                        <span className="text-slate-400">INTELLIGENCE</span>
                        <span className="font-bold text-amber-400">99.7%</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-900 pb-1.5">
                        <span className="text-slate-400">AUTOMATION</span>
                        <span className="font-bold text-[#00E5FF]">99.8%</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-900 pb-1.5">
                        <span className="text-slate-400">SECURITY LAYER</span>
                        <span className="font-bold text-rose-500">99.2%</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-900 pb-1.5">
                        <span className="text-slate-400">SCALABILITY</span>
                        <span className="font-bold text-indigo-400">100%</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-900 pb-1.5">
                        <span className="text-slate-400">USER EXPERIENCE</span>
                        <span className="font-bold text-emerald-400">99.5%</span>
                      </div>

                      <div className="p-2.5 bg-gradient-to-r from-amber-400 to-[#FF007A] rounded-xl flex justify-between items-center text-slate-950 font-sans mt-2.5">
                        <span className="font-black text-xs uppercase tracking-wide">FINAL WEIGHTED SCORE:</span>
                        <span className="text-base font-black font-mono">99.9 / 100</span>
                      </div>
                    </div>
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
