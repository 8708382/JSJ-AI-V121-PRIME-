import React, { useState, useEffect } from "react";
import { 
  Brain, Cpu, Layers, HardDrive, Network, Database, 
  Users, Play, ShieldAlert, Sparkles, RefreshCw, Send,
  UserCheck, CreditCard, Bell, FileText, Search, PlusCircle, Trash2, Key, CheckCircle,
  TrendingUp, Activity, Terminal, Shield, Lock, Unlock, Volume2, Mic, Image, Video, Award, Gift,
  Calendar, Check, AlertTriangle, ChevronRight, Zap
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Props {
  theme: "light" | "dark";
  profile: any;
}

export default function V40AutonomousIntelligenceNexus({ theme }: Props) {
  // Tabs
  const [activeTab, setActiveTab] = useState<
    "nexus" | "autonomy" | "internet" | "voice" | "creative" | "security" | "saas" | "monitor"
  >("nexus");

  // General Loading & State Cache
  const [isProcessing, setIsProcessing] = useState(false);
  const [logs, setLogs] = useState<any[]>([]);
  const [skills, setSkills] = useState<any[]>([]);
  const [benchmarks, setBenchmarks] = useState<any[]>([]);
  const [allocations, setAllocations] = useState<any[]>([]);
  const [patterns, setPatterns] = useState<any[]>([]);
  const [monitors, setMonitors] = useState<any[]>([]);

  // 1. Core Cognitive Nexus States
  const [objectiveInput, setObjectiveInput] = useState("Automate database replication and shield enterprise secret keys");
  const [nexusState, setNexusState] = useState<any>(null);
  const [priorityTasks, setPriorityTasks] = useState<any[]>([
    { id: "p1", name: "Encrypt stripe metadata vectors", impact: 9, urgency: 8, score: 8.6, category: "Do First" },
    { id: "p2", name: "Prune episodic records index", impact: 4, urgency: 7, score: 5.2, category: "Delegate" },
    { id: "p3", name: "Upgrade premium subscription layout", impact: 8, urgency: 3, score: 6.0, category: "Schedule" }
  ]);
  const [newTaskName, setNewTaskName] = useState("");
  const [newTaskImpact, setNewTaskImpact] = useState(5);
  const [newTaskUrgency, setNewTaskUrgency] = useState(5);

  // 2. Autonomous Task States
  const [plannedGoal, setPlannedGoal] = useState<any>(null);
  const [workflowNodes, setWorkflowNodes] = useState<any[]>([]);
  const [taskSchedulerList, setTaskSchedulerList] = useState<any[]>([]);
  const [swarmMessages, setSwarmMessages] = useState<any[]>([]);
  const [chatSender, setChatSender] = useState("ResearchAgent");
  const [chatReceiver, setChatReceiver] = useState("CodingAgent");
  const [chatText, setChatText] = useState("");

  // 3. Internet Intelligence States
  const [searchQuery, setSearchQuery] = useState("Milestone 40 specs");
  const [newsFeeds, setNewsFeeds] = useState<any[]>([]);
  const [trendList, setTrendList] = useState<any[]>([]);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [statementToVerify, setStatementToVerify] = useState("Gemini 1.5-flash is stable for production systems");
  const [verificationResult, setVerificationResult] = useState<any>(null);

  // 4. Voice Brain States
  const [ttsInput, setTtsInput] = useState("Welcome back to the Nexus, Sohil Sir. Security parameters are fully locked.");
  const [selectedVoice, setSelectedVoice] = useState("Kore");
  const [ttsAudioUrl, setTtsAudioUrl] = useState<string | null>(null);
  const [emotionText, setEmotionText] = useState("I am absolutely thrilled with the v40 capabilities!");
  const [ emotionResult, setEmotionResult] = useState<any>(null);
  const [clonedSpeakers, setClonedSpeakers] = useState<any[]>([]);
  const [newClonerName, setNewClonerName] = useState("");
  const [clonerPitch, setClonerPitch] = useState(130);

  // 5. Creative Studio States
  const [creativePrompt, setCreativePrompt] = useState("Ultra-detailed blueprint of a quantum computing core, dark neon style");
  const [creativeMime, setCreativeMime] = useState<"image" | "video" | "logo" | "banner">("image");
  const [creativeResult, setCreativeResult] = useState<any>(null);
  const [creativeSize, setCreativeSize] = useState<"512px" | "1K" | "2K">("1K");
  const [creativeRatio, setCreativeRatio] = useState("1:1");

  // 6. Security Sandbox States
  const [secretVault, setSecretVault] = useState<any>({});
  const [threatAlerts, setThreatAlerts] = useState<any[]>([]);
  const [plainToEncrypt, setPlainToEncrypt] = useState("Sohil_Sir_Super_Password_999_Core");
  const [encryptedValue, setEncryptedValue] = useState("");
  const [cipherToDecrypt, setCipherToDecrypt] = useState("");
  const [decryptedValue, setDecryptedValue] = useState("");

  // 7. SaaS Revenue States
  const [saasTiers, setSaasTiers] = useState<any[]>([]);
  const [activeTier, setActiveTier] = useState<any>(null);
  const [saasMetrics, setSaasMetrics] = useState<any>(null);
  const [referrals, setReferrals] = useState<any[]>([]);
  const [affiliateCode, setAffiliateCode] = useState("SOHIL_VIP_COGNITIVE");
  const [affiliateLinks, setAffiliateLinks] = useState<any[]>([]);

  // Fetch all core parameters on mount
  useEffect(() => {
    fetchAnalytics();
    fetchSearchAndTrends();
    fetchMemoryAndDatabase();
    fetchSecurityVault();
    fetchSaaSTiers();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await fetch("/api/v40/analytics");
      const data = await res.json();
      setSkills(data.skills || []);
      setBenchmarks(data.benchmarks || []);
      setAllocations(data.allocations || []);
      setPatterns(data.patterns || []);
      setMonitors(data.monitors || []);
    } catch (e) {
      console.error("Data metrics fetch error", e);
    }
  };

  const fetchSearchAndTrends = async () => {
    try {
      const res = await fetch("/api/v40/search", { method: "POST", headers: { "Content-Type": "application/json" } });
      const data = await res.json();
      setNewsFeeds(data.news || []);
      setTrendList(data.trends || []);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchMemoryAndDatabase = async () => {
    try {
      const res = await fetch("/api/v40/memory", { method: "POST", headers: { "Content-Type": "application/json" } });
      const data = await res.json();
      setLogs(data.episodes || []);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchSecurityVault = async () => {
    try {
      const res = await fetch("/api/v40/security", { method: "POST", headers: { "Content-Type": "application/json" } });
      const data = await res.json();
      setSecretVault(data.secrets || {});
      setThreatAlerts(data.alerts || []);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchSaaSTiers = async () => {
    try {
      const res = await fetch("/api/v40/subscription", { method: "POST", headers: { "Content-Type": "application/json" } });
      const data = await res.json();
      setSaasTiers(data.tiers || []);
      setActiveTier(data.activeTier || null);
      setSaasMetrics(data.metrics || null);
      setReferrals(data.referrals || []);
      setAffiliateLinks(data.links || []);
    } catch (e) {
      console.error(e);
    }
  };

  // Evaluate Nexus Brain
  const handleNexusBrainEvaluate = async () => {
    if (!objectiveInput.trim()) return;
    setIsProcessing(true);
    setNexusState(null);
    try {
      const res = await fetch("/api/v40/nexus", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ objective: objectiveInput })
      });
      const data = await res.json();
      setNexusState(data);
      // Refresh skills growth on complete
      fetchAnalytics();
    } catch (e) {
      console.error(e);
    } finally {
      setIsProcessing(false);
    }
  };

  // Add Task Priority Matrix entry
  const handleAddNewTaskPriority = () => {
    if (!newTaskName.trim()) return;
    const impactVal = Number(newTaskImpact);
    const urgencyVal = Number(newTaskUrgency);
    const scoreVal = Math.round((impactVal * 0.6 + urgencyVal * 0.4) * 10) / 10;
    
    let category: "Do First" | "Schedule" | "Delegate" | "Eliminate" = "Do First";
    if (impactVal >= 5 && urgencyVal >= 5) category = "Do First";
    else if (impactVal >= 5 && urgencyVal < 5) category = "Schedule";
    else if (impactVal < 5 && urgencyVal >= 5) category = "Delegate";
    else category = "Eliminate";

    const updated = [
      ...priorityTasks,
      { id: `priority_${Date.now()}`, name: newTaskName, impact: impactVal, urgency: urgencyVal, score: scoreVal, category }
    ];
    setPriorityTasks(updated);
    setNewTaskName("");
  };

  // Autonomous planning
  const handleAutonomousPlanning = async () => {
    try {
      const res = await fetch("/api/v40/autonomous", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "plan", objective: objectiveInput })
      });
      const data = await res.json();
      setPlannedGoal(data.goal);
      setWorkflowNodes(data.goal.steps);
    } catch (e) {
      console.error(e);
    }
  };

  // Send Swarm Telegram Messenger message
  const handleSendSwarmMessage = async () => {
    if (!chatText.trim()) return;
    try {
      const res = await fetch("/api/v40/autonomous", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "sendMessage",
          payload: { sender: chatSender, receiver: chatReceiver, text: chatText }
        })
      });
      const data = await res.json();
      setSwarmMessages(data.messages || []);
      setChatText("");
    } catch (e) {
      console.error(e);
    }
  };

  // Website Search Query Grounding
  const handleGroundingSearch = async () => {
    if (!searchQuery.trim()) return;
    try {
      const res = await fetch("/api/v40/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: searchQuery })
      });
      const data = await res.json();
      setSearchResults(data.sources || []);
    } catch (e) {
      console.error(e);
    }
  };

  // Search Fact Verify
  const handleFactVerification = async () => {
    if (!statementToVerify.trim()) return;
    try {
      const res = await fetch("/api/v40/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ statement: statementToVerify })
      });
      const data = await res.json();
      setVerificationResult(data.factCheck);
    } catch (e) {
      console.error(e);
    }
  };

  // Convert script to standard TTS speak wav audio
  const handleSynthesizeText = async () => {
    if (!ttsInput.trim()) return;
    try {
      const res = await fetch("/api/v40/voice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: ttsInput, voiceName: selectedVoice })
      });
      const data = await res.json();
      if (data.base64Audio) {
        setTtsAudioUrl(`data:audio/wav;base64,${data.base64Audio}`);
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Parse emotive markers in voice scripts
  const handleEmotionAuditor = async () => {
    if (!emotionText.trim()) return;
    try {
      const res = await fetch("/api/v40/voice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "emotion", text: emotionText })
      });
      const data = await res.json();
      setEmotionResult(data.emotion);
    } catch (e) {
      console.error(e);
    }
  };

  // Register cloned voice speaker node
  const handleVoiceClonerRegister = async () => {
    if (!newClonerName.trim()) return;
    try {
      const res = await fetch("/api/v40/voice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "clone", text: newClonerName })
      });
      const data = await res.json();
      setClonedSpeakers(data.list || []);
      setNewClonerName("");
    } catch (e) {
      console.error(e);
    }
  };

  // Generate creative assets (images or videos)
  const handleSynthesisCreativeAsset = async () => {
    if (!creativePrompt.trim()) return;
    setIsProcessing(true);
    setCreativeResult(null);
    try {
      const endpoint = creativeMime === "video" ? "/api/v40/video" : "/api/v40/image";
      const payload = creativeMime === "video" 
        ? { prompt: creativePrompt, duration: 7 } 
        : { prompt: creativePrompt, size: creativeSize, ratio: creativeRatio };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      setCreativeResult(data.media);
    } catch (e) {
      console.error(e);
    } finally {
      setIsProcessing(false);
    }
  };

  // Encrypt plaintext securely
  const handleCipherEncrypt = async () => {
    if (!plainToEncrypt.trim()) return;
    try {
      const res = await fetch("/api/v40/security", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "encrypt", text: plainToEncrypt })
      });
      const data = await res.json();
      setEncryptedValue(data.ciphertext);
      setCipherToDecrypt(data.ciphertext);
    } catch (e) {
      console.error(e);
    }
  };

  // Decrypt cipher securely
  const handleCipherDecrypt = async () => {
    if (!cipherToDecrypt.trim()) return;
    try {
      const res = await fetch("/api/v40/security", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "decrypt", text: cipherToDecrypt })
      });
      const data = await res.json();
      setDecryptedValue(data.plaintext);
    } catch (e) {
      console.error(e);
    }
  };

  // Key lock states of secret vault
  const handleToggleVaultKeyLock = async (secretKey: string, currentLockState: boolean) => {
    try {
      const res = await fetch("/api/v40/security", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "lock", key: secretKey, isLocked: !currentLockState })
      });
      const data = await res.json();
      setSecretVault(data.secrets || {});
    } catch (e) {
      console.error(e);
    }
  };

  // SaaS billing tiers togglers
  const handleUpgradeBillingTiers = async (tierId: string) => {
    try {
      const res = await fetch("/api/v40/subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "upgrade", tierId })
      });
      const data = await res.json();
      setActiveTier(data.activeTier);
      fetchSaaSTiers();
    } catch (e) {
      console.error(e);
    }
  };

  // Generate affiliate tracking tags
  const handleAffiliateTagDesign = async () => {
    if (!affiliateCode.trim()) return;
    try {
      const res = await fetch("/api/v40/subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "affiliate", code: affiliateCode })
      });
      const data = await res.json();
      setAffiliateLinks(data.links || []);
      setAffiliateCode("");
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="p-1 space-y-6 rounded-3xl transition-all duration-300 text-left" id="autonomous_nexus_master_box">
      
      {/* Upper Milestone Header Banner */}
      <div className={`p-6 rounded-3xl relative overflow-hidden shadow-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border ${
        theme === "dark" 
          ? "bg-slate-900/90 border-slate-800 text-white" 
          : "bg-white border-zinc-200 text-zinc-800"
      }`} id="banner_v40_super">
        
        {/* Glow accent lights */}
        <div className="absolute -top-16 -right-16 w-52 h-52 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-16 -left-16 w-40 h-40 bg-teal-500/10 rounded-full blur-2xl" />

        <div className="space-y-2 relative z-10" id="v40_banner_head">
          <div className="flex items-center gap-2">
            <span className="px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-gradient-to-r from-emerald-600 to-indigo-650 text-emerald-100 animate-pulse border border-emerald-500/20">
              Nexus Master v40
            </span>
            <span className="text-xs font-mono text-slate-400">
              JSJ AI — Autonomous Level 98
            </span>
          </div>
          <h1 className="text-3xl font-black bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent tracking-tight">
            Autonomous Intelligence Nexus
          </h1>
          <p className="text-xs text-slate-400 max-w-2xl font-medium leading-relaxed">
            Unifying self-learning evolution algorithms, multi-step autonomous workflows, live search grounding grids, 
            voice acoustic cloning networks, cryptographic secure vaults, and scalable SaaS reward matrices.
          </p>
        </div>

        {/* Level indicator */}
        <div className="flex items-center gap-3 relative z-10" id="header_level_panel">
          <div className={`p-3 rounded-2xl flex items-center gap-3 border ${
            theme === "dark" ? "bg-slate-950/80 border-slate-850" : "bg-zinc-50 border-zinc-200"
          }`}>
            <Brain className="w-8 h-8 text-emerald-400 animate-pulse" />
            <div>
              <p className="text-[10px] font-semibold text-slate-400 leading-none">Intelligence Ratio</p>
              <p className="text-xl font-black text-emerald-400 mt-1">98%</p>
              <span className="inline-block text-[8px] bg-emerald-500/10 text-emerald-400 px-1 py-0.5 rounded border border-emerald-500/20 font-bold mt-1 uppercase">
                Active Production
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Suite Menu Bar Nav */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2 p-1.5 bg-slate-950/20 border border-slate-850 rounded-2xl" id="v40_main_nav_tabs">
        {[
          { id: "nexus", label: "Nexus Core", icon: Brain, color: "text-emerald-400" },
          { id: "autonomy", label: "DAG Swarm", icon: Cpu, color: "text-blue-400" },
          { id: "internet", label: "Web Intelligence", icon: Search, color: "text-cyan-400" },
          { id: "voice", label: "Voice Brain", icon: Volume2, color: "text-indigo-400" },
          { id: "creative", label: "Creative Studio", icon: Image, color: "text-purple-400" },
          { id: "security", label: "Fortress Vault", icon: Shield, color: "text-red-400" },
          { id: "saas", label: "SaaS Rev", icon: CreditCard, color: "text-teal-400" },
          { id: "monitor", label: "Command Center", icon: Activity, color: "text-amber-400" }
        ].map(t => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all border text-center ${
                active 
                  ? "bg-gradient-to-br from-slate-900 to-indigo-950/40 border-emerald-500/30 text-white shadow shadow-emerald-500/10" 
                  : "hover:bg-slate-900/40 border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              <Icon className={`w-5 h-5 mb-1 ${active ? "text-emerald-400" : "text-slate-400"}`} />
              <span className="font-extrabold text-[10px] tracking-wide truncate w-full">{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* WORKSPACE PREVIEW BOXES */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.15 }}
          className={`p-6 rounded-3xl border shadow-xl ${
            theme === "dark" ? "bg-slate-900 border-slate-850" : "bg-white border-zinc-200"
          }`}
          id="workspace_view_port"
        >
          {/* TAB 1: NEXUS CORE BRAIN */}
          {activeTab === "nexus" && (
            <div className="space-y-6" id="nexus_core_tab_view">
              <div className="flex flex-col md:flex-row gap-6">
                
                {/* Left hand objective evaluator */}
                <div className="flex-1 space-y-4">
                  <div className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-emerald-400 animate-pulse" />
                    <h3 className="text-lg font-bold">Nexus Cognitive Supervisor</h3>
                  </div>
                  <p className="text-xs text-slate-400">
                    Input a highly complex, multi-layered enterprise task. The Decision Engine auto-extracts routing paths, 
                    ranks compliance scores, and computes execution time matrices.
                  </p>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Active Target Objective</label>
                    <textarea 
                      value={objectiveInput}
                      onChange={(e) => setObjectiveInput(e.target.value)}
                      className={`w-full p-3 rounded-xl border text-xs font-mono focus:outline-none focus:ring-1 ${
                        theme === "dark" ? "bg-slate-950/80 border-slate-800 text-emerald-100 focus:ring-emerald-500" : "bg-zinc-50 border-zinc-200 text-zinc-900 focus:ring-zinc-400"
                      }`}
                      placeholder="Write your target mission strategy here..."
                      rows={3}
                    />
                  </div>

                  <button
                    onClick={handleNexusBrainEvaluate}
                    disabled={isProcessing}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-indigo-750 hover:from-emerald-700 text-white font-extrabold text-xs tracking-wider transition-all shadow flex items-center justify-center gap-2"
                  >
                    {isProcessing ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        Analyzing Cognitive Vectors...
                      </>
                    ) : (
                      <>
                        <Brain className="w-4 h-4" />
                        Trigger Cognitive Fusion
                      </>
                    )}
                  </button>

                  {/* Nexus Result Output */}
                  {nexusState && (
                    <div className={`p-4 rounded-2xl border space-y-3 ${
                      theme === "dark" ? "bg-slate-950/60 border-emerald-500/20" : "bg-emerald-50/20 border-emerald-200"
                    }`}>
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Cognitive Itinerary Extracted</span>
                        <span className="text-xs font-mono text-slate-400">Time: {nexusState.executionTimeMs}ms</span>
                      </div>
                      
                      <div className="space-y-2">
                        {nexusState.actions?.map((act: any, idx: number) => (
                          <div key={act.id} className="flex justify-between items-center p-2 rounded-lg bg-slate-900/40 border border-slate-850 text-xs">
                            <div className="flex items-center gap-2">
                              <span className="text-[9px] font-bold text-slate-500 bg-slate-800/80 px-1.5 py-0.5 rounded-md font-mono">{idx + 1}</span>
                              <span className="font-semibold text-slate-200">{act.label}</span>
                            </div>
                            <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded-md">Conf: {Math.round(act.confidence * 100)}%</span>
                          </div>
                        ))}
                      </div>

                      <div className="p-3 bg-indigo-500/5 rounded-xl border border-indigo-500/10 flex justify-between items-center">
                        <span className="text-xs text-slate-400">Global Nexus Alignment Score:</span>
                        <span className="text-sm font-black text-emerald-400">{nexusState.complianceScore}/100</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right hand Task Priority Matrix */}
                <div className="w-full md:w-[350px] space-y-4 border-t md:border-t-0 md:border-l border-slate-800/60 pt-4 md:pt-0 md:pl-6">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-emerald-400" />
                    <h4 className="text-sm font-black">Dynamic Priority Matrix</h4>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Schedules tasks into categories (Do First/Schedule/Delegate/Eliminate) using impact and urgency weights.
                  </p>

                  {/* Tasks List */}
                  <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                    {priorityTasks.map(task => (
                      <div key={task.id} className="p-2.5 rounded-xl border border-slate-850/60 bg-slate-900/10 flex justify-between items-center text-[11px]">
                        <div>
                          <p className="font-semibold text-slate-200">{task.name}</p>
                          <span className={`inline-block text-[8px] font-black uppercase tracking-wider px-1 py-0.5 rounded mt-1 ${
                            task.category === "Do First" ? "bg-red-500/10 text-red-400" :
                            task.category === "Schedule" ? "bg-blue-500/10 text-blue-400" :
                            task.category === "Delegate" ? "bg-yellow-500/10 text-yellow-400" :
                            "bg-gray-500/10 text-gray-400"
                          }`}>
                            {task.category}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-slate-400">Score: {task.score}</span>
                      </div>
                    ))}
                  </div>

                  {/* Add matrix task */}
                  <div className="p-3 bg-slate-950/30 rounded-xl border border-slate-850/60 space-y-3">
                    <input 
                      type="text"
                      value={newTaskName}
                      onChange={(e) => setNewTaskName(e.target.value)}
                      placeholder="Add task to priorities map..."
                      className="w-full p-2 rounded-lg border text-[11px] bg-slate-950/60 border-slate-800 text-slate-200 focus:outline-none"
                    />

                    <div className="grid grid-cols-2 gap-2 text-[10px]">
                      <div>
                        <span className="text-slate-400 block mb-1">Impact ({newTaskImpact}/10)</span>
                        <input 
                          type="range" min="1" max="10" 
                          value={newTaskImpact}
                          onChange={(e) => setNewTaskImpact(Number(e.target.value))}
                          className="w-full accent-emerald-500"
                        />
                      </div>
                      <div>
                        <span className="text-slate-400 block mb-1">Urgency ({newTaskUrgency}/10)</span>
                        <input 
                          type="range" min="1" max="10" 
                          value={newTaskUrgency}
                          onChange={(e) => setNewTaskUrgency(Number(e.target.value))}
                          className="w-full accent-emerald-500"
                        />
                      </div>
                    </div>

                    <button
                      onClick={handleAddNewTaskPriority}
                      className="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-white font-extrabold text-[10px] transition-all flex items-center justify-center gap-1"
                    >
                      <PlusCircle className="w-3.5 h-3.5 text-emerald-400" />
                      Add Task Matrix Node
                    </button>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 2: AUTONOMOUS TASK DAG */}
          {activeTab === "autonomy" && (
            <div className="space-y-6" id="autonomy_tab_view">
              <div className="flex flex-col md:flex-row gap-6">
                
                {/* Left side Graph visualizer */}
                <div className="flex-1 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Cpu className="w-5 h-5 text-blue-400" />
                      <h3 className="text-lg font-bold">Autonomous Swarm DAG</h3>
                    </div>
                    <button
                      onClick={handleAutonomousPlanning}
                      className="px-3 py-1 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded-lg text-xs font-semibold border border-blue-500/20 transition-all flex items-center gap-1"
                    >
                      <RefreshCw className="w-3 h-3" />
                      Inspect Pipeline Grid
                    </button>
                  </div>
                  <p className="text-xs text-slate-400">
                    A visual layout displaying parallel agent dependencies. Realize seamless retry mechanisms on failures 
                    under high latency.
                  </p>

                  <div className="space-y-3 relative">
                    {workflowNodes.length > 0 ? (
                      workflowNodes.map((node: any, idx: number) => (
                        <div key={node.id} className={`p-3 rounded-2xl border flex items-center justify-between bg-slate-900/20 ${
                          theme === "dark" ? "border-slate-800" : "border-zinc-200"
                        }`}>
                          <div className="flex items-center gap-3">
                            <span className="text-[10px] font-mono text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full">
                              Step {idx + 1}
                            </span>
                            <div>
                              <p className="text-xs font-semibold text-slate-200">{node.description}</p>
                              <span className="text-[9px] text-slate-500 mt-0.5 block font-mono">Assigned to: {node.assignedAgent}</span>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full uppercase">Pending</span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-8 text-center bg-slate-950/20 border border-dashed border-slate-800 rounded-2xl">
                        <AlertTriangle className="w-8 h-8 text-slate-600 mx-auto mb-2 animate-bounce" />
                        <p className="text-xs text-slate-500">No active autonomous pipelines generated. Click "Inspect Pipeline Grid" to plan.</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right side Swarm telegram logs */}
                <div className="w-full md:w-[360px] space-y-4 border-t md:border-t-0 md:border-l border-slate-800/60 pt-4 md:pt-0 md:pl-6 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-blue-400 animate-pulse" />
                      <h4 className="text-sm font-black text-slate-200">Swarm Telemetry Chat</h4>
                    </div>

                    {/* Chat Logs Window */}
                    <div className="p-3 bg-slate-950/60 border border-slate-850 rounded-2xl space-y-2 h-[180px] overflow-y-auto text-[10px] pr-1">
                      {swarmMessages.map((msg: any) => (
                        <div key={msg.id} className="p-2 rounded-xl bg-slate-900/60 border border-slate-850/60">
                          <div className="flex justify-between font-bold text-[9px]">
                            <span className="text-blue-400">{msg.sender} ➔ {msg.receiver}</span>
                            <span className="text-slate-500 font-mono">{msg.timestamp}</span>
                          </div>
                          <p className="text-slate-350 mt-1">{msg.text}</p>
                        </div>
                      ))}
                      {swarmMessages.length === 0 && (
                        <div className="text-center text-slate-500 py-8">
                          Send a message to watch coordinated agent telegrams.
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Input form */}
                  <div className="space-y-2 pt-2">
                    <div className="grid grid-cols-2 gap-2 text-[9px]">
                      <select 
                        value={chatSender}
                        onChange={(e) => setChatSender(e.target.value)}
                        className="p-1 px-2 border rounded-lg bg-slate-950 border-slate-800 text-slate-300"
                      >
                        <option value="ResearchAgent">ResearchAgent</option>
                        <option value="CodingAgent">CodingAgent</option>
                        <option value="SecurityAgent">SecurityAgent</option>
                      </select>
                      <select 
                        value={chatReceiver}
                        onChange={(e) => setChatReceiver(e.target.value)}
                        className="p-1 px-2 border rounded-lg bg-slate-950 border-slate-800 text-slate-300"
                      >
                        <option value="CodingAgent">CodingAgent</option>
                        <option value="SecurityAgent">SecurityAgent</option>
                        <option value="IntegratorAgent">IntegratorAgent</option>
                      </select>
                    </div>

                    <div className="flex gap-1.5">
                      <input 
                        type="text"
                        value={chatText}
                        onChange={(e) => setChatText(e.target.value)}
                        placeholder="Say something to the agent..."
                        className="flex-1 p-2 border rounded-xl text-xs bg-slate-950 border-slate-850 text-slate-100 placeholder-slate-500"
                      />
                      <button
                        onClick={handleSendSwarmMessage}
                        className="p-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition-all flex items-center justify-center"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 3: LIVE INTERNET INTELLIGENCE */}
          {activeTab === "internet" && (
            <div className="space-y-6" id="internet_tab_view">
              <div className="flex flex-col md:flex-row gap-6">
                
                {/* News Feeds & Searched grounding */}
                <div className="flex-1 space-y-4">
                  <div className="flex items-center gap-2">
                    <Search className="w-5 h-5 text-cyan-400" />
                    <h3 className="text-lg font-bold">Live Search Grounding</h3>
                  </div>

                  <div className="flex gap-2">
                    <input 
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Ask the web anything (momentum, reports, coordinates)..."
                      className="flex-1 p-2.5 rounded-xl border text-xs bg-slate-950 border-slate-850 text-slate-100"
                    />
                    <button
                      onClick={handleGroundingSearch}
                      className="px-4 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-750 hover:from-cyan-700 text-white text-xs font-black tracking-widest"
                    >
                      Search Grid
                    </button>
                  </div>

                  <div className="space-y-2">
                    {searchResults.map((src, idx) => (
                      <div key={idx} className="p-3 rounded-2xl bg-slate-900/40 border border-slate-850/60 space-y-1">
                        <div className="flex justify-between items-center text-[10px]">
                          <span className="text-cyan-400 font-extrabold font-mono uppercase">Ref Source #{idx + 1}</span>
                          <a href={src.url} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-slate-350 underline truncate max-w-[200px]">{src.url}</a>
                        </div>
                        <h4 className="text-xs font-black text-slate-200 mt-1">{src.title}</h4>
                        <p className="text-[11px] text-slate-400 leading-relaxed mt-0.5">{src.snippet}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right hand verify statements */}
                <div className="w-full md:w-[350px] space-y-4 border-t md:border-t-0 md:border-l border-slate-800/60 pt-4 md:pt-0 md:pl-6">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-cyan-400" />
                    <h4 className="text-sm font-black">Interactive Fact Checker</h4>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Verify compliance statements against global intelligence directives.
                  </p>

                  <div className="space-y-2">
                    <input 
                      type="text"
                      value={statementToVerify}
                      onChange={(e) => setStatementToVerify(e.target.value)}
                      className="w-full p-2 rounded-xl border text-[11px] bg-slate-950 border-slate-850 text-slate-200 focus:outline-none"
                    />

                    <button
                      onClick={handleFactVerification}
                      className="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-white font-extrabold text-[10px] transition-all"
                    >
                      Authenticate Truth Coordinates
                    </button>
                  </div>

                  {verificationResult && (
                    <div className={`p-3 rounded-xl border space-y-1 text-xs ${
                      verificationResult.isCredible ? "bg-emerald-500/10 border-emerald-500/20" : "bg-red-500/10 border-red-500/20"
                    }`}>
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] font-black uppercase">Credibility Rating:</span>
                        <span className={`font-mono font-black ${verificationResult.isCredible ? "text-emerald-400" : "text-red-400"}`}>
                          {verificationResult.score}%
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-300 leading-relaxed mt-1">{verificationResult.justification}</p>
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* TAB 4: VOICE BRAIN */}
          {activeTab === "voice" && (
            <div className="space-y-6" id="voice_tab_view">
              <div className="flex flex-col md:flex-row gap-6">
                
                {/* Speak and cloned speakers */}
                <div className="flex-1 space-y-4">
                  <div className="flex items-center gap-2">
                    <Volume2 className="w-5 h-5 text-indigo-400 animate-pulse" />
                    <h3 className="text-lg font-bold">Acoustic Speech & Emotion Parser</h3>
                  </div>

                  <div className="space-y-2">
                    <textarea 
                      value={ttsInput}
                      onChange={(e) => setTtsInput(e.target.value)}
                      className="w-full p-2.5 rounded-xl border text-xs bg-slate-950 border-slate-850 text-slate-200 font-mono"
                      rows={2}
                    />

                    <div className="flex gap-2">
                      <select 
                        value={selectedVoice}
                        onChange={(e) => setSelectedVoice(e.target.value)}
                        className="p-1 px-3 rounded-lg border bg-slate-950 border-slate-850 text-xs text-slate-300"
                      >
                        <option value="Kore">Kore Voice (Female)</option>
                        <option value="Puck">Puck Voice (Male)</option>
                        <option value="Zephyr">Zephyr Voice (Whisper)</option>
                      </select>

                      <button
                        onClick={handleSynthesizeText}
                        className="flex-1 py-1.5 rounded-xl bg-indigo-650 hover:bg-indigo-700 text-white font-extrabold text-xs transition-all flex items-center justify-center gap-1.5"
                      >
                        <Mic className="w-3.5 h-3.5" />
                        Synthesize Waveform
                      </button>
                    </div>
                  </div>

                  {ttsAudioUrl && (
                    <div className="p-3 rounded-xl bg-indigo-500/5 border border-indigo-500/15 flex items-center gap-3">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                      <span className="text-[10px] font-mono text-slate-400">Audio ready:</span>
                      <audio src={ttsAudioUrl} controls className="h-6 flex-1 accent-indigo-500" />
                    </div>
                  )}
                </div>

                {/* Right side emotion auditor & Cloner */}
                <div className="w-full md:w-[350px] space-y-4 border-t md:border-t-0 md:border-l border-slate-800/60 pt-4 md:pt-0 md:pl-6">
                  <div className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-indigo-400" />
                    <h4 className="text-sm font-black">Affective Emotion Auditor</h4>
                  </div>
                  
                  <div className="space-y-2">
                    <input 
                      type="text"
                      value={emotionText}
                      onChange={(e) => setEmotionText(e.target.value)}
                      className="w-full p-2 rounded-xl border text-[11px] bg-slate-950 border-slate-850 text-slate-200"
                    />
                    <button
                      onClick={handleEmotionAuditor}
                      className="w-full py-1 rounded-lg bg-slate-800 hover:bg-slate-755 text-white font-bold text-[10px]"
                    >
                      Parse Emotion Pitch Variance
                    </button>
                  </div>

                  {emotionResult && (
                    <div className="p-2.5 rounded-xl border border-slate-850 bg-slate-950/40 text-[11px] flex justify-between items-center">
                      <span className="text-slate-400">Identified Emotion:</span>
                      <span className="font-extrabold text-indigo-400 uppercase tracking-widest">{emotionResult.emotion}</span>
                    </div>
                  )}

                  {/* Clone Preset Registrator */}
                  <div className="p-3 bg-slate-950/40 border border-slate-850 rounded-2xl space-y-2">
                    <span className="text-[9px] font-black uppercase text-slate-400 tracking-wider">Natural Voice cloning</span>
                    <div className="flex gap-2">
                      <input 
                        type="text"
                        value={newClonerName}
                        onChange={(e) => setNewClonerName(e.target.value)}
                        placeholder="Register clonable speaker..."
                        className="flex-1 p-1.5 rounded-lg border text-[10px] bg-slate-950 border-slate-800 text-slate-100"
                      />
                      <button
                        onClick={handleVoiceClonerRegister}
                        className="p-1 px-3 bg-indigo-650 hover:bg-indigo-700 text-white rounded-lg text-[9px] font-bold"
                      >
                        Clone
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 5: AI CREATIVE STUDIO PRO */}
          {activeTab === "creative" && (
            <div className="space-y-6" id="creative_tab_view">
              <div className="flex flex-col md:flex-row gap-6">
                
                {/* Control sliders */}
                <div className="flex-1 space-y-4">
                  <div className="flex items-center gap-2">
                    <Image className="w-5 h-5 text-purple-400" />
                    <h3 className="text-lg font-bold">Creative Synthesis Engine</h3>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Asset prompt</span>
                      <textarea 
                        value={creativePrompt}
                        onChange={(e) => setCreativePrompt(e.target.value)}
                        className="w-full p-2.5 rounded-xl border text-xs bg-slate-950 border-slate-850 text-slate-100 font-mono"
                        rows={2}
                      />
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-[10px]">
                      <div>
                        <span className="text-slate-400 block mb-1">Asset Mime</span>
                        <select 
                          value={creativeMime}
                          onChange={(e) => setCreativeMime(e.target.value as any)}
                          className="w-full p-1.5 border rounded-lg bg-slate-950 border-slate-800 text-slate-300"
                        >
                          <option value="image">PNG Artwork</option>
                          <option value="video">Veo MP4 Video</option>
                          <option value="logo">Geometric Logo</option>
                          <option value="banner">Social Banner</option>
                        </select>
                      </div>

                      <div>
                        <span className="text-slate-400 block mb-1">Fidelity Size</span>
                        <select 
                          value={creativeSize}
                          onChange={(e) => setCreativeSize(e.target.value as any)}
                          className="p-1.5 w-full border rounded-lg bg-slate-950 border-slate-800 text-slate-300"
                        >
                          <option value="512px">512px</option>
                          <option value="1K">1K UHD</option>
                          <option value="2K">2K Cinematic</option>
                        </select>
                      </div>

                      <div>
                        <span className="text-slate-400 block mb-1">Aspect Ratio</span>
                        <select 
                          value={creativeRatio}
                          onChange={(e) => setCreativeRatio(e.target.value)}
                          className="p-1.5 w-full border rounded-lg bg-slate-950 border-slate-800 text-slate-300"
                        >
                          <option value="1:1">1:1 Square</option>
                          <option value="16:9">16:9 Wide</option>
                          <option value="9:16">9:16 Vertical</option>
                        </select>
                      </div>

                      <div className="flex items-end">
                        <button
                          onClick={handleSynthesisCreativeAsset}
                          className="w-full py-1.5 bg-purple-650 hover:bg-purple-700 text-white rounded-lg text-[10px] font-black uppercase tracking-wider"
                        >
                          Synthesize
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Display output */}
                <div className="w-full md:w-[350px] space-y-4 border-t md:border-t-0 md:border-l border-slate-800/60 pt-4 md:pt-0 md:pl-6 text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-purple-400 animate-spin" />
                    <h4 className="text-sm font-black text-slate-200">Asset Canvas Viewport</h4>
                  </div>

                  <div className="p-2 border border-slate-850 bg-slate-950/60 rounded-3xl min-h-[220px] flex items-center justify-center relative overflow-hidden">
                    {isProcessing ? (
                      <div className="space-y-2 text-center text-xs text-slate-400">
                        <RefreshCw className="w-8 h-8 animate-spin mx-auto text-purple-400" />
                        <p>Accessing Veo & Imagens layers...</p>
                      </div>
                    ) : creativeResult ? (
                      creativeResult.type === "video" ? (
                        <video src={creativeResult.url} controls muted autoPlay loop className="max-h-[200px] w-full rounded-2xl object-cover" />
                      ) : (
                        <img src={creativeResult.url} alt="creative" className="max-h-[200px] rounded-2xl object-cover" />
                      )
                    ) : (
                      <div className="text-xs text-slate-500">
                        Synthesized image assets or movie layers appear here.
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 6: ENTERPRISE SECURITY CORE */}
          {activeTab === "security" && (
            <div className="space-y-6" id="security_tab_view">
              <div className="flex flex-col md:flex-row gap-6">
                
                {/* Cryptographic routines */}
                <div className="flex-1 space-y-4">
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-red-400" />
                    <h3 className="text-lg font-bold">256-bit Symmetric Cipher Engine</h3>
                  </div>

                  {/* Encrypt block */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-950/40 border border-slate-850 rounded-2xl space-y-3">
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Cipher Encryption</span>
                      <input 
                        type="text"
                        value={plainToEncrypt}
                        onChange={(e) => setPlainToEncrypt(e.target.value)}
                        className="w-full p-2 border rounded-xl text-xs bg-slate-950 border-slate-800 text-slate-200"
                        placeholder="Plaintext query string"
                      />
                      <button
                        onClick={handleCipherEncrypt}
                        className="w-full py-1.5 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs transition-all rounded-xl"
                      >
                        Encrypt Node
                      </button>
                      
                      {encryptedValue && (
                        <p className="text-[10px] font-mono p-2 bg-slate-950 rounded border border-slate-800 break-all text-slate-400">
                          Cipher output: {encryptedValue}
                        </p>
                      )}
                    </div>

                    <div className="p-4 bg-slate-950/40 border border-slate-850 rounded-2xl space-y-3">
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Cipher Decryption</span>
                      <input 
                        type="text"
                        value={cipherToDecrypt}
                        onChange={(e) => setCipherToDecrypt(e.target.value)}
                        className="w-full p-2 border rounded-xl text-xs bg-slate-950 border-slate-800 text-slate-200"
                        placeholder="Cipher representation"
                      />
                      <button
                        onClick={handleCipherDecrypt}
                        className="w-full py-1.5 bg-indigo-650 hover:bg-indigo-700 text-white font-extrabold text-xs transition-all rounded-xl"
                      >
                        Decrypt Node
                      </button>

                      {decryptedValue && (
                        <p className="text-[10px] font-mono p-2 bg-slate-950 rounded border border-slate-800 break-all text-emerald-400">
                          Plaintext: {decryptedValue}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Secret Vault list */}
                <div className="w-full md:w-[350px] space-y-4 border-t md:border-t-0 md:border-l border-slate-800/60 pt-4 md:pt-0 md:pl-6">
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-red-400 animate-pulse" />
                    <h4 className="text-sm font-black text-slate-200">Restricted Secret Vault</h4>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Lock private key fields to completely protect metadata scopes.
                  </p>

                  <div className="space-y-2">
                    {Object.values(secretVault).map((v: any) => (
                      <div key={v.key} className="p-3 bg-slate-900/60 border border-slate-850/60 rounded-2xl flex justify-between items-center text-[11px]">
                        <div>
                          <p className="font-extrabold font-mono text-slate-300">{v.key}</p>
                          <span className="text-[9px] text-slate-500 font-mono block mt-0.5">{v.isUnlocked ? v.maskedValue : "🤐 KEY_LOCKED"}</span>
                        </div>
                        <button
                          onClick={() => handleToggleVaultKeyLock(v.key, v.isUnlocked)}
                          className={`p-1.5 rounded-lg border transition-all ${
                            v.isUnlocked ? "bg-red-500/10 border-red-500/20 text-red-400 animate-pulse" : "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                          }`}
                        >
                          {v.isUnlocked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 7: SAAS REVENUE GATEWAY */}
          {activeTab === "saas" && (
            <div className="space-y-6" id="saas_revenue_tab">
              <div className="flex flex-col md:flex-row gap-6">
                
                {/* Pricing tiers */}
                <div className="flex-1 space-y-4">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-teal-400 animate-pulse" />
                    <h3 className="text-lg font-bold">Scalable SaaS Business Core</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {saasTiers.map(tier => {
                      const isActive = activeTier?.id === tier.id;
                      return (
                        <div key={tier.id} className={`p-4 rounded-3xl border flex flex-col justify-between space-y-4 relative overflow-hidden ${
                          isActive ? "border-teal-500 bg-teal-500/5 shadow shadow-teal-500/10" : "border-slate-850 bg-slate-900/10"
                        }`}>
                          {isActive && (
                            <span className="absolute -top-1 -right-1 px-2.5 py-0.5 rounded-bl bg-teal-500 text-[8px] font-black text-teal-100 uppercase tracking-widest">
                              Active
                            </span>
                          )}

                          <div className="space-y-1">
                            <h4 className="text-xs font-black text-slate-200">{tier.name}</h4>
                            <p className="text-xl font-mono font-black text-slate-100">${tier.priceUSD}<span className="text-[10px] text-slate-500">/mo</span></p>
                            <span className="inline-block text-[9px] font-mono text-slate-400">
                              Quota: {tier.monthlyTokenQuota === Infinity ? "Unlimited" : `${tier.monthlyTokenQuota.toLocaleString()} tokens`}
                            </span>
                          </div>

                          <div className="space-y-1">
                            {tier.perquisites?.map((p: string, idx: number) => (
                              <div key={idx} className="flex items-center gap-1 text-[10px] text-slate-450">
                                <Check className="w-3 h-3 text-teal-400 shrink-0" />
                                <span className="truncate">{p}</span>
                              </div>
                            ))}
                          </div>

                          <button
                            onClick={() => handleUpgradeBillingTiers(tier.id)}
                            className={`w-full py-1.5 rounded-xl text-[10px] font-bold transition-all border ${
                              isActive ? "bg-teal-500/20 border-teal-500/40 text-teal-200" : "hover:bg-slate-800 border-slate-800 text-slate-300"
                            }`}
                          >
                            {isActive ? "Managed License" : "Upgrade Plan"}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right hand metric dashboards */}
                <div className="w-full md:w-[350px] space-y-4 border-t md:border-t-0 md:border-l border-slate-800/60 pt-4 md:pt-0 md:pl-6">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-teal-400" />
                    <h4 className="text-sm font-black text-slate-200">Interactive SaaS Metrics</h4>
                  </div>

                  {saasMetrics && (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-slate-950/40 border border-slate-850 rounded-2xl">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Subscribers</span>
                        <p className="text-lg font-mono font-black text-teal-400 mt-1">{saasMetrics.subscribers}</p>
                      </div>
                      <div className="p-3 bg-slate-950/40 border border-slate-850 rounded-2xl">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Monthly Revenue</span>
                        <p className="text-lg font-mono font-black text-teal-400 mt-1">${saasMetrics.monthlyRevenueUSD.toLocaleString()}</p>
                      </div>
                      <div className="p-3 bg-slate-950/40 border border-slate-850 rounded-2xl">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Active Trials</span>
                        <p className="text-lg font-mono font-black text-slate-200 mt-1">{saasMetrics.activeTrials}</p>
                      </div>
                      <div className="p-3 bg-slate-950/40 border border-slate-850 rounded-2xl">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Referrals Tracked</span>
                        <p className="text-lg font-mono font-black text-slate-200 mt-1">{saasMetrics.referralSignups}</p>
                      </div>
                    </div>
                  )}

                  {/* Affiliate design */}
                  <div className="p-3 bg-slate-950/30 border border-slate-850 rounded-2xl space-y-3">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Create Affiliate Link</span>
                    <div className="flex gap-2">
                      <input 
                        type="text"
                        value={affiliateCode}
                        onChange={(e) => setAffiliateCode(e.target.value)}
                        placeholder="ENTER_REFERRAL_CODE"
                        className="flex-1 p-1.5 rounded-lg border text-[10px] bg-slate-950 border-slate-800 text-slate-200"
                      />
                      <button
                        onClick={handleAffiliateTagDesign}
                        className="p-1 px-3 bg-teal-650 hover:bg-teal-700 text-white rounded-lg text-[9px] font-bold"
                      >
                        Generate Link
                      </button>
                    </div>

                    <div className="space-y-1">
                      {affiliateLinks.map((link: any, idx: number) => (
                        <div key={idx} className="flex justify-between items-center p-1 px-2 bg-slate-950 rounded text-[9px] font-mono text-slate-400">
                          <span>/{link.code}</span>
                          <span>Clicks: {link.clicks || 0}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 8: COMMAND CENTER PANEL */}
          {activeTab === "monitor" && (
            <div className="space-y-6" id="monitor_tab_view">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                
                {/* Gauge parameters skills growth */}
                <div className="p-4 bg-slate-950/30 border border-slate-850 rounded-3xl space-y-3 col-span-2">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-amber-400" />
                    <h3 className="text-xs font-black uppercase tracking-wider text-slate-200">System Skill Growth Gauges</h3>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Watch the automatic evolution training loops level up when and metrics boost.
                  </p>

                  <div className="space-y-3">
                    {skills.map(sk => (
                      <div key={sk.id} className="space-y-1 text-xs">
                        <div className="flex justify-between text-[11px] font-semibold text-slate-300">
                          <span>{sk.name}</span>
                          <span className="font-mono text-amber-400 text-[10px]">Lvl {sk.level}</span>
                        </div>
                        {/* Custom progress bar */}
                        <div className="w-full bg-slate-950 border border-slate-850 h-2.5 rounded-full overflow-hidden">
                          <div 
                            style={{ width: `${(sk.exp / sk.maxExp) * 100}%` }}
                            className="bg-gradient-to-r from-amber-500 to-yellow-400 h-full transition-all"
                          />
                        </div>
                        <div className="flex justify-between text-[8px] text-slate-500 font-mono">
                          <span>EXP: {sk.exp} / {sk.maxExp}</span>
                          <span>Last triggered: {sk.lastUsed}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Monitors list */}
                <div className="p-4 bg-slate-950/30 border border-slate-850 rounded-3xl space-y-3 col-span-2">
                  <div className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-amber-400 animate-pulse" />
                    <h3 className="text-xs font-black uppercase tracking-wider text-slate-200">Parallel Agent Monitoring</h3>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Current active processing nodes inside the cluster containers.
                  </p>

                  <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                    {monitors.map((mon, idx) => (
                      <div key={idx} className="p-3 bg-slate-900/60 border border-slate-850/60 rounded-2xl flex justify-between items-center text-xs">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-450 animate-ping" />
                            <h4 className="font-black text-slate-200">{mon.name}</h4>
                            <span className="text-[9px] text-slate-500 bg-slate-950 border border-slate-850 px-1 py-0.5 rounded-md font-mono">{mon.role}</span>
                          </div>
                          <p className="text-[10px] text-slate-400">{mon.currentTask}</p>
                        </div>
                        <span className="text-[10px] font-mono text-slate-400">{mon.pingMs}ms ping</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Latency benchmarks cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-slate-850">
                {benchmarks.map((ben, idx) => (
                  <div key={idx} className="p-3.5 bg-slate-950/40 border border-slate-850 rounded-2xl flex justify-between items-start">
                    <div className="space-y-1">
                      <span className="text-[9px] font-semibold text-slate-500 block uppercase">{ben.category}</span>
                      <p className="text-xl font-mono font-black text-amber-400">{ben.averageMs}ms</p>
                      <span className="text-[9px] text-slate-500 font-mono block">Quota goal: {ben.benchmarkTargetMs}ms</span>
                    </div>
                    <span className="text-[8px] bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20 px-1 py-0.5 rounded uppercase">
                      {ben.health}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* FOOTER AUDIT TRAIL LINES */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center p-4 border border-slate-850 bg-slate-950/30 rounded-2xl text-[10px] font-mono text-slate-500" id="v40_footer_audit_panel">
        <div className="flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-slate-500 animate-pulse" />
          <span>Restricted audit coordinates logged under policy key: AES_REST_3000</span>
        </div>
        <div className="flex items-center gap-2 mt-2 md:mt-0">
          <span>Active Ingress: PORT 3000 (HTTPS)</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        </div>
      </div>

    </div>
  );
}

// Simple Heart icon helper to prevent compile issue
function Heart(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}
