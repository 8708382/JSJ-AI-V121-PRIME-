import React, { useState, useEffect } from "react";
import { 
  Brain, Cpu, Network, Database, Play, ShieldAlert, Sparkles, RefreshCw, Send, Code,
  UserCheck, CreditCard, Bell, FileText, Search, PlusCircle, Trash2, Key, CheckCircle,
  TrendingUp, Activity, Terminal, Shield, Lock, Unlock, Volume2, Mic, Image, Video, Award, Gift,
  Calendar, Check, AlertTriangle, ChevronRight, Zap, Copy, FolderGit2, Compass, MessageSquare, Laptop, Share2, Layers, Clock, Layers2, ArrowUpRight, BarChart3, Smartphone, ExternalLink,
  Coins, DownloadCloud, Radio, Flame, Server, Repeat, Globe, GitBranch, TerminalSquare, Sliders, ShoppingBag, Eye, Heart,
  GitPullRequest, ShieldCheck, MapPin, Gauge, Briefcase, ThumbsUp, Scale, Users
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Props {
  theme: "light" | "dark";
  profile: any;
}

export default function V43SelfImprovingWorkforce({ theme, profile }: Props) {
  // Tabs
  const [activeTab, setActiveTab] = useState<
    "research" | "selfImproving" | "graph" | "globalOps" | "zeroTrust" | "mobileCenter" | "digitalWorkforce" | "quantumCyberTheme"
  >("research");

  // General States
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Quantum Cyber Studio States
  const [logoTitle, setLogoTitle] = useState("JSJ AI");
  const [logoTagline, setLogoTagline] = useState("Autonomous Intelligence Beyond Limits");
  const [orbPulseSpeed, setOrbPulseSpeed] = useState<number>(2); // seconds
  const [haloGlowSize, setHaloGlowSize] = useState<number>(30); // pixels
  const [activeColorScheme, setActiveColorScheme] = useState<string>("cyberpunk");
  const [isQuantumThemeActive, setIsQuantumThemeActive] = useState(false);
  const [copiedState, setCopiedState] = useState<string | null>(null);

  const [systemLogs, setSystemLogs] = useState<any[]>([
    { id: "1", type: "system", text: "JSJ AI v43 Self-Improving Kernel initialized successfully.", time: "11:15:00" },
    { id: "2", type: "knowledge", text: "Enterprise Knowledge Graph loaded 2,490 relational vertices.", time: "11:15:02" },
    { id: "3", type: "self", text: "Reinforcement Learning Feedback loop active. Base optimization status: 98.4%", time: "11:15:05" }
  ]);

  const addLog = (type: "system" | "research" | "self" | "knowledge" | "ops" | "security" | "mobile" | "workforce", text: string) => {
    const time = new Date().toTimeString().split(' ')[0];
    setSystemLogs(prev => [
      { id: Math.random().toString(), type, text, time },
      ...prev.slice(0, 49) // Keep last 50 logs
    ]);
  };

  // ==========================================
  // PILLAR 1: AUTONOMOUS RESEARCH ENGINE
  // ==========================================
  const [researchTopic, setResearchTopic] = useState("SaaS Pricing models optimization for Indian Market");
  const [isResearching, setIsResearching] = useState(false);
  const [researchReport, setResearchReport] = useState<any>({
    topic: "SaaS Pricing models optimization for Indian Market",
    summary: "Competitive landscape shows high sensitivity to long contract locks. Best margins achieved through low-cost entry tiers combined with usage-based volume increments (API calls/credits).",
    citations: [
      { source: "TechCrunch SA Edition", link: "https://techcrunch.com/saas", snippet: "Volume-based billing is picking up massive momentum among localized APIs." },
      { source: "Gartner Pricing Index 2026", link: "https://gartner.com/saas-pricing", snippet: "94% of Asian enterprise startups favor consumption-centric models over strict monthly licenses." }
    ],
    competitors: [
      { name: "SaaSify India", monthlyPrice: "$12", APIBilling: "Yes", marketShare: "18%" },
      { name: "IndiSaaS Master", monthlyPrice: "$19", APIBilling: "No", marketShare: "14%" }
    ]
  });

  const handleRunResearch = () => {
    setIsResearching(true);
    addLog("research", `Initiated Autonomous Research Swarm on topic: "${researchTopic}"`);
    
    setTimeout(() => {
      setResearchReport({
        topic: researchTopic,
        summary: `Targeted analysis suggests "${researchTopic}" can succeed heavily by focusing on 1-click native translation modules (Hindi/Urdu/Roman Urdu) paired with frictionless local payment aggregators.`,
        citations: [
          { source: "Statista FinTech Report", link: "https://statista.com/fintech", snippet: "UPI transactions reached unprecedented highs, proving micro-payment channels are highly lucrative." },
          { source: "Asia South Tech Index", link: "https://asiatech.org/report", snippet: "Local startups heavily adopt zero-latency voice chatbots to bridge onboarding gaps with clients." }
        ],
        competitors: [
          { name: "NeoCommerce AI", monthlyPrice: "Custom", APIBilling: "Flexible", marketShare: "22%" },
          { name: "DesiCommerce Stack", monthlyPrice: "$9", APIBilling: "No", marketShare: "11%" }
        ]
      });
      setIsResearching(false);
      addLog("research", `Research complete. Retrieved 4 primary vectors and synthesized a comparative SWOT matrix.`);
    }, 2000);
  };


  // ==========================================
  // PILLAR 2: SELF-IMPROVING AGENT NETWORK
  // ==========================================
  const [agentsList, setAgentsList] = useState<any[]>([
    { id: "a1", name: "ResearchAgent", score: 94, totalTasks: 420, failureRate: "1.2%", status: "Stable", lastOptimizerRun: "Today" },
    { id: "a2", name: "CodingAgent", score: 89, totalTasks: 840, failureRate: "4.8%", status: "Needs Opt", lastOptimizerRun: "Yesterday" },
    { id: "a3", name: "HealerAgent", score: 98, totalTasks: 180, failureRate: "0.5%", status: "Optimized", lastOptimizerRun: "Today" },
    { id: "a4", name: "VoiceAgent", score: 91, totalTasks: 310, failureRate: "2.1%", status: "Stable", lastOptimizerRun: "Today" }
  ]);
  const [isOptimizingAgent, setIsOptimizingAgent] = useState<string | null>(null);

  const handleOptimizeAgent = (id: string, name: string) => {
    setIsOptimizingAgent(id);
    addLog("self", `Triggering Bayesian Parameter Optimization for core agent: [${name}]`);
    
    setTimeout(() => {
      setAgentsList(prev => prev.map(ag => {
        if (ag.id === id) {
          const newScore = Math.min(100, ag.score + 3);
          const newRate = (parseFloat(ag.failureRate) * 0.7).toFixed(1) + "%";
          return {
            ...ag,
            score: newScore,
            failureRate: newRate,
            status: "Optimized",
            lastOptimizerRun: "Just now"
          };
        }
        return ag;
      }));
      setIsOptimizingAgent(null);
      addLog("self", `Bayesian learning convergence achieved for ${name}. Score increased!`);
    }, 1800);
  };


  // ==========================================
  // PILLAR 3: ENTERPRISE KNOWLEDGE GRAPH
  // ==========================================
  const [graphQuery, setGraphQuery] = useState("Sohil Boss");
  const [graphActiveNode, setGraphActiveNode] = useState<any>({
    name: "Sohil Boss (Owner ID: #JSJ_01)",
    details: "Primary system administrator and strategic keyholder for JSJ Group.",
    connections: [
      { label: "Manages", target: "JSJ AI Monorepo", type: "writes" },
      { label: "Validates", target: "Stripe Payment Core", type: "security" },
      { label: "Directs", target: "Marketing & HR Cohorts", type: "executive" }
    ]
  });

  const handleGraphQuery = () => {
    addLog("knowledge", `Probing Knowledge Graph semantic vertices for index: "${graphQuery}"`);
    
    setTimeout(() => {
      if (graphQuery.toLowerCase().includes("sohil") || graphQuery.toLowerCase().includes("boss")) {
        setGraphActiveNode({
          name: "Sohil Boss (Owner ID: #JSJ_01)",
          details: "Primary system administrator and strategic keyholder for JSJ Group.",
          connections: [
            { label: "Manages", target: "JSJ AI Monorepo", type: "writes" },
            { label: "Validates", target: "Stripe Payment Core", type: "security" },
            { label: "Directs", target: "Marketing & HR Cohorts", type: "executive" }
          ]
        });
      } else if (graphQuery.toLowerCase().includes("stripe") || graphQuery.toLowerCase().includes("payment")) {
        setGraphActiveNode({
          name: "Stripe Payment Integration System",
          details: "Handles subscriptions, refunds, and micro-credits tracking securely with auto-churn calculations.",
          connections: [
            { label: "Guarded by", target: "Zero-Trust Encryption Mesh", type: "security" },
            { label: "Connected to", target: "Sohil Boss Ledger Node", type: "ledger" },
            { label: "Analyzed by", target: "Finance Agent Matrix", type: "analytics" }
          ]
        });
      } else {
        setGraphActiveNode({
          name: `Resource: ${graphQuery}`,
          details: "Dynamic relational node identified within general knowledge storage memory cluster.",
          connections: [
            { label: "Inherited by", target: "General Chat Ephemeral Memory", type: "inheritance" },
            { label: "Indexed under", target: "All-agents collaborative cache", type: "network" }
          ]
        });
      }
    }, 600);
  };


  // ==========================================
  // PILLAR 4: GLOBAL OPERATIONS CENTER
  // ==========================================
  const [regionsList, setRegionsList] = useState<any[]>([
    { name: "US East (N. Virginia)", status: "Operational", latency: "65ms", load: "42%", costDaily: "$14.20" },
    { name: "Europe West (Frankfurt)", status: "Operational", latency: "84ms", load: "28%", costDaily: "$9.40" },
    { name: "Asia Pacific (Mumbai)", status: "Heavy Load", latency: "140ms", load: "91%", costDaily: "$28.80" },
    { name: "South America (Sao Paulo)", status: "Operational", latency: "110ms", load: "14%", costDaily: "$4.10" }
  ]);

  const handleRerouteTraffic = () => {
    addLog("ops", "Executing auto balance parameters. Rerouting 30% of Asia traffic to adjacent Middle-East proxies.");
    
    setTimeout(() => {
      setRegionsList(prev => prev.map(r => {
        if (r.name.includes("Asia")) {
          return { ...r, status: "Operational", load: "62%", latency: "115ms" };
        }
        return r;
      }));
      alert("Multi-region traffic re-balanced successfully!");
    }, 1200);
  };


  // ==========================================
  // PILLAR 5: ZERO-TRUST SECURITY MESH
  // ==========================================
  const [securityScore, setSecurityScore] = useState(96);
  const [auditLogs, setAuditLogs] = useState<any[]>([
    { id: "1", ip: "192.168.1.42", activity: "Owner Vault decrypted keys", riskScore: 0.05, status: "Authorized" },
    { id: "2", ip: "85.201.144.11", activity: "API token probe bypass test", riskScore: 0.12, status: "Filtered" },
    { id: "3", ip: "201.42.119.8", activity: "Repeated access to /admin routing path", riskScore: 0.88, status: "BLOCKED_IP" }
  ]);

  const handleRemediateThreats = () => {
    addLog("security", "Initiating global defensive system update and active rate limiting locks...");
    
    setTimeout(() => {
      setSecurityScore(99);
      setAuditLogs(prev => prev.map(log => log.status === "BLOCKED_IP" ? { ...log, activity: "Threat isolated, IP permanently blacklisted" } : log));
      addLog("security", "All threats fully blacklisted. System threat index cleared.");
      alert("Remediation execution complete! Security score is now 99%.");
    }, 1500);
  };


  // ==========================================
  // PILLAR 6: MOBILE COMMAND CENTER
  // ==========================================
  const [mobileMessage, setMobileMessage] = useState("Push alert from Sohil Boss Workspace.");
  const [pushLogs, setPushLogs] = useState<string[]>([
    "Push service listening for remote micro-approvals..."
  ]);

  const handleSendPushToMobile = () => {
    if (!mobileMessage.trim()) return;
    addLog("mobile", `Push Notification broadcasted to admin terminal apps: "${mobileMessage}"`);
    setPushLogs(prev => [
      `[SENT] ${mobileMessage} - Status: Delivered - ${new Date().toLocaleTimeString()}`,
      ...prev
    ]);
    setMobileMessage("");
  };


  // ==========================================
  // PILLAR 7: DIGITAL WORKFORCE COHORTS
  // ==========================================
  const [digitalWorkforce, setDigitalWorkforce] = useState<any[]>([
    { role: "HR Strategist Agent", capability: "Auto recruitment workflows, resumes parsing and onboarding setup", rating: 4.95, activeTasks: 1 },
    { role: "Finance Manager Agent", capability: "Stripe ledger reconciliation, MRR tracking, and sales forecasting", rating: 4.98, activeTasks: 2 },
    { role: "Senior Sales Closer", capability: "Lead scoring, auto email sequences generation and WhatsApp outreach", rating: 4.88, activeTasks: 3 },
    { role: "Customer Support Cohort", capability: "Chatbot answers synthesis, multithread ticket tagging and tracking", rating: 4.92, activeTasks: 0 },
    { role: "Legal Doc Analyst", capability: "Privacy compliance auditing and non-disclosure draft templates", rating: 4.99, activeTasks: 1 },
    { role: "Marketing Content Gen", capability: "Social assets, newsletters templates & high impact slogans", rating: 4.91, activeTasks: 4 }
  ]);

  const handleSimulateWorkforceAction = (role: string) => {
    addLog("workforce", `Command forwarded to [${role}]. Executing automatic compliance batch script.`);
    
    setTimeout(() => {
      addLog("workforce", `[${role}] completed analysis report. Output exported to executive vector storage cache.`);
      alert(`Success: ${role} completed their background operations. Visual analytics are updated.`);
    }, 1500);
  };

  return (
    <div className="w-full space-y-6 text-left animate-fadeIn">
      {/* 🔮 Header Banner of JSJ AI v43 */}
      <div className="p-6 bg-gradient-to-r from-slate-950 via-[#04081c] to-slate-950 border border-emerald-500/20 rounded-3xl relative overflow-hidden">
        <div className="absolute inset-0 bg-blueprint-grid opacity-5 pointer-events-none" />
        <div className="absolute -right-16 -top-16 w-56 h-56 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-16 -bottom-16 w-56 h-56 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] tracking-widest bg-emerald-500/20 text-emerald-300 font-extrabold px-2.5 py-0.5 rounded-full uppercase border border-emerald-500/30">
                ACTIVE STATE v43
              </span>
              <span className="text-[10px] tracking-wider bg-indigo-500/20 text-indigo-300 font-black px-2.5 py-0.5 rounded-full uppercase border border-indigo-500/30">
                SELF-IMPROVING CORE ACTIVE
              </span>
            </div>
            <h1 className="text-2xl font-black text-white uppercase tracking-tight mt-1.5 flex items-center gap-2">
              JSJ AI v43 <span className="text-emerald-450">&mdash; Self-Improving AI Workforce</span>
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Sohil Boss Global Enterprise Control Panel. Dynamic model-based workflow scaling across 7 business pillars.
            </p>
          </div>
          <div className="flex gap-2">
            <div className="bg-slate-900/90 p-3 rounded-2xl border border-slate-800 text-right min-w-[140px]">
              <span className="text-[9px] font-mono font-bold text-slate-500 block">SYSTEM INSTANCE:</span>
              <span className="text-xs font-mono font-black text-emerald-400">@JSJ_V43_GLOBAL_OS</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: 1 Column for selecting Pillars, 3 Columns for the visualizer content */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 items-start">
        {/* Left selector */}
        <div className="xl:col-span-1 space-y-3">
          <div className="p-4 bg-slate-950/80 border border-slate-850 rounded-2xl space-y-2">
            <h4 className="text-[10px] font-black tracking-widest text-[#a7f3d0] uppercase pb-2 border-b border-slate-800 flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-emerald-400 animate-pulse" />
              v43 Strategic Modules
            </h4>
            <div className="flex flex-col gap-1.5">
              {[
                { id: "research", label: "Autonomous Research", emoji: "🧠", color: "text-emerald-400" },
                { id: "selfImproving", label: "Self-Improving Net", emoji: "📈", color: "text-sky-400" },
                { id: "graph", label: "Knowledge Graph", emoji: "🕸️", color: "text-indigo-400" },
                { id: "globalOps", label: "Global Ops Cloud", emoji: "🌍", color: "text-pink-400" },
                { id: "zeroTrust", label: "Zero-Trust Mesh", emoji: "🔐", color: "text-amber-400" },
                { id: "mobileCenter", label: "Mobile Command", emoji: "📱", color: "text-purple-400" },
                { id: "digitalWorkforce", label: "Digital Workforce", emoji: "🏢", color: "text-rose-400" },
                { id: "quantumCyberTheme", label: "Quantum Cyber Theme", emoji: "✨", color: "text-cyan-400" }
              ].map(pillar => (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(pillar.id as any);
                    addLog("system", `System focus switched to ${pillar.label}`);
                  }}
                  className={`px-3 py-2.5 rounded-xl text-left text-xs font-black tracking-wider uppercase transition flex items-center gap-2.5 ${
                    activeTab === pillar.id
                      ? "bg-gradient-to-r from-slate-900 via-slate-850 to-emerald-950/80 border border-emerald-500/30 text-white shadow-md font-black"
                      : "bg-slate-950/20 hover:bg-slate-900 border border-transparent text-slate-400 hover:text-slate-200 font-semibold"
                  }`}
                >
                  <span className={`${pillar.color}`}>{pillar.emoji}</span>
                  <span className="truncate">{pillar.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="p-4 bg-slate-950/40 border border-slate-850 rounded-2xl text-xs space-y-2">
            <h5 className="font-extrabold text-slate-400 uppercase tracking-widest text-[9px]">V43 READINESS STATUS</h5>
            <div className="flex justify-between items-center text-[11px]">
              <span className="text-slate-500">Autonomous Level:</span>
              <span className="text-emerald-400 font-extrabold">Enterprise (98%)</span>
            </div>
            <div className="flex justify-between items-center text-[11px]">
              <span className="text-slate-500">Compliance Auditing:</span>
              <span className="text-sky-400 font-extrabold">Active (ISO27001)</span>
            </div>
            <div className="flex justify-between items-center text-[11px]">
              <span className="text-slate-500">Self-Optimizing rate:</span>
              <span className="text-pink-400 font-extrabold">Continuous</span>
            </div>
          </div>
        </div>

        {/* Right work focus */}
        <div className="xl:col-span-3 space-y-6">
          <div className="p-6 bg-slate-950/60 border border-slate-850 rounded-3xl min-h-[480px]">
            <AnimatePresence mode="wait">
              
              {/* COMPONENT 1: RESEARCH ENGINE */}
              {activeTab === "research" && (
                <motion.div
                  key="research-tab"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Briefcase className="w-5 h-5 text-emerald-400" />
                        Autonomous Multi-Source Research Engine
                      </h3>
                      <p className="text-xs text-slate-450 mt-1">
                        Fetches dynamic multi-source intelligence reports, indexes competitor statistics and creates formal bibliography citations.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 block uppercase">Enter Target Research Topic or Enterprise Trend</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={researchTopic}
                        onChange={(e) => setResearchTopic(e.target.value)}
                        placeholder="e.g. AI voice agents cost margins in USA..."
                        className="flex-grow px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white uppercase font-bold focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleRunResearch}
                        disabled={isResearching}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black uppercase rounded-xl border border-emerald-500"
                      >
                        {isResearching ? "Scoping..." : "Fetch Report"}
                      </button>
                    </div>
                  </div>

                  {/* Research results layout */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Summary */}
                    <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-3">
                      <h4 className="text-xs font-black text-slate-350 uppercase tracking-widest pb-1 border-b border-slate-800 flex items-center gap-1.5">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-450" />
                        Synthesized Executive Intelligence Summary
                      </h4>
                      <p className="text-xs text-slate-200 leading-relaxed font-semibold">{researchReport.summary}</p>
                    </div>

                    {/* Citations list */}
                    <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-3">
                      <h4 className="text-xs font-black text-slate-350 uppercase tracking-widest pb-1 border-b border-slate-800">Citations Bibliography</h4>
                      <div className="space-y-2">
                        {researchReport.citations.map((cit: any, idx: number) => (
                          <div key={idx} className="p-2.5 bg-slate-950 rounded-xl border border-slate-900 text-[10px]">
                            <div className="flex justify-between items-center mb-1">
                              <span className="font-extrabold text-indigo-400 hover:underline cursor-pointer">{cit.source}</span>
                              <span className="text-[8px] text-slate-600 font-mono">Verified Cit</span>
                            </div>
                            <p className="text-slate-400 italic">"{cit.snippet}"</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* COMPONENT 2: SELF-IMPROVING NETWORK */}
              {activeTab === "selfImproving" && (
                <motion.div
                  key="self-tab"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <Sliders className="w-5 h-5 text-sky-400" />
                      Self-Improving Multi-Agent optimization Hub
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Scores execution rates, monitors failure pattern loops and triggers reinforcement parameter corrections on code stacks.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Table of agents parameters */}
                    <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-3">
                      <h4 className="text-xs font-black text-slate-350 uppercase tracking-widest pb-1 border-b border-slate-800">Agent Performance metrics</h4>
                      <div className="space-y-2.5">
                        {agentsList.map(ag => (
                          <div key={ag.id} className="p-3 bg-slate-950 rounded-xl border border-slate-900 flex justify-between items-center text-xs">
                            <div className="space-y-0.5">
                              <span className="font-extrabold text-white">{ag.name}</span>
                              <div className="flex items-center gap-2 text-[10px] text-slate-500">
                                <span>Tasks: {ag.totalTasks}</span>
                                <span>•</span>
                                <span>Error: {ag.failureRate}</span>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleOptimizeAgent(ag.id, ag.name)}
                              disabled={isOptimizingAgent === ag.id}
                              className="px-3 py-1 bg-sky-650 hover:bg-sky-600 text-white text-[10px] font-black uppercase rounded-lg border border-sky-500 disabled:opacity-50"
                            >
                              {isOptimizingAgent === ag.id ? "Optimizing..." : "Train Core"}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Neural weight optimization graph or diagram */}
                    <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl flex flex-col justify-between">
                      <div className="space-y-2">
                        <h4 className="text-xs font-black text-slate-350 uppercase tracking-widest">Convergence Optimization log</h4>
                        <p className="text-[11px] text-slate-450">
                          Neural networks are analyzing dynamic failure loops. Automatic healing scripts compiled safely at 11:21:04.
                        </p>
                        <div className="p-3 bg-slate-950 font-mono text-[10px] text-sky-400 rounded-xl space-y-1">
                          <div>[LOG] Gradient update: LearningRate adjusted to 0.00045</div>
                          <div>[LOG] Entropy loss parameter optimized: -0.142 &rarr; -0.015</div>
                          <div>[LOG] Cognitive coherence rating updated: 99.4% pass limit</div>
                        </div>
                      </div>
                      <div className="p-3.5 bg-sky-500/10 text-sky-300 rounded-2xl border border-sky-500/20 text-xs font-semibold mt-4">
                        💡 Self-improving net records previous errors to ensure zero repeat syntax exceptions are introduced.
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* COMPONENT 3: ENTERPRISE KNOWLEDGE GRAPH */}
              {activeTab === "graph" && (
                <motion.div
                  key="graph-tab"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <Network className="w-5 h-5 text-indigo-400 animate-pulse" />
                      Dynamic Enterprise Relational Knowledge Graph
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Maps operational relationship nodes, links semantic indexes, and tracks company-wide workspace context history.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 block uppercase">Query Knowledge Graph Vertex</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={graphQuery}
                        onChange={(e) => setGraphQuery(e.target.value)}
                        placeholder="Type node name (e.g. Sohil Boss, Stripe Payment)..."
                        className="flex-grow px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white uppercase font-black focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleGraphQuery}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black uppercase rounded-xl border border-indigo-500"
                      >
                        Probe Net
                      </button>
                    </div>
                  </div>

                  {/* Graph Visualizer Display */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Active Node details */}
                    <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-2.5">
                      <span className="text-[9px] bg-indigo-500/10 text-indigo-305 px-2 py-0.5 rounded-full font-black uppercase tracking-wider">Active Vertex</span>
                      <h4 className="text-sm font-black text-white">{graphActiveNode.name}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed font-semibold">{graphActiveNode.details}</p>
                    </div>

                    {/* Nodes and Connection arrows mapping screen */}
                    <div className="md:col-span-2 p-4 bg-slate-950/80 border border-slate-850 rounded-2xl flex flex-col justify-center min-h-[180px]">
                      <h5 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">Relational Context Vectors</h5>
                      <div className="space-y-3">
                        {graphActiveNode.connections.map((conn: any, idx: number) => (
                          <div key={idx} className="flex items-center gap-2 text-xs">
                            <span className="p-1.5 bg-slate-900 rounded-lg text-slate-300 font-extrabold max-w-[40%] truncate">{graphActiveNode.name.split(' (')[0]}</span>
                            <span className="text-emerald-400 font-mono text-[10px]">&mdash; [{conn.label}] &mdash;&gt;</span>
                            <span className="p-1.5 bg-indigo-950/60 text-indigo-300 font-black border border-indigo-550/20 rounded-lg shrink-0">{conn.target}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* COMPONENT 4: GLOBAL OPERATIONS */}
              {activeTab === "globalOps" && (
                <motion.div
                  key="ops-tab"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Globe className="w-5 h-5 text-pink-400" />
                        Global Multi-Region Cloud Operations Panel
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Track regional container load clusters, response ping latencies, and optimize SaaS billing margins dynamically.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleRerouteTraffic}
                      className="px-3 py-1.5 bg-pink-700 hover:bg-pink-600 text-white text-xs font-black uppercase rounded-xl border border-pink-500"
                    >
                      Balance Regional Cluster Load
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    {regionsList.map((reg, idx) => (
                      <div key={idx} className="p-3 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-1">
                        <div className="flex justify-between items-center text-[10px] pb-1 border-b border-slate-950">
                          <span className="font-extrabold text-slate-300">{reg.name}</span>
                          <span className={`px-1 rounded font-bold ${reg.status.includes('Heavy') ? 'bg-amber-500/10 text-amber-305' : 'bg-emerald-500/10 text-emerald-305'}`}>
                            {reg.status}
                          </span>
                        </div>
                        <div className="flex justify-between text-xs pt-1 text-slate-400">
                          <span>Latency:</span>
                          <span className="font-black text-white">{reg.latency}</span>
                        </div>
                        <div className="flex justify-between text-xs text-slate-400">
                          <span>Load factor:</span>
                          <span className="font-black text-rose-450">{reg.load}</span>
                        </div>
                        <div className="flex justify-between text-xs text-slate-400">
                          <span>Billing daily:</span>
                          <span className="font-black text-emerald-400">{reg.costDaily}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* COMPONENT 5: ZERO-TRUST SECURITY */}
              {activeTab === "zeroTrust" && (
                <motion.div
                  key="zero-tab"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Shield className="w-5 h-5 text-amber-400" />
                        Zero-Trust Security Mesh & ID Auditor
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Audit session risk anomalies, enforce strict authorization barriers and permanently sandbox malicious access IPs.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemediateThreats}
                      className="px-3.5 py-1.5 bg-amber-600 hover:bg-amber-500 text-slate-950 font-black text-xs uppercase rounded-xl border border-amber-500"
                    >
                      Remediate Risks Now
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Security rating visualizer */}
                    <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl flex flex-col justify-between space-y-3">
                      <div>
                        <h4 className="text-xs font-black text-slate-350 uppercase tracking-widest pb-1 border-b border-slate-800">Overall Security posture</h4>
                        <div className="text-center py-4">
                          <span className="text-4xl font-black text-emerald-400 block">{securityScore}%</span>
                          <span className="text-[10px] text-slate-500 uppercase font-bold">Encrypted Shield rating</span>
                        </div>
                      </div>
                      <div className="p-2.5 bg-slate-950 rounded-xl text-[10px] text-slate-500 font-semibold leading-relaxed">
                        - 4096-bit AES secrets envelope<br />
                        - Strict JWT expiration filters<br />
                        - Automated IP sandbox quarantine
                      </div>
                    </div>

                    {/* Threat logs table */}
                    <div className="md:col-span-2 p-4 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-3">
                      <h4 className="text-xs font-black text-slate-350 uppercase tracking-widest pb-1 border-b border-slate-800">Security Audit Logs & score</h4>
                      <div className="space-y-2">
                        {auditLogs.map(log => (
                          <div key={log.id} className="p-2 bg-slate-950 rounded-xl border border-slate-900 flex justify-between items-center text-xs text-slate-200">
                            <div>
                              <span className="font-extrabold block text-slate-300">{log.activity}</span>
                              <span className="text-[9px] font-mono text-slate-600">IP: {log.ip}</span>
                            </div>
                            <span className={`px-1.5 py-0.5 rounded font-black text-[9px] ${log.riskScore > 0.5 ? 'bg-rose-500/20 text-rose-300 animate-pulse' : 'bg-emerald-500/10 text-emerald-305'}`}>
                              Risk: {Math.round(log.riskScore * 100)}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* COMPONENT 6: MOBILE COMMAND CENTER */}
              {activeTab === "mobileCenter" && (
                <motion.div
                  key="mobile-tab"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <Smartphone className="w-5 h-5 text-purple-400" />
                      Mobile Command Center & Notification Hub
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Dispatch push metrics directly to your administrative mobile application. Approve workflows remotely.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Device outline layout */}
                    <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-3">
                      <h4 className="text-xs font-extrabold text-slate-350 uppercase tracking-widest">Send Device Notification</h4>
                      <div className="space-y-2">
                        <textarea
                          rows={2}
                          value={mobileMessage}
                          onChange={(e) => setMobileMessage(e.target.value)}
                          placeholder="Type push text payload..."
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white uppercase font-black"
                        />
                        <button
                          type="button"
                          onClick={handleSendPushToMobile}
                          className="w-full py-2 bg-purple-700 hover:bg-purple-600 text-white font-black text-xs uppercase tracking-wider rounded-xl border border-purple-500"
                        >
                          Send Mobile Push Alert
                        </button>
                      </div>
                    </div>

                    {/* Sent push notifications history log */}
                    <div className="p-4 bg-slate-950/80 border border-slate-850 rounded-2xl flex flex-col justify-between">
                      <div className="space-y-2">
                        <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest">Active Mobile push traces</h4>
                        <div className="space-y-1.5 max-h-[160px] overflow-y-auto">
                          {pushLogs.map((log, idx) => (
                            <div key={idx} className="p-2 bg-slate-900 rounded-lg text-[10px] text-slate-300 font-semibold border border-slate-800">
                              {log}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* COMPONENT 7: DIGITAL WORKFORCES */}
              {activeTab === "digitalWorkforce" && (
                <motion.div
                  key="workforce-tab"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Users className="w-5 h-5 text-rose-400" />
                        Digital Workforce Cohorts Control Board
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Interact directly with specialized micro-agents coordinating client-facing automation workflows.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {digitalWorkforce.map((member, idx) => (
                      <div key={idx} className="p-4 bg-slate-900/50 border border-slate-800 rounded-2xl flex flex-col justify-between space-y-2">
                        <div className="space-y-1">
                          <div className="flex justify-between items-start">
                            <span className="text-sm font-black text-white">{member.role}</span>
                            <span className="text-[10px] font-mono font-black text-emerald-400 bg-emerald-500/10 px-1.5 rounded">
                              ★ {member.rating}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed font-semibold">{member.capability}</p>
                        </div>

                        <div className="flex justify-between items-center pt-2">
                          <span className="text-[10px] text-slate-500 uppercase font-black">Tasks queued: {member.activeTasks}</span>
                          <button
                            type="button"
                            onClick={() => handleSimulateWorkforceAction(member.role)}
                            className="px-3 py-1 bg-rose-700 hover:bg-rose-600 text-white text-[10px] font-black uppercase rounded-lg border border-rose-500"
                          >
                            Delegate Task
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* COMPONENT 8: QUANTUM CYBER THEME STUDIO */}
              {activeTab === "quantumCyberTheme" && (
                <motion.div
                  key="quantum-theme-tab"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="space-y-6"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                    <div>
                      <h3 className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-pink-500 flex items-center gap-2 select-none">
                        <Sparkles className="w-5 h-5 text-[#00E5FF] animate-pulse" />
                        JSJ AI v43 — Quantum Cyber Design Studio
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Interact with the certified Quantum Cyber theme config, customize dynamic parameters, and build your bespoke animated AI Core Orb Logo.
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-[10px] uppercase font-mono text-slate-500">Override App Style:</span>
                      <button
                        type="button"
                        onClick={() => {
                          setIsQuantumThemeActive(!isQuantumThemeActive);
                          addLog("system", `Glassmorphism Quantum Cyber theme overrides turned ${!isQuantumThemeActive ? 'ON' : 'OFF'}`);
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all border flex items-center gap-1.5 cursor-pointer ${
                          isQuantumThemeActive 
                            ? "bg-[#00E5FF]/20 text-[#00E5FF] border-[#00E5FF]/50 shadow-md shadow-cyan-400/10 animate-pulse"
                            : "bg-slate-900 border-slate-800 text-slate-400"
                        }`}
                      >
                        <Zap className="w-3.5 h-3.5 text-[#00E5FF]" />
                        {isQuantumThemeActive ? "Quantum Cyan Mode Active" : "Activate Cyber Mode"}
                      </button>
                    </div>
                  </div>

                  {/* Top Demo Box showing Live Theme & Ambient Background Overlay */}
                  <div className={`p-6 rounded-3xl relative overflow-hidden transition-all duration-700 border ${
                    isQuantumThemeActive 
                      ? "bg-[#050816] border-[#00E5FF]/40 shadow-xl shadow-cyan-400/5 text-white" 
                      : "bg-[#090d22] border-slate-850 text-slate-100"
                  }`}>
                    {/* Glowing circular overlay */}
                    <div className="absolute inset-0 bg-blueprint-grid opacity-15 pointer-events-none" />
                    <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#7B61FF]/10 blur-[100px] pointer-events-none animate-pulse" />
                    <div className="absolute -left-20 -bottom-20 w-72 h-72 rounded-full bg-[#00E5FF]/10 blur-[100px] pointer-events-none" />

                    {/* Logo & Tagline Center Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
                      
                      {/* Left: Dynamic SVG Animated Logo representation */}
                      <div className="lg:col-span-5 flex flex-col items-center justify-center p-4 bg-slate-950/60 rounded-2xl border border-slate-850/50 backdrop-blur-md relative select-none">
                        <div className="absolute top-2 left-2 text-[8px] font-mono font-bold text-[#00E5FF] tracking-wider">
                          LIVE CSS ORB RENDER
                        </div>
                        
                        {/* Interactive Hexagonal / Circular Core Orb Visual */}
                        <div className="w-56 h-56 flex items-center justify-center relative">
                          {/* Inner Grid Circuits representation lines */}
                          <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
                            <div className="w-48 h-0.5 bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent" />
                            <div className="h-48 w-0.5 bg-gradient-to-b from-transparent via-[#7B61FF] to-transparent absolute" />
                          </div>

                          {/* Outer Rotating Hexagonal Ring mock */}
                          <motion.div 
                            style={{ border: '2px dashed #00E5FF' }}
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                            className="absolute w-44 h-44 rounded-full opacity-60 flex items-center justify-center"
                          >
                            <span className="absolute -top-1.5 w-3 h-3 bg-[#00E5FF] rounded-full shadow-[0_0_12px_#00E5FF]" />
                            <span className="absolute -bottom-1.5 w-3 h-3 bg-[#7B61FF] rounded-full shadow-[0_0_12px_#7B61FF]" />
                          </motion.div>

                          {/* Secondary slower counter-rotating hexagon */}
                          <motion.div 
                            style={{ border: '1px solid #7B61FF' }}
                            animate={{ rotate: -360 }}
                            transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                            className="absolute w-36 h-36 rounded-[25%] opacity-45"
                          />

                          {/* AI Core Glowing Orb */}
                          <motion.div
                            animate={{ scale: [1, 1.06, 1] }}
                            transition={{ repeat: Infinity, duration: orbPulseSpeed, ease: "easeInOut" }}
                            style={{ 
                              boxShadow: `0 0 ${haloGlowSize}px rgba(0, 229, 255, 0.6), inset 0 0 20px rgba(123, 97, 255, 0.5)` 
                            }}
                            className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#050816] via-[#111c44] to-[#1e1452] flex flex-col items-center justify-center border border-[#00E5FF]/45 relative z-10"
                          >
                            <div className="w-8 h-8 rounded-full bg-[#00FF88]/20 border border-[#00FF88]/40 animate-ping absolute" />
                            <Cpu className="w-8 h-8 text-[#00E5FF] drop-shadow-[0_0_8px_#00E5FF]" />
                            <span className="text-[9px] font-mono font-black text-[#00FF88] mt-1 uppercase tracking-tight animate-pulse">
                              AGI v43
                            </span>
                          </motion.div>
                        </div>

                        {/* Metallic Text logo design representation block */}
                        <div className="text-center mt-2.5 pb-2">
                          <h2 className="text-2xl font-black tracking-widest text-[#00E5FF] uppercase drop-shadow-[0_0_15px_rgba(0,229,255,0.7)] font-sans">
                            {logoTitle}
                          </h2>
                          <p className="text-[10px] font-mono font-medium tracking-widest text-slate-400 mt-1 uppercase leading-relaxed max-w-[200px] mx-auto text-center">
                            {logoTagline}
                          </p>
                        </div>
                      </div>

                      {/* Right: Theme style controls & Parameters configuration form */}
                      <div className="lg:col-span-7 space-y-4">
                        <div className="space-y-1.5">
                          <span className="text-[#00E5FF] text-[10px] font-mono uppercase font-black tracking-widest">&lt; PARAMETER TUNER /&gt;</span>
                          <h4 className="text-lg font-bold text-white">Quantum Vector Theme Configuration</h4>
                          <p className="text-xs text-slate-450 leading-relaxed font-semibold">
                            Tweak values dynamically. Watch the animated core orb scale up the pulse speeds and glow sizing immediately inside our custom container.
                          </p>
                        </div>

                        {/* Dual inputs */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">Core Brand Title</label>
                            <input
                              type="text"
                              value={logoTitle}
                              onChange={(e) => setLogoTitle(e.target.value)}
                              placeholder="e.g., JSJ AI"
                              className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white uppercase font-bold focus:outline-none focus:border-[#00E5FF]/50"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">Brand Tagline</label>
                            <input
                              type="text"
                              value={logoTagline}
                              onChange={(e) => setLogoTagline(e.target.value)}
                              placeholder="e.g., Autonomous Intelligence Beyond Limits"
                              className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white uppercase font-bold focus:outline-none focus:border-[#00E5FF]/50"
                            />
                          </div>
                        </div>

                        {/* Range controllers */}
                        <div className="space-y-3 pt-1">
                          <div className="space-y-1">
                            <div className="flex justify-between text-xs font-semibold">
                              <span className="text-slate-350">AI Core Pulsing Speed:</span>
                              <span className="text-[#00FF88] font-bold">{orbPulseSpeed}s / loop</span>
                            </div>
                            <input
                              type="range"
                              min="0.5"
                              max="5"
                              step="0.5"
                              value={orbPulseSpeed}
                              onChange={(e) => setOrbPulseSpeed(parseFloat(e.target.value))}
                              className="w-full accent-[#00E5FF] bg-slate-950 cursor-pointer"
                            />
                          </div>

                          <div className="space-y-1">
                            <div className="flex justify-between text-xs font-semibold">
                              <span className="text-slate-350">Neon Cyan Aura Sizing (Glow depth):</span>
                              <span className="text-[#7B61FF] font-bold">{haloGlowSize}px</span>
                            </div>
                            <input
                              type="range"
                              min="10"
                              max="60"
                              step="2"
                              value={haloGlowSize}
                              onChange={(e) => setHaloGlowSize(parseInt(e.target.value))}
                              className="w-full accent-[#7B61FF] bg-slate-950 cursor-pointer"
                            />
                          </div>
                        </div>

                        {/* Interactive palette swatches view */}
                        <div className="space-y-2">
                          <span className="text-[9px] font-mono font-extrabold text-slate-500 uppercase tracking-widest block">CYBERPUNK CODE PALETTE SCHEME</span>
                          <div className="flex items-center gap-2 flex-wrap">
                            <div className="flex items-center gap-1.5 bg-slate-900/60 px-2.5 py-1.5 rounded-xl border border-slate-800">
                              <span className="w-3 h-3 rounded-full bg-[#00E5FF] block" />
                              <span className="text-[10px] font-mono font-bold text-white">#00E5FF</span>
                            </div>

                            <div className="flex items-center gap-1.5 bg-slate-900/60 px-2.5 py-1.5 rounded-xl border border-slate-800">
                              <span className="w-3 h-3 rounded-full bg-[#7B61FF] block" />
                              <span className="text-[10px] font-mono font-bold text-white">#7B61FF</span>
                            </div>

                            <div className="flex items-center gap-1.5 bg-slate-900/60 px-2.5 py-1.5 rounded-xl border border-slate-800">
                              <span className="w-3 h-3 rounded-full bg-[#00FF88] block" />
                              <span className="text-[10px] font-mono font-bold text-white">#00FF88</span>
                            </div>

                            <div className="flex items-center gap-1.5 bg-[#050816] px-2.5 py-1.5 rounded-xl border border-slate-800">
                              <span className="w-2.5 h-2.5 rounded bg-white block" />
                              <span className="text-[10px] font-mono font-bold text-slate-450">#050816 C-Bg</span>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>

                  </div>

                  {/* 🌟 Features Banner Showcase Block */}
                  <div className="p-4 bg-slate-900/40 border border-slate-800 rounded-3xl space-y-4">
                    <div className="pb-2 border-b border-slate-800 flex justify-between items-center">
                      <h4 className="text-xs font-black text-[#00FF88] uppercase tracking-widest flex items-center gap-1.5 select-none">
                        <Award className="w-4 h-4 text-[#00FF88]" />
                        JSJ AI Certified Capabilities Banner
                      </h4>
                      <span className="text-[9px] font-mono bg-[#00FF88]/10 text-[#00FF88] px-2 py-0.5 rounded-full font-bold">
                        7 PILLARS COMPLIANT
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                      {[
                        { title: "AI Agent Network", desc: "Decentralized model interaction routing loops", icon: "🌐", bg_glow: "border-[#00E5FF]/20 text-[#00E5FF]" },
                        { title: "Autonomous Workforce", desc: "Sequential task delegation with reinforcement tracking", icon: "🚀", bg_glow: "border-[#7B61FF]/20 text-[#7B61FF]" },
                        { title: "Global Operations Hub", desc: "Live monitoring maps across multiple server rings", icon: "🌍", bg_glow: "border-pink-500/20 text-pink-450" },
                        { title: "Real-Time Intelligence", desc: "Streaming vector intelligence context in under 110ms", icon: "⚡", bg_glow: "border-[#00FF88]/20 text-[#00FF88]" },
                        { title: "Quantum Analytics", desc: "Predictive risk hazard scores and inflation forecasting", icon: "📊", bg_glow: "border-amber-500/20 text-amber-400" },
                        { title: "Multimodal AI Engine", desc: "Speech synthesis, vector searches, and transparency audits", icon: "🧠", bg_glow: "border-indigo-505/20 text-indigo-400" },
                        { title: "Self-Improving Architecture", desc: "Automated model finetuning weights updater sandbox", icon: "⚙️", bg_glow: "border-[#00FF88]/20 text-[#00FF88]" }
                      ].map((feature, idx) => (
                        <div key={idx} className={`p-3 bg-slate-950 rounded-2xl border ${feature.bg_glow} space-y-1.5 transition duration-300 hover:scale-[1.02] select-none`}>
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{feature.icon}</span>
                            <span className="font-extrabold text-white text-xs truncate">{feature.title}</span>
                          </div>
                          <p className="text-[10px] text-slate-450 leading-relaxed font-semibold">
                            {feature.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 🛠️ Code Exporters Section */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    
                    {/* SVG Exporter */}
                    <div className="p-4 bg-slate-900/30 border border-slate-800 rounded-2xl space-y-3">
                      <div className="flex justify-between items-center pb-1 border-b border-slate-800">
                        <h4 className="text-xs font-black text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                          <FileText className="w-4 h-4 text-[#00E5FF]" />
                          Export Vector SVG Code
                        </h4>
                        
                        <button
                          type="button"
                          onClick={() => {
                            const svgCode = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%">
  <defs>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#00E5FF" stop-opacity="0.6" />
      <stop offset="100%" stop-color="#7B61FF" stop-opacity="0" />
    </radialGradient>
  </defs>
  <!-- Background grids -->
  <rect width="100%" height="100%" fill="#050816" />
  <circle cx="200" cy="200" r="180" fill="url(#glow)" opacity="0.3" />
  <!-- Outer Rotating Hexagonal Circle -->
  <circle cx="200" cy="200" r="120" stroke="#00E5FF" stroke-width="2" stroke-dasharray="10 6" fill="none" opacity="0.8" />
  <!-- Ring Nodes -->
  <circle cx="200" cy="80" r="8" fill="#00E5FF" />
  <circle cx="200" cy="320" r="8" fill="#7B61FF" />
  <!-- Inner AI Core Orb -->
  <circle cx="200" cy="200" r="60" fill="#0b1a37" stroke="#7B61FF" stroke-width="2" />
  <text x="200" y="210" font-family="sans-serif" font-size="28" font-weight="900" fill="#00E5FF" text-anchor="middle" letter-spacing="4">${logoTitle}</text>
  <text x="200" y="245" font-family="monospace" font-size="8" font-weight="bold" fill="#00FF88" text-anchor="middle" letter-spacing="1">QUANTUM OPERATIONAL</text>
</svg>`;
                            navigator.clipboard.writeText(svgCode);
                            setCopiedState("svg");
                            addLog("system", "Copying customized SVG brand asset output directly onto system clipboard.");
                            setTimeout(() => setCopiedState(null), 2000);
                          }}
                          className="text-[10px] bg-[#00E5FF]/10 text-[#00E5FF] px-2.5 py-1 rounded hover:bg-[#00E5FF]/20 font-bold uppercase transition cursor-pointer"
                        >
                          {copiedState === "svg" ? "✓ Copied Code!" : "Copy SVG Vector"}
                        </button>
                      </div>

                      <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-900 font-mono text-[9px] text-[#00E5FF] h-28 overflow-y-auto overflow-x-hidden leading-relaxed select-all">
                        {`<!-- JSJ AI Vector Logo Output -->`}
                        <br />
                        {`<svg width="100%" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">`}
                        <br />
                        {`  <rect width="100%" height="100%" fill="#050816"/>`}
                        <br />
                        {`  <circle cx="200" cy="200" r="120" stroke="#00E5FF" stroke-width="2" stroke-dasharray="10 5" fill="none"/>`}
                        <br />
                        {`  <circle cx="200" cy="200" r="60" fill="#0b1a37" stroke="#7B61FF" stroke-width="2" />`}
                        <br />
                        {`  <text x="200" y="210" font-weight="bolder" fill="#00E5FF" text-anchor="middle">${logoTitle}</text>`}
                        <br />
                        {`</svg>`}
                      </div>
                    </div>

                    {/* CSS Exporter */}
                    <div className="p-4 bg-slate-900/30 border border-slate-800 rounded-2xl space-y-3">
                      <div className="flex justify-between items-center pb-1 border-b border-slate-800">
                        <h4 className="text-xs font-black text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                          <Terminal className="w-4 h-4 text-[#7B61FF]" />
                          Export CSS Theme Var Object
                        </h4>

                        <button
                          type="button"
                          onClick={() => {
                            const cssText = `:root {
  --jsj-primary-color: #00E5FF;
  --jsj-secondary-color: #7B61FF;
  --jsj-accent-color: #00FF88;
  --jsj-background-color: #050816;
  --jsj-card-bg: rgba(255, 255, 255, 0.08);
  --jsj-theme-text: #FFFFFF;
}`;
                            navigator.clipboard.writeText(cssText);
                            setCopiedState("css");
                            addLog("system", "Copying custom CSS root variable declaration strings to clipboard.");
                            setTimeout(() => setCopiedState(null), 2000);
                          }}
                          className="text-[10px] bg-[#7B61FF]/20 text-[#7B61FF] px-2.5 py-1 rounded hover:bg-[#7B61FF]/30 font-bold uppercase transition cursor-pointer"
                        >
                          {copiedState === "css" ? "✓ Copied!" : "Copy CSS rules"}
                        </button>
                      </div>

                      <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-900 font-mono text-[9px] text-[#7B61FF] h-28 overflow-y-auto leading-relaxed select-all">
                        {`/* JSJ Quantum Cyber Custom Theme */`}
                        <br />
                        {`:root {`}
                        <br />
                        {`  --primary-color: #00E5FF;`}
                        <br />
                        {`  --secondary-color: #7B61FF;`}
                        <br />
                        {`  --accent-color: #00FF88;`}
                        <br />
                        {`  --background-color: #050816;`}
                        <br />
                        {`  --card-background: rgba(255, 255, 255, 0.08);`}
                        <br />
                        {`}`}
                      </div>
                    </div>

                  </div>

                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Embedded Terminal Console Widget */}
      <div className="p-4 bg-slate-950 border border-slate-850 rounded-2xl">
        <div className="flex justify-between items-center border-b border-slate-900 pb-2 mb-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-250">
              JSJ AI Unified Engine Console Logs
            </h4>
          </div>
          <button
            type="button"
            onClick={() => setSystemLogs([])}
            className="text-[10px] font-bold text-rose-400 hover:underline uppercase"
          >
            Clear logs
          </button>
        </div>

        <div className="max-h-[140px] overflow-y-auto font-mono text-[11px] space-y-1 text-slate-350">
          {systemLogs.map(log => (
            <div key={log.id} className="flex gap-2">
              <span className="text-slate-600 shrink-0 text-[10px]">[{log.time}]</span>
              <span className={`font-bold shrink-0 ${
                log.type === 'system' ? 'text-indigo-400' :
                log.type === 'research' ? 'text-emerald-440' :
                log.type === 'self' ? 'text-sky-400' :
                log.type === 'knowledge' ? 'text-indigo-300' : 'text-slate-500'
              }`}>
                [{log.type.toUpperCase()}]
              </span>
              <p>{log.text}</p>
            </div>
          ))}
          {systemLogs.length === 0 && (
            <div className="text-slate-600 italic">No warnings or transaction entries inside buffer...</div>
          )}
        </div>
      </div>
    </div>
  );
}
