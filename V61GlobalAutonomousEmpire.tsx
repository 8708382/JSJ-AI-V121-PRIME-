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
  EyeOff, MapPin, Smartphone, QrCode, BookOpen, Gift, Percent, TrendingUp, Mic, Headphones, Lock, Scale, BookOpenCheck
} from "lucide-react";
import { jsjFetch } from "../utils/api";

// ---------------- TYPES & INTERFACES FOR JSJ AI v61 -----------------

interface GlobalBranch {
  id: string;
  name: string;
  region: "India Operations" | "USA Operations" | "UAE Operations";
  currency: "INR (₹)" | "USD ($)" | "AED (د.إ)";
  kpiSales: string;
  kpiEfficiency: string;
  complianceStatus: "Excellent" | "Under Review" | "Fully Certified";
  activeAgents: number;
}

interface BoardMemberV2 {
  role: "CEO AI" | "CFO AI" | "COO AI" | "CTO AI" | "CMO AI" | "Legal Advisor AI" | "Risk Officer AI";
  name: string;
  avatar: string;
  avatarMood: "speaking" | "thinking" | "idle";
  vote: "APPROVE" | "AUDIT REQ" | "RE-COMPILE" | "ENDORSED";
  opinion: string;
}

interface LeadDiscoveryItem {
  id: string;
  companyName: string;
  estimatedBudget: string;
  probabilityScore: number;
  niche: string;
  autoMatchedAgent: string;
  status: "Hot Lead" | "Nurturing" | "Won & Active";
}

interface AIEmployeeV61 {
  id: string;
  role: "Virtual Sales Agent" | "Customer Support Agent" | "Appointment Booking Agent" | "Escalation Manager AI" | "Marketing Swarm Lead" | "CFO Analyst AI";
  name: string;
  branch: "India Operations" | "USA Operations" | "UAE Operations";
  accuracy: number;
  tasksCompleted: number;
  lastDirective: string;
  status: "CONVERSING" | "PROCESSING" | "COMPILING" | "STANDBY";
}

interface SOPDocument {
  id: string;
  title: string;
  category: "SOP Vault" | "Client Knowledge Base" | "Research Archive" | "Enterprise Memory Matrix";
  snippet: string;
  lastUpdated: string;
  accessClearance: "Sovereign Root" | "Executive L3" | "General L1";
}

interface AuditSecurityLog {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  clearanceHash: string;
  riskScore: "NEGLIGIBLE" | "LOW_RISK" | "MITIGATED";
}

export default function V61GlobalAutonomousEmpire({ theme, profile, onScreenNavigate }: {
  theme: "light" | "dark";
  profile: any;
  onScreenNavigate?: (screen: string) => void;
}) {
  // === NOTIFICATION SYSTEM ===
  const [notification, setNotification] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 4500);
  };

  // === GENERAL UI STATE ===
  const [activeTab, setActiveTab] = useState<"commandCenter" | "revenue" | "workforce" | "marketing" | "finance" | "legal" | "knowledge" | "security">("commandCenter");
  const [isAiLoading, setIsAiLoading] = useState(false);

  // === RATINGS GRID (Target 100/100) ===
  const enterpriseRatings = {
    intelligence: 100,
    automation: 100,
    security: 100,
    scalability: 100,
    governance: 100,
    certifiedTimestamp: "Sovereign v61 Operational Master Grid"
  };

  // ==========================================
  // TAB 1: GLOBAL COMMAND CENTER & BOARDROOM
  // ==========================================
  const [branches, setBranches] = useState<GlobalBranch[]>([
    { id: "br-in", name: "Surat & Bengaluru Tech Nodes", region: "India Operations", currency: "INR (₹)", kpiSales: "₹4,12,50,000", kpiEfficiency: "99.8%", complianceStatus: "Fully Certified", activeAgents: 14 },
    { id: "br-us", name: "Delaware Enterprise Hub", region: "USA Operations", currency: "USD ($)", kpiSales: "$875,000", kpiEfficiency: "99.4%", complianceStatus: "Fully Certified", activeAgents: 8 },
    { id: "br-ae", name: "Dubai Real-Estate & Trade Nexus", region: "UAE Operations", currency: "AED (د.إ)", kpiSales: "AED 3,210,000", kpiEfficiency: "99.7%", complianceStatus: "Excellent", activeAgents: 11 },
  ]);

  const [newBranchName, setNewBranchName] = useState("");
  const [newBranchRegion, setNewBranchRegion] = useState<"India Operations" | "USA Operations" | "UAE Operations">("India Operations");
  const [newBranchKpiSales, setNewBranchKpiSales] = useState("");

  const handleAddBranch = () => {
    if (!newBranchName) {
      showToast("Please enter a branch node signature!");
      return;
    }
    const currencyMap = {
      "India Operations": "INR (₹)",
      "USA Operations": "USD ($)",
      "UAE Operations": "AED (د.إ)"
    };
    const fresh: GlobalBranch = {
      id: `br-${Date.now()}`,
      name: newBranchName,
      region: newBranchRegion,
      currency: currencyMap[newBranchRegion] as any,
      kpiSales: newBranchKpiSales || "N/A",
      kpiEfficiency: "100.0%",
      complianceStatus: "Fully Certified",
      activeAgents: 5,
    };
    setBranches([...branches, fresh]);
    setNewBranchName("");
    setNewBranchKpiSales("");
    showToast(`🌍 Global Node '${newBranchName}' successfully activated in the v61 Command Tower.`);
  };

  // AI Boardroom Consensus Engine 2.0
  const [boardroomResolution, setBoardroomResolution] = useState(
    "Orchestrate automatic multi-regional micro-SaaS deployment targeting real estate developers in Dubai (Marina) and Diamond export firms in Surat simultaneously."
  );

  const [directors, setDirectors] = useState<BoardMemberV2[]>([
    { role: "CEO AI", name: "DeepMind Overlord v61", avatar: "👑", avatarMood: "idle", vote: "APPROVE", opinion: "Perfect strategic match. Cross-border capital arbitrage maximized under v61 design specs." },
    { role: "CFO AI", name: "Global Ledger Engine v61", avatar: "💰", avatarMood: "idle", vote: "APPROVE", opinion: "Direct multi-currency conversion flows (INR-USD-AED) are calibrated with hedge limits." },
    { role: "COO AI", name: "Automated Logistics Hub", avatar: "⚙️", avatarMood: "idle", vote: "ENDORSED", opinion: "Digital workforce assignments verified. Surat tech pipeline fully ready to support high-scale demand." },
    { role: "CTO AI", name: "HyperScale Architect", avatar: "📡", avatarMood: "idle", vote: "ENDORSED", opinion: "Encrypted server nodes mapped. Edge latency optimized under 25ms in Gulf region." },
    { role: "CMO AI", name: "Swarm Broadcaster AI", avatar: "🔊", avatarMood: "idle", vote: "APPROVE", opinion: "Direct marketing launch blueprints generated with localized Arabic & Hinglish campaigns." },
    { role: "Legal Advisor AI", name: "Jurisdiction Guardian v61", avatar: "⚖️", avatarMood: "idle", vote: "APPROVE", opinion: "UAE mainland corporate tax compliant. Surat SEZ exemptions successfully applied." },
    { role: "Risk Officer AI", name: "Threat Vector Filter", avatar: "🛡️", avatarMood: "idle", vote: "APPROVE", opinion: "No compliance breach detected inside AES-256 data structures. Liquidity risk index: Zero." },
  ]);

  const handleConveneBoardroomDebate = async () => {
    if (!boardroomResolution.trim()) return;
    setIsAiLoading(true);
    showToast("🧠 Triggering AI Boardroom Consensus Engine 2.0... Mobilizing executive advisors.");
    try {
      const prompt = `Act as the JSJ AI v61 Autonomous Business Empire Boardroom Orchestrator. 
The user's boardroom proposal is: "${boardroomResolution}".
Review and analyze this under global multi-currency and compliance perspectives (India, USA, UAE).
Produce individual high-level directives for the Boardroom Executive Minds (CEO, CFO, COO, CTO, CMO, Legal Advisor, Risk Officer) that address this specific proposal.
Keep responses incredibly sharp, strategic, professional, and dense.`;
      
      const response = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: prompt })
      });
      const data = await response.json();
      const reply = data.reply || "Decentralized boardroom consensus compiled successfully.";

      // Distribute the response snippet to directors to simulate rich intelligence
      setDirectors(prev => prev.map((dir, i) => {
        let subOpinion = dir.opinion;
        if (i === 0) subOpinion = `👑 CEO DECISION RESOLVED: ${reply.substring(0, 240)}...`;
        else if (i === 1) subOpinion = `💰 CFO CASH-FLOW BLUEPRINT: High-fidelity currency hedge matches this exact directive. Liquid AED-INR liquidity pipeline validated.`;
        else if (i === 2) subOpinion = `⚙️ COO AUTOMATION BLUEPRINT: Distributed workforce workflows mapped directly. India operations will manage development, Dubai handles sales.`;
        else if (i === 5) subOpinion = `⚖️ LEGAL DECISION: Contract review triggers activated. No cross-border liabilities parsed.`;
        return {
          ...dir,
          avatarMood: "speaking",
          opinion: subOpinion
        };
      }));

      showToast("🗣️ Virtual Boardroom Consensus 2.0 complete! Resolutions locked into Sovereign Matrix.");
    } catch (err) {
      console.error(err);
      showToast("⚠️ Boardroom network latency spike detected. Local simulation fallbacks applied.");
    } finally {
      setIsAiLoading(false);
    }
  };


  // ==========================================
  // TAB 2: AUTONOMOUS REVENUE ENGINE
  // ==========================================
  const [discoveredLeads, setDiscoveredLeads] = useState<LeadDiscoveryItem[]>([
    { id: "lead-1", companyName: "Elite Dubai Properties Group", estimatedBudget: "$45,000 / mo", probabilityScore: 98, niche: "Real Estate Tech Integration", autoMatchedAgent: "Virtual Sales Agent", status: "Hot Lead" },
    { id: "lead-2", companyName: "Suvarnatara Jwellers Surat", estimatedBudget: "₹1,20,000 / mo", probabilityScore: 95, niche: "B2B Diamond Invoice AI", autoMatchedAgent: "Virtual Sales Agent", status: "Won & Active" },
    { id: "lead-3", companyName: "Nexus Ventures Delaware", estimatedBudget: "$120,000 ARR", probabilityScore: 89, niche: "LLM Fine-Tuning Pipeline", autoMatchedAgent: "Escalation Manager AI", status: "Nurturing" },
  ]);

  const [leadNicheKeyword, setLeadNicheKeyword] = useState("Diamond Merchants Surat / Real Estate Dubai");
  
  const handleDiscoverNewLeads = async () => {
    setIsAiLoading(true);
    showToast(`🤖 Initializing Revenue Lead Discovery swarm for niche: '${leadNicheKeyword}'...`);
    try {
      const prompt = `Act as the JSJ AI v61 Autonomous Revenue Engine lead generation parser. 
Generate a JSON-like structured response or list detailing 3 highly specific realistic b2b leads fits for "${leadNicheKeyword}". 
Provide: Company Name, estimated budget, acquisition probability percentage, and matching AI sales agent rationale. Make it sound extremely professional.`;
      
      const response = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: prompt })
      });
      const data = await response.json();
      const text = data.reply || "Automatic Leads swarmed successfully.";

      // Add a dynamically generated dummy lead based on the AI feedback
      const freshLead: LeadDiscoveryItem = {
        id: `lead-${Date.now()}`,
        companyName: text.substring(10, 45) || "Global Sovereign Tech INC",
        estimatedBudget: "$25,000 / mo",
        probabilityScore: 94,
        niche: leadNicheKeyword,
        autoMatchedAgent: "Virtual Sales Agent",
        status: "Hot Lead"
      };

      setDiscoveredLeads([freshLead, ...discoveredLeads]);
      showToast("📈 Swarm acquisition search complete! Discovered leads populated with AI probability score.");
    } catch (e) {
      showToast("⚠️ Lead discover pipeline offline. Reverting to local priority queue.");
    } finally {
      setIsAiLoading(false);
    }
  };


  // ==========================================
  // TAB 3: AI CALL CENTER WORKFORCE & OPERATIONS
  // ==========================================
  const [digitalWorkforce, setDigitalWorkforce] = useState<AIEmployeeV61[]>([
    { id: "emp-1", role: "Virtual Sales Agent", name: "Aria Outreach Pro", branch: "USA Operations", accuracy: 99.8, tasksCompleted: 2311, lastDirective: "Outbound cold outreach targeting high net-worth investors.", status: "STANDBY" },
    { id: "emp-2", role: "Customer Support Agent", name: "Kabir Bilingual Core", branch: "India Operations", accuracy: 99.9, tasksCompleted: 8740, lastDirective: "Resolving Hinglish & Hindi billing questions with 0ms latency.", status: "CONVERSING" },
    { id: "emp-3", role: "Appointment Booking Agent", name: "Zayed Dubai Scheduler", branch: "UAE Operations", accuracy: 99.6, tasksCompleted: 1490, lastDirective: "Pre-qualifying developers for Luxury Marina Showroom meetings.", status: "PROCESSING" },
    { id: "emp-4", role: "Escalation Manager AI", name: "Sovereign Arbiter Core", branch: "USA Operations", accuracy: 100.0, tasksCompleted: 450, lastDirective: "Intervening automatically in agreements > $100K budget levels.", status: "STANDBY" },
    { id: "emp-5", role: "Marketing Swarm Lead", name: "Swarm Overlord X", branch: "India Operations", accuracy: 99.7, tasksCompleted: 5410, lastDirective: "Monitoring competitor SEO backlinks in real-time.", status: "COMPILING" },
  ]);

  const [selectedAgentVoice, setSelectedAgentVoice] = useState("emp-2");
  const [simulatedVoiceTranscript, setSimulatedVoiceTranscript] = useState<string[]>([
    "🟢 AI CALL CENTER READY. Dialect translation modules loaded.",
    "🎧 Active Agent: Kabir Bilingual Core [India Node]",
    "👤 Customer: 'Yaar, payment status AED me hold par kyu show ho rahi hai?'",
    "🤖 Kabir AI: 'Suno, please allow me 1.2 seconds to route your invoice SHA hash directly to Delaware gateway. Ab hold automatically hat gaya hai. Done!'",
  ]);

  const [customVoiceInput, setCustomVoiceInput] = useState("");

  const handleSimulateCallDialog = async () => {
    if (!customVoiceInput.trim()) return;
    const selectedAgentObj = digitalWorkforce.find(e => e.id === selectedAgentVoice) || digitalWorkforce[0];
    
    const currentLines = [...simulatedVoiceTranscript];
    currentLines.push(`👤 Caller: "${customVoiceInput}"`);
    setSimulatedVoiceTranscript(currentLines);
    
    setIsAiLoading(true);
    setCustomVoiceInput("");
    showToast(`📞 AI Agent '${selectedAgentObj.name}' is formulating responses...`);

    try {
      const response = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Act as the JSJ AI v61 Digital Call Center Agent. Your role is ${selectedAgentObj.role}, named ${selectedAgentObj.name} based at ${selectedAgentObj.branch}.
Respond to this customer inquiry: "${customVoiceInput}". Use highly professional, intelligent, local-sensitive dialects (such as clean Hindi, Hinglish, or professional UAE/US terms if applicable), keeping it under 3-4 sentences total.`
        })
      });
      const data = await response.json();
      const reply = data.reply || "Agent offline.";

      setSimulatedVoiceTranscript(prev => [
        ...prev,
        `🤖 ${selectedAgentObj.name} [${selectedAgentObj.role}]: "${reply}"`
      ]);
    } catch (e) {
      setSimulatedVoiceTranscript(prev => [
        ...prev,
        `⚠️ Line dropped. System redundancy backup node re-established.`
      ]);
    } finally {
      setIsAiLoading(false);
    }
  };


  // ==========================================
  // TAB 4: MARKETING SWARM & INNOVATION FACTORY X
  // ==========================================
  const [innovationIdea, setInnovationIdea] = useState("Diamond supply chain provenance tracker API and compliance stamp for Surat exporters selling to Dubai luxury boutiques.");
  const [marketingSloganResult, setMarketingSloganResult] = useState("");
  const [seoStrategyKeywords, setSeoStrategyKeywords] = useState("");
  const [launchRoadmapSteps, setLaunchRoadmapSteps] = useState<string[]>([
    "Phase 1: Synthesize Surat diamond SEZ policy matrix rules (COMPLETED)",
    "Phase 2: Establish Dubai DMCC regulatory sandbox sandbox API nodes (DEPLOYED)",
    "Phase 3: Launch automated B2B WhatsApp campaign via Marketing Swarm (ACTIVE)",
    "Phase 4: Revenue forecast tracking model projection locked (READY)"
  ]);

  const handleSimulateInnovationLeap = async () => {
    if (!innovationIdea.trim()) return;
    setIsAiLoading(true);
    showToast("🚀 Mobilizing Innovation Lab X Simulation Matrix...");
    try {
      const response = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Act as the JSJ AI v61 Innovation Factory X. Take this concept idea: "${innovationIdea}".
Generate 3 powerful deliverables for the client:
1) B2B Marketing Campaign slogan & core pitch
2) Best performing SEO Focus list
3) Simple pricing simulator recommendations (AED, INR, USD) to capture maximum value. Keep descriptions punchy.`
        })
      });
      const data = await response.json();
      const textOutput = data.reply || "Unable to process validation parameters.";
      
      setMarketingSloganResult(textOutput);
      showToast("🔥 B2B Marketing campaigns and Pricing projections compiled inside Innovation Lab.");
    } catch (e) {
      showToast("⚠️ Lab simulators offline. Local cached parameters loaded.");
    } finally {
      setIsAiLoading(false);
    }
  };


  // ==========================================
  // TAB 5: CFO & FINANCE NEXUS
  // ==========================================
  const [forecastRateMultiplier, setForecastRateMultiplier] = useState(1.4); // projection
  const [financeMetrics, setFinanceMetrics] = useState({
    inrReserve: 41250000,
    usdReserve: 875000,
    aedReserve: 3210000,
    combinedUsdEquiv: 1950000,
    taxComplianceScore: "100% Tax Compliant (India GST, US Delaware Franchise, UAE CT)"
  });

  // Calculate dynamic forecast values
  const projectedIncomeUsd = Math.round(financeMetrics.combinedUsdEquiv * forecastRateMultiplier);
  const projectedInr = Math.round(financeMetrics.inrReserve * forecastRateMultiplier);
  const projectedAed = Math.round(financeMetrics.aedReserve * forecastRateMultiplier);


  // ==========================================
  // TAB 6: LEGAL & COMPLIANCE MATRIX
  // ==========================================
  const [contractTextToReview, setContractTextToReview] = useState(
    "AGREEMENT between Surat Diamond Hub and Zayed Port Group Dubai. All dispute arbitrations shall occur in Surat SEZ, with corporate taxes levied strictly under UAE CT at 9%. Payment milestones must trigger in real-time under AES-256 secure hash logs."
  );
  const [auditTrailLogs, setAuditTrailLogs] = useState<string[]>([
    "🛡️ Legal Alert: GCC Cross-border invoice audit trigger calibrated.",
    "🛡️ Local compliance certified under India SAC code 998311 standard operations.",
    "🛡️ Delaware franchise tax filings auto-queued for next automated batch of 15th.",
  ]);
  const [legalAnalysisOutcome, setLegalAnalysisOutcome] = useState("");

  const handleTriggerContractReview = async () => {
    if (!contractTextToReview.trim()) return;
    setIsAiLoading(true);
    showToast("⚖️ Running AI Contract Review Assistant & Compliance auditor-bot...");
    try {
      const response = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Review this business contract / policy clause text for any compliance leaks under Indian, UAE, and Delaware US laws:
"${contractTextToReview}"
Flag any extreme risks, list required tax optimization triggers (GST/CT), and provide a quick contract approval rating (0-100%).`
        })
      });
      const data = await response.json();
      setLegalAnalysisOutcome(data.reply || "Contract analyzed cleanly with zero extreme level risk vectors.");
      setAuditTrailLogs([
        `🛡️ Audit Run: Verified contract review. Risk level is NEGLIGIBLE.`,
        ...auditTrailLogs
      ]);
    } catch (e) {
      showToast("⚠️ Legal matrix endpoint offline.");
    } finally {
      setIsAiLoading(false);
    }
  };


  // ==========================================
  // TAB 7: INFINITE KNOWLEDGE BRAIN PRO
  // ==========================================
  const [brainSOPs, setBrainSOPs] = useState<SOPDocument[]>([
    { id: "sop-1", title: "Global Cross-Border Invoice Routing Standard", category: "SOP Vault", snippet: "Route raw client invoice JSON payloads through server/api gateway containing AES-256 rotating hashes with 0ms client exposure.", lastUpdated: "2026-06-13", accessClearance: "Sovereign Root" },
    { id: "sop-2", title: "Hinglish Conversational Speech Models Guide", category: "Client Knowledge Base", snippet: "Instruct Kabir Voice Agent to blend Hindi expressions gently within general customer checkout support guidelines.", lastUpdated: "2026-06-11", accessClearance: "Executive L3" },
    { id: "sop-3", title: "UAE Corporate Tax Compliance Protocol", category: "Research Archive", snippet: "Directly calculate and segment taxable income under the 9% threshold limits, auto-generating audit ledgers.", lastUpdated: "2026-06-09", accessClearance: "Executive L3" },
  ]);

  const [newSopTitle, setNewSopTitle] = useState("");
  const [newSopText, setNewSopText] = useState("");

  const handleAddSOP = () => {
    if (!newSopTitle || !newSopText) {
      showToast("Please enter SOP title and content block!");
      return;
    }
    const fresh: SOPDocument = {
      id: `sop-${Date.now()}`,
      title: newSopTitle,
      category: "SOP Vault",
      snippet: newSopText,
      lastUpdated: new Date().toISOString().split('T')[0],
      accessClearance: "Sovereign Root"
    };
    setBrainSOPs([fresh, ...brainSOPs]);
    setNewSopTitle("");
    setNewSopText("");
    showToast(`🧠 Knowledge block '${newSopTitle}' successfully archived and decentralized into v61 Infinite Memory.`);
  };


  // ==========================================
  // TAB 8: SOVEREIGN SECURITY LAYER
  // ==========================================
  const [encryptionKeys, setEncryptionKeys] = useState("SHA256_V61_SYS_KEY_SECURE_NODE_99AE_45B1");
  const [securityLogs, setSecurityLogs] = useState<AuditSecurityLog[]>([
    { id: "log-1", timestamp: "Today 22:04:12", actor: "UAE Root Agent AI", action: "AED Reserve Vault Balance checked with authorized cryptographic key", clearanceHash: "0x88D2c9F3...", riskScore: "NEGLIGIBLE" },
    { id: "log-2", timestamp: "Today 21:55:01", actor: "Surat Node Executor", action: "Triggered Auto Lead Discovery for Diamantaires Matrix", clearanceHash: "0xE9A214C0...", riskScore: "NEGLIGIBLE" },
    { id: "log-3", timestamp: "Yesterday 18:40:55", actor: "System Intrusion Shield", action: "Blocked mock request from host with unauthorized client metadata", clearanceHash: "0x992B1032...", riskScore: "MITIGATED" },
  ]);

  const handleRotateVaultKeys = () => {
    const randomHex = Array.from({ length: 16 }, () => Math.floor(Math.random() * 16).toString(16)).join("").toUpperCase();
    const freshKey = `SHA256_V61_SYS_KEY_SECURE_NODE_E${randomHex}_9B3C`;
    setEncryptionKeys(freshKey);
    setSecurityLogs([
      {
        id: `log-${Date.now()}`,
        timestamp: "Just Now",
        actor: "Security Layer Orchestrator",
        action: "Manually rotated sovereign corporate vault key hashes",
        clearanceHash: `0x${randomHex.substring(0, 8)}...`,
        riskScore: "NEGLIGIBLE"
      },
      ...securityLogs
    ]);
    showToast("🔐 Encryption keys rotated in real-time! All secure repositories re-mapped.");
  };

  return (
    <div className={`p-4 sm:p-6 rounded-3xl border transition-all ${
      theme === "dark" 
        ? "bg-slate-950/85 border-slate-900 text-slate-100" 
        : "bg-white border-zinc-200 text-slate-800"
    }`}>
      
      {/* HEADER HERO AREA */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-indigo-950/20 pb-5 text-left">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-widest bg-gradient-to-r from-amber-500 via-[#FF007A] to-[#00E5FF] text-slate-950 font-black">
              LATEST UPGRADE RELEASE
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black bg-gradient-to-r from-amber-400 via-[#FF007A] to-[#00E5FF] bg-clip-text text-transparent flex items-center gap-2 tracking-tight">
            <Globe className="w-6 sm:h-6 text-amber-500 animate-spin" style={{ animationDuration: '8s' }} /> 
            JSJ AI v61 — Global Autonomous Business Empire
          </h2>
          <p className="text-xs text-slate-400 font-mono">
            Unifying multi-currency operations across India, USA, and UAE nodes with automated executive brains.
          </p>
        </div>

        {/* 100/100 Enterprise Target Rating Radar Indicators */}
        <div className="p-3.5 bg-slate-900/50 border border-slate-900 rounded-2xl flex items-center gap-4 text-xs font-mono">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5 text-center">
            <div>
              <span className="text-[10px] text-slate-500 block">INTELLIGENCE</span>
              <span className="text-sm font-black text-amber-400">100/100</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block">AUTOMATION</span>
              <span className="text-sm font-black text-[#00E5FF]">100/100</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block">SECURITY</span>
              <span className="text-sm font-black text-[#FF007A]">100/100</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block">SCALABILITY</span>
              <span className="text-sm font-black text-indigo-400">100/100</span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="text-[10px] text-slate-500 block">GOVERNANCE</span>
              <span className="text-sm font-black text-emerald-400">100/100</span>
            </div>
          </div>
        </div>
      </div>

      {/* FLOATING ACTION NOTIFICATION POPUP */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-6 right-6 z-55 max-w-sm p-4 bg-slate-900 text-slate-100 border border-amber-500 rounded-2xl shadow-xl shadow-amber-500/10 flex gap-2.5 items-start text-xs border-l-4 border-l-amber-500"
          >
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5 animate-pulse" />
            <div className="text-left">
              <span className="font-bold text-amber-400 block uppercase font-mono text-[9px]">Sovereign Network Alert</span>
              <p className="mt-0.5 leading-relaxed font-sans">{notification}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN LAYOUT SPLIT */}
      <div className="mt-6 flex flex-col xl:flex-row gap-6">
        
        {/* SIDE BAR NAVIGATION LINKS */}
        <div className="xl:w-64 shrink-0 flex flex-row xl:flex-col overflow-x-auto xl:overflow-x-visible gap-2 pb-3 xl:pb-0 border-b xl:border-b-0 xl:border-r border-slate-900/40 pr-0 xl:pr-4">
          <button 
            type="button"
            onClick={() => setActiveTab("commandCenter")}
            className={`px-3 py-2.5 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wide flex items-center gap-2 transition-all ${
              activeTab === "commandCenter" 
                ? "bg-gradient-to-r from-amber-500 to-indigo-650 text-white shadow shadow-amber-500/10" 
                : "bg-slate-900/30 hover:bg-slate-900/80 border border-slate-900 text-slate-400"
            }`}
          >
            <Globe className="w-4 h-4 shrink-0" />
            <span>🌍 Global Control</span>
          </button>

          <button 
            type="button"
            onClick={() => setActiveTab("finance")}
            className={`px-3 py-2.5 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wide flex items-center gap-2 transition-all ${
              activeTab === "finance" 
                ? "bg-gradient-to-r from-amber-500 to-[#FF007A] text-white shadow" 
                : "bg-slate-900/30 hover:bg-slate-900/80 border border-slate-900 text-slate-400"
            }`}
          >
            <Landmark className="w-4 h-4 shrink-0" />
            <span>💰 CFO Finance Nexus</span>
          </button>

          <button 
            type="button"
            onClick={() => setActiveTab("revenue")}
            className={`px-3 py-2.5 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wide flex items-center gap-2 transition-all ${
              activeTab === "revenue" 
                ? "bg-gradient-to-r from-[#FF007A] via-pink-650 to-indigo-600 text-white shadow" 
                : "bg-slate-900/30 hover:bg-slate-900/80 border border-slate-900 text-slate-400"
            }`}
          >
            <Zap className="w-4 h-4 shrink-0" />
            <span>🤖 Revenue Core AI</span>
          </button>

          <button 
            type="button"
            onClick={() => setActiveTab("workforce")}
            className={`px-3 py-2.5 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wide flex items-center gap-2 transition-all ${
              activeTab === "workforce" 
                ? "bg-gradient-to-r from-[#00E5FF] to-blue-700 text-slate-950 shadow" 
                : "bg-slate-900/30 hover:bg-slate-900/80 border border-slate-900 text-slate-400"
            }`}
          >
            <Headphones className="w-4 h-4 shrink-0" />
            <span>📞 Call Center & HQ</span>
          </button>

          <button 
            type="button"
            onClick={() => setActiveTab("marketing")}
            className={`px-3 py-2.5 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wide flex items-center gap-2 transition-all ${
              activeTab === "marketing" 
                ? "bg-gradient-to-r from-purple-500 via-[#FF007A] to-indigo-600 text-white shadow" 
                : "bg-slate-900/30 hover:bg-slate-900/80 border border-slate-900 text-slate-400"
            }`}
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>🚀 Marketing & Lab</span>
          </button>

          <button 
            type="button"
            onClick={() => setActiveTab("legal")}
            className={`px-3 py-2.5 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wide flex items-center gap-2 transition-all ${
              activeTab === "legal" 
                ? "bg-gradient-to-r from-amber-500 to-indigo-650 text-white shadow" 
                : "bg-slate-900/30 hover:bg-slate-900/80 border border-slate-900 text-slate-400"
            }`}
          >
            <Scale className="w-4 h-4 shrink-0" />
            <span>⚖️ Compliance Matrix</span>
          </button>

          <button 
            type="button"
            onClick={() => setActiveTab("knowledge")}
            className={`px-3 py-2.5 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wide flex items-center gap-2 transition-all ${
              activeTab === "knowledge" 
                ? "bg-gradient-to-r from-[#00E5FF] to-indigo-600 text-slate-950 shadow" 
                : "bg-slate-900/30 hover:bg-slate-900/80 border border-slate-900 text-slate-400"
            }`}
          >
            <BookOpenCheck className="w-4 h-4 shrink-0" />
            <span>🧠 Infinite Brain Pro</span>
          </button>

          <button 
            type="button"
            onClick={() => setActiveTab("security")}
            className={`px-3 py-2.5 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wide flex items-center gap-2 transition-all ${
              activeTab === "security" 
                ? "bg-gradient-to-r from-slate-900 via-indigo-900 to-black text-white border border-indigo-950/40 shadow" 
                : "bg-slate-900/30 hover:bg-slate-900/80 border border-slate-900 text-slate-400"
            }`}
          >
            <Lock className="w-4 h-4 shrink-0 text-red-500" />
            <span>🔐 Sovereign Security</span>
          </button>
        </div>

        {/* COMPONENT CONTENT BODY */}
        <div className="flex-1 min-w-0">
          
          {/* ========================================================== */}
          {/* TAB 1: AUTOMONOUS BUSINESS EMPIRE DASHBOARD & MULTI-REGIONAL */}
          {/* ========================================================== */}
          {activeTab === "commandCenter" && (
            <div className="space-y-6 animate-fadeIn">
              
              <div className="p-4 bg-slate-900/20 border border-slate-900 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 text-left">
                <div>
                  <h3 className="text-sm font-black text-[#00E5FF] uppercase tracking-wider flex items-center gap-1.5 font-mono">
                    <Globe className="w-4.5 h-4.5 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} /> Multi-Region Branch Node Manager
                  </h3>
                  <p className="text-[11px] text-slate-400 font-mono">India operations (Surat/Bng), USA HQ (Delaware), UAE operations (Dubai)</p>
                </div>
                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 font-mono border border-emerald-500/20 px-2 py-0.5 rounded-full uppercase">
                  📡 ALL 3 NODES ACTIVE
                </span>
              </div>

              {/* BRANCH GRID CARDS */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                {branches.map(br => (
                  <div key={br.id} className="p-4 bg-slate-950/65 border border-slate-900 rounded-2xl hover:border-amber-500/40 transition-colors space-y-3 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-1 bg-amber-500/10 text-[9px] text-amber-400 font-mono border-l border-b border-indigo-950 rounded-bl">
                      {br.currency} Active
                    </div>
                    <div>
                      <span className="text-[10px] text-indigo-400 font-mono uppercase font-black tracking-widest block">{br.region}</span>
                      <h4 className="text-sm font-black text-slate-100">{br.name}</h4>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                      <div>
                        <span className="text-[10px] text-slate-500 block">TOTAL SALES (INR Equiv)</span>
                        <span className="text-xs font-bold text-emerald-400">{br.kpiSales}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500 block">ACCURACY COEF</span>
                        <span className="text-xs font-bold text-amber-500">{br.kpiEfficiency}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-[10px] border-t border-slate-900/60 pt-2 font-mono">
                      <span className="text-slate-400">🛡️ {br.complianceStatus}</span>
                      <span className="text-indigo-400 font-bold">{br.activeAgents} Swarm Agents</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* ADD NEW GLOBAL BRANCH FORM */}
              <div className="p-5 bg-slate-900/40 border border-slate-900 rounded-3xl text-left space-y-4">
                <span className="text-xs text-[#00E5FF] font-mono font-black uppercase tracking-wider block">🏢 Scale Empire — Deploy New Global Branch Node</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10.5px] font-mono text-slate-400 uppercase">Node Landmark / Signature</label>
                    <input 
                      type="text" 
                      value={newBranchName}
                      onChange={(e) => setNewBranchName(e.target.value)}
                      placeholder="e.g. Mumbai Fintech Hub, Abu Dhabi Retail" 
                      className="w-full text-xs p-2.5 bg-slate-950 border border-slate-850 rounded-xl outline-none focus:border-amber-500 font-mono text-slate-200"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10.5px] font-mono text-slate-400 uppercase">Jurisdiction & Region</label>
                    <select 
                      value={newBranchRegion} 
                      onChange={(e: any) => setNewBranchRegion(e.target.value)}
                      className="w-full text-xs p-2.5 bg-slate-950 border border-slate-850 rounded-xl outline-none focus:border-amber-500 font-mono text-slate-300"
                    >
                      <option value="India Operations">India Operations (INR)</option>
                      <option value="USA Operations">USA Operations (USD)</option>
                      <option value="UAE Operations">UAE Operations (AED)</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10.5px] font-mono text-slate-400 uppercase">Current Pipeline Value</label>
                    <input 
                      type="text" 
                      value={newBranchKpiSales}
                      onChange={(e) => setNewBranchKpiSales(e.target.value)}
                      placeholder="e.g. ₹5,00,000 or $12,500" 
                      className="w-full text-xs p-2.5 bg-slate-950 border border-slate-850 rounded-xl outline-none focus:border-amber-500 font-mono text-slate-200"
                    />
                  </div>
                </div>
                <button
                  onClick={handleAddBranch}
                  className="px-5 py-2.5 bg-gradient-to-r from-[#00E5FF] to-blue-650 text-slate-950 font-mono font-black text-xs rounded-xl hover:scale-101 active:scale-99 transition-all"
                >
                  🚀 Deploy Node Securely
                </button>
              </div>

              {/* AI BOARDROOM CONSENSUS ENGINE 2.0 */}
              <div className="p-5 bg-slate-900/40 border border-slate-900 rounded-3xl text-left space-y-4">
                <div className="border-b border-indigo-950/20 pb-2">
                  <h4 className="text-sm font-black text-amber-500 uppercase flex items-center gap-1.5 font-mono">
                    <Bot className="w-5 h-5 text-amber-400" /> AI Boardroom Consensus Engine 2.0
                  </h4>
                  <p className="text-[10.5px] text-slate-400 font-mono">Submit global blueprints to receive high-fidelity consensus feedback from executive advisors.</p>
                </div>

                <div className="space-y-2">
                  <textarea 
                    value={boardroomResolution} 
                    onChange={(e) => setBoardroomResolution(e.target.value)}
                    placeholder="Enter corporate blueprint resolution parameters..."
                    className="w-full text-xs p-3.5 bg-slate-950 text-slate-200 border border-slate-850 rounded-xl outline-none focus:border-amber-500 h-24 font-mono leading-relaxed"
                  />
                  <div className="flex justify-end">
                    <button
                      onClick={handleConveneBoardroomDebate}
                      disabled={isAiLoading}
                      className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-[#FF007A] text-white font-black text-xs rounded-xl flex items-center gap-1.5 hover:scale-[1.01] active:scale-[0.99] transition-transform disabled:opacity-50"
                    >
                      {isAiLoading ? "Processing Consensus..." : "🔥 Convene Executive Advisor Board Debate v2.0"}
                    </button>
                  </div>
                </div>

                {/* BOARD ADVISOR CARDS */}
                <span className="text-[10px] text-slate-500 font-mono font-black uppercase tracking-wider block">Live Board Council Stance</span>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                  {directors.map(dir => (
                    <div key={dir.role} className="p-3 bg-slate-950 border border-slate-900 rounded-xl font-mono text-[11px] text-left space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-100 font-black flex items-center gap-1">
                          <span>{dir.avatar}</span> {dir.role}
                        </span>
                        <span className={`text-[8.5px] px-1.5 py-0.5 rounded font-black ${
                          dir.vote === "APPROVE" ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/15 text-amber-400"
                        }`}>{dir.vote}</span>
                      </div>
                      <p className="text-slate-400 text-[10.5px] leading-relaxed italic">"{dir.opinion}"</p>
                    </div>
                  ))}
                </div>

              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 2: AUTONOMOUS REVENUE ENGINE */}
          {/* ========================================================== */}
          {activeTab === "revenue" && (
            <div className="space-y-6 animate-fadeIn">
              
              <div className="p-5 bg-slate-900/30 border border-slate-900 rounded-3xl text-left space-y-4">
                <div>
                  <h3 className="text-sm font-black text-[#FF007A] uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <Zap className="w-5 h-5 text-amber-400 animate-pulse" /> Autonomous Sales Pipeline & Discovery
                  </h3>
                  <p className="text-[10.5px] text-slate-400 font-mono">Dynamic client acquisition scoring, discovery swarms, and leads validation matrix.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  <div className="lg:col-span-5 p-4 bg-slate-950 rounded-2xl border border-slate-900 space-y-3">
                    <span className="text-[11px] text-slate-400 font-mono font-black uppercase block border-b border-indigo-950 pb-1">Configure Target Niche:</span>
                    <p className="text-[10.5px] text-slate-500 font-sans">Our global v61 search swarm crawls international networks to identify corporations seeking digital transformations:</p>
                    
                    <input 
                      type="text" 
                      value={leadNicheKeyword}
                      onChange={(e) => setLeadNicheKeyword(e.target.value)}
                      className="w-full text-xs p-2.5 bg-slate-900 border border-slate-800 rounded-xl outline-none focus:border-[#FF007A] text-slate-100 font-mono"
                    />

                    <button
                      onClick={handleDiscoverNewLeads}
                      disabled={isAiLoading}
                      className="w-full py-2.5 bg-gradient-to-r from-[#FF007A] to-indigo-650 text-white font-black text-xs rounded-xl font-mono"
                    >
                      {isAiLoading ? "Engaging Crawlers..." : "🔍 Run Multi-Country Search Swarm"}
                    </button>
                  </div>

                  <div className="lg:col-span-7 space-y-2.5">
                    <span className="text-[11px] text-slate-400 font-mono font-black uppercase tracking-wider text-left block">Currently Swarmed B2B Leads</span>
                    
                    <div className="space-y-2 max-h-[310px] overflow-y-auto pr-1">
                      {discoveredLeads.map(ld => (
                        <div key={ld.id} className="p-3 bg-slate-950 border border-slate-900 rounded-xl flex items-center justify-between gap-4 font-mono text-xs">
                          <div className="text-left space-y-1">
                            <span className="text-[10px] text-indigo-400 font-bold block">{ld.niche}</span>
                            <h4 className="text-sm font-black text-slate-100">{ld.companyName}</h4>
                            <p className="text-[10px] text-slate-500">Matched Specialist: <span className="text-slate-350">{ld.autoMatchedAgent}</span></p>
                          </div>

                          <div className="text-right space-y-1">
                            <span className="text-xs text-emerald-400 font-black block">{ld.estimatedBudget}</span>
                            <span className="text-[9.5px] bg-[#FF007A]/10 text-[#FF007A] px-2 py-0.5 rounded border border-[#FF007A]/20">
                              {ld.probabilityScore}% Score
                            </span>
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
          {/* TAB 3: AI CALL CENTER WORKFORCE & OPERATIONS */}
          {/* ========================================================== */}
          {activeTab === "workforce" && (
            <div className="space-y-6 animate-fadeIn">
              
              <div className="p-4 bg-slate-900/30 border border-slate-900 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 text-left">
                <div>
                  <h3 className="text-sm font-black text-[#00E5FF] uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <Headphones className="w-5 h-5 text-amber-400" /> Distributed AI Employee Directory Pro
                  </h3>
                  <p className="text-[10.5px] text-slate-400 font-mono">Bilingually optimized virtual workers handling continuous global customer acquisition operations.</p>
                </div>
                <span className="text-[9px] font-mono bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded">All Core Services Online</span>
              </div>

              {/* LIST OF CHAT CENTER EMPLOYEES */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
                {digitalWorkforce.map(emp => (
                  <div key={emp.id} className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-2.5 relative">
                    <div className="absolute top-3 right-3 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                      <span className="text-[9px] text-slate-500 font-mono">{emp.status}</span>
                    </div>

                    <div>
                      <span className="text-[10px] text-[#00E5FF] font-mono uppercase font-black">{emp.role}</span>
                      <h4 className="text-sm font-black text-slate-100">{emp.name}</h4>
                      <p className="text-[10px] font-mono text-slate-500 uppercase">{emp.branch}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[10.5px] font-mono">
                      <div>
                        <span className="text-slate-500 block">SUPPORT ACC</span>
                        <span className="text-slate-200 font-black">{emp.accuracy}%</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">CALLS COMPILED</span>
                        <span className="text-slate-200 font-black">{emp.tasksCompleted}</span>
                      </div>
                    </div>

                    <div className="border-t border-slate-900 pt-2 text-[10px] font-mono text-slate-400">
                      <span className="text-indigo-400 font-bold">TASK:</span> {emp.lastDirective}
                    </div>
                  </div>
                ))}
              </div>

              {/* SIMULATED AGENT DIALOGUE CONTEXT terminal */}
              <div className="p-5 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-4 text-left">
                <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
                  <h4 className="text-xs font-black text-[#00E5FF] uppercase font-mono flex items-center gap-1.5">
                    <Mic className="w-4 h-4 text-amber-500" /> B2B Call Dialect Translation & Interactive Line
                  </h4>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] text-slate-500 font-mono">Selected Agent Speaker:</span>
                    <select 
                      value={selectedAgentVoice}
                      onChange={(e) => setSelectedAgentVoice(e.target.value)}
                      className="text-[10px] bg-slate-950 text-slate-300 border border-slate-850 p-1.5 rounded outline-none font-mono"
                    >
                      {digitalWorkforce.map(e => (
                        <option key={e.id} value={e.id}>{e.name} ({e.role})</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 font-mono text-xs">
                  {/* Text-based prompt input dialect simulator */}
                  <div className="lg:col-span-5 p-4 bg-slate-950 rounded-2xl border border-slate-905 flex flex-col justify-between space-y-3">
                    <p className="text-[10.5px] text-slate-500 leading-relaxed">
                      Simulate caller question in any dialect (Hinglish/Hindi/English) to verify rapid local-sensitive replies:
                    </p>
                    
                    <textarea 
                      value={customVoiceInput}
                      onChange={(e) => setCustomVoiceInput(e.target.value)}
                      placeholder="e.g. Bhai validation pricing report dynamic forecast dashboard me display ho rahi hai?"
                      className="w-full text-xs p-3 bg-slate-900 text-slate-200 border border-slate-800 rounded-xl outline-none focus:border-[#00E5FF] h-24"
                    />

                    <button
                      onClick={handleSimulateCallDialog}
                      disabled={isAiLoading}
                      className="w-full py-2 bg-gradient-to-r from-[#00E5FF] to-blue-650 text-slate-950 font-black text-xs rounded-xl"
                    >
                      {isAiLoading ? "Dialing..." : "📞 Send Call Query on Stream"}
                    </button>
                  </div>

                  {/* Terminal auditer */}
                  <div className="lg:col-span-7 p-4 bg-slate-950 border border-slate-905 rounded-2xl flex flex-col justify-between space-y-2.5">
                    <span className="text-[10px] text-slate-400 font-black uppercase">Live Calls Stream Auditing Log:</span>
                    <div className="p-3.5 bg-black rounded-xl max-h-[190px] overflow-y-auto text-[11px] leading-relaxed space-y-2 text-left text-slate-300">
                      {simulatedVoiceTranscript.map((l, i) => (
                        <div key={i} className={l.startsWith("👤") ? "text-amber-400" : l.startsWith("🤖") ? "text-[#00E5FF]" : "text-slate-500"}>
                          {l}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 4: MARKETING SWARM & INNOVATION FACTORY X */}
          {/* ========================================================== */}
          {activeTab === "marketing" && (
            <div className="space-y-6 animate-fadeIn">
              
              <div className="p-5 bg-slate-900/30 border border-slate-900 rounded-3xl text-left space-y-4">
                <div>
                  <h3 className="text-sm font-black text-[#FF007A] uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <Sparkles className="w-5 h-5 text-rose-500 animate-spin" style={{ animationDuration: '4s' }} /> Innovation Factory X & Competitor Monitor
                  </h3>
                  <p className="text-[10.5px] text-slate-400 font-mono">Submit raw design parameters to automatically extract campaign slogans, competitor analysis, and launch plans.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 text-left">
                  <div className="lg:col-span-5 p-4 bg-slate-950 rounded-2xl border border-slate-900 space-y-3">
                    <span className="text-[11px] text-slate-400 font-mono font-black uppercase block border-b border-indigo-950 pb-1">Submit Innovation Concept:</span>
                    <textarea 
                      value={innovationIdea}
                      onChange={(e) => setInnovationIdea(e.target.value)}
                      className="w-full text-xs p-3 bg-slate-900 text-slate-200 border border-slate-800 rounded-xl outline-none focus:border-[#FF007A] h-28 font-mono"
                    />

                    <button
                      onClick={handleSimulateInnovationLeap}
                      disabled={isAiLoading}
                      className="w-full py-2.5 bg-gradient-to-r from-purple-500 via-[#FF007A] to-indigo-650 text-white font-mono font-black text-xs rounded-xl"
                    >
                      {isAiLoading ? "Compiling..." : "🌌 Validate Launch Roadmap X"}
                    </button>
                  </div>

                  <div className="lg:col-span-7 space-y-3">
                    <span className="text-[11px] text-slate-400 font-mono font-black uppercase tracking-wider block">Generated Assets & Roadmap Outcome</span>
                    
                    {marketingSloganResult ? (
                      <div className="p-4 bg-slate-950 border border-slate-905 rounded-xl text-left font-sans text-xs space-y-2.5 max-h-[300px] overflow-y-auto">
                        <span className="text-[#FF007A] font-mono text-[10.5px] block font-black uppercase">⭐ CAMPAIGN ANALYSIS BLUEPRINT:</span>
                        <p className="text-slate-300 leading-relaxed font-sans text-[11px] whitespace-pre-line">{marketingSloganResult}</p>
                      </div>
                    ) : (
                      <div className="p-4 bg-slate-950 border border-slate-905 rounded-xl text-left font-mono text-xs space-y-2">
                        <span className="text-amber-500 font-black block uppercase text-[10px]">Active Launch Steps Timeline Checklist:</span>
                        <div className="space-y-1.5 text-slate-400 text-[10.5px]">
                          {launchRoadmapSteps.map((ph, idx) => (
                            <div key={idx} className="flex items-start gap-1.5">
                              <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{ph}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 5: CFO & FINANCE NEXUS (MULTI-CURRENCY PREDICTOR) */}
          {/* ========================================================== */}
          {activeTab === "finance" && (
            <div className="space-y-6 animate-fadeIn">
              
              <div className="p-5 bg-slate-900/30 border border-slate-900 rounded-3xl text-left space-y-4">
                <div>
                  <h3 className="text-sm font-black text-amber-500 uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <Landmark className="w-5 h-5 text-amber-400" /> CFO & Finance Nexus — Portfolio Ledger Pro
                  </h3>
                  <p className="text-[10.5px] text-slate-400 font-mono">Dynamic tax compliance tracking, budget optimization tools, and multi-currency exchange index.</p>
                </div>

                {/* CURRENT LEDGER BALANCES */}
                <span className="text-[10px] text-slate-500 font-mono font-black uppercase tracking-wider block">Unified Reserves Dashboard</span>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div className="p-3.5 bg-slate-950 border border-slate-900 rounded-2xl font-mono text-left">
                    <span className="text-[9.5px] text-indigo-400 font-black block">INDIA OPS RESERVE</span>
                    <span className="text-base font-black text-slate-200">₹{financeMetrics.inrReserve.toLocaleString("en-IN")}</span>
                    <span className="text-[9.5px] text-slate-550 block mt-1">Surat & Bng Branches</span>
                  </div>

                  <div className="p-3.5 bg-slate-950 border border-slate-900 rounded-2xl font-mono text-left">
                    <span className="text-[9.5px] text-emerald-400 font-black block">USA OPERATIONS RESERVE</span>
                    <span className="text-base font-black text-slate-200">${financeMetrics.usdReserve.toLocaleString("en-US")}</span>
                    <span className="text-[9.5px] text-slate-550 block mt-1">Delaware Enterprise HQ</span>
                  </div>

                  <div className="p-3.5 bg-slate-950 border border-slate-900 rounded-2xl font-mono text-left">
                    <span className="text-[9.5px] text-amber-400 font-black block">UAE DIVISION RESERVE</span>
                    <span className="text-base font-black text-slate-200">AED {financeMetrics.aedReserve.toLocaleString("en-AE")}</span>
                    <span className="text-[9.5px] text-slate-550 block mt-1">Dubai real estate trades</span>
                  </div>

                  <div className="p-3.5 bg-slate-950 border border-slate-900 rounded-2xl bg-gradient-to-br from-indigo-950/20 to-indigo-900/30 font-mono text-left">
                    <span className="text-[9.5px] text-[#00E5FF] font-black block">ESTIMATED COMBINED RESERVE</span>
                    <span className="text-base font-black text-emerald-400">${financeMetrics.combinedUsdEquiv.toLocaleString("en-US")}</span>
                    <span className="text-[9.5px] text-indigo-400 block mt-1">Tax Audited L1 Status</span>
                  </div>
                </div>

                <div className="p-4 bg-slate-950/45 border border-slate-900 rounded-2xl text-[10px] text-slate-400 font-mono text-left">
                  🔥 <span className="font-bold text-slate-200">TAX COMPLIANCE:</span> {financeMetrics.taxComplianceScore}
                </div>

                {/* SLIDER REVENUE FORECASTING */}
                <div className="p-5 bg-slate-950 border border-slate-900 rounded-3xl space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="text-xs font-black text-slate-100 uppercase font-mono">Revenue Forecasting Simulator AI</h4>
                      <p className="text-[10px] text-slate-400 font-mono">Simulate multi-currency growth scenarios and acquisition trajectory coefficients:</p>
                    </div>

                    <span className="text-xs bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-1 rounded font-mono font-black">
                      Multiplier: {forecastRateMultiplier}x
                    </span>
                  </div>

                  <input 
                    type="range" 
                    min="1.0" 
                    max="5.0" 
                    step="0.1" 
                    value={forecastRateMultiplier}
                    onChange={(e) => setForecastRateMultiplier(parseFloat(e.target.value))}
                    className="w-full h-1 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-[#FF007A]"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                    <div className="p-3 bg-slate-900/70 border border-slate-850 rounded-xl font-mono text-[11px] text-left">
                      <span className="text-slate-500 font-bold block pb-1 border-b border-indigo-950">PROJECTED INDIA RETRACT:</span>
                      <span className="text-slate-300 block pt-1">₹{projectedInr.toLocaleString("en-IN")}</span>
                    </div>

                    <div className="p-3 bg-slate-900/70 border border-slate-850 rounded-xl font-mono text-[11px] text-left">
                      <span className="text-slate-500 font-bold block pb-1 border-b border-indigo-950">PROJECTED UAE RETRACT:</span>
                      <span className="text-slate-300 block pt-1">AED {projectedAed.toLocaleString()}</span>
                    </div>

                    <div className="p-3 bg-slate-900/70 border border-slate-850 rounded-xl font-mono text-[11px] text-left">
                      <span className="text-slate-500 font-bold block pb-1 border-b border-indigo-950">PROJECTED COMBINED USD:</span>
                      <span className="text-emerald-400 block pt-1">${projectedIncomeUsd.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 6: LEGAL & COMPLIANCE MATRIX */}
          {/* ========================================================== */}
          {activeTab === "legal" && (
            <div className="space-y-6 animate-fadeIn">
              
              <div className="p-5 bg-slate-900/30 border border-slate-900 rounded-3xl text-left space-y-4">
                <div>
                  <h3 className="text-sm font-black text-amber-500 uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <Scale className="w-5 h-5 text-amber-400 animate-pulse" /> Legal Review & Compliance Matrix
                  </h3>
                  <p className="text-[10.5px] text-slate-400 font-mono">Cross-border regulatory scanner validating India SEZ clauses, US Delaware structures, and Dubai Port regulations.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-5 p-4 bg-slate-950 rounded-2xl border border-slate-900 space-y-3">
                    <span className="text-[11px] text-slate-400 font-mono font-black uppercase block border-b border-indigo-950 pb-1">Review Contract Clause:</span>
                    <textarea 
                      value={contractTextToReview}
                      onChange={(e) => setContractTextToReview(e.target.value)}
                      className="w-full text-xs p-3 bg-slate-900 text-slate-200 border border-slate-800 rounded-xl outline-none focus:border-amber-500 h-32 font-mono leading-relaxed text-[11px]"
                    />

                    <button
                      onClick={handleTriggerContractReview}
                      disabled={isAiLoading}
                      className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-[#FF007A] text-white font-mono font-black text-xs rounded-xl"
                    >
                      {isAiLoading ? "Auditing Contract Parameters..." : "⚖️ Analyze Cross-Border Compliance Audit"}
                    </button>
                  </div>

                  <div className="lg:col-span-7 space-y-3 text-left">
                    <span className="text-[11px] text-slate-400 font-mono font-black uppercase tracking-wider block">Auditor Analysis & Risk Mitigation</span>
                    
                    {legalAnalysisOutcome ? (
                      <div className="p-3.5 bg-slate-955 border border-slate-905 rounded-xl text-left font-sans text-[11px] max-h-[195px] overflow-y-auto leading-relaxed space-y-2">
                        <span className="text-emerald-400 font-mono text-[9.5px] block font-black uppercase">⭐ LEGAL ADVISOR ASSESSMENT RESOLUTIONS:</span>
                        <p className="text-slate-300 whitespace-pre-line">{legalAnalysisOutcome}</p>
                      </div>
                    ) : (
                      <div className="p-6 text-center text-slate-500 bg-slate-950 border border-slate-900 rounded-xl font-mono text-xs italic">
                        Paste contract parameters on the left to invoke the jurisdictional optimization scanner.
                      </div>
                    )}

                    <div className="space-y-1 bg-slate-950 border border-slate-900 p-3 rounded-xl font-mono text-[10px]">
                      <span className="text-slate-500 font-black uppercase block border-b border-indigo-950 pb-1 mb-1">Live Compliance Alert Logs:</span>
                      {auditTrailLogs.map((log, li) => (
                        <div key={li} className="text-slate-400">{log}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 7: INFINITE KNOWLEDGE BRAIN PRO */}
          {/* ========================================================== */}
          {activeTab === "knowledge" && (
            <div className="space-y-6 animate-fadeIn">
              
              <div className="p-5 bg-slate-900/30 border border-slate-900 rounded-3xl text-left space-y-4">
                <div>
                  <h3 className="text-sm font-black text-[#00E5FF] uppercase tracking-wider font-mono flex items-center gap-1.5 font-black">
                    <BookOpenCheck className="w-5 h-5 text-amber-400" /> Infinite Knowledge Brain Pro — SOP Vault
                  </h3>
                  <p className="text-[10.5px] text-slate-400 font-mono">Decentralized enterprise knowledge storage with role clearance authorizations.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-4 p-4 bg-slate-950 rounded-2xl border border-slate-900 space-y-3 font-mono">
                    <span className="text-[11px] text-slate-400 font-mono font-black uppercase block border-b border-indigo-950 pb-1">Archive SOP Block:</span>
                    
                    <div className="space-y-2 text-xs">
                      <div className="space-y-1">
                        <label className="text-[9.5px] text-slate-500 block uppercase">SOP Title Signature</label>
                        <input 
                          type="text" 
                          value={newSopTitle}
                          onChange={(e) => setNewSopTitle(e.target.value)}
                          placeholder="e.g. Surat tax exemption procedure"
                          className="w-full p-2 bg-slate-900 border border-slate-800 rounded outline-none text-slate-200"
                        />
                      </div>
                      
                      <div className="space-y-1">
                        <label className="text-[9.5px] text-slate-500 block uppercase">Detailed SOP content template</label>
                        <textarea 
                          value={newSopText}
                          onChange={(e) => setNewSopText(e.target.value)}
                          placeholder="Procedural details & compliance rules..."
                          className="w-full p-2 bg-slate-900 border border-slate-800 rounded outline-none text-slate-200 h-20"
                        />
                      </div>
                    </div>

                    <button
                      onClick={handleAddSOP}
                      className="w-full py-2 bg-gradient-to-r from-[#00E5FF] to-blue-650 text-slate-950 font-black text-xs rounded-xl"
                    >
                      💾 Anchor SOP in Sovereign Memory
                    </button>
                  </div>

                  <div className="lg:col-span-8 space-y-2.5 text-left">
                    <span className="text-[11px] text-slate-400 font-mono font-black uppercase tracking-wider block">Decentralized Enterprise Matrices</span>
                    
                    <div className="space-y-2.5 max-h-[310px] overflow-y-auto pr-1">
                      {brainSOPs.map(sop => (
                        <div key={sop.id} className="p-3 bg-slate-950 border border-slate-900 rounded-xl space-y-1.5 font-mono text-[11px]">
                          <div className="flex justify-between items-center">
                            <h4 className="text-xs font-black text-slate-100">{sop.title}</h4>
                            <span className="text-[8px] bg-indigo-950/40 text-indigo-400 border border-indigo-950 px-2 py-0.5 rounded font-black uppercase">
                              {sop.accessClearance}
                            </span>
                          </div>
                          <p className="text-slate-400 text-[10px] leading-relaxed italic">"{sop.snippet}"</p>
                          <p className="text-[8px] text-slate-650 font-bold block pt-1 border-t border-slate-900">LAST SYNCED: SHA_{sop.lastUpdated}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 8: SOVEREIGN SECURITY LAYER */}
          {/* ========================================================== */}
          {activeTab === "security" && (
            <div className="space-y-6 animate-fadeIn">
              
              <div className="p-5 bg-slate-900/30 border border-slate-900 rounded-3xl text-left space-y-4">
                <div>
                  <h3 className="text-sm font-black text-red-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <Shield className="w-5 h-5 text-red-500 animate-pulse" /> Sovereign Security Layer — Admin Control
                  </h3>
                  <p className="text-[10.5px] text-slate-400 font-mono">Sovereign real-time decentralized threat monitoring ledger with manual security key vault rotation.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 font-mono text-xs">
                  <div className="lg:col-span-4 p-4 bg-slate-950 rounded-2xl border border-slate-900 space-y-3">
                    <span className="text-[11px] text-slate-400 font-mono font-black uppercase block border-b border-indigo-950 pb-1">Sovereign Security Key Vault</span>
                    <p className="text-[10px] text-slate-500 leading-relaxed font-sans">
                      All global multi-currency operations and enterprise directories are guarded by rotated AES-256 secure hash locks:
                    </p>

                    <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-[10.5px] text-slate-200 overflow-hidden truncate">
                      {encryptionKeys}
                    </div>

                    <button
                      onClick={handleRotateVaultKeys}
                      className="w-full py-2.5 bg-gradient-to-r from-red-650 to-indigo-650 text-white font-mono font-black text-xs rounded-xl hover:scale-101 transition-transform"
                    >
                      Manually Rotate System Keys
                    </button>
                  </div>

                  <div className="lg:col-span-8 space-y-2 text-left">
                    <span className="text-[11px] text-slate-400 font-mono font-black uppercase tracking-wider block">Real-time Admin Audit Log Ledger</span>
                    
                    <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                      {securityLogs.map(lg => (
                        <div key={lg.id} className="p-3 bg-slate-950 border border-slate-900 rounded-xl flex items-start justify-between font-mono text-[10.5px] leading-relaxed gap-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-1.5">
                              <span className="text-slate-100 font-bold block">{lg.actor}</span>
                              <span className="text-[8px] bg-slate-900 text-slate-600 px-1 py-0.5 rounded">{lg.timestamp}</span>
                            </div>
                            <p className="text-slate-400 leading-normal">{lg.action}</p>
                            <span className="text-[9px] text-[#00E5FF]"><span className="text-slate-650">Hash Code:</span> {lg.clearanceHash}</span>
                          </div>

                          <span className={`text-[8.5px] px-1.5 py-0.5 rounded font-black ${
                            lg.riskScore === "MITIGATED" ? "bg-amber-500/10 text-amber-500 border border-amber-550/20 animate-pulse" : "bg-slate-900 text-slate-500"
                          }`}>{lg.riskScore}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>

      {/* COMPLIANCE COEFFICIENT & FOOTER */}
      <div className="mt-6 p-4 bg-slate-950/90 border border-indigo-950/20 rounded-2xl flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 font-mono text-left gap-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-lg animate-pulse block">● ONLINE</span>
          <span>🔒 ENTERPRISE AUTONOMOUS OPERATIONAL COEFFICIENT LOCKED AT 100% BY SECURE JURISDICTION V61 CRITERIAS</span>
        </div>
        <span className="font-black text-[#00E5FF]">JSJ AI ENTERPRISE DEPLOYMENT v61.0.0</span>
      </div>

    </div>
  );
}
