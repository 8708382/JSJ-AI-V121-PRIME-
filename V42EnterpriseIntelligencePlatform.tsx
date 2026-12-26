import React, { useState, useEffect, useRef } from "react";
import { 
  Brain, Cpu, Network, Database, Play, ShieldAlert, Sparkles, RefreshCw, Send,
  UserCheck, CreditCard, Bell, FileText, Search, PlusCircle, Trash2, Key, CheckCircle,
  TrendingUp, Activity, Terminal, Shield, Lock, Unlock, Volume2, Mic, Image, Video, Award, Gift,
  Calendar, Check, AlertTriangle, ChevronRight, Zap, Copy, FolderGit2, Compass, MessageSquare, Laptop, Share2, Layers, Clock, Layers2, ArrowUpRight, BarChart3, Smartphone, ExternalLink,
  Coins, DownloadCloud, Radio, Flame, Server, Repeat, Globe, GitBranch, TerminalSquare, Sliders, ShoppingBag, Eye, Heart
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Props {
  theme: "light" | "dark";
  profile: any;
}

export default function V42EnterpriseIntelligencePlatform({ theme, profile }: Props) {
  // Tabs
  const [activeTab, setActiveTab] = useState<
    "voice" | "computer" | "marketplace" | "cloud" | "ceo" | "devops" | "visualWorkflow"
  >("voice");

  // General state
  const [isProcessing, setIsProcessing] = useState(false);
  const [logs, setLogs] = useState<any[]>([
    { id: "1", type: "system", text: "JSJ AI v42 Enterprise Kernel engaged.", time: "10:14:02" },
    { id: "2", type: "voice", text: "Autonomous Voice Agent Speech synthesis module loaded.", time: "10:14:05" },
    { id: "3", type: "devops", text: "Connected safely to secure self-hosted LLM @127.0.0.1", time: "10:14:11" }
  ]);

  const addLog = (type: "system" | "voice" | "computer" | "marketplace" | "cloud" | "ceo" | "devops" | "workflow", text: string) => {
    const time = new Date().toTimeString().split(' ')[0];
    setLogs(prev => [
      { id: Math.random().toString(), type, text, time },
      ...prev.slice(0, 49)
    ]);
  };

  // ==========================================
  // PILLAR 1: AUTONOMOUS VOICE AGENT
  // ==========================================
  const [voiceLanguage, setVoiceLanguage] = useState<"en" | "hi" | "ur">("hi");
  const [isCalling, setIsCalling] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [voiceVolume, setVoiceVolume] = useState(85);
  const [voiceTranscript, setVoiceTranscript] = useState<any[]>([
    { role: "agent", text: "Assalam-o-Alaikum Sohil Sir, main JSJ AI v42 Voice Agent bol rahi hoon. Aaj business expansion plan review karein?", time: "10:10" }
  ]);
  const [voiceInputText, setVoiceInputText] = useState("");
  const [audioWaves, setAudioWaves] = useState<number[]>([12, 45, 18, 92, 54, 32, 70, 85, 20, 60]);

  useEffect(() => {
    let interval: any;
    if (isCalling) {
      interval = setInterval(() => {
        setAudioWaves(Array.from({ length: 12 }, () => Math.floor(Math.random() * 85) + 15));
      }, 150);
    } else {
      setAudioWaves([6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6]);
    }
    return () => clearInterval(interval);
  }, [isCalling]);

  const handleVoiceCallToggle = () => {
    if (isCalling) {
      setIsCalling(false);
      addLog("voice", "Voice session terminated cleanly.");
    } else {
      setIsCalling(true);
      addLog("voice", "Voice Link Active - Latency 112ms - Language target: " + voiceLanguage.toUpperCase());
    }
  };

  const handleSendVoiceChat = () => {
    if (!voiceInputText.trim()) return;
    
    const userText = voiceInputText.trim();
    setVoiceTranscript(prev => [...prev, { role: "user", text: userText, time: "Current" }]);
    addLog("voice", `User voice input: "${userText}"`);
    setVoiceInputText("");

    setTimeout(() => {
      let replyText = "Ji Sohil Sir, bilkul integration complete ho chuki hai.";
      if (voiceLanguage === "hi") {
        replyText = "नमस्ते सोहिल सर, आपके सारे क्लाउड रिसोर्सेज बिल्कुल ठीक से चल रहे हैं।";
      } else if (voiceLanguage === "en") {
        replyText = "Hello Sohil, the autonomous container routing system successfully deployed the updates.";
      }
      setVoiceTranscript(prev => [...prev, { role: "agent", text: replyText, time: "Current" }]);
      addLog("voice", `Agent synthesized reply: "${replyText}"`);
    }, 1200);
  };


  // ==========================================
  // PILLAR 2: COMPUTER USE AGENT
  // ==========================================
  const [targetURL, setTargetURL] = useState("https://billing.internal.jsj.ai/audit");
  const [isBrowserActive, setIsBrowserActive] = useState(false);
  const [browserLogs, setBrowserLogs] = useState<string[]>([
    "Initialized virtual sandbox browser (Chromium-headless)",
    "Ready for remote autonomous form interaction."
  ]);
  const [currentBrowserScreen, setCurrentBrowserScreen] = useState("idle");

  const runComputerTask = (action: "login-audit" | "invoice-extract" | "form-validation") => {
    setIsBrowserActive(true);
    setBrowserLogs(prev => [...prev, `>> Commencing objective: ${action.toUpperCase()}`]);
    addLog("computer", `Computer Use Agent triggered action: "${action}"`);

    setTimeout(() => {
      if (action === "login-audit") {
        setBrowserLogs(prev => [
          ...prev,
          "Navigated to billing.internal.jsj.ai",
          "Located secure login credentials elements input fields.",
          "Autofilled credentials from Encryption Vault securely.",
          "Checked security certificate status: Valid SHA-256.",
          "Audit Completed successfully. 0 threats detected."
        ]);
        setCurrentBrowserScreen("success-login");
      } else if (action === "invoice-extract") {
        setBrowserLogs(prev => [
          ...prev,
          "Scanning file structure for invoice PDFs.",
          "Extracted SaaS membership invoice matrix values.",
          "Formatted tabular data: MRR $14,240, Churn rate 1.25%",
          "Pushed extracted metadata into Long-Term Memory Core."
        ]);
        setCurrentBrowserScreen("success-extract");
      } else {
        setBrowserLogs(prev => [
          ...prev,
          "Running WhatsApp and email test loops.",
          "Validating input parameters field limits.",
          "Input sanitized cleanly.",
          "Testing simulation passed under node proxy."
        ]);
        setCurrentBrowserScreen("success-validation");
      }
      setIsBrowserActive(false);
      addLog("computer", `Computer agent task "${action}" successfully resolved.`);
    }, 2000);
  };

  // ==========================================
  // PILLAR 3: AGENT MARKETPLACE
  // ==========================================
  const [marketplaceAgents, setMarketplaceAgents] = useState<any[]>([
    { id: "m1", name: "WhatsApp Omni Dialer", downloads: 1420, rating: 4.85, price: "Free", author: "JSJ Core Team", type: "communication" },
    { id: "m2", name: "Drizzle Schema Sync Pro", downloads: 980, rating: 4.92, price: 15, author: "Drizzle Labs", type: "devops" },
    { id: "m3", name: "Finance Forecast Bot", downloads: 2150, rating: 4.79, price: 40, author: "SaaS Systems Inc", type: "business" },
    { id: "m4", name: "Anti-Threat Intrusion Detector", downloads: 640, rating: 4.97, price: 99, author: "CySec Guard", type: "security" }
  ]);
  const [clonedAgents, setClonedAgents] = useState<string[]>([]);

  const handleCloneAgent = (name: string) => {
    setClonedAgents(prev => [...prev, name]);
    addLog("marketplace", `Agent "${name}" successfully compiled and registered into your workspace.`);
    alert(`Success: "${name}" has been downloaded and installed into your local execution catalog!`);
  };


  // ==========================================
  // PILLAR 4: PRIVATE AI CLOUD
  // ==========================================
  const [selectedLLM, setSelectedLLM] = useState("Ollama / Llama-3-8B");
  const [localPort, setLocalPort] = useState("11434");
  const [isLocalInferenceActive, setIsLocalInferenceActive] = useState(false);
  const [localCpuLoad, setLocalCpuLoad] = useState(4);
  const [cloudSettings, setCloudSettings] = useState({
    offlineMode: true,
    localEmbeddings: true,
    cacheLifetimeHours: 48
  });

  const runLocalInferenceTest = () => {
    setIsLocalInferenceActive(true);
    addLog("cloud", `Initiated high-speed local inference testing using model: ${selectedLLM}`);
    
    setTimeout(() => {
      setLocalCpuLoad(68);
      setTimeout(() => {
        setLocalCpuLoad(5);
        setIsLocalInferenceActive(false);
        addLog("cloud", "Local inference test completed. Tokens/sec: 42.1 | Latency: 120ms");
        alert("Inference verification passed cleanly over local offline loop!");
      }, 1500);
    }, 500);
  };


  // ==========================================
  // PILLAR 5: EXECUTIVE AI CEO MODE
  // ==========================================
  const [ceoTopic, setCeoTopic] = useState("Scaling JSJ Corp to $1M ARR in 18 months");
  const [ceoOutput, setCeoOutput] = useState<any>({
    title: "Quantum Executive Roadmap",
    strategy: "Implement a low-friction SaaS membership core featuring autonomous agent workflows. Focus primarily on South Asian enterprise hubs.",
    revenueForecast: [
      { quarter: "Q3 - 2026", mrr: 15000, referral: 3200 },
      { quarter: "Q4 - 2026", mrr: 21000, referral: 4500 },
      { quarter: "Q1 - 2027", mrr: 35000, referral: 8200 },
      { quarter: "Q2 - 2027", mrr: 58000, referral: 12000 }
    ],
    competitors: [
      { name: "GlobalCorp AI", speed: "Medium", advantage: "Heavy funding", weakness: "High UI complexity" },
      { name: "Nova Swarms", speed: "Fast", advantage: "Sleek frontend", weakness: "No voice capability" }
    ],
    swot: {
      strengths: "Extreme speed, low-latency Voice Chat, localized Urdu/Hindi support.",
      weaknesses: "Server scale during heavy concurrent voice loads.",
      opportunities: "SaaS API access, custom micro-marketplace.",
      threats: "Rapidly dropping OpenAI token prices shifting margins."
    }
  });
  const [isCeoThinking, setIsCeoThinking] = useState(false);

  const handleGenerateCeoStrategy = () => {
    setIsCeoThinking(true);
    addLog("ceo", `Formulating deep enterprise intelligence parameters for: "${ceoTopic}"`);
    
    setTimeout(() => {
      setCeoOutput({
        title: `CEO Master Plan & SWOT Analysis: ${ceoTopic}`,
        strategy: "Scale globally via private local-cloud deployments. Offer fully integrated VoIP phone support that routes Hindi/Urdu voice queries immediately to custom on-premise LLMs.",
        revenueForecast: [
          { quarter: "Q3 - 2026", mrr: 25000, referral: 5000 },
          { quarter: "Q4 - 2026", mrr: 48000, referral: 9000 },
          { quarter: "Q1 - 2027", mrr: 88000, referral: 16000 },
          { quarter: "Q2 - 2027", mrr: 145000, referral: 24000 }
        ],
        competitors: [
          { name: "Standard SaaS Inc", speed: "Slow", advantage: "Established brand", weakness: "Expensive pricing tiers" },
          { name: "UrduBot Live", speed: "Medium", advantage: "Focused language", weakness: "Lacks automated app builders" }
        ],
        swot: {
          strengths: "JSJ v42 custom operating platform offering 1-click cloud deployments.",
          weaknesses: "Requires client setup of API workspace keys.",
          opportunities: "Licensing the Voice Brain X system directly to telecom lines.",
          threats: "Competitive subscription price war pressures."
        }
      });
      setIsCeoThinking(false);
      addLog("ceo", "Strategic analysis finished drafting. SWOT map populated.");
    }, 1500);
  };


  // ==========================================
  // PILLAR 6: AI DEVOPS CENTER
  // ==========================================
  const [selectedRepo, setSelectedRepo] = useState("jsj-ai-monorepo-v42");
  const [buildLogs, setBuildLogs] = useState<string[]>([
    "Pull request merged to branch: production",
    "Pre-compile checks completed. Code compliance: 100%",
    "Linting verification: OK (Zero compilation exceptions parsed)"
  ]);
  const [isDeploying, setIsDeploying] = useState(false);
  const [pipelineStatus, setPipelineStatus] = useState<"pass" | "fail" | "running">("pass");

  const runProdDeployment = () => {
    setIsDeploying(true);
    setPipelineStatus("running");
    addLog("devops", "CI/CD Deployment process started over GitHub Webhooks...");
    setBuildLogs(prev => [...prev, ">> PULLING CURRENT LATEST COMMIT FOR REPO: " + selectedRepo]);

    setTimeout(() => {
      setBuildLogs(prev => [
        ...prev,
        "Resolving package dependencies tree structure...",
        "Running TypeScript static code analysis compiling...",
        "Applying security rule credentials audit...",
        "Deployment pushed cleanly to active Cloud Run cluster!"
      ]);
      setPipelineStatus("pass");
      setIsDeploying(false);
      addLog("devops", "Build successfully compiled & synchronized with live instances.");
    }, 2500);
  };


  // ==========================================
  // PILLAR 7: VISUAL WORKFLOW BUILDER
  // ==========================================
  const [workflowNodes, setWorkflowNodes] = useState<any[]>([
    { id: "wf1", title: "Voice Dialer Hook", x: 40, y: 50, type: "trigger", icon: Radio, target: "wf2" },
    { id: "wf2", title: "Language Router", x: 260, y: 50, type: "action", icon: Brain, target: "wf3" },
    { id: "wf3", title: "WhatsApp Alert", x: 480, y: 150, type: "action", icon: Smartphone, target: "wf4" },
    { id: "wf4", title: "DevOps Sync trigger", x: 700, y: 110, type: "end", icon: CheckCircle, target: "" }
  ]);
  const [selectedWorkflowNodeId, setSelectedWorkflowNodeId] = useState<string>("wf1");

  const handleUpdateNodeTitle = (id: string, nextTitle: string) => {
    setWorkflowNodes(prev => prev.map(n => n.id === id ? { ...n, title: nextTitle } : n));
    addLog("workflow", `Node "${id}" renamed to "${nextTitle}"`);
  };

  return (
    <div className="w-full space-y-6 text-left animate-fadeIn">
      {/* 🔮 Header Banner of JSJ AI v42 */}
      <div className="p-6 bg-gradient-to-r from-slate-950 via-[#030712] to-slate-950 border border-emerald-500/20 rounded-3xl relative overflow-hidden">
        <div className="absolute inset-0 bg-blueprint-grid opacity-5 pointer-events-none" />
        <div className="absolute -right-16 -top-16 w-56 h-56 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-16 -bottom-16 w-56 h-56 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] tracking-widest bg-emerald-500/20 text-emerald-300 font-extrabold px-2.5 py-0.5 rounded-full uppercase border border-emerald-500/30">
                ACTIVE COGNITIVE v42
              </span>
              <span className="text-[10px] tracking-wider bg-indigo-500/20 text-indigo-300 font-bold px-2.5 py-0.5 rounded-full uppercase border border-indigo-500/30 animate-pulse">
                ENTERPRISE SYSTEM LOADED
              </span>
            </div>
            <h1 className="text-2xl font-black text-white uppercase tracking-tight mt-1.5 flex items-center gap-2">
              JSJ AI v42 <span className="text-emerald-450">&mdash; Autonomous Enterprise Intelligence</span>
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Sohil Boss High-Yield Intelligence Matrix. Built with 7 core enterprise pillars including offline computing.
            </p>
          </div>
          <div className="flex gap-2">
            <div className="bg-slate-900/90 p-3 rounded-2xl border border-slate-800 text-right min-w-[140px]">
              <span className="text-[9px] font-mono font-bold text-slate-500 block">CONNECTED PLATFORM:</span>
              <span className="text-xs font-mono font-black text-emerald-400">@JSJ_V42_ENTERPRISE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid containing Sidebar Pills & main workspace view */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 items-start">
        {/* Left hand Pillar selects */}
        <div className="xl:col-span-1 space-y-3">
          <div className="p-4 bg-slate-950/80 border border-slate-850 rounded-2xl space-y-2">
            <h4 className="text-[10px] font-black tracking-widest text-[#a7f3d0] uppercase pb-2 border-b border-slate-800 flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-emerald-400 animate-pulse" />
              JSJ v42 Core Pillars
            </h4>
            <div className="flex flex-col gap-1.5">
              {[
                { id: "voice", label: "Autonomous Voice Agent", emoji: "🎙️", color: "text-emerald-400" },
                { id: "computer", label: "Computer Use Agent", emoji: "💻", color: "text-sky-400" },
                { id: "marketplace", label: "AI Agent Marketplace", emoji: "🛍️", color: "text-indigo-400" },
                { id: "cloud", label: "Private AI Cloud", emoji: "☁️", color: "text-pink-400" },
                { id: "ceo", label: "Executive AI CEO Mode", emoji: "📈", color: "text-amber-400" },
                { id: "devops", label: "AI DevOps Center", emoji: "⚙️", color: "text-purple-400" },
                { id: "visualWorkflow", label: "Visual Workflow", emoji: "⛓️", color: "text-red-400" }
              ].map(pillar => (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(pillar.id as any);
                    addLog("system", `View state switched to ${pillar.label}`);
                  }}
                  className={`px-3 py-2.5 rounded-xl text-left text-xs font-black tracking-wider uppercase transition flex items-center gap-2.5 ${
                    activeTab === pillar.id
                      ? "bg-gradient-to-r from-slate-900 via-slate-850 to-emerald-950/80 border border-emerald-500/30 text-white shadow-md"
                      : "bg-slate-950/20 hover:bg-slate-900 border border-transparent text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <span className={`${pillar.color}`}>{pillar.emoji}</span>
                  <span className="truncate">{pillar.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Stats widget */}
          <div className="p-4 bg-slate-950/40 border border-slate-850 rounded-2xl text-xs space-y-2">
            <h5 className="font-extrabold text-slate-400 uppercase tracking-widest text-[9px]">SYSTEM METRICS CAPABILITY</h5>
            <div className="flex justify-between items-center text-[11px]">
              <span className="text-slate-500">Autonomous Execution:</span>
              <span className="text-emerald-400 font-bold">99.4%</span>
            </div>
            <div className="flex justify-between items-center text-[11px]">
              <span className="text-slate-500">Retrieval Latency:</span>
              <span className="text-sky-400 font-bold">65ms</span>
            </div>
            <div className="flex justify-between items-center text-[11px]">
              <span className="text-slate-500 font-mono text-[10px]">LOCAL INF NODES:</span>
              <span className="text-pink-400 font-bold">ACTIVE</span>
            </div>
          </div>
        </div>

        {/* Right workspace interactive box: takes up 3 cols */}
        <div className="xl:col-span-3 space-y-6">
          <div className="p-6 bg-slate-950/60 border border-slate-850 rounded-3xl min-h-[480px]">
            <AnimatePresence mode="wait">
              
              {/* PILLAR 1: AUTONOMOUS VOICE AGENT */}
              {activeTab === "voice" && (
                <motion.div
                  key="voice-tab"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="space-y-6 animate-fadeIn"
                >
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Radio className="w-5 h-5 text-emerald-400 animate-pulse" />
                        Autonomous Voice Brain & Dialer Chat
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">
                        High fidelity audio voice loops. Tap down to initiate real-time conversations over Urdu, English, and Hindi.
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={voiceLanguage}
                        onChange={(e) => {
                          setVoiceLanguage(e.target.value as any);
                          addLog("voice", `Language changed to: ${e.target.value.toUpperCase()}`);
                        }}
                        className="px-2.5 py-1 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white uppercase font-black"
                      >
                        <option value="hi">Hindi (हिंदी)</option>
                        <option value="ur">Urdu (اردو)</option>
                        <option value="en">English (US)</option>
                      </select>
                    </div>
                  </div>

                  {/* Dialer Status / Wave Visualizer */}
                  <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-3xl flex flex-col items-center justify-center space-y-4">
                    <button
                      type="button"
                      onClick={handleVoiceCallToggle}
                      className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                        isCalling 
                          ? "bg-red-500 hover:bg-red-650 text-white shadow-lg ring-4 ring-red-500/20"
                          : "bg-emerald-500 hover:bg-emerald-605 text-white shadow-lg ring-4 ring-emerald-500/20"
                      }`}
                    >
                      <Mic className="w-6 h-6 animate-pulse" />
                    </button>

                    <div className="text-center">
                      <div className="text-xs font-mono font-black uppercase text-slate-350">
                        {isCalling ? "🔴 ON AIR - VOICE LINK CONNECTED" : "⚪ STANDBY MODE - READY TO RECORD"}
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {isCalling ? "Auto audio cloning initialized with localized emotion routing" : "Press the mic key above to start continuous stream"}
                      </p>
                    </div>

                    {/* Sound Waves simulation */}
                    <div className="flex items-end gap-1.5 h-12">
                      {audioWaves.map((height, i) => (
                        <div
                          key={i}
                          style={{ height: `${height}%` }}
                          className={`w-1.5 rounded-full transition-all duration-150 ${
                            isCalling ? "bg-emerald-400" : "bg-slate-800"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Voice chat transcript */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Interactive transcription feed</h4>
                    <div className="p-4 bg-slate-900/40 border border-slate-850 rounded-2xl text-xs space-y-3 max-h-[180px] overflow-y-auto">
                      {voiceTranscript.map((t, idx) => (
                        <div key={idx} className={`flex flex-col ${t.role === 'user' ? 'items-end' : 'items-start'}`}>
                          <div className={`p-3 rounded-2xl max-w-[85%] ${
                            t.role === 'user' 
                              ? "bg-emerald-600 text-white rounded-tr-none" 
                              : "bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none"
                          }`}>
                            <p className="font-semibold">{t.text}</p>
                          </div>
                          <span className="text-[9px] text-slate-500 mt-1">{t.time}</span>
                        </div>
                      ))}
                    </div>

                    {/* Input interaction */}
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={voiceInputText}
                        onChange={(e) => setVoiceInputText(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSendVoiceChat()}
                        placeholder="Say or type anything to trigger Voice assistant answer simulation..."
                        className="flex-grow px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleSendVoiceChat}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-wider rounded-xl border border-emerald-500"
                      >
                        Transmit
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* PILLAR 2: COMPUTER USE AGENT */}
              {activeTab === "computer" && (
                <motion.div
                  key="computer-tab"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <Laptop className="w-5 h-5 text-sky-400" />
                      Browser Automation & Computer Use Agent
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Execute automated browser interactions, fill forms securely, test features, and fetch tables dynamically.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Action buttons */}
                    <div className="p-4 bg-slate-900/40 border border-slate-850 rounded-2xl space-y-3">
                      <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest pb-1 border-b border-slate-800">Available automations</h4>
                      <div className="space-y-2">
                        <button
                          type="button"
                          onClick={() => runComputerTask("login-audit")}
                          className="w-full text-left p-3 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-200 hover:border-sky-500/40 transition flex items-center justify-between"
                        >
                          <div className="text-xs">
                            <span className="font-bold block">1. Authenticated Login Audit</span>
                            <span className="text-[10px] text-slate-500">billing.internal.jsj.ai</span>
                          </div>
                          <Play className="w-4 h-4 text-sky-400" />
                        </button>

                        <button
                          type="button"
                          onClick={() => runComputerTask("invoice-extract")}
                          className="w-full text-left p-3 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-200 hover:border-sky-500/40 transition flex items-center justify-between"
                        >
                          <div className="text-xs">
                            <span className="font-bold block">2. Extract Invoice PDF Values</span>
                            <span className="text-[10px] text-slate-500">Scan & persistent register</span>
                          </div>
                          <Play className="w-4 h-4 text-emerald-400" />
                        </button>

                        <button
                          type="button"
                          onClick={() => runComputerTask("form-validation")}
                          className="w-full text-left p-3 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-200 hover:border-sky-500/40 transition flex items-center justify-between"
                        >
                          <div className="text-xs">
                            <span className="font-bold block">3. Multi-Channel test forms</span>
                            <span className="text-[10px] text-slate-500">Whatapp / email automation</span>
                          </div>
                          <Play className="w-4 h-4 text-purple-400" />
                        </button>
                      </div>
                    </div>

                    {/* Interactive terminal output */}
                    <div className="md:col-span-2 p-4 bg-slate-950/80 border border-slate-850 rounded-2xl flex flex-col h-[280px]">
                      <div className="flex items-center justify-between border-b border-slate-900 pb-2 mb-2">
                        <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">Headless Chromium execution stream</span>
                        <span className="flex gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                        </span>
                      </div>
                      <div className="flex-grow font-mono text-[10px] text-sky-400 overflow-y-auto space-y-1 scrollbar-thin">
                        {browserLogs.map((log, i) => (
                          <div key={i} className="flex gap-1.5 items-start">
                            <span className="text-slate-650 shrink-0">[{i+1}]</span>
                            <p className="leading-relaxed">{log}</p>
                          </div>
                        ))}
                        {isBrowserActive && (
                          <div className="text-slate-500 animate-pulse mt-2 flex items-center gap-1">
                            <RefreshCw className="w-3 h-3 animate-spin text-sky-500" />
                            Autonomous browser scrolling, clicking and matching...
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* PILLAR 3: AGENT MARKETPLACE */}
              {activeTab === "marketplace" && (
                <motion.div
                  key="market-tab"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <ShoppingBag className="w-5 h-5 text-indigo-400" />
                        JSJ Agent Marketplace & Plugin Store
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Publish, install, or monetize custom AI agents. Expand system capabilities with 1-click deployments.
                      </p>
                    </div>
                    <span className="text-[10px] bg-indigo-500/20 text-indigo-300 font-extrabold px-2.5 py-1 rounded-full border border-indigo-550/30">
                      Marketplace Store v42
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {marketplaceAgents.map(ag => (
                      <div key={ag.id} className="p-4 bg-slate-900/50 border border-slate-800 rounded-2xl flex justify-between gap-2">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-black text-white">{ag.name}</span>
                            <span className="text-[9px] bg-slate-950 text-slate-500 px-1.5 py-0.5 rounded font-mono">
                              {ag.type.toUpperCase()}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500">Created by {ag.author}</p>
                          <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-2 font-semibold">
                            <span>⭐ {ag.rating}</span>
                            <span>•</span>
                            <span className="flex items-center gap-0.5">
                              <DownloadCloud className="w-3 h-3" />
                              {ag.downloads} installs
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-col justify-between items-end shrink-0">
                          <span className="text-xs font-black text-emerald-400">
                            {ag.price === "Free" ? "FREE" : `$${ag.price}`}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCloneAgent(ag.name)}
                            disabled={clonedAgents.includes(ag.name)}
                            className="px-3 py-1 bg-indigo-650 hover:bg-indigo-600 disabled:bg-slate-800 text-white text-[10px] font-black uppercase rounded-lg border border-indigo-500"
                          >
                            {clonedAgents.includes(ag.name) ? "Installed" : "Install"}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Submit an agent */}
                  <div className="p-4 bg-gradient-to-r from-indigo-950/20 via-slate-950 to-indigo-900/10 border border-indigo-500/20 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                      <h4 className="text-xs font-bold text-slate-205 flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-emerald-400" />
                        Do you want to sell your custom agents?
                      </h4>
                      <p className="text-[11px] text-slate-450 mt-0.5">
                        Publish your customized autonomous agent settings directly to the public JSJ v42 network catalog.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        addLog("marketplace", "Initiated custom template publishing flow.");
                        alert("Publishing flow ready! Formulate your prompt config inside metadata.json to push.");
                      }}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs uppercase tracking-wider rounded-xl"
                    >
                      Publish Custom Agent
                    </button>
                  </div>
                </motion.div>
              )}

              {/* PILLAR 4: PRIVATE AI CLOUD */}
              {activeTab === "cloud" && (
                <motion.div
                  key="cloud-tab"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Server className="w-5 h-5 text-pink-400" />
                        Private AI Cloud & Self-Hosted Inference
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Configure local inference servers for offline work or fully encrypted internal data storage.
                      </p>
                    </div>
                    <span className="text-[10px] bg-pink-500/10 text-pink-300 font-extrabold px-2.5 py-1 rounded-full uppercase border border-pink-500/20">
                      Private Secure Mode
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Settings */}
                    <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-2xl space-y-3 text-xs">
                      <h4 className="text-xs font-extrabold text-slate-350 uppercase tracking-widest flex items-center gap-1">
                        <Sliders className="w-3.5 h-3.5 text-pink-450" />
                        Local Engine Settings
                      </h4>

                      <div className="space-y-2">
                        <label className="text-slate-400 font-black block">INTEGRATED MODEL PLATFORM</label>
                        <select
                          value={selectedLLM}
                          onChange={(e) => {
                            setSelectedLLM(e.target.value);
                            addLog("cloud", `Private model switched to target: ${e.target.value}`);
                          }}
                          className="w-full px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-white font-bold"
                        >
                          <option value="Ollama / Llama-3-8B">Ollama / Llama 3 8B (Recommended)</option>
                          <option value="LM Studio / Qwen-2.5-7B">LM Studio / Qwen 2.5 7B</option>
                          <option value="Local Mistral-7B">Mistral 7B (Offline default)</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-slate-400 font-black block">LOCAL HOST CONTAINER PORT</label>
                        <input
                          type="text"
                          value={localPort}
                          onChange={(e) => setLocalPort(e.target.value)}
                          className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-white font-mono"
                        />
                      </div>

                      {/* Toggles */}
                      <div className="pt-2 space-y-2">
                        <label className="flex items-center gap-2 select-none cursor-pointer">
                          <input
                            type="checkbox"
                            checked={cloudSettings.offlineMode}
                            onChange={(e) => setCloudSettings(prev => ({ ...prev, offlineMode: e.target.checked }))}
                            className="rounded border-slate-850 text-indigo-600 focus:ring-0"
                          />
                          <span className="text-slate-300 font-semibold">Enable Full Offline Inference Fallback</span>
                        </label>
                        <label className="flex items-center gap-2 select-none cursor-pointer">
                          <input
                            type="checkbox"
                            checked={cloudSettings.localEmbeddings}
                            onChange={(e) => setCloudSettings(prev => ({ ...prev, localEmbeddings: e.target.checked }))}
                            className="rounded border-slate-850 text-indigo-600 focus:ring-0"
                          />
                          <span className="text-slate-300 font-semibold">Generate Local Context Vector Embeddings</span>
                        </label>
                      </div>
                    </div>

                    {/* Diagnostics & Load tracker */}
                    <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-2xl flex flex-col justify-between">
                      <div className="space-y-2">
                        <h4 className="text-xs font-extrabold text-slate-350 uppercase tracking-widest">Local Node CPU diagnostics</h4>
                        <div className="p-3 bg-slate-950 rounded-xl space-y-2 text-xs font-mono">
                          <div className="flex justify-between">
                            <span className="text-slate-500">Offline Status:</span>
                            <span className="text-emerald-400 font-extrabold">AUTO_SYNC_SYNCED</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">CPU Core active load:</span>
                            <span className={`${localCpuLoad > 50 ? 'text-rose-455' : 'text-emerald-450'} font-extrabold`}>{localCpuLoad}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">VRAM cache:</span>
                            <span className="text-sky-400 font-extrabold">3.82 GB / 8.00 GB</span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={runLocalInferenceTest}
                        disabled={isLocalInferenceActive}
                        className="w-full mt-4 py-2.5 bg-pink-700 hover:bg-pink-600 text-white font-black text-xs uppercase tracking-wider rounded-xl border border-pink-500"
                      >
                        {isLocalInferenceActive ? "Testing local inference..." : "Test Local Offline Inference Loop"}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* PILLAR 5: EXECUTIVE AI CEO MODE */}
              {activeTab === "ceo" && (
                <motion.div
                  key="ceo-tab"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-amber-400 animate-pulse" />
                        Executive AI CEO Business Strategy Mode
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Input targeted business constraints and yield automated SWOT profiles, forecasting, and competitor analyses.
                      </p>
                    </div>
                    <span className="text-[10px] bg-amber-500/10 text-amber-300 font-extrabold px-2.5 py-1 rounded-full uppercase border border-amber-500/20">
                      CEO Advisory Core
                    </span>
                  </div>

                  {/* Input form */}
                  <div className="space-y-2">
                    <label className="text-xs font-extrabold text-slate-400 block uppercase">Define Business Topic or Goal</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={ceoTopic}
                        onChange={(e) => setCeoTopic(e.target.value)}
                        placeholder="e.g. Launching enterprise HR tool in Urdu market..."
                        className="flex-grow px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white uppercase font-bold focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleGenerateCeoStrategy}
                        disabled={isCeoThinking}
                        className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-slate-950 text-xs font-black uppercase rounded-xl border border-amber-500"
                      >
                        {isCeoThinking ? "Calculating Strategy..." : "Formulate Master Plan"}
                      </button>
                    </div>
                  </div>

                  {/* Strategy Output */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* SWOT & strategy */}
                    <div className="md:col-span-2 space-y-4">
                      <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-2">
                        <h4 className="text-sm font-black text-white uppercase">{ceoOutput.title}</h4>
                        <p className="text-xs text-slate-300 leading-relaxed font-semibold">{ceoOutput.strategy}</p>
                      </div>

                      {/* SWOT grid */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 bg-slate-900/30 border border-slate-850 rounded-xl">
                          <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Strengths</span>
                          <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">{ceoOutput.swot.strengths}</p>
                        </div>
                        <div className="p-3 bg-slate-900/30 border border-slate-850 rounded-xl">
                          <span className="text-[10px] font-black text-rose-400 uppercase tracking-widest">Weaknesses</span>
                          <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">{ceoOutput.swot.weaknesses}</p>
                        </div>
                        <div className="p-3 bg-slate-900/30 border border-slate-850 rounded-xl">
                          <span className="text-[10px] font-black text-sky-400 uppercase tracking-widest">Opportunities</span>
                          <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">{ceoOutput.swot.opportunities}</p>
                        </div>
                        <div className="p-3 bg-slate-900/30 border border-slate-850 rounded-xl">
                          <span className="text-[10px] font-black text-amber-400 uppercase tracking-widest">Threats</span>
                          <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">{ceoOutput.swot.threats}</p>
                        </div>
                      </div>
                    </div>

                    {/* Competitors & Forecast */}
                    <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl flex flex-col justify-between space-y-3">
                      <div>
                        <h4 className="text-xs font-black text-slate-350 uppercase tracking-widest pb-1 border-b border-slate-800">Competitors Matrix</h4>
                        <div className="space-y-2 mt-2">
                          {ceoOutput.competitors.map((comp: any, idx: number) => (
                            <div key={idx} className="p-2 bg-slate-950 rounded-xl border border-slate-900 text-[11px]">
                              <div className="flex justify-between font-black text-white">
                                <span>{comp.name}</span>
                                <span className="text-[9px] bg-red-500/10 text-rose-300 px-1 rounded">{comp.speed} Speed</span>
                              </div>
                              <p className="text-[10px] text-emerald-400 mt-0.5">Advantage: {comp.advantage}</p>
                              <p className="text-[10px] text-slate-500">Weakness: {comp.weakness}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Mini forecast check */}
                      <div>
                        <h4 className="text-xs font-black text-slate-350 uppercase tracking-widest pb-1 border-b border-slate-800">Projections MRR</h4>
                        <div className="text-[11px] font-mono space-y-1 mt-2">
                          {ceoOutput.revenueForecast.map((rf: any, idx: number) => (
                            <div key={idx} className="flex justify-between border-b border-slate-900 pb-0.5">
                              <span className="text-slate-500">{rf.quarter}:</span>
                              <span className="text-emerald-450 font-black">${rf.mrr.toLocaleString()}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* PILLAR 6: AI DEVOPS CENTER */}
              {activeTab === "devops" && (
                <motion.div
                  key="devops-tab"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <GitBranch className="w-5 h-5 text-purple-400" />
                        AI DevOps Control Room & CI/CD deployment
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Connect live repository streams, evaluate linting checks, test coverage statistics, and handle swift rollback recoveries.
                      </p>
                    </div>
                    <span className="text-[10px] bg-purple-500/10 text-purple-305 font-extrabold px-2.5 py-1 rounded-full uppercase border border-purple-505/20">
                      DevOps Pipeline Ready
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Repository targets */}
                    <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-2xl space-y-3">
                      <h4 className="text-xs font-black text-slate-350 uppercase tracking-widest pb-1 border-b border-slate-800">GitHub Target Repository</h4>
                      <select
                        value={selectedRepo}
                        onChange={(e) => {
                          setSelectedRepo(e.target.value);
                          addLog("devops", `Target repo hook changed to: ${e.target.value}`);
                        }}
                        className="w-full px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white font-bold"
                      >
                        <option value="jsj-ai-monorepo-v42">jsj-ai-monorepo-v42 (Active)</option>
                        <option value="jsj-financial-billing-drizzle">jsj-financial-billing-drizzle</option>
                        <option value="voice-cloning-synth-voip">voice-cloning-synth-voip</option>
                      </select>

                      <div className="p-3 bg-slate-950 rounded-xl space-y-1.5 text-xs text-slate-350">
                        <div className="flex justify-between">
                          <span className="text-slate-500">Auto deployment triggers:</span>
                          <span className="text-emerald-400 font-bold">ON_COMMIT</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Test coverage metric:</span>
                          <span className="text-sky-400 font-bold">98.4% passing</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500 font-mono text-[10px]">PIPELINE STATUS:</span>
                          <span className={`px-1.5 py-0.5 rounded font-black text-[9px] uppercase ${
                            pipelineStatus === "pass" 
                              ? "bg-emerald-500/10 text-emerald-300 border border-emerald-500/30"
                              : pipelineStatus === "running"
                                ? "bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 animate-pulse"
                                : "bg-red-500/10 text-red-300 border border-red-500/30"
                          }`}>
                            {pipelineStatus}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={runProdDeployment}
                        disabled={isDeploying}
                        className="w-full py-2 bg-gradient-to-r from-purple-600 to-indigo-650 hover:from-purple-500 hover:to-indigo-550 text-white text-xs font-black uppercase rounded-xl border border-purple-500 shadow-md shadow-indigo-650/10"
                      >
                        {isDeploying ? "Pushing compilation..." : "Trigger Deployment Pipeline"}
                      </button>
                    </div>

                    {/* CI/CD output log */}
                    <div className="md:col-span-2 p-4 bg-slate-950/90 border border-slate-850 rounded-2xl flex flex-col h-[260px]">
                      <div className="flex items-center justify-between border-b border-slate-900 pb-2 mb-2">
                        <span className="text-[10px] font-mono tracking-widest text-[#a7f3d0]">ACTIVE LINT / TS BUILD REPORT</span>
                        <TerminalSquare className="w-4 h-4 text-slate-455" />
                      </div>
                      <div className="flex-grow font-mono text-[10px] text-purple-400 overflow-y-auto space-y-1.5 scrollbar-thin">
                        {buildLogs.map((log, i) => (
                          <div key={i} className="flex gap-2">
                            <span className="text-slate-650">&bull;</span>
                            <p>{log}</p>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2 border-t border-slate-900/60 flex items-center justify-between">
                        <span className="text-[9px] text-slate-500">Fast fallback recovery points are available</span>
                        <button
                          type="button"
                          onClick={() => {
                            addLog("devops", "Dispatched manual rollback sequence successfully.");
                            alert("Dispatched. Rollback sequence initialized for commit code parameters.");
                          }}
                          className="px-2.5 py-1 bg-red-950 text-rose-300 border border-red-800 rounded font-black text-[9px] uppercase tracking-wider"
                        >
                          Manual Rollback Code
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* PILLAR 7: VISUAL WORKFLOW BUILDER */}
              {activeTab === "visualWorkflow" && (
                <motion.div
                  key="wf-tab"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Layers2 className="w-5 h-5 text-rose-455" />
                        Visual Agent-to-Agent Workflow Designer
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Map and trigger continuous workflows between nodes without manual prompt intervention.
                      </p>
                    </div>
                    <span className="text-[10px] bg-rose-500/15 text-rose-300 font-extrabold px-2.5 py-1 rounded-full uppercase border border-rose-500/20">
                      Workflow No-Code
                    </span>
                  </div>

                  {/* interactive block grid representing nodes */}
                  <div className="p-4 bg-slate-900/40 border border-slate-850 rounded-2xl space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                      <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Selected Node Customizer</span>
                      <div className="flex gap-2">
                        {workflowNodes.map(n => (
                          <button
                            key={n.id}
                            type="button"
                            onClick={() => setSelectedWorkflowNodeId(n.id)}
                            className={`px-3 py-1 rounded text-xs font-black ${
                              selectedWorkflowNodeId === n.id 
                                ? "bg-rose-600 text-white" 
                                : "bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"
                            }`}
                          >
                            {n.id.toUpperCase()}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Node Config Panel */}
                    {selectedWorkflowNodeId && (
                      <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-3">
                        {(() => {
                          const activeNode = workflowNodes.find(n => n.id === selectedWorkflowNodeId);
                          if (!activeNode) return null;
                          return (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                              <div className="space-y-1.5 col-span-2">
                                <label className="text-[10px] font-black text-slate-500 block uppercase">NODE FUNCTIONAL TITLE</label>
                                <input
                                  type="text"
                                  value={activeNode.title}
                                  onChange={(e) => handleUpdateNodeTitle(activeNode.id, e.target.value)}
                                  className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-white"
                                />
                              </div>
                              <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-slate-500 block uppercase">NEXT TARGET LINK CONNECTOR</label>
                                <div className="p-2 bg-slate-900 rounded-lg border border-slate-800 text-slate-300 font-mono font-bold">
                                  {activeNode.target ? `&rarr; [${activeNode.target.toUpperCase()}]` : "TERMINATOR NODE"}
                                </div>
                              </div>
                            </div>
                          );
                        })()}
                      </div>
                    )}

                    {/* Visual Connection flow */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                      {workflowNodes.map((n, idx) => {
                        const Icon = n.icon;
                        return (
                          <div
                            key={n.id}
                            onClick={() => setSelectedWorkflowNodeId(n.id)}
                            className={`p-4 rounded-2xl border transition-all cursor-pointer relative ${
                              selectedWorkflowNodeId === n.id 
                                ? "bg-rose-600/10 border-rose-500/40 text-rose-300 shadow-lg scale-[1.01]" 
                                : "bg-slate-950 border-slate-850 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                            }`}
                          >
                            <div className="flex justify-between items-start mb-2">
                              <span className="text-[9px] font-mono font-bold text-slate-500 uppercase">{n.type.toUpperCase()}</span>
                              <Icon className="w-4 h-4 text-rose-450" />
                            </div>
                            <div className="text-xs font-black text-slate-205">{n.title}</div>
                            {idx < workflowNodes.length - 1 && (
                              <ChevronRight className="hidden md:block absolute -right-3 top-1/2 transform -translate-y-1/2 text-slate-700 w-5 h-5 z-10" />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Deploy entire workflow */}
                  <div className="flex justify-between items-center bg-slate-950/40 p-4 border border-slate-850 rounded-2xl flex-wrap gap-3">
                    <span className="text-xs text-slate-400">Total automated steps mapped: <b>4 interconnected steps</b></span>
                    <button
                      type="button"
                      onClick={() => {
                        addLog("workflow", "Workflow mapped & active across live WhatsApp/VoIP hooks.");
                        alert("Workflow registered under active cron!");
                      }}
                      className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow shadow-rose-600/30"
                    >
                      Activate Workflow Trigger
                    </button>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Static Consolidated Logs at the bottom */}
      <div className="p-4 bg-slate-950 border border-slate-850 rounded-2xl space-y-2">
        <h4 className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">JSJ AI CORP V42 CONSOLE TRACE</h4>
        <div className="max-h-[140px] overflow-y-auto font-mono text-[10px] text-slate-400 space-y-1 scrollbar-none">
          {logs.map((log) => (
            <div key={log.id} className="flex gap-2 pb-1 border-b border-slate-900/40">
              <span className="text-emerald-500 shrink-0">[{log.time}]</span>
              <span className="font-extrabold text-indigo-400 uppercase">[{log.type}]</span>
              <p className="flex-grow pl-1">{log.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
