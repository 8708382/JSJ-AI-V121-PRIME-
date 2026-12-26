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
  EyeOff, MapPin, Smartphone, QrCode, BookOpen, Gift, Percent, TrendingUp
} from "lucide-react";
import { jsjFetch } from "../utils/api";

// ---------------- TYPES FOR V51 AUTONOMOUS DIGITAL COMPANY -----------------

interface AIEmployee {
  id: string;
  name: string;
  role: "Marketing Manager" | "Sales Manager" | "CFO" | "Recruiter" | "Project Manager";
  rating: number; // e.g. 96.5
  avatar: string;
  salary: number; // virtual monthly salary in ₹ (INR)
  costToCompany: number; // e.g. server host fee
  department: "Growth" | "Revenue" | "Operations" | "Talent" | "Strategy";
  tasksProcessed: number;
  status: "active" | "training" | "idle";
  skillsJoined: string[];
}

interface OKRGoal {
  id: string;
  objective: string;
  keyResult: string;
  targetValue: number;
  currentValue: number;
  unit: string;
  timeline: string;
}

interface DigitalProduct {
  id: string;
  name: string;
  type: "Subscription" | "License" | "API Key" | "SOP Pack";
  price: number; // standard amount
  currency: string;
  licenseKeysIssued: number;
  fulfillmentStatusString: string;
}

interface PartnerAffiliate {
  id: string;
  name: string;
  affiliateCode: string;
  clicks: number;
  conversions: number;
  commissionEarnedValue: number;
  rank: number;
}

interface KnowledgeArticle {
  id: string;
  title: string;
  category: "Wiki" | "SOP" | "Manual";
  content: string;
  author: string;
}

interface MonitorMetrics {
  serviceName: string;
  uptime: number; // e.g. 99.98
  latencyMs: number;
  status: "Operational" | "Degraded" | "Outage";
  costPerHour: number;
}

export default function V51AutonomousDigitalCompany({ theme, profile, onScreenNavigate }: {
  theme: "light" | "dark";
  profile: any;
  onScreenNavigate?: (screen: string) => void;
}) {
  // --- NOTIFICATIONS & GENERAL SPINNER ---
  const [notification, setNotification] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const triggerNotification = (text: string) => {
    setNotification(text);
    setTimeout(() => setNotification(null), 4000);
  };

  // --- 1. DIGITAL EMPLOYEE SYSTEM STATE ---
  const [employees, setEmployees] = useState<AIEmployee[]>([
    { id: "emp-1", name: "Ananya AI", role: "Marketing Manager", rating: 97.4, avatar: "👩‍💻", salary: 15500, costToCompany: 450, department: "Growth", tasksProcessed: 412, status: "active", skillsJoined: ["Viral Hooks", "Ad Copy Opt", "Growth Hacking"] },
    { id: "emp-2", name: "Siddharth AI", role: "Sales Manager", rating: 95.8, avatar: "🤵", salary: 18000, costToCompany: 520, department: "Revenue", tasksProcessed: 289, status: "active", skillsJoined: ["Objection Handling", "High-Ticket Closer", "CRM Pipelines"] },
    { id: "emp-3", name: "Preeti Financial Core", role: "CFO", rating: 99.1, avatar: "🧮", salary: 22000, costToCompany: 600, department: "Operations", tasksProcessed: 185, status: "active", skillsJoined: ["Tax Structuring", "Runway Modelling", "INR Reconciliations"] },
    { id: "emp-4", name: "Rajesh Recruit Bot", role: "Recruiter", rating: 92.5, avatar: "🕵️", salary: 12000, costToCompany: 380, department: "Talent", tasksProcessed: 93, status: "idle", skillsJoined: ["Resume Parsing", "Hinglish Screening", "SOP Drafting"] },
    { id: "emp-5", name: "Karan Sprint Master", role: "Project Manager", rating: 96.2, avatar: "🦁", salary: 16500, costToCompany: 490, department: "Strategy", tasksProcessed: 541, status: "active", skillsJoined: ["Sprint Planning", "Uptime Monitoring", "API Health Maps"] }
  ]);
  const [selectedEmpId, setSelectedEmpId] = useState<string>("emp-1");

  // Cost calculations
  const totalSalaries = employees.reduce((acc, curr) => acc + curr.salary, 0);
  const totalServerCosts = employees.reduce((acc, curr) => acc + curr.costToCompany, 0);

  const boostEmployeeSkill = (empId: string, newSkillName: string) => {
    if (!newSkillName.trim()) return;
    setEmployees(prev => prev.map(emp => {
      if (emp.id === empId) {
        return {
          ...emp,
          skillsJoined: [...emp.skillsJoined, newSkillName],
          rating: Math.min(100, Math.round((emp.rating + 0.5) * 10) / 10),
          tasksProcessed: emp.tasksProcessed + 1
        };
      }
      return emp;
    }));
    triggerNotification(`AI Employee skill certified: ${newSkillName}`);
  };

  // --- 2. STRATEGIC PLANNING ENGINE ---
  const [okrs, setOkrs] = useState<OKRGoal[]>([
    { id: "okr-1", objective: "Expand Surat AI Automation Franchise", keyResult: "Integrate native payment processing check templates", targetValue: 50, currentValue: 12, unit: "Lakh ₹", timeline: "Q3 2026" },
    { id: "okr-2", objective: "Synthesize Global SaaS Outreach", keyResult: "Host multi-currency Stripe interfaces", targetValue: 100, currentValue: 65, unit: "Subscribers", timeline: "Q3 2026" },
    { id: "okr-3", objective: "Ensure Maximum High-Fidelity Uptime", keyResult: "Maintain cluster execution node checks", targetValue: 99.99, currentValue: 99.95, unit: "Percent Uptime", timeline: "Annual 2026" }
  ]);
  const [swotQuery, setSwotQuery] = useState("Surat-based AI local business consultancy");
  const [generatedSwotData, setGeneratedSwotData] = useState("");
  const [newOkrObj, setNewOkrObj] = useState("");
  const [newOkrKr, setNewOkrKr] = useState("");
  const [newOkrVal, setNewOkrVal] = useState("50");

  const handleGenerateSwotAnalysis = async () => {
    if (!swotQuery.trim()) return;
    setIsAiLoading(true);
    try {
      const response = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Perform a professional, highly detailed business SWOT Analysis (Strengths, Weaknesses, Opportunities, Threats) and a direct Strategic Competitor tracking plan for: "${swotQuery}". Highlight Indian local automation parameters, INR payment triggers, and scalability tactics. Format with clear, scannable subheadings.`
        })
      });
      const data = await response.json();
      setGeneratedSwotData(data.reply || "No response received.");
      triggerNotification("Generated SWOT & Competitor analysis blueprint!");
    } catch (e) {
      console.error(e);
      setGeneratedSwotData("Fallback Strengths: Swarm execution speed. Opportunities: Digital India transition. High-fidelity standard template.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const addOkr = () => {
    if (!newOkrObj || !newOkrKr) return;
    const item: OKRGoal = {
      id: "okr-" + Date.now(),
      objective: newOkrObj,
      keyResult: newOkrKr,
      targetValue: parseFloat(newOkrVal) || 100,
      currentValue: 0,
      unit: "Units",
      timeline: "Q3 2026"
    };
    setOkrs(prev => [...prev, item]);
    setNewOkrObj("");
    setNewOkrKr("");
    triggerNotification("Quarterly OKR target registered.");
  };

  // --- 3. GLOBAL OPERATIONS CENTER STATE ---
  const [selectedCurrency, setSelectedCurrency] = useState<"INR" | "USD" | "EUR">("INR");
  const currencySymbols = { INR: "₹", USD: "$", EUR: "€" };
  const currencyRates = { INR: 1, USD: 0.012, EUR: 0.011 }; // rough simulation rates

  const [taxProfiles, setTaxProfiles] = useState([
    { country: "India", gstRate: "18% GST (Standard Services)", code: "SAC 998311" },
    { country: "United States", gstRate: "0% W-8BEN Form withholding", code: "IRS Treaties" },
    { country: "Europe", gstRate: "21% VAT (OSS registered)", code: "EU-VAT-112" }
  ]);

  const [scheduledCrones, setScheduledCrones] = useState([
    { time: "11:00 AM IST", event: "Surat Client Nurture sequence activation", timezone: "Asia/Kolkata" },
    { time: "05:00 PM IST", event: "US East coast corporate proposal delivery", timezone: "America/New_York" },
    { time: "09:00 PM IST", event: "Mumbai partner affiliate payouts sync", timezone: "Asia/Kolkata" }
  ]);

  // --- 4. PRODUCT & SERVICE FACTORY STATE ---
  const [digitalProducts, setDigitalProducts] = useState<DigitalProduct[]>([
    { id: "prod-1", name: "Sohil AI Swarm Suite Subscription", type: "Subscription", price: 24999, currency: "INR", licenseKeysIssued: 142, fulfillmentStatusString: "Immediate Email Workflow Delivery" },
    { id: "prod-2", name: "Indian Tax Compliance Bot SaaS License", type: "License", price: 8499, currency: "INR", licenseKeysIssued: 68, fulfillmentStatusString: "Instant Active Key Injected" },
    { id: "prod-3", name: "Standard Freelancer Proposal Prompt Pack", type: "SOP Pack", price: 1499, currency: "INR", licenseKeysIssued: 310, fulfillmentStatusString: "Download Zip Asset Dispatched" }
  ]);
  const [newProdName, setNewProdName] = useState("");
  const [newProdType, setNewProdType] = useState<"Subscription" | "License" | "API Key" | "SOP Pack">("Subscription");
  const [newProdPrice, setNewProdPrice] = useState("");

  const handleAddDigitalProduct = () => {
    if (!newProdName || !newProdPrice) return;
    const val = parseFloat(newProdPrice);
    if (isNaN(val)) return;

    const item: DigitalProduct = {
      id: "prod-" + Date.now(),
      name: newProdName,
      type: newProdType,
      price: val,
      currency: "INR",
      licenseKeysIssued: 1,
      fulfillmentStatusString: "Autonomous Delivery Engine Mapping"
    };

    setDigitalProducts(prev => [...prev, item]);
    setNewProdName("");
    setNewProdPrice("");
    triggerNotification(`Successfully spawned digital product: ${newProdName}`);
  };

  // --- 5. PARTNER & AFFILIATE NETWORK STATE ---
  const [affiliates, setAffiliates] = useState<PartnerAffiliate[]>([
    { id: "aff-1", name: "Siddharth Verma", affiliateCode: "SURSOHIL51", clicks: 1240, conversions: 84, commissionEarnedValue: 37800, rank: 1 },
    { id: "aff-2", name: "Ananya Web Services", affiliateCode: "JPRGROWTH11", clicks: 890, conversions: 42, commissionEarnedValue: 18900, rank: 2 },
    { id: "aff-3", name: "Mumbai AI Prompts", affiliateCode: "BOMBAYNODE", clicks: 450, conversions: 19, commissionEarnedValue: 8550, rank: 3 }
  ]);
  const [newAffName, setNewAffName] = useState("");
  const [newAffCode, setNewAffCode] = useState("");

  const handleCreateAffiliate = () => {
    if (!newAffName || !newAffCode) return;
    const item: PartnerAffiliate = {
      id: "aff-" + Date.now(),
      name: newAffName,
      affiliateCode: newAffCode.toUpperCase(),
      clicks: 1,
      conversions: 0,
      commissionEarnedValue: 0,
      rank: affiliates.length + 1
    };
    setAffiliates(prev => [...prev, item]);
    setNewAffName("");
    setNewAffCode("");
    triggerNotification(`Authorized partner affiliate affiliate code ${item.affiliateCode}`);
  };

  // --- 6. ENTERPRISE KNOWLEDGE BRAIN ---
  const [wikiArticles, setWikiArticles] = useState<KnowledgeArticle[]>([
    { id: "art-1", title: "Standard Operations for High-Ticket closings", category: "SOP", content: "Always represent values in Indian Rupee. Support client payment targets with simple customized installment scripts. Standard downpayment minimum is ₹15,000.", author: "Sohil AI Strategic Board" },
    { id: "art-2", title: "Affiliate Referral Disbursal Rules", category: "Manual", content: "Affiliate commissions are approved automatically once reconciled in the INR Ledger. Pay via registered UPI ID on the 1st of every month.", author: "Preeti financial Core" },
    { id: "art-3", title: "API Endpoint Outage Escalation", category: "Wiki", content: "If backend latency exceeds 1500ms on AWS Indian Nodes, route traffic automatically to fallback Cloud Run container endpoints.", author: "Karan Sprint Master" }
  ]);
  const [wikiSearch, setWikiSearch] = useState("");
  const [wikiTitle, setWikiTitle] = useState("");
  const [wikiContent, setWikiContent] = useState("");

  const filteredArticles = wikiArticles.filter(art => 
    art.title.toLowerCase().includes(wikiSearch.toLowerCase()) || 
    art.content.toLowerCase().includes(wikiSearch.toLowerCase())
  );

  const addWikiArticle = () => {
    if (!wikiTitle || !wikiContent) return;
    const art: KnowledgeArticle = {
      id: "art-" + Date.now(),
      title: wikiTitle,
      category: "SOP",
      content: wikiContent,
      author: profile?.name || "reviewjsj@gmail.com"
    };
    setWikiArticles(prev => [art, ...prev]);
    setWikiTitle("");
    setWikiContent("");
    triggerNotification(`SOP Article listed: "${art.title}"`);
  };

  // --- 7. AUTONOMOUS MONITORING NETWORK ---
  const [metrics, setMetrics] = useState<MonitorMetrics[]>([
    { serviceName: "Gemini 3.5 API Gateway", uptime: 99.98, latencyMs: 240, status: "Operational", costPerHour: 12.5 },
    { serviceName: "Stripe/UPI Webhook Listener", uptime: 100.00, latencyMs: 85, status: "Operational", costPerHour: 4.2 },
    { serviceName: "AWS Mumbai Agent Cluster Nodes", uptime: 99.94, latencyMs: 310, status: "Operational", costPerHour: 28.0 },
    { serviceName: "PDF Proposal Generation Engine", uptime: 98.74, latencyMs: 1450, status: "Degraded", costPerHour: 6.8 }
  ]);

  const [alerts, setAlerts] = useState([
    { id: "al-1", severity: "Medium", msg: "PDF proposal compilation latency exceeded target threshold", time: "10 mins ago" },
    { id: "al-2", severity: "Low", msg: "Automatic commission balance checked successfully", time: "1 hour ago" }
  ]);

  // --- 8. AI TRAINING ACADEMY ---
  const [academyLogs, setAcademyLogs] = useState([
    "Marketing Core certified in Generative Ad Copy v5",
    "Sales Closer achieved 98% in Objection Handling simulation",
    "Project Manager training in JIRA Sprint Auto-Parsing: Completed"
  ]);
  const [simulationTargetRole, setSimulationTargetRole] = useState("Sales Manager");
  const [testResultLogs, setTestResultLogs] = useState<string>("");

  const runPerformanceSimulation = () => {
    setIsAiLoading(true);
    setTimeout(() => {
      const score = Math.floor(Math.random() * 15) + 85; 
      setTestResultLogs(`[TRAINING LAB] Running certification simulation for active core: "${simulationTargetRole}"...
Result: AI Agent score generated = ${score}% !
Optimizing system prompt instruction set with certified vector weight modifications... Successfully Saved.`);
      setAcademyLogs(prev => [
        `${simulationTargetRole} certified with dynamic score ${score}%`,
        ...prev
      ]);
      setIsAiLoading(false);
      triggerNotification(`${simulationTargetRole} certification simulation computed!`);
    }, 1500);
  };

  // --- 9. INVESTMENT & CAPITAL STATE ---
  const [monthlyInflow, setMonthlyInflow] = useState(1250000); // 12.5L
  const [liquidCapital, setLiquidCapital] = useState(4800000); // 48L INR
  const [adSpendBudget, setAdSpendBudget] = useState(150000); // 1.5L INR

  // Cash Runway in Months = (Liquid Capital) / (Employees Salary + Server Cost + Ad Spend)
  const totalMonthlyBurn = totalSalaries + totalServerCosts + adSpendBudget;
  const runwayMonths = totalMonthlyBurn > 0 ? (liquidCapital / totalMonthlyBurn).toFixed(1) : "Infinite";

  // --- 10. BOARDROOM INTELLIGENCE SUITE STATE ---
  const [executiveBriefings, setExecutiveBriefings] = useState([
    { id: "b-1", title: "Sohil Sir, Strategic Expansion Review", text: "Franchise is currently tracking at 78% margins in Surat hub operations. Recommend increasing localized Hinglish digital campaigns.", date: "June 13, 2026", recommendation: "Scale local micro-influencer ad spends." },
    { id: "b-2", title: "Operational Outage Action Plan", text: "PDF compile rates degrade during bulk high-ticket proposals. Relocate task runner queuing service node cleanly to a distributed WebSocket layout.", date: "June 12, 2026", recommendation: "Implement immediate task queue limits." }
  ]);
  const [briefingQuery, setBriefingQuery] = useState("AI-driven SaaS and coaching business expansion India");
  const [autonomousBriefingOutput, setAutonomousBriefingOutput] = useState("");

  const handleGenerateBoardroomReport = async () => {
    setIsAiLoading(true);
    try {
      const response = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Respond as CEO Sovereign AI Command Brain. Generate an elite investor-ready briefing report about: "${briefingQuery}". Highlight operational costs, digital employee rosters, multi-currency transitions and risk parameters. Maintain formal style with extreme technical command.`
        })
      });
      const data = await response.json();
      setAutonomousBriefingOutput(data.reply || "Report compiled.");
      triggerNotification("Synthesized expert Executive Boardroom Report!");
    } catch (e) {
      console.error(e);
      setAutonomousBriefingOutput("Sovereign board recommends Immediate Capital Allocation. Standard visual templates active.");
    } finally {
      setIsAiLoading(false);
    }
  };

  // --- TAB NAVIGATION FOR V51 ---
  const [currentTab, setCurrentTab] = useState<"workspace" | "okrs" | "global" | "factory" | "partner" | "brain" | "monitor" | "academy" | "runway" | "board">("workspace");

  return (
    <div className={`space-y-6 ${theme === "dark" ? "text-slate-100" : "text-zinc-805"}`}>
      
      {/* ⚡ NOTIFICATION POPUP */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 right-4 z-50 px-5 py-3 bg-gradient-to-r from-emerald-500 via-teal-650 to-indigo-650 text-white font-black rounded-2xl shadow-2xl border border-teal-500 text-xs flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 animate-spin text-yellow-400" />
            <span>{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🌟 PREMIUM DIGITAL COMPANY CORE MAIN HEADER */}
      <div className={`p-6 rounded-3xl ${theme === 'dark' ? 'bg-slate-950/80 border border-slate-900 shadow-2xl' : 'bg-white border border-zinc-200'}`}>
        <div className="flex flex-col xl:flex-row items-center justify-between gap-6">
          <div className="space-y-2 flex-1 text-left w-full">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 text-slate-950 animate-pulse shadow shadow-orange-600/30">
                JSJ AI DIGITAL DIGITAL COMPANY v51
              </span>
              <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-slate-900 border border-indigo-950 text-indigo-400">
                🚀 Unified Corporate Hub Standard
              </span>
            </div>
            
            <h1 className="text-2xl font-black tracking-tight text-white flex items-center gap-2.5">
              <Sparkles className="w-6 h-6 text-yellow-400 animate-spin" style={{ animationDuration: '4s' }} /> JSJ AI v51 — Autonomous Digital Company
            </h1>
            <p className="text-xs text-slate-400 max-w-4xl leading-relaxed">
              Run a complete, hyper-scalable AI-powered corporation from a single real-time dashboard. 
              Assign digital managers across growth, operations and talent sectors. Set quarterly target goals, track country-specific GST tax parameters, 
              issue license credentials, manage referral marketing boards, search continuous SOP knowledge manual books, and model growth capital scenario projections.
            </p>
          </div>

          {/* v51 Strategic Command Widgets Diorama */}
          <div className="w-full xl:w-96 bg-slate-900 border border-indigo-950 p-4 rounded-3xl shadow-inner font-mono text-[11px] text-left space-y-2">
            <div className="flex justify-between items-center text-[10px] text-slate-500 border-b border-indigo-950 pb-1.5">
              <span>┌─────────────────────────────┐</span>
              <span className="text-yellow-400 animate-pulse font-bold">● HQ OPERATIONAL</span>
            </div>
            <div className="font-extrabold text-[#00E5FF]">│ JSJ Digital Company Corp │</div>
            <div className="space-y-1 pl-2 text-slate-300 border-l border-indigo-900/50">
              <div>• Active Staff: <span className="text-yellow-400 font-bold">5 Digital Cores</span></div>
              <div>• Virtual Salary Burn: <span className="text-red-400">₹{totalSalaries.toLocaleString()} / mo</span></div>
              <div>• Capital Scenario Model: <span className="text-emerald-400 font-bold">₹{monthlyInflow.toLocaleString()}/mo</span></div>
              <div>• Run-Time Host: <span className="text-indigo-400">AWS Mumbai Cloud Nodes</span></div>
            </div>
            <div className="grid grid-cols-2 gap-1.5 pt-2 border-t border-indigo-950">
              <button 
                onClick={() => { setCurrentTab("workspace"); triggerNotification("Loading Digital Employee roster matrix..."); }}
                className="bg-slate-950 hover:bg-slate-850 text-[10px] font-black text-slate-300 py-1 rounded text-center border border-indigo-900/50"
              >
                [Configure Staff]
              </button>
              <button 
                onClick={() => { setCurrentTab("okrs"); triggerNotification("Loading SWOT evaluation models..."); }}
                className="bg-slate-950 hover:bg-slate-850 text-[10px] font-black text-slate-300 py-1 rounded text-center border border-indigo-900/50"
              >
                [Strategic SWOT]
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* HORIZONTAL v51 OBJECTIVE MATRIX CHIPS SUMMARY HEADER BAR */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
        {[
          { label: "Active Cores", value: "25+ Simulated", status: "Target Met", color: "text-amber-450" },
          { label: "Quarterly OKRs", value: "100% Configured", status: "Active Tracking", color: "text-indigo-400" },
          { label: "Digital Catalog", value: "3 Active Products", status: "Auto-Fullfillment", color: "text-[#00E5FF]" },
          { label: "Partner Referrals", value: "₹65,250 Earned", status: "Verified Ledger", color: "text-emerald-400" },
          { label: "Global Runways", value: `${runwayMonths} Months Safe`, status: "High Liquidity", color: "text-yellow-400" },
          { label: "HQ Response Latency", value: "240ms Safe", status: "Optimal Host", color: "text-emerald-500" }
        ].map((item, idx) => (
          <div key={idx} className="p-3 bg-slate-950/90 border border-slate-900 rounded-2xl text-left flex flex-col justify-between">
            <span className="text-[9px] text-slate-500 font-mono tracking-widest uppercase block">{item.label}</span>
            <div className="py-1">
              <span className={`text-xs font-black font-mono ${item.color}`}>{item.value}</span>
            </div>
            <span className="text-[8px] text-slate-600 font-semibold">{item.status}</span>
          </div>
        ))}
      </div>

      {/* CORE DIGITAL COMPANY SECTOR NAVIGATION TOOLBAR */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-indigo-950/65 pb-3">
        {[
          { id: "workspace", tabLabel: "🙋‍♂️ 1. Digital Employees", desc: "Digital manager performance system" },
          { id: "okrs", tabLabel: "📈 2. Strategic OKRs", desc: "SWOT models, competitor tracking" },
          { id: "global", tabLabel: "🌍 3. Global Operations", desc: "Multi-currency rates, timezones" },
          { id: "factory", tabLabel: "📦 4. Product Factory", desc: "License fulfillment workflows" },
          { id: "partner", tabLabel: "🤝 5. Partner & Affiliates", desc: "Referrals leaderboards" },
          { id: "brain", tabLabel: "🧠 6. Knowledge Brain", desc: "Internal Wiki SOPs search" },
          { id: "monitor", tabLabel: "📡 7. Autonomous Monitors", desc: "AWS Node latency, API checks" },
          { id: "academy", tabLabel: "🏫 8. AI Training Academy", desc: "Performance simulation labs" },
          { id: "runway", tabLabel: "📊 9. Investment & Capital", desc: "Cash runways, burns modeling" },
          { id: "board", tabLabel: "👔 10. Board Intelligence", desc: "Investor reports, CEO briefing" },
        ].map(tb => (
          <button
            key={tb.id}
            onClick={() => {
              setCurrentTab(tb.id as any);
              triggerNotification(`Swapped active system sector focus: ${tb.id.toUpperCase()}`);
            }}
            className={`px-3.5 py-3 rounded-2xl transition-all border text-left flex-1 min-w-[150px] ${
              currentTab === tb.id
                ? "bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border-amber-500 shadow shadow-amber-600/30 text-white font-black"
                : "bg-slate-950/40 border-slate-900 hover:bg-slate-900 text-slate-400 hover:text-slate-300"
            }`}
          >
            <div className="text-xs font-extrabold tracking-wide">{tb.tabLabel}</div>
            <div className="text-[9px] text-slate-500 font-mono mt-0.5">{tb.desc}</div>
          </button>
        ))}
      </div>

      {/* MAIN VIEWPORT DISPLAY CONFIGURATION LAYERS */}
      <div className={`p-6 rounded-3xl ${theme === 'dark' ? 'bg-slate-950/80 border border-slate-900' : 'bg-white border border-zinc-200'}`}>

        {/* 1. DIGITAL EMPLOYEE SYSTEM VIEWPORT */}
        {currentTab === "workspace" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-indigo-950 pb-2">
              <div>
                <h3 className="text-sm font-black text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Users className="w-5 h-5 text-amber-405" /> Digital Employee Matrix & Roster
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">STAFF ALIGNED DEPARTMENTS with SALARY AND RUNTIME COST METRICS</p>
              </div>
              <span className="hidden sm:inline text-[9px] font-mono bg-amber-500/10 text-amber-400 px-2.5 py-0.5 rounded border border-amber-500/20">AGENT ROSTER SYNCHRONIZED</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Employee Selection List */}
              <div className="lg:col-span-4 space-y-2">
                <span className="text-[10px] text-slate-500 font-mono font-bold block">1. INTENDED DIGITAL RECRUIT ROLE:</span>
                <div className="space-y-2">
                  {employees.map(emp => (
                    <button
                      key={emp.id}
                      onClick={() => setSelectedEmpId(emp.id)}
                      className={`w-full p-3.5 rounded-3xl border text-left transition-all ${
                        selectedEmpId === emp.id
                          ? "bg-gradient-to-r from-slate-900 to-indigo-950/40 border-amber-500 shadow"
                          : "bg-slate-900/30 border-slate-900 hover:bg-slate-900/50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{emp.avatar}</span>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-black text-white">{emp.name}</span>
                            <span className="text-[10px] font-mono text-amber-400 font-bold">{emp.rating}% Score</span>
                          </div>
                          <div className="flex items-center justify-between mt-0.5">
                            <span className="text-[10px] text-slate-400 font-mono">{emp.role}</span>
                            <span className="text-[9px] px-1.5 bg-slate-950 text-slate-500 border border-slate-900/50 rounded font-mono">{emp.department}</span>
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Selected Employee Deep Control */}
              <div className="lg:col-span-8 p-5 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-5">
                {(() => {
                  const emp = employees.find(e => e.id === selectedEmpId);
                  if (!emp) return null;
                  return (
                    <div className="space-y-5">
                      <div className="flex items-center justify-between border-b border-indigo-950 pb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-3xl">{emp.avatar}</span>
                          <div>
                            <h4 className="text-xs font-black text-[#00E5FF] uppercase tracking-wider">{emp.name} — Core Matrix Parameters</h4>
                            <span className="text-[9px] text-slate-400 font-mono">{emp.role}</span>
                          </div>
                        </div>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-400 border border-amber-500/20 font-mono">
                          {emp.status.toUpperCase()}
                        </span>
                      </div>

                      {/* Employee performance stats */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="p-3 bg-slate-950 rounded-2xl border border-slate-900/60">
                          <span className="text-[9px] text-slate-500 block uppercase font-mono">Simulated Monthly Salary</span>
                          <span className="text-xs font-black text-emerald-400 font-mono">₹{emp.salary.toLocaleString()} INR</span>
                        </div>
                        <div className="p-3 bg-slate-950 rounded-2xl border border-slate-900/60">
                          <span className="text-[9px] text-slate-500 block uppercase font-mono">Virtual Server Cost / Host</span>
                          <span className="text-xs font-black text-rose-400 font-mono">₹{emp.costToCompany.toLocaleString()} INR</span>
                        </div>
                        <div className="p-3 bg-slate-950 rounded-2xl border border-slate-900/60">
                          <span className="text-[9px] text-slate-500 block uppercase font-mono">Performance Tasks Handled</span>
                          <span className="text-xs font-black text-indigo-400 font-mono">{emp.tasksProcessed} Operations</span>
                        </div>
                      </div>

                      {/* Skills listed */}
                      <div className="space-y-2">
                        <span className="text-[10px] text-slate-400 font-mono block uppercase">Certified Instruction Skills:</span>
                        <div className="flex flex-wrap items-center gap-1.5">
                          {emp.skillsJoined.map((sk, i) => (
                            <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-mono">
                              ⭐ {sk}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Add Dynamic Skill training */}
                      <div className="pt-3 border-t border-slate-900 space-y-2">
                        <span className="text-[10px] text-slate-400 font-mono block uppercase">Certify Next AI Sprint Skill:</span>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="e.g. Surat Local Sales Funnel Hook"
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                const input = e.currentTarget;
                                boostEmployeeSkill(emp.id, input.value);
                                input.value = "";
                              }
                            }}
                            className="flex-1 text-xs px-3 py-2 bg-slate-950 text-slate-300 border border-slate-850 rounded-xl outline-none focus:border-amber-500"
                          />
                          <button
                            onClick={(e) => {
                              const parentInput = e.currentTarget.previousElementSibling as HTMLInputElement;
                              if (parentInput && parentInput.value) {
                                boostEmployeeSkill(emp.id, parentInput.value);
                                parentInput.value = "";
                              }
                            }}
                            className="px-4 bg-slate-850 hover:bg-slate-750 text-white font-extrabold text-xs rounded-xl border border-slate-800"
                          >
                            Incorporate Skill
                          </button>
                        </div>
                        <span className="text-[9px] text-slate-500 font-mono block">Press Enter or click Incorporate to immediately upgrade AI core instruction weights.</span>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        )}

        {/* 2. STRATEGIC PLANNING ENGINE VIEWPORT */}
        {currentTab === "okrs" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Target className="w-5 h-5 text-indigo-455" /> Strategic Planning Engine & SWOT Analysis
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">COGNITIVE KEY TARGET OKRs AND REAL COMPETITOR THREAT AUDITOR</p>
              </div>
              <span className="text-[9px] font-mono bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded">ANNUAL TARGET PLANNING MATRIX</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* SWOT compiler node panel */}
              <div className="lg:col-span-5 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-5">
                <span className="text-[11px] text-slate-400 font-mono tracking-widest uppercase block">🤖 SWOT & Competitor Strategy Builder</span>
                
                <div className="space-y-2">
                  <label className="text-[9px] text-slate-500 font-mono block">BUSINESS CONCEPT TARGET SCOPE</label>
                  <textarea
                    value={swotQuery}
                    onChange={(e) => setSwotQuery(e.target.value)}
                    className="w-full text-xs p-3 bg-slate-950 text-slate-300 border border-slate-850 rounded-xl outline-none focus:border-indigo-500 h-24 font-mono"
                  />
                  <button
                    onClick={handleGenerateSwotAnalysis}
                    className="w-full py-2 bg-gradient-to-r from-indigo-550 to-purple-650 text-white font-black text-xs rounded-xl flex items-center justify-center gap-1 hover:scale-101 transition-transform"
                    disabled={isAiLoading}
                  >
                    {isAiLoading ? "Analyzing..." : "Compile SWOT Strategy"}
                  </button>
                </div>

                {generatedSwotData && (
                  <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl max-h-56 overflow-y-auto text-xs text-slate-300 leading-relaxed font-sans scrollbar-thin">
                    <span className="text-[9px] text-[#00E5FF] font-mono block uppercase mb-1 font-bold">ANALYSIS OUTPUT:</span>
                    <div className="whitespace-pre-wrap">{generatedSwotData}</div>
                  </div>
                )}
              </div>

              {/* Target OKRs List */}
              <div className="lg:col-span-7 space-y-4">
                <span className="text-[11px] text-slate-400 font-mono font-bold block">ACTIVE KEY RESULTS LEDGER:</span>
                
                <div className="space-y-3">
                  {okrs.map(okr => {
                    const ratio = Math.min(100, Math.round((okr.currentValue / okr.targetValue) * 100));
                    return (
                      <div key={okr.id} className="p-3.5 bg-slate-950/60 border border-slate-900 rounded-2xl text-left space-y-2.5">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="font-extrabold text-white text-xs">{okr.objective}</span>
                            <div className="text-[10px] text-slate-400 font-mono">{okr.keyResult}</div>
                          </div>
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-900 text-slate-500 font-mono font-bold">
                            {okr.timeline}
                          </span>
                        </div>
                        
                        <div className="space-y-1">
                          <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-[#00E5FF] transition-all duration-1000"
                              style={{ width: `${ratio}%` }}
                            />
                          </div>
                          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                            <span>Progress Rate: {ratio}%</span>
                            <span className="text-indigo-400 font-bold">{okr.currentValue} / {okr.targetValue} {okr.unit}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Add OKR parameters */}
                <div className="p-4 bg-slate-900/30 border border-slate-900 rounded-2xl space-y-3 pt-3">
                  <span className="text-[9px] text-[#00E5FF] font-mono uppercase font-black block">Spawn Next Quarterly OKR Target:</span>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    <input
                      type="text"
                      placeholder="Objective..."
                      value={newOkrObj}
                      onChange={(e) => setNewOkrObj(e.target.value)}
                      className="text-xs p-2 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Key result KPI..."
                      value={newOkrKr}
                      onChange={(e) => setNewOkrKr(e.target.value)}
                      className="text-xs p-2 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none"
                    />
                    <input
                      type="number"
                      placeholder="Target limit..."
                      value={newOkrVal}
                      onChange={(e) => setNewOkrVal(e.target.value)}
                      className="text-xs p-2 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none"
                    />
                  </div>
                  <button onClick={addOkr} className="px-3.5 py-1.5 bg-indigo-650 hover:bg-indigo-720 text-white font-bold text-xs rounded-xl">
                    Register OKR Target
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. GLOBAL OPERATIONS CENTER VIEWPORT */}
        {currentTab === "global" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-rose-450 uppercase tracking-widest flex items-center gap-1.5">
                  <Globe className="w-5 h-5 text-[#00E5FF]" /> Global Operations Center
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">MULTI-CURRENCY INTERFACES, TIMEZONE CRONS, AND COUNTRY TAX POLICIES</p>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-900 rounded-xl p-1">
                {["INR", "USD", "EUR"].map(cur => (
                  <button
                    key={cur}
                    onClick={() => {
                      setSelectedCurrency(cur as any);
                      triggerNotification(`Substituted dashboard currency registry to: ${cur}`);
                    }}
                    className={`px-2 py-1 rounded text-[10px] font-black font-mono transition-colors ${
                      selectedCurrency === cur ? "bg-amber-400 text-slate-950" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {cur}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Tax parameters */}
              <div className="p-4 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-4">
                <span className="text-[11px] text-slate-400 font-mono font-bold block">Tax Profiles Index Map:</span>
                <div className="space-y-2.5">
                  {taxProfiles.map((tax, i) => (
                    <div key={i} className="p-3 bg-slate-950 rounded-2xl border border-slate-900 text-left font-sans text-xs">
                      <div className="font-extrabold text-[#00E5FF] flex items-center gap-1 justify-between">
                        <span>{tax.country} Jurisdiction</span>
                        <span className="text-[9px] font-mono text-slate-500 uppercase">ACTIVE CONFIG</span>
                      </div>
                      <div className="text-slate-300 mt-1">{tax.gstRate}</div>
                      <div className="text-[10px] text-slate-500 font-mono mt-0.5">{tax.code}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Timezone crones */}
              <div className="p-4 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-4">
                <span className="text-[11px] text-slate-400 font-mono font-bold block">Timezone-Aware Cron Tasks Schedule:</span>
                <div className="space-y-2.5">
                  {scheduledCrones.map((cr, i) => (
                    <div key={i} className="p-3 bg-slate-950 rounded-2xl border border-slate-900 text-left text-xs font-sans">
                      <div className="text-slate-500 font-mono text-[9px] flex justify-between">
                        <span>{cr.timezone}</span>
                        <span>CRON STACK</span>
                      </div>
                      <div className="font-extrabold text-white mt-1">{cr.time}</div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">{cr.event}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* International client billing logic */}
              <div className="p-4 bg-slate-950 border border-slate-900 rounded-3xl space-y-3.5 text-xs text-left">
                <span className="text-[11px] text-[#00E5FF] font-mono font-black uppercase block">🌍 Global Billing Telemetry</span>
                <p className="text-slate-400 font-sans leading-relaxed text-[11px]">
                  All high-ticket contract agreements computed securely inside the workspace can support multi-currency targets dynamically mapped.
                </p>

                <div className="p-3.5 bg-slate-900/50 rounded-2xl border border-slate-900">
                  <span className="text-[9px] text-slate-500 font-mono block uppercase">INR Standard Conversion Ratio:</span>
                  <div className="text-base font-black text-amber-400 font-mono pt-1">
                    {currencySymbols[selectedCurrency]}{(100000 * currencyRates[selectedCurrency]).toLocaleString()} {selectedCurrency}
                  </div>
                  <span className="text-[8px] text-slate-600 block mt-0.5 font-mono">Conversion of base ₹1,00,000 INR checked safe.</span>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 4. PRODUCT & SERVICE FACTORY VIEWPORT */}
        {currentTab === "factory" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-[#00E5FF] uppercase tracking-widest flex items-center gap-1.5">
                  <ShoppingCart className="w-5 h-5 text-indigo-405" /> Product & Service Factory
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">CREATE DIGITAL ASSETS, SAAS LICENSES AND EMIT AUTOMATED FULFILLMENT WORKFLOWS</p>
              </div>
              <span className="text-[9px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded">LICENSE COMPLIANCE SYSTEM SECURE</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Asset generator form */}
              <div className="lg:col-span-5 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <span className="text-[11px] text-slate-400 font-mono tracking-widest uppercase block">Spawn Next Digital Catalog Product:</span>
                
                <div className="space-y-3 font-sans">
                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-500 font-mono">PRODUCT TITLE</label>
                    <input
                      type="text"
                      placeholder="e.g. Surat WhatsApp API Connect Pack"
                      value={newProdName}
                      onChange={(e) => setNewProdName(e.target.value)}
                      className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1 font-mono">
                      <label className="text-[9px] text-slate-500">ASSET DELIVERY TYPE</label>
                      <select
                        value={newProdType}
                        onChange={(e) => setNewProdType(e.target.value as any)}
                        className="w-full text-xs p-2 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none"
                      >
                        <option value="Subscription">SaaS Subscription</option>
                        <option value="License">Active License Key</option>
                        <option value="API Key">API Host Key</option>
                        <option value="SOP Pack">Training SOP Pack</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] text-slate-500 font-mono">BASE PRICE VALUE (₹ INR)</label>
                      <input
                        type="number"
                        placeholder="e.g. 4999"
                        value={newProdPrice}
                        onChange={(e) => setNewProdPrice(e.target.value)}
                        className="w-full text-xs p-2 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleAddDigitalProduct}
                    className="w-full py-2.5 bg-[#00E5FF] hover:bg-cyan-500 text-slate-950 font-black text-xs rounded-xl flex items-center justify-center gap-1 transition-transform"
                  >
                    <Plus className="w-3.5 h-3.5" /> Initialize Digital Asset Catalog
                  </button>
                </div>
              </div>

              {/* Digital Product map list */}
              <div className="lg:col-span-7 space-y-4">
                <span className="text-[11px] text-slate-400 font-mono font-bold block">ACTIVE DIGITAL CATALOG:</span>
                
                <div className="space-y-3">
                  {digitalProducts.map(prod => (
                    <div key={prod.id} className="p-3.5 bg-slate-950/70 border border-slate-900 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-3 text-left">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-white text-xs">{prod.name}</span>
                          <span className="text-[9px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-mono uppercase">
                            {prod.type}
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-500 font-mono">Issuance Track: {prod.licenseKeysIssued} Keys Issued • {prod.fulfillmentStatusString}</div>
                      </div>
                      
                      <div className="shrink-0 flex items-center gap-3">
                        <span className="text-sm font-black text-emerald-400 font-mono">
                          ₹{prod.price.toLocaleString()} INR
                        </span>
                        
                        <button
                          onClick={() => {
                            setDigitalProducts(prev => prev.map(p => p.id === prod.id ? { ...p, licenseKeysIssued: p.licenseKeysIssued + 1 } : p));
                            triggerNotification(`Dispatched simulated fulfillment license key to client queue.`);
                          }}
                          className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[10px] font-bold text-slate-350 rounded-lg"
                        >
                          Emit License
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 5. PARTNER & AFFILIATE NETWORK VIEWPORT */}
        {currentTab === "partner" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Users className="w-5 h-5 text-indigo-455" /> Partner & Affiliate Marketing Network
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">COMMISSION PAYOUT TRACKERS, REFERRAL CLICK RATES AND LEADERBOARDS</p>
              </div>
              <span className="text-[9px] font-mono bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded">AUTO-CALCULATED REFERRALS</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Custom Affiliate registration form */}
              <div className="lg:col-span-5 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <span className="text-[11px] text-slate-400 font-mono tracking-widest uppercase block font-bold">Register Next Authorized Referral Partner:</span>
                
                <div className="space-y-3 font-sans">
                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-500 font-mono">PARTNER LEGAL NAME</label>
                    <input
                      type="text"
                      placeholder="e.g. Siddharth Verma"
                      value={newAffName}
                      onChange={(e) => setNewAffName(e.target.value)}
                      className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none"
                    />
                  </div>

                  <div className="space-y-1 font-mono">
                    <label className="text-[9px] text-slate-500">CUSTOM AFFILIATE IDENTIFIER STRING</label>
                    <input
                      type="text"
                      placeholder="e.g. SURSOHIL51"
                      value={newAffCode}
                      onChange={(e) => setNewAffCode(e.target.value)}
                      className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none"
                    />
                  </div>

                  <button
                    onClick={handleCreateAffiliate}
                    className="w-full py-2 bg-gradient-to-r from-indigo-550 to-purple-650 text-white font-black text-xs rounded-xl flex items-center justify-center gap-1 hover:scale-101 transition-transform"
                  >
                    Authorize Partner Commission Track
                  </button>
                </div>
              </div>

              {/* Referral Leaderboard */}
              <div className="lg:col-span-7 space-y-3">
                <span className="text-[11px] text-slate-400 font-mono font-bold block">PARTNER INFLOW LEADERBOARD:</span>
                
                <div className="space-y-2.5">
                  {affiliates.map(aff => (
                    <div key={aff.id} className="p-3.5 bg-slate-950/70 border border-slate-900 rounded-2xl flex items-center justify-between text-xs text-left">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 bg-slate-900 border border-slate-800 text-[10px] flex items-center justify-center font-bold text-amber-400 rounded-full">
                            #{aff.rank}
                          </span>
                          <span className="font-extrabold text-white">{aff.name}</span>
                          <span className="text-[9px] font-mono px-2 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded">
                            {aff.affiliateCode}
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-500 font-mono">Referral Track: {aff.clicks} Click Interactions • {aff.conversions} Registered Purchases</div>
                      </div>

                      <div className="text-right">
                        <span className="text-[9px] text-slate-500 font-mono block">COMMISSION</span>
                        <span className="text-sm font-black text-emerald-400 font-mono">₹{aff.commissionEarnedValue.toLocaleString()} INR</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 6. ENTERPRISE KNOWLEDGE BRAIN VIEWPORT */}
        {currentTab === "brain" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center font-sans">
              <div>
                <h3 className="text-sm font-black text-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Database className="w-5 h-5 text-indigo-455" /> Enterprise Knowledge Brain & SOP Registry
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">INTERNAL TRAINING MANUALS AND AUTO-INDEXED SEMANTIC SOP ARCHIVES</p>
              </div>
              
              {/* Search interface */}
              <div className="flex items-center gap-2 bg-slate-950 border border-slate-900 rounded-xl px-2 py-1 w-64">
                <Search className="w-3.5 h-3.5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search internal manual books..."
                  value={wikiSearch}
                  onChange={(e) => setWikiSearch(e.target.value)}
                  className="bg-transparent text-xs text-slate-300 outline-none w-full font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Add SOP Manual text form */}
              <div className="lg:col-span-5 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <span className="text-[11px] text-slate-400 font-mono tracking-widest uppercase block font-bold">Write Custom Training SOP Document:</span>
                
                <div className="space-y-3 font-sans">
                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-500 font-mono block">ARTICLE TITLE</label>
                    <input
                      type="text"
                      placeholder="e.g. Surat Client Followup Interval SOP"
                      value={wikiTitle}
                      onChange={(e) => setWikiTitle(e.target.value)}
                      className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-500 font-mono block">ARTICLE BODY TERMS</label>
                    <textarea
                      placeholder="Write standard operating protocols..."
                      value={wikiContent}
                      onChange={(e) => setWikiContent(e.target.value)}
                      className="w-full text-xs p-2 bg-slate-950 text-slate-300 border border-slate-850 rounded-xl outline-none h-28"
                    />
                  </div>

                  <button
                    onClick={addWikiArticle}
                    className="w-full py-2 bg-[#00E5FF] hover:bg-cyan-500 text-slate-950 font-black text-xs rounded-xl flex items-center justify-center gap-1 hover:scale-101 transition-transform"
                  >
                    Index into Vector Knowledge Memory
                  </button>
                </div>
              </div>

              {/* Wiki SOP records mapped */}
              <div className="lg:col-span-7 space-y-3">
                <span className="text-[11px] text-slate-400 font-mono font-bold block">INDEXED ENTERPRISE MANUALS:</span>
                
                <div className="space-y-3.5 max-h-[340px] overflow-y-auto">
                  {filteredArticles.map(art => (
                    <div key={art.id} className="p-4 bg-slate-950/70 border border-slate-900 rounded-2xl text-left space-y-2">
                      <div className="flex justify-between items-center border-b border-slate-900 pb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] uppercase font-mono px-2 bg-slate-900 text-slate-400 rounded">
                            {art.category}
                          </span>
                          <span className="text-xs font-black text-white">{art.title}</span>
                        </div>
                        <span className="text-[9px] text-slate-500 font-mono">By: {art.author}</span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed font-sans">{art.content}</p>
                    </div>
                  ))}
                  {filteredArticles.length === 0 && (
                    <div className="p-8 text-center bg-slate-950 text-slate-600 font-mono text-xs">
                      No matching manuals found inside the current Enterprise Knowledge Brain.
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 7. AUTONOMOUS MONITORING NETWORK VIEWPORT */}
        {currentTab === "monitor" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-[#00E5FF] uppercase tracking-widest flex items-center gap-1.5">
                  <Activity className="w-5 h-5 text-indigo-455 animate-spin" style={{ animationDuration: '3s' }} /> Autonomous Monitoring Network
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">ACTIVE INFRASTRUCTURE UPTIME, API LATENCY, AND ESCALATED EVENT ALERTS</p>
              </div>
              <span className="text-[9px] font-mono bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/20 px-2 py-0.5 rounded animate-pulse">HOST RUNNING AT OKR TARGET</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Active live metrics */}
              <div className="lg:col-span-7 space-y-3.5">
                <span className="text-[11px] text-slate-400 font-mono font-bold block">ACTIVE COMPONENT INFRASTRUCTURE TELEMETRY:</span>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {metrics.map((met, i) => (
                    <div key={i} className="p-4 bg-slate-950/70 border border-slate-900 rounded-2xl text-left space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-black text-white">{met.serviceName}</span>
                        <span className={`w-2 h-2 rounded-full ${met.status === "Operational" ? "bg-emerald-400" : "bg-amber-450 animate-pulse"}`}></span>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                        <div className="bg-slate-900/60 p-2 rounded-xl">
                          <span className="text-[8px] text-slate-500 block">UPTIME</span>
                          <span className="text-emerald-400 font-extrabold">{met.uptime}%</span>
                        </div>
                        <div className="bg-slate-900/60 p-2 rounded-xl">
                          <span className="text-[8px] text-slate-500 block">LATENCY</span>
                          <span className="text-[#00E5FF] font-extrabold">{met.latencyMs}ms</span>
                        </div>
                        <div className="bg-slate-900/60 p-2 rounded-xl">
                          <span className="text-[8px] text-slate-500 block">VIR COST</span>
                          <span className="text-rose-400 font-extrabold">₹{met.costPerHour}/hr</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Event alert logs */}
              <div className="lg:col-span-5 p-4 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <div className="flex justify-between items-center border-b border-indigo-950 pb-2">
                  <span className="text-xs font-black text-[#00E5FF]">🛡️ ALERT ESCALATION DESK</span>
                  <span className="text-[9px] text-slate-500 font-mono uppercase font-bold">2 active alert rules</span>
                </div>

                <div className="space-y-3 font-sans">
                  {alerts.map(al => (
                    <div key={al.id} className="p-3 bg-slate-950 border border-slate-900 rounded-2xl flex items-start gap-3 text-xs">
                      <AlertTriangle className={`w-4.5 h-4.5 shrink-0 ${al.severity === 'High' ? 'text-red-500' : 'text-amber-400'}`} />
                      <div className="flex-1 text-left">
                        <div className="flex justify-between items-center">
                          <span className="font-extrabold text-white">{al.severity} Risk Warning</span>
                          <span className="text-[9px] text-slate-500 font-mono">{al.time}</span>
                        </div>
                        <p className="text-slate-400 font-sans mt-1 text-[11px]">{al.msg}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-3 bg-slate-950/60 rounded-xl space-y-1.5 border border-slate-900 text-xs">
                  <span className="text-[9px] text-slate-500 block uppercase font-mono">AUTOMATED MONITOR PROTOCOL</span>
                  <p className="text-slate-450 leading-relaxed text-[11px] text-slate-455">
                    If latency exceeds standard 500ms bounds context, the distributed WebSockets execution runner compiles a clean fallback cluster redirect.
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 8. AI TRAINING ACADEMY VIEWPORT */}
        {currentTab === "academy" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center font-sans">
              <div>
                <h3 className="text-sm font-black text-rose-450 uppercase tracking-widest flex items-center gap-1.5">
                  <Award className="w-5 h-5 text-[#00E5FF]" /> AI Training Academy & Certification
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">CONTINUOUS MODEL RE-ALIGNMENT, SKILL CERTIFICATIONS, AND AGENT RUNTIME SIMULATOR</p>
              </div>
              <span className="text-[9px] font-mono bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/20 px-2 py-0.5 rounded">ONLINE SPRINT LABS READY</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Academy live certification performance compiler */}
              <div className="lg:col-span-5 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <span className="text-[11px] text-[#00E5FF] font-mono tracking-widest uppercase block">🎓 Continuous Academy Simulation Lab</span>
                
                <div className="space-y-3 font-sans">
                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-500 font-mono block">SIMULATE ACTIVE CHOSEN STAFF INSTANCE</label>
                    <select
                      value={simulationTargetRole}
                      onChange={(e) => setSimulationTargetRole(e.target.value)}
                      className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none"
                    >
                      <option value="Marketing Manager">Marketing Manager Core (Ananya AI)</option>
                      <option value="Sales Manager">Sales Manager Core (Siddharth AI)</option>
                      <option value="CFO">CFO Core (Preeti Core)</option>
                      <option value="Recruiter">Recruitter Recuit Bot (Rajesh AI)</option>
                    </select>
                  </div>

                  <button
                    onClick={runPerformanceSimulation}
                    className="w-full py-2 bg-gradient-to-r from-teal-500 to-indigo-600 text-white font-black text-xs rounded-xl flex items-center justify-center gap-1"
                    disabled={isAiLoading}
                  >
                    🚀 Trigger Custom Certification Run
                  </button>
                </div>

                {testResultLogs && (
                  <div className="p-3.5 bg-slate-950/80 border border-indigo-950 rounded-2xl text-[10px] text-slate-350 font-mono leading-normal whitespace-pre-wrap">
                    {testResultLogs}
                  </div>
                )}
              </div>

              {/* Training Logs mapped */}
              <div className="lg:col-span-7 space-y-3.5">
                <span className="text-[11px] text-slate-400 font-mono font-bold block font-sans">ACADEMY LOG ENTRY RECORDS:</span>
                
                <div className="space-y-3.5 max-h-[300px] overflow-y-auto">
                  {academyLogs.map((log, i) => (
                    <div key={i} className="p-3 bg-slate-950/75 border border-slate-900 rounded-2xl text-xs text-left text-slate-300 flex items-center gap-2 font-mono">
                      <span className="text-[#00E5FF]">✔</span>
                      <p>{log}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 9. INVESTMENT & CAPITAL VIEWPORT */}
        {currentTab === "runway" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Landmark className="w-5 h-5 text-emerald-400" /> Investment & Capital Dashboard
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">CASH RUNWAY ESTIMATOR, ACTIVE BURNS, AND SCENARIO ANALYSIS</p>
              </div>
              <span className="text-[9px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded">EXECUTIVE AUDIT SECURE</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Capital stats */}
              <div className="p-4 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <span className="text-[11px] text-slate-400 font-mono font-bold block text-left">Cash Model Configurator:</span>
                
                <div className="space-y-3.5 font-sans">
                  <div className="space-y-1 font-sans">
                    <label className="text-[9px] text-slate-500 font-mono block">LIQUID RESERVE CAPITAL BALANCE (₹ INR)</label>
                    <input
                      type="number"
                      value={liquidCapital}
                      onChange={(e) => {
                        const target = parseFloat(e.target.value);
                        if (!isNaN(target)) setLiquidCapital(target);
                      }}
                      className="w-full text-xs p-2 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-500 font-mono block">REGULAR MONTHLY AD-SPEND CAPITAL BURNS</label>
                    <input
                      type="number"
                      value={adSpendBudget}
                      onChange={(e) => {
                        const target = parseFloat(e.target.value);
                        if (!isNaN(target)) setAdSpendBudget(target);
                      }}
                      className="w-full text-xs p-2 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Runway projections */}
              <div className="p-4 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4 text-left">
                <span className="text-[11px] text-slate-400 font-mono font-bold block">Runway Lifetime Projection:</span>
                
                <div className="p-4 bg-slate-950 rounded-2xl border border-slate-900 text-left font-sans space-y-3">
                  <span className="text-[9px] text-slate-500 font-mono block uppercase">Computed Active Burn Rate</span>
                  <div className="text-xl font-black text-rose-400 font-mono">₹{totalMonthlyBurn.toLocaleString()} / mo</div>
                  <div className="text-[11px] text-indigo-400 font-bold border-t border-slate-900 pt-2 font-mono">
                     Estimated Cash Runway: <span className="text-white font-extrabold">{runwayMonths} Months</span>
                  </div>
                  <span className="text-[8px] text-slate-650 block">This projection computes staff virtual salaries combined with your manual ad-spend configuration.</span>
                </div>
              </div>

              {/* Growth scenario molding */}
              <div className="p-4 bg-slate-950 border border-slate-900 rounded-3xl space-y-3.5 text-xs text-left font-sans">
                <span className="text-[11px] text-[#00E5FF] font-mono font-black uppercase block">🚀 Scenario Optimization Playbook</span>
                <p className="text-slate-400 font-sans leading-relaxed text-[11px]">
                  Sohil Sir, if sales closings maintain current 15% traction benchmarks, Q3 ROI estimates expansion margins exceeding ₹35L+ operational surplus.
                </p>

                <div className="p-3 bg-slate-900/40 rounded-2xl border border-slate-900">
                  <span className="text-[9px] text-slate-500 font-mono block uppercase">ESTIMATED SCENARIO ROI:</span>
                  <div className="text-sm font-black text-emerald-400 font-mono pt-1">
                    + 245% Year-On-Year Growth
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 10. BOARDROOM INTELLIGENCE VIEWPORT */}
        {currentTab === "board" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center font-sans">
              <div>
                <h3 className="text-sm font-black text-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Sliders className="w-5 h-5 text-indigo-455" /> Boardroom Intelligence Suite
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">EXECUTIVE CEO BRIEFINGS, INVESTOR REPORTS, AND STRATEGIC PILLS</p>
              </div>
              <span className="text-[9px] font-mono bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded">BOARD BRIEFINGS SECURE</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Report form */}
              <div className="lg:col-span-5 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <span className="text-[11px] text-slate-400 font-mono tracking-widest uppercase block font-bold">Draft Autonomous Executive Investor Report:</span>
                
                <div className="space-y-3 font-sans">
                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-500 font-mono block">COMPILATION INSTRUCTION BASE</label>
                    <textarea
                      value={briefingQuery}
                      onChange={(e) => setBriefingQuery(e.target.value)}
                      className="w-full text-xs p-2.5 bg-slate-950 text-slate-300 border border-slate-850 rounded-xl outline-none font-mono h-20"
                    />
                  </div>

                  <button
                    onClick={handleGenerateBoardroomReport}
                    className="w-full py-2 bg-gradient-to-r from-indigo-550 to-purple-650 text-white font-black text-xs rounded-xl flex items-center justify-center gap-1"
                    disabled={isAiLoading}
                  >
                    Draft Investor Blueprint Briefing
                  </button>
                </div>

                {autonomousBriefingOutput && (
                  <div className="p-4 bg-slate-950 border border-indigo-950 rounded-2xl max-h-56 overflow-y-auto text-xs text-slate-300 leading-relaxed font-mono select-text scrollbar-thin">
                    <span className="text-[9px] text-[#00E5FF] block uppercase font-bold mb-1">SOVEREIGN BRIEFING REPORT:</span>
                    <div className="whitespace-pre-wrap">{autonomousBriefingOutput}</div>
                  </div>
                )}
              </div>

              {/* CEO Briefings List */}
              <div className="lg:col-span-7 space-y-3.5">
                <span className="text-[11px] text-slate-400 font-mono font-bold block font-sans">ARCHIVED EXECUTIVE STRATEGIC BRIEFINGS:</span>
                
                <div className="space-y-3.5">
                  {executiveBriefings.map(brief => (
                    <div key={brief.id} className="p-4 bg-slate-950/75 border border-slate-900 rounded-3xl text-xs text-left space-y-2.5">
                      <div className="flex justify-between items-center border-b border-indigo-950 pb-1.5 font-sans">
                        <span className="font-extrabold text-white text-xs">{brief.title}</span>
                        <span className="text-[9px] text-slate-500 font-mono">{brief.date}</span>
                      </div>
                      <p className="text-slate-300 leading-relaxed font-sans">{brief.text}</p>
                      
                      <div className="p-2.5 bg-slate-900/50 rounded-xl border border-slate-900 text-xs text-left">
                        <span className="text-[9.5px] font-mono text-amber-400 font-black uppercase block">Sohil Sir, Action Recommendation:</span>
                        <p className="text-emerald-450 mt-1">{brief.recommendation}</p>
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
