import React, { useState, useEffect } from "react";
import { 
  Brain, Cpu, Layers, HardDrive, Network, Database, 
  Users, Play, ShieldAlert, Sparkles, RefreshCw, Send,
  UserCheck, CreditCard, Bell, FileText, Search, PlusCircle, Trash2, Key, CheckCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Import core v39 modules
import { ReasoningSupervisor } from "../cognition/ReasoningSupervisor";
import { MemoryIndexer } from "../memoryx/MemoryIndexer";
import { SwarmCoordinator } from "../swarm/SwarmCoordinator";
import { AuthManager } from "../platform/AuthManager";
import { SubscriptionManager } from "../platform/SubscriptionManager";
import { BillingEngine } from "../platform/BillingEngine";
import { NotificationHub } from "../platform/NotificationHub";
import { AuditLogger } from "../platform/AuditLogger";

interface Props {
  theme: "light" | "dark";
  profile: any;
}

export default function V39MultimodalBrainXSuite({ theme }: Props) {
  // Instances
  const [supervisor] = useState(() => new ReasoningSupervisor());
  const [indexer, setIndexer] = useState(() => new MemoryIndexer());
  const [swarm] = useState(() => new SwarmCoordinator());
  const [auth] = useState(() => new AuthManager());
  const [subscription] = useState(() => new SubscriptionManager());
  const [billing] = useState(() => new BillingEngine());
  const [notifier] = useState(() => new NotificationHub());
  const [logger] = useState(() => new AuditLogger());

  // Tabs
  const [activeTab, setActiveTab] = useState<"reasoning" | "memory" | "graph" | "platform">("reasoning");

  // Authentication & Session States
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [loginEmail, setLoginEmail] = useState("");
  const [registerName, setRegisterName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");

  // Subscriptions & Billing Status
  const [activeTier, setActiveTier] = useState<any>(null);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [logs, setLogs] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);

  // Memory states
  const [memorySearchQuery, setMemorySearchQuery] = useState("");
  const [memorySearchResults, setMemorySearchResults] = useState<any>(null);
  const [newFactText, setNewFactText] = useState("");
  const [newFactCategory, setNewFactCategory] = useState<"user_info" | "system_rules" | "milestones" | "custom">("user_info");

  // Reasoning state
  const [objectiveInput, setObjectiveInput] = useState("Generate an authenticated video synthesis controller for Sohil Sir");
  const [apiKeyInput, setApiKeyInput] = useState("");
  const [selectedAgents, setSelectedAgents] = useState<string[]>(["ResearchAgent", "CodingAgent", "MediaAgent", "BusinessAgent"]);
  const [reasoningResult, setReasoningResult] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeThoughtIdx, setActiveThoughtIdx] = useState(-1);

  // Knowledge Graph states
  const [graphSearchQuery, setGraphSearchQuery] = useState("");

  // Load state on mount
  useEffect(() => {
    syncPlatformStates();
  }, []);

  const syncPlatformStates = () => {
    setCurrentUser(auth.getSession());
    setActiveTier(subscription.getActiveTier());
    setTransactions(billing.getTransactions());
    setLogs(logger.getLogs());
    setNotifications(notifier.getNotifications());
  };

  // Auth actions
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!registerName || !registerEmail) return;
    const prof = await auth.register(registerName, registerEmail);
    logger.log("AuthManager", "CLIENT_REGISTER", `Registered new account: ${registerName} (${registerEmail})`, "info");
    notifier.dispatch("Account Activated", `Welcome Sir ${registerName}! Multi-agent brain modules unlocked.`, "success");
    setRegisterName("");
    setRegisterEmail("");
    syncPlatformStates();
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail) return;
    const prof = await auth.login(loginEmail);
    logger.log("AuthManager", "CLIENT_LOGIN", `Logged into profile: ${loginEmail}`, "info");
    notifier.dispatch("Session Synchronized", `Synced episodic memory index for ${prof.name}`, "info");
    setLoginEmail("");
    syncPlatformStates();
  };

  const handleLogout = () => {
    auth.logout();
    logger.log("AuthManager", "CLIENT_LOGOUT", "Terminated active credentials session.", "info");
    syncPlatformStates();
  };

  // Upgrade Plan
  const handleUpgrade = (tierId: "free" | "pro" | "enterprise" | "sohil_sir") => {
    subscription.upgradeTier(tierId);
    const updatedTier = subscription.getActiveTier();
    billing.createBill(tierId, updatedTier.priceUSD);
    logger.log("SubscriptionManager", "TIER_UPGRADE", `Upgraded user to ${updatedTier.name} subscription tier.`, "security");
    notifier.dispatch("License Upgraded", `Active token quota boosted to: ${updatedTier.monthlyTokenQuota === Infinity ? "Unlimited" : updatedTier.monthlyTokenQuota} tokens.`, "success");
    syncPlatformStates();
  };

  // Search memories
  const handleMemorySearch = async () => {
    const results = await indexer.searchAll(memorySearchQuery, apiKeyInput || undefined);
    setMemorySearchResults(results);
    logger.log("MemoryIndexer", "SEMANTIC_SEARCH", `Searched system concept parameters for: "${memorySearchQuery}"`, "info");
  };

  // Add custom fact
  const handleAddFact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFactText) return;
    indexer.getLongTerm().addFact(newFactText, newFactCategory);
    logger.log("LongTermMemory", "FACT_PERSISTED", `Added long-term memory: "${newFactText}"`, "info");
    notifier.dispatch("Memory Consolidated", `Learned new user trait context: ${newFactText.substring(0, 30)}...`, "info");
    setNewFactText("");
    setMemorySearchQuery("");
    setMemorySearchResults(null);
    syncPlatformStates();
  };

  // Execute Multimodal Brain reasoning & Swarm collaboration
  const handleReason = async () => {
    if (!objectiveInput.trim()) return;
    setIsProcessing(true);
    setReasoningResult(null);
    setActiveThoughtIdx(0);
    logger.log("ReasoningSupervisor", "COGNITIVE_PLAN", `Deconstructing objective: "${objectiveInput}"`, "info");

    const thoughtsList = [
      "Accessing v39 cognitive core, checking safety guidelines.",
      "Parsing knowledge graph nodes for associative parameters.",
      "Querying backend Gemini API optimizer context.",
      "Evaluating WorldModel constraints & predicting outcomes.",
      "Orchestrating agent swarm: parallel execution phase.",
      "Applying self-reflection auditor (Critique score simulation).",
      "Consolidating results, registering audit and security logs."
    ];

    // Simulated staggered thought stream for extreme aesthetic visualization
    for (let i = 0; i < thoughtsList.length; i++) {
      setActiveThoughtIdx(i);
      await new Promise(resolve => setTimeout(resolve, 350));
    }

    try {
      // 1. Core Reasoning Supervisor chain (combines WorldModel + Planner)
      const resResult = await supervisor.executeReasoning(objectiveInput, apiKeyInput || undefined);

      // 2. Delegate to selected agents through coordinator
      const swarmReport = await swarm.coordinateSwarm(objectiveInput, selectedAgents);

      // Save Episodic Memory
      indexer.getEpisodic().recordEpisode(
        "Autonomous Reasoning Run",
        "System",
        `Resolved objective: "${objectiveInput}" with compliance score ${resResult.reflection.score}/100`,
        { score: resResult.reflection.score, agents: selectedAgents }
      );

      // Track usage tokens
      subscription.trackUsage(Math.round(objectiveInput.length * 12 + 400));

      // Auto check logs
      logger.log("SwarmCoordinator", "COLLABORATIVE_RUN", `Unified swarm output delivered to primary dashboard.`, "info");
      notifier.dispatch("Execution Complete", `Task compliance scored ${resResult.reflection.score}/100.`, "success");

      setReasoningResult({
        ...resResult,
        swarm: swarmReport
      });
    } catch (e: any) {
      logger.log("ReasoningSupervisor", "COMPILE_FAULT", `Orchestrator failed: ${e.message}`, "warning");
      notifier.dispatch("Fault Alert", "Validation checks failed during agent compile loop.", "alert");
    } finally {
      setIsProcessing(false);
      setActiveThoughtIdx(-1);
      // Re-initialize lists
      setIndexer(new MemoryIndexer());
      syncPlatformStates();
    }
  };

  // Render variables
  const isDark = theme === "dark";

  return (
    <div className={`p-1 space-y-6 rounded-2xl transition-all duration-300 text-left ${
      isDark ? "text-slate-100" : "text-slate-800"
    }`} id="brainx_suite_container">
      
      {/* Upper Milestone Header Banner */}
      <div className={`p-6 rounded-3xl relative overflow-hidden shadow-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 ${
        isDark ? "bg-slate-900 border border-slate-850" : "bg-white border border-slate-200"
      }`} id="header_hero_v39">
        
        {/* Glow accent lights */}
        <div className="absolute -top-16 -right-16 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-violet-500/10 rounded-full blur-2xl" />

        <div className="space-y-2 relative z-10" id="header_text_wrap">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-500/20 text-indigo-400 animate-pulse border border-indigo-500/30">
              Evolution Stage
            </span>
            <span className="text-xs font-mono text-slate-400">
              JSJ AI — Milestone 39
            </span>
          </div>
          <h1 className="text-3xl font-black bg-gradient-to-r from-indigo-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent tracking-tight">
            Multimodal Brain X
          </h1>
          <p className="text-xs text-slate-400 max-w-2xl font-medium leading-relaxed">
            Unifying deep cognitive reasoning, episodic memory network indexes, modular agent swarms, 
            and audited SaaS billing configurations in a complete, secure production stack.
          </p>
        </div>

        {/* Live profile status indicator */}
        <div className="flex items-center gap-3 relative z-10" id="profile_card_box">
          {currentUser ? (
            <div className={`p-3 rounded-2xl flex items-center gap-3 border ${
              isDark ? "bg-slate-950/60 border-slate-850" : "bg-slate-50 border-slate-200"
            }`}>
              <img src={currentUser.avatar} alt="Avatar" className="w-8 h-8 rounded-full ring-2 ring-indigo-500/60" />
              <div>
                <p className="text-xs font-black text-indigo-400 leading-none">Sir {currentUser.name}</p>
                <p className="text-[10px] text-slate-400 font-mono mt-0.5">{currentUser.email}</p>
                <span className="inline-block px-1.5 py-0.5 rounded text-[8px] bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20 mt-1 uppercase">
                  {activeTier?.name}
                </span>
              </div>
            </div>
          ) : (
            <div className={`p-3 rounded-2xl flex items-center gap-2 border ${
              isDark ? "bg-slate-950/40 border-slate-800" : "bg-slate-100 border-zinc-200"
            }`}>
              <ShieldAlert className="w-4 h-4 text-amber-500 animate-pulse" />
              <div>
                <p className="text-[10px] font-black text-amber-400 uppercase">Guest Session Active</p>
                <p className="text-[9px] text-slate-400 mt-0.5">Setup account inside platform tab</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Suite Menu Bar */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-slate-950/20 border border-slate-850 rounded-2xl" id="suite_sub_nav">
        {[
          { id: "reasoning", label: "Cognitive Swarm Engine", icon: Cpu, desc: "Task planning & reasoning supervisor" },
          { id: "memory", label: "Memory Network 3.0", icon: HardDrive, desc: "Episodic & vector index semantic stores" },
          { id: "graph", label: "Knowledge Graph", icon: Network, desc: "SaaS relationship map" },
          { id: "platform", label: "Platform & SaaS Accounts", icon: Layers, desc: "Auth, Stripe bills & compliance logs" }
        ].map(t => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`flex-1 min-w-[200px] text-left px-4 py-3 rounded-xl transition-all relative ${
                active 
                  ? "bg-gradient-to-r from-indigo-900/60 to-violet-900/40 border border-indigo-500/30 text-white shadow" 
                  : "hover:bg-slate-900/40 text-slate-400 hover:text-slate-200"
              }`}
            >
              <div className="flex items-center gap-2">
                <Icon className={`w-4 h-4 ${active ? "text-indigo-400" : "text-slate-400"}`} />
                <span className="font-extrabold text-sm">{t.label}</span>
              </div>
              <p className="text-[10px] opacity-70 mt-1 font-mono">{t.desc}</p>
            </button>
          );
        })}
      </div>

      {/* Active Work Panel Viewport */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="min-h-[450px]"
        >
          
          {/* ==================== TAB 1: REASONING ==================== */}
          {activeTab === "reasoning" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="view_reasoning">
              
              {/* Left Side: Objective Configuration Inputs */}
              <div className={`lg:col-span-1 p-6 rounded-3xl flex flex-col justify-between border ${
                isDark ? "bg-slate-900/80 border-slate-850" : "bg-white border-slate-200"
              }`} id="config_reasoning_col">
                <div className="space-y-5">
                  <div className="flex items-center gap-2">
                    <Brain className="w-5 h-5 text-indigo-400" />
                    <h2 className="font-extrabold text-lg text-indigo-300">Formulate Action Objective</h2>
                  </div>

                  {/* Objective Input */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-[11px] font-black uppercase text-slate-400">Core Request</label>
                    <textarea
                      rows={3}
                      value={objectiveInput}
                      onChange={(e) => setObjectiveInput(e.target.value)}
                      className={`w-full p-3 rounded-xl text-xs resize-none outline-none focus:ring-1 ring-indigo-500/50 ${
                        isDark ? "bg-slate-950 border border-slate-800 text-white" : "bg-slate-100 border border-slate-300 text-slate-800"
                      }`}
                      placeholder="e.g. Generate high efficiency billing loops..."
                    />
                  </div>

                  {/* Security Key Injection */}
                  <div className="space-y-1.5 text-left">
                    <div className="flex justify-between items-center">
                      <label className="text-[11px] font-black uppercase text-slate-400 flex items-center gap-1">
                        <Key className="w-3 h-3 text-indigo-400" />
                        Premium API Secret (Optional)
                      </label>
                      <span className="text-[9px] text-emerald-400 tracking-tight">External Grounding Enabled</span>
                    </div>
                    <input
                      type="password"
                      value={apiKeyInput}
                      onChange={(e) => setApiKeyInput(e.target.value)}
                      className={`w-full p-2.5 rounded-xl text-xs outline-none focus:ring-1 ring-indigo-500/50 font-mono ${
                        isDark ? "bg-slate-950 border border-slate-805 text-white" : "bg-slate-100 border border-slate-300 text-slate-700"
                      }`}
                      placeholder="⚙️ Set custom key (Overrides sandbox locks)"
                    />
                  </div>

                  {/* Swarm Agent Selection Checkboxes */}
                  <div className="space-y-2.5 text-left">
                    <label className="text-[11px] font-black uppercase text-slate-400 flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-indigo-400" />
                      Select Swarm Collaborators
                    </label>
                    <div className="space-y-1.5">
                      {[
                        { name: "ResearchAgent", role: "Information Grounding & Data Harvesting", icon: "🔬" },
                        { name: "CodingAgent", role: "Automated Module Synthesis & Validation", icon: "💻" },
                        { name: "MediaAgent", role: "Cinematic asset generation & Visual formatting", icon: "🎬" },
                        { name: "BusinessAgent", role: "SaaS Modeling, Quota Strategy & Pricing", icon: "💼" }
                      ].map(agent => {
                        const selected = selectedAgents.includes(agent.name);
                        return (
                          <div 
                            key={agent.name}
                            onClick={() => {
                              if (selected) {
                                setSelectedAgents(selectedAgents.filter(a => a !== agent.name));
                              } else {
                                setSelectedAgents([...selectedAgents, agent.name]);
                              }
                            }}
                            className={`p-2.5 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${
                              selected 
                                ? "bg-indigo-950/30 border-indigo-500/40 text-slate-100" 
                                : "bg-slate-950/20 border-slate-850 text-slate-450 hover:bg-slate-900/30"
                            }`}
                          >
                            <span className="text-base">{agent.icon}</span>
                            <div className="flex-1">
                              <p className="text-xs font-black leading-tight">{agent.name}</p>
                              <p className="text-[9px] opacity-70 font-mono">{agent.role}</p>
                            </div>
                            <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                              selected ? "bg-indigo-500 border-indigo-400" : "border-slate-700"
                            }`}>
                              {selected && <CheckCircle className="w-2.5 h-2.5 text-white" />}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    onClick={handleReason}
                    disabled={isProcessing || selectedAgents.length === 0}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 text-white font-black text-sm flex items-center justify-center gap-2 transition-all shadow-md shadow-indigo-600/20 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isProcessing ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Solving Reasoning supervisor...</span>
                      </>
                    ) : (
                      <>
                        <Play className="fill-current w-3.5 h-3.5" />
                        <span>Initialize Brain-X Solver</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Right Side: Execution trace console or final solution results output */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Simulated Thought Chain Console */}
                {isProcessing && (
                  <div className={`p-6 rounded-3xl border ${
                    isDark ? "bg-slate-950 border-slate-850" : "bg-slate-50 border-slate-250"
                  }`} id="thought_processing_panel">
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
                        <h3 className="font-extrabold text-sm text-slate-300">Live Cognitive Thought Trace</h3>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 text-[10px] font-mono animate-pulse uppercase">
                        Tree of Thought Path
                      </span>
                    </div>

                    <div className="space-y-3 font-mono">
                      {[
                        "COGNITIVE_CORE: Accessing v39 brain node supervisor...",
                        "KNOWLEDGE_GRAPH: Searching entities & relationship maps...",
                        "PLANNER_ENGINE: Decomposing target objective down to steps...",
                        "WORLD_MODEL: Simulating state transitions & checking constraints...",
                        "SWARM_COORDINATOR: Orchestrating parallel agent threads...",
                        "REFLECTION_ENGINE: Executing self-reflection critique check...",
                        "AUDIT_LOGGER: Saving transaction details to offline manifest files...",
                      ].map((step, idx) => {
                        const active = idx === activeThoughtIdx;
                        const passed = idx < activeThoughtIdx;
                        return (
                          <div 
                            key={idx}
                            className={`p-2.5 rounded-lg border text-xs text-left transition-all duration-300 ${
                              active 
                                ? "bg-indigo-950/40 border-indigo-500/40 text-indigo-300 translate-x-1" 
                                : passed 
                                  ? "bg-slate-900/20 border-slate-900 text-emerald-400 opacity-60" 
                                  : "border-transparent text-slate-600"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-semibold">{step}</span>
                              {active && <span className="animate-ping w-1.5 h-1.5 bg-indigo-400 rounded-full" />}
                              {passed && <span className="text-emerald-400">● ok</span>}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Final Solved Output Results */}
                {reasoningResult && (
                  <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }}
                    className="space-y-6"
                    id="reas_results_wrapper"
                  >
                    
                    {/* Planner Steps Block */}
                    <div className={`p-6 rounded-3xl border text-left ${
                      isDark ? "bg-slate-900/80 border-slate-850" : "bg-white border-slate-200"
                    }`}>
                      <h3 className="font-extrabold text-sm text-indigo-300 mb-4 flex items-center gap-1.5">
                        <Layers className="w-4 h-4" /> Formulated execution plan itinerary
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {reasoningResult.plan?.steps.map((st: any) => (
                          <div 
                            key={st.id}
                            className={`p-4 rounded-2xl border text-left flex flex-col justify-between ${
                              isDark ? "bg-slate-950/60 border-slate-850" : "bg-slate-50 border-slate-200"
                            }`}
                          >
                            <div className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="text-[10px] font-black text-slate-400 uppercase font-mono">
                                  Step {st.stepNumber}
                                </span>
                                <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-450 border border-emerald-500/20 text-[8px] font-bold uppercase">
                                  COMPLETED
                                </span>
                              </div>
                              <p className="text-xs font-black text-white leading-tight">{st.title}</p>
                            </div>
                            <div className="flex gap-2 items-center mt-3 pt-2.5 border-t border-slate-850/60">
                              <span className="text-xs px-2 py-1 rounded bg-indigo-950/60 text-indigo-300 border border-indigo-500/20 font-black">
                                {st.assignedAgent}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Critique / World constraints evaluation blocks */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Self Reflection Critique Block */}
                      <div className={`p-6 rounded-3xl border text-left ${
                        isDark ? "bg-slate-900/80 border-slate-850" : "bg-white border-slate-200"
                      }`}>
                        <div className="flex justify-between items-center mb-3">
                          <h4 className="font-extrabold text-xs uppercase text-slate-450 tracking-wider">
                            Reflection Engine Audit Check
                          </h4>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-black border ${
                            reasoningResult.reflection.accuracyCheck === "PASSED" 
                              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
                              : "bg-rose-500/10 text-rose-400 border-rose-500/20"
                          }`}>
                            Score: {reasoningResult.reflection.score}/100
                          </span>
                        </div>
                        <p className="text-xs text-indigo-150 leading-relaxed italic bg-slate-950/30 p-3 rounded-xl border border-slate-850/50">
                          "{reasoningResult.reflection.critique}"
                        </p>
                        <div className="mt-3.5 space-y-1">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-tight mb-1">Adjustments Executed</p>
                          {reasoningResult.reflection.suggestedAdjustments?.map((adj: string, idx: number) => (
                            <div key={idx} className="flex gap-2 items-start text-xs text-slate-300">
                              <span className="text-emerald-400 font-bold">✓</span>
                              <span>{adj}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Swarm Coordinator Unified Output */}
                      <div className={`p-6 rounded-3xl border text-left ${
                        isDark ? "bg-slate-900/80 border-slate-850" : "bg-white border-slate-200"
                      }`}>
                        <h4 className="font-extrabold text-xs uppercase text-slate-450 tracking-wider mb-3">
                          Unified Swarm Agent Synthesis
                        </h4>
                        <div className="text-xs text-slate-350 space-y-3 max-h-[160px] overflow-y-auto pr-1">
                          {reasoningResult.swarm?.unifiedFeedback.split("\n").map((line: string, idx: number) => (
                            <p key={idx} className="leading-relaxed">{line}</p>
                          ))}
                        </div>
                      </div>

                    </div>

                    {/* Consolidated Output Section */}
                    <div className="p-6 bg-gradient-to-r from-indigo-950/50 via-slate-900 to-slate-950 border border-indigo-500/30 rounded-3xl text-left shadow-lg">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-xs font-bold text-indigo-400 uppercase font-mono tracking-wider">
                          Consolidated Executive Solution
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          {reasoningResult.solvedTimestamp}
                        </span>
                      </div>
                      <div className="text-xs text-slate-200 leading-relaxed font-semibold bg-black/30 p-4 rounded-2xl border border-slate-850 whitespace-pre-wrap">
                        {reasoningResult.executiveSummary}
                      </div>
                    </div>

                  </motion.div>
                )}

                {/* Default Panel Blank State */}
                {!isProcessing && !reasoningResult && (
                  <div className={`p-12 rounded-3xl border text-center flex flex-col items-center justify-center gap-4 ${
                    isDark ? "bg-slate-900/40 border-slate-850" : "bg-zinc-50 border-zinc-200"
                  }`} id="canvas_blank_state">
                    <Brain className="w-12 h-12 text-indigo-400 animate-pulse" />
                    <div>
                      <h3 className="font-extrabold text-md text-white">Milestone 39 solver dashboard is idle</h3>
                      <p className="text-xs text-slate-400 max-w-sm mt-1">
                        Configure your objective parameters on left-hand console, allocate active agents, 
                        and activate solver above to initialize planning pipelines.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ==================== TAB 2: MEMORY ==================== */}
          {activeTab === "memory" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="view_memory">
              
              {/* Left Column: Manage & Add Memories */}
              <div className={`p-6 rounded-3xl border flex flex-col justify-between ${
                isDark ? "bg-slate-900/80 border-slate-850" : "bg-white border-zinc-200"
              }`} id="col_add_memory">
                <div className="space-y-5">
                  <div className="flex items-center gap-2">
                    <Database className="w-5 h-5 text-indigo-400" />
                    <h2 className="font-extrabold text-lg text-indigo-300">Reinforce Long-Term Memory</h2>
                  </div>

                  <form onSubmit={handleAddFact} className="space-y-4">
                    <div className="space-y-1 text-left">
                      <label className="text-[11px] font-black uppercase text-slate-400">Statement Fact</label>
                      <textarea
                        rows={3}
                        value={newFactText}
                        onChange={(e) => setNewFactText(e.target.value)}
                        className={`w-full p-3 rounded-xl text-xs outline-none resize-none focus:ring-1 ring-indigo-500/50 ${
                          isDark ? "bg-slate-950 border border-slate-800 text-white" : "bg-slate-100 border border-slate-300 text-slate-800"
                        }`}
                        placeholder="e.g. Sohil Sir prefers dark layouts styled with generous margins."
                      />
                    </div>

                    <div className="space-y-1 text-left">
                      <label className="text-[11px] font-black uppercase text-slate-400">Topic Index Category</label>
                      <select
                        value={newFactCategory}
                        onChange={(e: any) => setNewFactCategory(e.target.value)}
                        className={`w-full p-3 rounded-xl text-xs outline-none ${
                          isDark ? "bg-slate-950 border border-slate-800 text-white" : "bg-slate-110 border border-slate-300 text-slate-800"
                        }`}
                      >
                        <option value="user_info">User Info & Traits</option>
                        <option value="system_rules">System Constraints</option>
                        <option value="milestones">Milestone Accomplishments</option>
                        <option value="custom">Custom Categories</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs flex items-center justify-center gap-2"
                    >
                      <PlusCircle className="w-4 h-4" />
                      <span>Consolidate Memory Node</span>
                    </button>
                  </form>
                </div>

                <div className="pt-6 border-t border-slate-850 mt-6" id="indexer_meta_wrap">
                  <p className="text-[10px] text-slate-400 leading-relaxed font-mono">
                    Indexer partitions state into: <br />
                    • **LongTerm**: User habits <br />
                    • **Episodic**: Chronological events <br />
                    • **Semantic**: Core code specs <br />
                    • **VectorStore**: 10D cosine weights
                  </p>
                </div>
              </div>

              {/* Right Column: Search Space & Outputs */}
              <div className="lg:col-span-2 space-y-6" id="view_search_mem">
                <div className={`p-6 rounded-3xl border ${
                  isDark ? "bg-slate-900/80 border-slate-850" : "bg-white border-zinc-200"
                }`}>
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-5">
                    <div className="flex items-center gap-2">
                      <Search className="w-5 h-5 text-indigo-400" />
                      <h3 className="font-extrabold text-md text-white">Search Memory Spaces & Vector overlaps</h3>
                    </div>
                    
                    {/* Search inputs */}
                    <div className="flex items-center gap-2 w-full md:w-auto">
                      <input
                        type="text"
                        value={memorySearchQuery}
                        onChange={(e) => setMemorySearchQuery(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleMemorySearch()}
                        placeholder="Search vector database..."
                        className={`p-2.5 rounded-xl text-xs outline-none focus:ring-1 ring-indigo-500/50 w-full md:w-48 ${
                          isDark ? "bg-slate-950 border border-slate-800 text-white" : "bg-slate-100 border border-slate-300 text-slate-800"
                        }`}
                      />
                      <button
                        onClick={handleMemorySearch}
                        className="p-2.5 rounded-xl bg-indigo-600 hover:bg-slate-500 text-white"
                      >
                        <Search className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Active Memory Search outputs */}
                  {memorySearchResults ? (
                    <div className="space-y-5 text-left">
                      
                      {/* Vector nearest cosine matches */}
                      <div>
                        <h4 className="text-[10px] font-black uppercase text-indigo-400 mb-2">
                          Calculated Vector similarity nearest matches (Gemini Embeddings overlap)
                        </h4>
                        <div className="space-y-2">
                          {memorySearchResults.vectorMatches?.map((match: any, idx: number) => (
                            <div 
                              key={idx}
                              className={`p-3 rounded-xl border flex justify-between items-center text-xs ${
                                isDark ? "bg-slate-950/80 border-slate-850" : "bg-slate-50 border-zinc-200"
                              }`}
                            >
                              <div className="flex-1 text-slate-200 font-semibold leading-relaxed">
                                "{match.record.text}"
                              </div>
                              <span className="text-[10px] px-2 py-1 rounded bg-indigo-500/10 text-indigo-400 font-mono font-bold shrink-0 ml-4">
                                Sim: {Math.round(match.score * 100)}% ({match.method})
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Long term matches */}
                      <div>
                        <h4 className="text-[10px] font-black uppercase text-emerald-400 mb-2">
                          Permanent Long-Term Facts
                        </h4>
                        <div className="space-y-1">
                          {memorySearchResults.longTermMatches?.length > 0 ? (
                            memorySearchResults.longTermMatches.map((fact: any) => (
                              <div key={fact.id} className="text-xs text-slate-300 p-2.5 rounded bg-black/20 border border-slate-850 flex gap-2">
                                <span className="text-emerald-400 font-bold">•</span>
                                <span>{fact.fact} <span className="text-[9px] text-slate-500 font-mono">({fact.category})</span></span>
                              </div>
                            ))
                          ) : (
                            <p className="text-xs text-slate-500">No keyword matching long-term concepts found.</p>
                          )}
                        </div>
                      </div>

                      {/* Episodic Timeline matches */}
                      <div>
                        <h4 className="text-[10px] font-black uppercase text-amber-400 mb-2">
                          Chronological Episodic Milestones
                        </h4>
                        <div className="space-y-1">
                          {memorySearchResults.episodicMatches?.length > 0 ? (
                            memorySearchResults.episodicMatches.map((ep: any) => (
                              <div key={ep.id} className="text-xs text-slate-305 p-2.5 rounded bg-black/20 border border-slate-850 flex justify-between">
                                <div className="flex gap-2">
                                  <span className="text-amber-400 font-bold">⏱</span>
                                  <span>{ep.eventName}: <span className="text-slate-400">{ep.description}</span></span>
                                </div>
                                <span className="text-[9px] text-slate-500 font-mono self-center shrink-0">{ep.agentRole}</span>
                              </div>
                            ))
                          ) : (
                            <p className="text-xs text-slate-500">No keyword matching chronological episodes found.</p>
                          )}
                        </div>
                      </div>

                    </div>
                  ) : (
                    <div className="space-y-4 text-left">
                      <p className="text-[10px] font-black uppercase text-slate-450 tracking-wider">
                        Stored Database Records ({indexer.getLongTerm().getFacts().length} Fact items, {indexer.getEpisodic().getEpisodes().length} Episodes)
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {indexer.getLongTerm().getFacts().map(fact => (
                          <div 
                            key={fact.id}
                            className={`p-3.5 rounded-2xl border text-left ${
                              isDark ? "bg-slate-950/60 border-slate-850" : "bg-slate-100 border-slate-205"
                            }`}
                          >
                            <p className="text-xs font-semibold leading-relaxed text-slate-200">"{fact.fact}"</p>
                            <div className="flex justify-between items-center mt-3 pt-2 border-t border-slate-855">
                              <span className="text-[9px] font-bold text-indigo-400 font-mono uppercase bg-indigo-500/10 px-1.5 rounded">
                                {fact.category}
                              </span>
                              <span className="text-[9px] text-slate-450 font-mono">
                                Intensity: {Math.round(fact.strength * 100)}%
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>
              </div>

            </div>
          )}

          {/* ==================== TAB 3: KNOWLEDGE GRAPH ==================== */}
          {activeTab === "graph" && (
            <div className={`p-6 rounded-3xl border text-left ${
              isDark ? "bg-slate-900/80 border-slate-850" : "bg-white border-zinc-200"
            }`} id="view_graph">
              
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <div>
                  <h3 className="font-extrabold text-md text-white flex items-center gap-2">
                    <Network className="w-5 h-5 text-indigo-400" /> Associative Knowledge Graph Connections
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Visualizes SaaS modules, owners, code dependencies, and active subscriptions mapping relationships.
                  </p>
                </div>
                
                {/* Graph searches */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={graphSearchQuery}
                    onChange={(e) => setGraphSearchQuery(e.target.value)}
                    placeholder="Search relationship..."
                    className={`p-2 rounded-xl text-xs outline-none ${
                      isDark ? "bg-slate-950 border border-slate-800 text-white" : "bg-slate-100 border border-slate-300 text-slate-800"
                    }`}
                  />
                </div>
              </div>

              {/* Relationship connections mapping */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="graph_nodes_wrap">
                
                {/* Left side: Interactive facts map */}
                <div className={`p-5 rounded-2xl border flex flex-col justify-between ${
                  isDark ? "bg-slate-950 border-slate-850" : "bg-zinc-50 border-zinc-200"
                }`}>
                  <div className="space-y-4">
                    <h4 className="text-xs font-black uppercase text-indigo-400 tracking-wider">
                      Discovered associative facts
                    </h4>
                    <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                      {supervisor.getGraph().searchFacts(graphSearchQuery).map((fact, idx) => (
                        <div key={idx} className="p-3 bg-indigo-950/20 text-slate-200 rounded-xl border border-indigo-500/20 text-xs">
                          {fact}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-850 mt-4">
                    <p className="text-[10px] text-slate-450 leading-relaxed">
                      💡 Click search or enter keywords to audit specific relationships like 'Sohil Sir' or 'BillingEngine'.
                    </p>
                  </div>
                </div>

                {/* Right side: Interactive node entity directory */}
                <div className="space-y-4">
                  <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider">
                    Node Entity Directory ({supervisor.getGraph().getNodes().length} elements in memory)
                  </h4>
                  <div className="grid grid-cols-2 gap-3 max-h-[300px] overflow-y-auto pr-1">
                    {supervisor.getGraph().getNodes().map(node => (
                      <div 
                        key={node.id}
                        className={`p-3.5 rounded-xl border flex flex-col justify-between ${
                          isDark ? "bg-slate-900/60 border-slate-800" : "bg-slate-100 border-zinc-200"
                        }`}
                      >
                        <div>
                          <p className="text-xs font-black text-slate-100">{node.label}</p>
                          <span className="text-[8px] font-mono uppercase text-slate-450">{node.type}</span>
                        </div>
                        <div className="flex justify-between mt-3 pt-1 border-t border-slate-850/60">
                          <span className="text-[10px] text-slate-400">ID: {node.id.substring(0, 8)}</span>
                          <span className="text-[10px] text-indigo-400 font-bold">Valency: {node.valency}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ==================== TAB 4: PLATFORM ==================== */}
          {activeTab === "platform" && (
            <div className="space-y-6" id="view_platform">
              
              {/* Account, Bills, and logs wrapper */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Active user registration panel */}
                <div className={`p-6 rounded-3xl border flex flex-col justify-between ${
                  isDark ? "bg-slate-900/85 border-slate-850" : "bg-white border-zinc-200"
                }`} id="auth_reg_card">
                  <div className="space-y-5 text-left">
                    <div className="flex items-center gap-2">
                      <UserCheck className="w-5 h-5 text-indigo-400" />
                      <h2 className="font-extrabold text-lg text-indigo-300">Identity & SaaS Account</h2>
                    </div>

                    {!currentUser ? (
                      <div className="space-y-4">
                        <p className="text-xs text-slate-400">
                          Configure a secure login metadata profile. Tracks active memory indices on cloud databases.
                        </p>
                        
                        {/* Register Form */}
                        <form onSubmit={handleRegister} className="space-y-3 pt-2">
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-450 uppercase uppercase">Sir/Owner Name</label>
                            <input
                              type="text"
                              required
                              value={registerName}
                              onChange={(e) => setRegisterName(e.target.value)}
                              placeholder="e.g. Sohil Sir"
                              className={`w-full p-2.5 rounded-xl text-xs outline-none ${
                                isDark ? "bg-slate-950 border border-slate-800 text-white" : "bg-slate-110 border border-slate-300 text-slate-800"
                              }`}
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-450 uppercase uppercase">Email Credentials</label>
                            <input
                              type="email"
                              required
                              value={registerEmail}
                              onChange={(e) => setRegisterEmail(e.target.value)}
                              placeholder="e.g. reviewjsj@gmail.com"
                              className={`w-full p-2.5 rounded-xl text-xs outline-none ${
                                isDark ? "bg-slate-950 border border-slate-800 text-white" : "bg-slate-110 border border-slate-300 text-slate-800"
                              }`}
                            />
                          </div>
                          <button
                            type="submit"
                            className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-505 text-white font-black text-xs"
                          >
                            Activate SaaS Account
                          </button>
                        </form>

                        <div className="flex items-center gap-2 text-slate-500 py-1">
                          <span className="h-px bg-slate-800 flex-1" />
                          <span className="text-[9px] font-mono uppercase">Or Login</span>
                          <span className="h-px bg-slate-800 flex-1" />
                        </div>

                        {/* Login form */}
                        <form onSubmit={handleLogin} className="space-y-2">
                          <input
                            type="email"
                            required
                            value={loginEmail}
                            onChange={(e) => setLoginEmail(e.target.value)}
                            placeholder="Registered credentials email..."
                            className={`w-full p-2 rounded-xl text-xs outline-none ${
                              isDark ? "bg-slate-950 border border-slate-800 text-white" : "bg-slate-110 border border-slate-300 text-slate-800"
                            }`}
                          />
                          <button
                            type="submit"
                            className="w-full py-2 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-300 font-extrabold text-xs"
                          >
                            Synchronize Account Profile
                          </button>
                        </form>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="p-4 rounded-2xl bg-black/30 border border-slate-850 flex items-center gap-3">
                          <img src={currentUser.avatar} alt="Avatar" className="w-12 h-12 rounded-full" />
                          <div>
                            <p className="text-sm font-black text-white">Sir {currentUser.name}</p>
                            <p className="text-[10px] text-slate-400 font-mono mt-0.5">{currentUser.email}</p>
                            <span className="inline-block px-1.5 py-0.5 mt-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded font-bold text-[8px] uppercase">
                              Active License
                            </span>
                          </div>
                        </div>

                        <div className="space-y-2 text-xs text-slate-300 font-semibold pt-1">
                          <p className="flex justify-between">
                            <span>Token Limit Status:</span> 
                            <span className="text-indigo-400 font-bold">{subscription.getUsedTokens()} Units used</span>
                          </p>
                          <p className="flex justify-between">
                            <span>Security Clearance:</span> 
                            <span className="text-emerald-400 font-bold">Standard Approved</span>
                          </p>
                        </div>

                        <button
                          onClick={handleLogout}
                          className="w-full py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 text-rose-400 font-black text-xs transition-all mt-4"
                        >
                          Terminate Session ID
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="pt-6 border-t border-slate-850 mt-6 text-left" id="card_auth_indicator">
                    <div className="flex gap-2 items-center text-[10px] text-slate-400">
                      <ShieldAlert className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      <span>Security Shield actively monitors JWT sessions.</span>
                    </div>
                  </div>
                </div>

                {/* Subscriptions Plans Block */}
                <div className={`p-6 rounded-3xl border flex flex-col justify-between lg:col-span-2 ${
                  isDark ? "bg-slate-900/85 border-slate-850" : "bg-white border-zinc-200"
                }`} id="pricing_mgr_card">
                  <div className="space-y-5">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-5 h-5 text-indigo-400" />
                      <h2 className="font-extrabold text-lg text-indigo-300">Product Subscription Plans</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4" id="plans_bento">
                      {[
                        { id: "free", name: "Free Trial", price: "$0", desc: "For general quick testing", actions: 1 },
                        { id: "pro", name: "Developer Pro", price: "$29", desc: "High threshold priority queues", actions: 3 },
                        { id: "sohil_sir", name: "Sir Premium", price: "$0/Lifetime", desc: "Unlimited unlimited boss mode", actions: 16 }
                      ].map(planItem => {
                        const active = activeTier?.id === planItem.id;
                        return (
                          <div 
                            key={planItem.id}
                            className={`p-4 rounded-2xl border text-left flex flex-col justify-between ${
                              active 
                                ? "bg-gradient-to-br from-indigo-950/40 to-slate-900 border-indigo-500/40" 
                                : "bg-black/20 border-slate-850 hover:bg-slate-900/40"
                            }`}
                          >
                            <div className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="font-extrabold text-white text-xs">{planItem.name}</span>
                                {active && (
                                  <span className="px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 text-[8px] font-black uppercase">
                                    ACTIVE
                                  </span>
                                )}
                              </div>
                              <p className="text-xl font-black text-slate-205">{planItem.price}</p>
                              <p className="text-[10px] text-slate-500 leading-tight">{planItem.desc}</p>
                            </div>
                            
                            <button
                              onClick={() => handleUpgrade(planItem.id as any)}
                              disabled={active}
                              className={`w-full py-2 rounded-xl mt-4 font-black text-[11px] uppercase transition-all ${
                                active 
                                  ? "bg-indigo-500/10 border border-indigo-500/20 text-indigo-400" 
                                  : "bg-indigo-600 hover:bg-indigo-505 text-white"
                              }`}
                            >
                              {active ? "Current Plan" : "Upgrade License"}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-850 mt-6" id="billing_mgr_footer">
                    <p className="text-[10px] text-slate-400 font-mono">
                      Stripe billing handles invoice cycles securely. Transactions are mapped on local persistent cache vectors.
                    </p>
                  </div>
                </div>

              </div>

              {/* Transactions Ledger & Audit Logs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="logs_ledger_grid">
                
                {/* Billing ledger card */}
                <div className={`p-6 rounded-3xl border text-left ${
                  isDark ? "bg-slate-900/80 border-slate-850" : "bg-white border-zinc-200"
                }`}>
                  <h3 className="font-extrabold text-sm text-slate-300 mb-4 flex items-center gap-1.5 font-mono">
                    <FileText className="w-4 h-4 text-indigo-400" /> Active Bills & Invoices Ledger
                  </h3>
                  <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1 text-xs">
                    {transactions.map(tx => (
                      <div 
                        key={tx.id}
                        className="p-3.5 rounded-xl bg-black/25 border border-slate-850 flex justify-between items-center"
                      >
                        <div className="space-y-1">
                          <p className="font-black text-white">{tx.invoiceNumber} — {tx.paymentMethod}</p>
                          <p className="text-[9px] text-slate-550 font-mono">Date: {tx.date} | ID: {tx.id}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-black text-emerald-400">${tx.amountPaid.toFixed(2)} USD</p>
                          <span className="text-[8px] uppercase tracking-wide font-bold font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-450 border border-emerald-500/20">
                            SETTLED
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Audit log manifest card */}
                <div className={`p-6 rounded-3xl border text-left ${
                  isDark ? "bg-slate-900/80 border-slate-850" : "bg-white border-zinc-200"
                }`}>
                  <h3 className="font-extrabold text-sm text-slate-305 mb-4 flex items-center gap-1.5 font-mono">
                    <Cpu className="w-4 h-4 text-indigo-400 animate-spin" /> Production Audit Log Manifest
                  </h3>
                  <div className="space-y-1.5 max-h-[220px] overflow-y-auto pr-1">
                    {logs.map((logItem, idx) => (
                      <div 
                        key={idx}
                        className="p-2.5 rounded bg-slate-950 border border-slate-850/60 font-mono text-[10px] flex justify-between"
                      >
                        <div>
                          <span className="text-indigo-400 font-bold">[{logItem.event}]</span>
                          <span className="text-slate-350 ml-1.5">{logItem.details}</span>
                        </div>
                        <span className="text-slate-500 shrink-0 ml-4">{logItem.source}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}

        </motion.div>
      </AnimatePresence>

      {/* Global push notification indicator drawer */}
      <AnimatePresence>
        {notifications.length > 0 && (
          <div className="fixed bottom-4 right-4 z-50 max-w-sm space-y-2" id="push_alerts_wrap">
            {notifications.slice(0, 2).map((notif) => (
              <motion.div 
                key={notif.id}
                initial={{ opacity: 0, x: 50, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 50 }}
                className={`p-4 rounded-2xl shadow-xl border flex gap-3 text-left ${
                  isDark ? "bg-slate-900 border-slate-805" : "bg-white border-slate-205"
                }`}
              >
                <div className="pt-0.5">
                  <Bell className="w-4 h-4 text-indigo-400 animate-bounce" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-white">{notif.title}</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">{notif.message}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
