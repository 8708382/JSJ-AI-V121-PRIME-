import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  TrendingUp, Bot, Zap, Shield, ShieldAlert, Lock, Unlock, Globe, 
  Cpu, Layers, Target, Bell, Play, Pause, Search, FileText, CheckCircle, 
  Radio, Fingerprint, Terminal, Award, Network, Briefcase, RefreshCw, 
  Sliders, Plus, Sparkles, MessageSquare, AlertTriangle, ArrowRight, 
  Share2, Key, Check, Users, ShoppingCart, HelpCircle, User, Volume2
} from "lucide-react";

// Types for workflow & task manager
interface SubTask {
  id: string;
  title: string;
  assignedAgent: string;
  progress: number; // 0 - 100
  status: "pending" | "processing" | "completed";
  durationDays: number;
}

interface WorkflowMarketItem {
  id: string;
  title: string;
  description: string;
  category: "Marketing" | "Sales" | "Content" | "Coding";
  price: string;
  usesCount: number;
  author: string;
  rating: number;
}

interface Lead {
  id: string;
  name: string;
  niche: string;
  intentScore: number; // 1-100
  contact: string;
  value: string;
  status: "fresh" | "contacted" | "signed";
}

interface Opp {
  id: string;
  niche: string;
  gapText: string;
  profitPotential: string;
  riskRating: "Low" | "Medium" | "High";
  roiMultiplier: string;
}

export default function V48AutonomousOSAndRevenueEngine({ theme, profile, onScreenNavigate }: {
  theme: "light" | "dark";
  profile: any;
  onScreenNavigate?: (screen: string) => void;
}) {
  // --- STATE SYSTEM ---
  const [activeTab, setActiveTab] = useState<"ceo" | "goal" | "revenue" | "avatar" | "lang" | "workflows" | "predictive" | "security">("ceo");

  // 1. Goal Engine State
  const [goalInput, setGoalInput] = useState("hey jsj, अगले 30 दिनों में ₹1 लाख कमाने की योजना बनाओ");
  const [goalActive, setGoalActive] = useState(false);
  const [goalProgress, setGoalProgress] = useState(0);
  const [goalStep, setGoalStep] = useState(0); // 0-4
  const [selectedGoalReportDay, setSelectedGoalReportDay] = useState<number>(1);
  const [goalTasks, setGoalTasks] = useState<SubTask[]>([]);
  const [activeAgentsLog, setActiveAgentsLog] = useState<string[]>([]);

  // 2. CEO Dashboard metrics & stats
  const [walletBalance, setWalletBalance] = useState(35000);
  const [revenueTarget, setRevenueTarget] = useState(100000);
  const [growthSimInterval, setGrowthSimInterval] = useState<any>(null);
  const [graphHoverNode, setGraphHoverNode] = useState<{ week: string; value: number } | null>(null);

  // 3. Revenue Intelligence
  const [radarScanning, setRadarScanning] = useState(false);
  const [scannedOpps, setScannedOpps] = useState<Opp[]>([
    { id: "op-1", niche: "Multilingual Hindi Agent Voice", gapText: "Tier-2 Tier-3 customer service bottleneck", profitPotential: "₹45,000", riskRating: "Low", roiMultiplier: "4.2x" },
    { id: "op-2", niche: "Automated Content Sourcing Pipeline", gapText: "Niche financial blogging localized in Spanish", profitPotential: "₹38,000", riskRating: "Medium", roiMultiplier: "2.8x" },
    { id: "op-3", niche: "Real-estate Leads Lead-gen Swarm", gapText: "Direct integration using WhatsApp Voice Bridge", profitPotential: "₹85,000", riskRating: "Low", roiMultiplier: "5.1x" }
  ]);
  const [leads, setLeads] = useState<Lead[]>([
    { id: "ld-1", name: "Sharma Realties Ltd", niche: "Real-estate", intentScore: 92, contact: "sharma@sharmarealties.co.in", value: "₹40,000", status: "fresh" },
    { id: "ld-2", name: "Agrawal Organic Foods", niche: "E-Commerce", intentScore: 88, contact: "ops@agrawalorganics.com", value: "₹25,000", status: "fresh" },
    { id: "ld-3", name: "Sovereign FinTech Group", niche: "SaaS", intentScore: 95, contact: "partnerships@sovfintech.io", value: "₹60,000", status: "fresh" }
  ]);
  // Custom intelligence inputs
  const [userInvestment, setUserInvestment] = useState(15000);
  const [userNiche, setUserNiche] = useState("Automated LeadSourcing & Voice Bridge");
  const [roiForecast, setRoiForecast] = useState({ revenue: 45000, margin: 85, breakEven: 12 });

  // 4. Global Language Brain State
  const [selectedLanguage, setSelectedLanguage] = useState<"Hindi" | "English" | "Arabic" | "Spanish" | "French" | "Chinese">("Hindi");
  const [languageAutoDetect, setLanguageAutoDetect] = useState(true);
  const [languageTranscript, setLanguageTranscript] = useState("अगले 30 दिनों में 1 लाख कमाने की योजना बनाओ");
  const [translationProcessing, setTranslationProcessing] = useState(false);
  const [translationResult, setTranslationResult] = useState({
    detected: "Hindi (hi-IN)",
    translation: "Make a plan to earn ₹1 Lakh in the next 30 days.",
    confidence: "99.2%",
    audioStatus: "standby"
  });

  // 5. AI Avatar State
  const [avatarEmotion, setAvatarEmotion] = useState<"Calm" | "Aggressive" | "Analytical" | "Optimistic" | "Shielded">("Analytical");
  const [avatarGesture, setAvatarGesture] = useState<"Idle" | "Scanning" | "Salute" | "Deploying">("Idle");
  const [avatarLipsyncValue, setAvatarLipsyncValue] = useState(0);
  const [avatarSystemLog, setAvatarSystemLog] = useState<string>("System online. Matrix ready.");
  const [isSpeaking, setIsSpeaking] = useState(false);

  // 6. Workflow Marketplace
  const [marketplaceItems, setMarketplaceItems] = useState<WorkflowMarketItem[]>([
    { id: "m-1", title: "Hindi Customer Voice Funnel", description: "Fully integrated dialer automation for local retail leads", category: "Marketing", price: "₹4,999", usesCount: 142, author: "JSJ Elite", rating: 4.9 },
    { id: "m-2", title: "Automated Content Scribe v4.8", description: "Bilingual content generation with SEO trend integration", category: "Content", price: "₹2,500", usesCount: 89, author: "Ad-optimizer Core", rating: 4.7 },
    { id: "m-3", title: "WhatsApp Voice Real-estate Collector", description: "Drives audio-to-CRM pipeline parsing target leads automatically", category: "Sales", price: "₹6,400", usesCount: 204, author: "LeadSwarms", rating: 5.0 },
    { id: "m-4", title: "Express Server Autoscale Generator", description: "Generates CJS server scaffolds for secure CloudRun nodes", category: "Coding", price: "₹8,900", usesCount: 52, author: "SovereignOS", rating: 4.8 }
  ]);
  const [newWorkflowName, setNewWorkflowName] = useState("");
  const [newWorkflowDesc, setNewWorkflowDesc] = useState("");
  const [newWorkflowCat, setNewWorkflowCat] = useState<"Marketing" | "Sales" | "Content" | "Coding">("Marketing");
  const [newWorkflowPrice, setNewWorkflowPrice] = useState("₹2,999");

  // 7. Predictive Layer
  const [trendAlerts] = useState([
    { id: "t-1", trend: "Multilingual AI Voice Calls in Hindi", growth: "+450% this month", riskRating: "Low risk" },
    { id: "t-2", trend: "High Lead volume from Tier 2 cities", growth: "+280% spike", riskRating: "Medium risk" },
    { id: "t-3", trend: "SaaS CRM Integration API charges", growth: "+12% overhead warning", riskRating: "Stable" }
  ]);
  const [strategicRecoms] = useState([
    "Redirect 40% of standard lead budget into localized Hindi voice-agents due to +310% higher completion ROI.",
    "Introduce Zero-Trust agent cryptography tunnels immediately to minimize local data handling vulnerabilities.",
    "Deploy 'WhatsApp Automated Realtor Workflow' template directly to leverage the 92% high intent-score target leads."
  ]);

  // 8. Security Center States
  const [fingerprintScanning, setFingerprintScanning] = useState(false);
  const [biometricStatus, setBiometricStatus] = useState<"unauthorized" | "scanning" | "authorized">("unauthorized");
  const [deviceTrustScore, setDeviceTrustScore] = useState(99.4);
  const [securityLogs, setSecurityLogs] = useState<string[]>([
    "SYSTEM CHECK BOOT: Secure Tunnel 3000 online",
    "AGENT SANDBOX: Sandbox initialized on memory instance v48",
    "DECRYPTION POOL ACTIVE: Encrypted pipelines listening..."
  ]);
  const [encryptedFlowText, setEncryptedFlowText] = useState("");
  const [decryptedTextLog, setDecryptedTextLog] = useState<string[]>([]);

  // Sound and speaking timers
  const speakingInterval = useRef<any>(null);

  // --- COMPONENT USEEFFECT MOUNTS ---
  useEffect(() => {
    // Generate simulated encryption traffic running in background
    const hexChars = "0123456789ABCDEF";
    const encryptTimer = setInterval(() => {
      let hashStr = "";
      for (let i = 0; i < 40; i++) {
        hashStr += hexChars[Math.floor(Math.random() * 16)];
      }
      setEncryptedFlowText(`[v48-SECURE-COMMS] ${hashStr.substring(0, 10)}...CRYPT-SESS-${hashStr.substring(15, 20)}`);
    }, 1200);

    return () => clearInterval(encryptTimer);
  }, []);

  // Sync avatar lipsync with speech state
  useEffect(() => {
    if (isSpeaking) {
      speakingInterval.current = setInterval(() => {
        setAvatarLipsyncValue(Math.floor(Math.random() * 32));
      }, 100);
    } else {
      if (speakingInterval.current) clearInterval(speakingInterval.current);
      setAvatarLipsyncValue(0);
    }
    return () => {
      if (speakingInterval.current) clearInterval(speakingInterval.current);
    };
  }, [isSpeaking]);

  // Handle ROI dynamic update helper
  useEffect(() => {
    const revenue = Math.round(userInvestment * 3.4);
    const breakEvenDays = Math.max(5, Math.round(155 - (userInvestment / 150)));
    setRoiForecast({
      revenue,
      margin: 88,
      breakEven: breakEvenDays
    });
  }, [userInvestment]);

  // Goal breakdown steps simulation
  const triggerGoalEngine = () => {
    if (!goalInput.trim()) return;

    setGoalActive(true);
    setGoalProgress(5);
    setGoalStep(0);
    setGoalTasks([]);
    setActiveAgentsLog([
      "System received Goal: " + goalInput,
      "Triggering v48 Multi-Agent Swarm Solver Core...",
      "Analyzing market-space capabilities..."
    ]);

    // Stage 1: Decomposing
    setTimeout(() => {
      setGoalStep(1);
      setGoalProgress(25);
      setActiveAgentsLog(prev => [
        ...prev,
        "Goal decomposed! Identified 5 distinct high-ROI milestones.",
        "Assigning tasks to specialized workforce sub-agents..."
      ]);

      setGoalTasks([
        { id: "g-1", title: "Hindi Target Market Opportunity Scanning", assignedAgent: "Astra-X Intel Lead", progress: 0, status: "pending", durationDays: 3 },
        { id: "g-2", title: "Automated Lead Extraction & Filtration", assignedAgent: "Drudge LeadSwarms", progress: 0, status: "pending", durationDays: 5 },
        { id: "g-3", title: "Sales Voice-Bridge Setup (Hindi local accent)", assignedAgent: "HinglishNarrator AI", progress: 0, status: "pending", durationDays: 4 },
        { id: "g-4", title: "High-Margin Campaign Run via Workflow Marketplace", assignedAgent: "Ad-optimizer Pro", progress: 0, status: "pending", durationDays: 14 },
        { id: "g-5", title: "Autoclose Billing Sequences & Dynamic Reporting", assignedAgent: "CEO Billing Sentinel", progress: 0, status: "pending", durationDays: 4 }
      ]);
    }, 1500);

    // Stage 2: Simulating sub-tasks and agents running
    setTimeout(() => {
      setGoalStep(2);
      setGoalProgress(55);
      setActiveAgentsLog(prev => [
        ...prev,
        "Agent Astra-X Intel Lead starting Opportunity Scans...",
        "Agent Drudge LeadSwarms parsing CRM database targeting Tier-2 cities...",
        "Voice synthesizers calibrating to Hinglish fluent..."
      ]);

      setGoalTasks(prev => 
        prev.map((t, idx) => {
          if (idx <= 1) return { ...t, status: "processing", progress: 45 };
          return t;
        })
      );
    }, 3500);

    // Stage 3: High Progress
    setTimeout(() => {
      setGoalStep(3);
      setGoalProgress(85);
      setActiveAgentsLog(prev => [
        ...prev,
        "Astra-X Scans completed with 95% certainty score!",
        "Sales Voice-Bridge dispatched: Connected to Sharma Realties and Agrawal Organic Foods.",
        "Generating v48 Daily Revenue forecast... ROI +340% predicted."
      ]);

      setGoalTasks(prev => 
        prev.map((t, idx) => {
          if (idx <= 2) return { ...t, status: "completed", progress: 100 };
          if (idx === 3) return { ...t, status: "processing", progress: 65 };
          return t;
        })
      );
    }, 5500);

    // Stage 4: Completed
    setTimeout(() => {
      setGoalStep(4);
      setGoalProgress(100);
      setWalletBalance(124500); // Target surpassed!
      setActiveAgentsLog(prev => [
        ...prev,
        "🎉 GOAL CRITICAL DEPLOYMENT ACHIEVED!",
        "Total simulated earnings reached ₹1,24,500. Under original ₹15k user investment limit.",
        "Daily automated reports stored safely under Security Tunnels.",
        "Ready to scale to standard v48 Continuous operating mode."
      ]);

      setGoalTasks(prev => 
        prev.map(t => ({ ...t, status: "completed", progress: 100 }))
      );
    }, 8000);
  };

  // Simulated Voice Activation translations
  const triggerVoiceTranslation = (lang: typeof selectedLanguage) => {
    setTranslationProcessing(true);
    setTimeout(() => {
      let detectedStr = "";
      let transText = "";
      let respText = "";

      switch (lang) {
        case "Hindi":
          detectedStr = "Hindi (hi-IN)";
          transText = "मुझे अगले 30 दिनों में ₹1,00,000 कमाने के लिए एजेंटों को संरेखित करना है।";
          respText = "AI Response [Hindi]: लक्ष्य स्वीकृत। Astra-X और Drudge लीड-जनरेशन स्वार्म एजेंट सक्रिय कर दिए गए हैं। अगले 30 दिन की ट्रैकिंग चालू है।";
          break;
        case "Arabic":
          detectedStr = "Arabic (ar-SA)";
          transText = "تنفيذ خطة ربح 100,000 روبية مع قوى الذكاء الاصطناعي الأوتوماتيكية";
          respText = "AI Response [Arabic]: تم قبول الهدف. جاري إطلاق خوارزمية ذكاء الإيرادات v48 لترتيب المبيعات.";
          break;
        case "French":
          detectedStr = "French (fr-FR)";
          transText = "Élaborer une stratégie pour acquérir 100 000 roupies en 30 jours.";
          respText = "AI Response [French]: Cible validée. Les pipelines s'exécutent. Analyse de ROI active à 98% de sécurité.";
          break;
        case "Spanish":
          detectedStr = "Spanish (es-ES)";
          transText = "Diseñar un plan de flujos autónomos para generar cien mil rupias en un mes.";
          respText = "AI Response [Spanish]: Plan de flujos iniciado. El sistema de detección multilingüe detectó origen: LatAm/Europa.";
          break;
        case "Chinese":
          detectedStr = "Chinese (zh-CN)";
          transText = "自动安排多智能体工作流在未来一个月获取10万收入";
          respText = "AI Response [Chinese]: 任务已创建。系统开始对二线城市分发语音流程和市场扫描仪。";
          break;
        default:
          detectedStr = "English (en-US)";
          transText = "Formulate strategy for ₹100,000 goal extraction using standard JSJ nodes.";
          respText = "AI Response [English]: Initiating v48 Autonomous Business OS dashboard. Total Agent workload: 8 dedicated processes.";
      }

      setTranslationResult({
        detected: detectedStr,
        translation: transText,
        confidence: "99." + Math.floor(Math.random() * 9 + 1) + "%",
        audioStatus: "ready"
      });
      setTranslationProcessing(false);
      setAvatarSystemLog(`Translation processed: Detected ${detectedStr} with extreme precision.`);
    }, 1200);
  };

  // Mock voice player
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const playSimulatedAudio = () => {
    setIsPlayingAudio(true);
    setIsSpeaking(true);
    setAvatarSystemLog("Streaming synthetic voice wave response with real-time vector lipsync parameters.");

    setTimeout(() => {
      setIsPlayingAudio(false);
      setIsSpeaking(false);
      setAvatarSystemLog("Response complete. Avatar monitoring telemetry in background.");
    }, 4500);
  };

  // Scanner Simulator
  const startLaserRadarScan = () => {
    setRadarScanning(true);
    setAvatarSystemLog("Sweeping active market signals looking for pricing disparities...");
    setTimeout(() => {
      setRadarScanning(false);
      // Append a fresh high-ROI opportunity onto the list
      const freshOpp: Opp = {
        id: "op-" + (scannedOpps.length + 1),
        niche: "Hyper-niche legal text validation in Arabic",
        gapText: "Zero-Trust compliant legal cross-checks in UAE/Qatar",
        profitPotential: "₹72,000",
        riskRating: "Low",
        roiMultiplier: "6.2x"
      };
      setScannedOpps(prev => [freshOpp, ...prev]);
      setAvatarSystemLog("New Revenue Arbitrage opportunity locked: " + freshOpp.niche);
    }, 3000);
  };

  // Fingerprint Scanner
  const handleFingerprintScan = () => {
    setFingerprintScanning(true);
    setBiometricStatus("scanning");
    setSecurityLogs(prev => [...prev, "BIOMETRIC ENGAGED: Scanning tactile thermal pattern..."]);
    
    setTimeout(() => {
      setFingerprintScanning(false);
      setBiometricStatus("authorized");
      setSecurityLogs(prev => [
        ...prev, 
        "BIOMETRIC GRANTED: Match verified (User Review JSJ)",
        "DEVICE TRUST LEVEL: 99.8% - Hyper Secure Status Locked",
        "DECRYPTING AGENT COMMUNICATIONS..."
      ]);
      setDecryptedTextLog([
        "Message [Astra-X -> Drudge]: Completed real-time lead filtration of Sharma Realties. Sending WhatsApp packet.",
        "Telemetry [OS Sentinel]: Cryptographic AES Tunnels running at 0.05ms latencies.",
        "Alert [Security Core]: Safe environment established on Port 3000."
      ]);
    }, 3500);
  };

  // Add Workflow item
  const handlePublishWorkflow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWorkflowName.trim()) return;

    const newItem: WorkflowMarketItem = {
      id: "m-" + (marketplaceItems.length + 1),
      title: newWorkflowName,
      description: newWorkflowDesc || "Self-executing autonomous workflow script optimized for JSJ Nodes.",
      category: newWorkflowCat,
      price: newWorkflowPrice,
      usesCount: 1,
      author: profile?.name || "Guest Maker",
      rating: 5.0
    };

    setMarketplaceItems(prev => [newItem, ...prev]);
    setNewWorkflowName("");
    setNewWorkflowDesc("");
    setAvatarSystemLog(`Workflow '${newItem.title}' successfully compiled and published in Marketplace!`);
  };

  return (
    <div className="w-full text-left space-y-6 animate-fadeIn pb-12">
      
      {/* 🚀 BANNER HERO & HEADLINE */}
      <div className={`p-6 rounded-2xl relative overflow-hidden border ${
        theme === "dark" 
          ? "bg-slate-950/90 border-cyan-500/20 shadow-lg shadow-cyan-950/20" 
          : "bg-white/90 border-slate-200 shadow"
      }`}>
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 right-20 w-60 h-60 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1 z-10">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-black tracking-widest bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 px-2.5 py-0.5 rounded-full animate-pulse">
                JSJ AI v48 — SUPREME RELEASE
              </span>
              <span className="text-[10px] uppercase font-black tracking-widest bg-yellow-500/10 text-yellow-400 border border-yellow-500/30 px-2.5 py-0.5 rounded-full">
                100/100 CAPABILITY LEVEL
              </span>
            </div>
            <h1 className="text-3xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-fuchsia-400">
              Autonomous Operating System & Revenue Engine
            </h1>
            <p className="text-xs text-slate-400 font-medium max-w-2xl">
              Equipped with a generative Goal decomposition solver, central AI CEO Dashboard, 
              Global Language Translation Brain, dynamic lip-syncing 3D Avatar nodes, 
              and state-of-the-art Zero-Trust security layers.
            </p>
          </div>
          <button 
            type="button"
            onClick={() => onScreenNavigate?.("v47VoiceWorkforce")}
            className="px-3.5 py-1.5 rounded-xl border border-slate-750 hover:bg-slate-900 transition-all text-xs font-bold text-slate-300 flex items-center gap-1 shrink-0 z-10"
          >
            ← Back to v47
          </button>
        </div>
      </div>

      {/* 🧭 NAVIGATION TAB LINKS GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2">
        {[
          { id: "ceo", label: "📊 CEO Dash", icon: Cpu, color: "hover:border-cyan-500 hover:text-cyan-400" },
          { id: "goal", label: "🎯 Goal Eng.", icon: Target, color: "hover:border-emerald-500 hover:text-emerald-400" },
          { id: "revenue", label: "💡 Revenue Intel", icon: TrendingUp, color: "hover:border-purple-500 hover:text-purple-400" },
          { id: "avatar", label: "👤 AI Avatar", icon: User, color: "hover:border-pink-500 hover:text-pink-400" },
          { id: "lang", label: "🌍 Lang Brain", icon: Globe, color: "hover:border-amber-500 hover:text-amber-400" },
          { id: "workflows", label: "🛒 Marketplace", icon: ShoppingCart, color: "hover:border-indigo-500 hover:text-indigo-400" },
          { id: "predictive", label: "🔮 Predictive", icon: Zap, color: "hover:border-fuchsia-500 hover:text-fuchsia-400" },
          { id: "security", label: "🛡️ Zero-Trust", icon: Shield, color: "hover:border-red-500 hover:text-red-400" },
        ].map((btn) => (
          <button
            key={btn.id}
            onClick={() => setActiveTab(btn.id as any)}
            className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all outline-none font-bold text-xs ${
              activeTab === btn.id
                ? "bg-slate-900 border-cyan-500 text-cyan-400 shadow shadow-cyan-950"
                : theme === "dark" 
                  ? "bg-slate-950/40 border-slate-850 text-slate-400 " + btn.color
                  : "bg-white border-slate-200 text-slate-600 " + btn.color
            }`}
          >
            <btn.icon className={`w-4 h-4 ${activeTab === btn.id ? "text-cyan-400 block" : "text-slate-400"}`} />
            <span className="whitespace-nowrap">{btn.label}</span>
          </button>
        ))}
      </div>

      {/* 🔮 MAIN ACTIVE WORKSPACE SCREEN */}
      <div className={`border rounded-2xl md:p-6 p-4 ${
        theme === "dark" ? "bg-slate-950/90 border-slate-850" : "bg-white border-slate-200"
      }`}>

        {/* ==================================== */}
        {/* TAB 1: AI CEO DASHBOARD (CENTRAL WORKSPACE) */}
        {/* ==================================== */}
        {activeTab === "ceo" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-4 gap-3">
              <div>
                <h2 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-cyan-400" /> AI CEO CORE CONTROL CONSOLE
                </h2>
                <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Macro operating parameters and wallet reserves</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 text-right">
                  <p className="text-[9px] text-slate-500 font-bold font-mono">HEALTH SCORE</p>
                  <p className="text-sm font-black text-cyan-400 animate-pulse">98.7% Stable</p>
                </div>
                <div className="bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 text-right">
                  <p className="text-[9px] text-slate-500 font-bold font-mono">SECURE FLUX</p>
                  <p className="text-sm font-black text-green-400">ACTIVE</p>
                </div>
              </div>
            </div>

            {/* Top Row: Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl border border-cyan-500/10 bg-gradient-to-b from-cyan-950/20 to-slate-950">
                <p className="text-[9px] font-mono font-bold text-cyan-400 uppercase tracking-widest">Revenue Tracker</p>
                <p className="text-2xl font-black font-mono tracking-tight text-white mt-1">₹1,24,500</p>
                <div className="flex justify-between text-[10px] text-slate-400 mt-2">
                  <span>Target: ₹1,00,000</span>
                  <span className="text-green-400 font-bold">+124.5%</span>
                </div>
                {/* Micro progression bar */}
                <div className="w-full bg-slate-900 h-1.5 rounded-full mt-2.5 overflow-hidden">
                  <div className="bg-gradient-to-r from-cyan-500 to-indigo-500 h-full rounded-full" style={{ width: "100%" }} />
                </div>
              </div>

              <div className="p-4 rounded-xl border border-emerald-500/10 bg-gradient-to-b from-emerald-950/20 to-slate-950">
                <p className="text-[9px] font-mono font-bold text-emerald-400 uppercase tracking-widest">Active Workforce Agents</p>
                <p className="text-2xl font-black font-mono tracking-tight text-white mt-1">8 Agents</p>
                <div className="flex justify-between text-[10px] text-slate-400 mt-2">
                  <span>Capacity load: 24.5%</span>
                  <span className="text-emerald-400 font-bold">100% Ready</span>
                </div>
                {/* Pulse lights */}
                <div className="flex gap-1.5 mt-3.5">
                  {[...Array(8)].map((_, i) => (
                    <span key={i} className="w-2.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" style={{ animationDelay: `${i * 150}ms` }} />
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl border border-purple-500/10 bg-gradient-to-b from-purple-950/20 to-slate-950">
                <p className="text-[9px] font-mono font-bold text-purple-400 uppercase tracking-widest">Operating Active Projects</p>
                <p className="text-2xl font-black font-mono tracking-tight text-white mt-1">3 Pipelines</p>
                <div className="flex justify-between text-[10px] text-slate-400 mt-2">
                  <span>Completed: 14 total</span>
                  <span className="text-purple-400 font-bold">Autonomous</span>
                </div>
                <div className="w-full bg-slate-900 h-1.5 rounded-full mt-2.5 overflow-hidden">
                  <div className="bg-purple-500 h-full rounded-full" style={{ width: "75%" }} />
                </div>
              </div>

              <div className="p-4 rounded-xl border border-yellow-500/10 bg-gradient-to-b from-yellow-950/20 to-slate-950">
                <p className="text-[9px] font-mono font-bold text-yellow-400 uppercase tracking-widest">Market Health Score</p>
                <p className="text-2xl font-black font-mono tracking-tight text-white mt-1">98.7%</p>
                <div className="flex justify-between text-[10px] text-slate-400 mt-2">
                  <span>Standard Drift: ±0.4</span>
                  <span className="text-yellow-400 font-bold">Peak High</span>
                </div>
                <div className="w-full bg-slate-900 h-1.5 rounded-full mt-2.5 overflow-hidden">
                  <div className="bg-yellow-500 h-full rounded-full" style={{ width: "98.7%" }} />
                </div>
              </div>
            </div>

            {/* Middle Row: Interaction Graph & Funnel */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Custom SVG Line Graph for Revenue Trend */}
              <div className="lg:col-span-2 p-5 border border-slate-850 bg-slate-950/40 rounded-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-extrabold text-white flex items-center gap-1.5">
                      <TrendingUp className="w-4 h-4 text-cyan-400" /> Revenue Growth Index Forecast
                    </h3>
                    <p className="text-[10px] text-slate-500 font-mono">Dynamic simulated weekly gains based on automated lead execution</p>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 font-mono font-bold border border-cyan-900/30">
                    Live Data Simulation
                  </span>
                </div>

                {/* Custom SVG Graphical Rendering */}
                <div className="relative pt-4 pb-2">
                  <svg className="w-full h-44 overflow-visible" viewBox="0 0 500 150">
                    <defs>
                      <linearGradient id="gradientGraph" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#0F172A" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    {/* Grid lines */}
                    <line x1="0" y1="120" x2="500" y2="120" stroke="#1E293B" strokeDasharray="3,3" />
                    <line x1="0" y1="80" x2="500" y2="80" stroke="#1E293B" strokeDasharray="3,3" />
                    <line x1="0" y1="40" x2="500" y2="40" stroke="#1E293B" strokeDasharray="3,3" />
                    
                    {/* Line Plot Area */}
                    <path
                      d="M 10 135 L 10 120 C 50 110, 100 115, 125 105 C 180 85, 220 95, 250 65 C 320 30, 380 45, 425 25 L 490 10 L 490 145 Z"
                      fill="url(#gradientGraph)"
                    />
                    {/* The Border Line path */}
                    <path
                      d="M 10 120 C 50 110, 100 115, 125 105 C 180 85, 220 95, 250 65 C 320 30, 380 45, 425 25 L 490 10"
                      fill="none"
                      stroke="#00E5FF"
                      strokeWidth="2.5"
                    />

                    {/* Interactive Dot hover overlays */}
                    {[
                      { x: 10, y: 120, wk: "Initial Cap", val: 15000 },
                      { x: 125, y: 105, wk: "Week 1", val: 32000 },
                      { x: 250, y: 65, wk: "Week 2", val: 58000 },
                      { x: 425, y: 25, wk: "Week 3", val: 98000 },
                      { x: 490, y: 10, wk: "Week 4 (Current)", val: 124500 }
                    ].map((node, idx) => (
                      <g 
                        key={idx} 
                        className="cursor-pointer group"
                        onMouseEnter={() => setGraphHoverNode({ week: node.wk, value: node.val })}
                        onMouseLeave={() => setGraphHoverNode(null)}
                      >
                        <circle cx={node.x} cy={node.y} r="5" fill="#1E293B" stroke="#00E5FF" strokeWidth="2.5" />
                        <circle cx={node.x} cy={node.y} r="10" fill="#00E5FF" className="opacity-0 group-hover:opacity-25 animate-ping" />
                      </g>
                    ))}
                  </svg>
                  
                  {/* Inline Tooltip Popup */}
                  <div className="h-6 mt-2 flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-500">Timeline: Start (May 14) → Current Forecast (June 13)</span>
                    {graphHoverNode && (
                      <span className="text-cyan-400 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded font-black">
                        {graphHoverNode.week}: <span className="text-white">₹{graphHoverNode.value.toLocaleString()}</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Marketing Funnel Widget */}
              <div className="p-5 border border-slate-850 bg-slate-950/40 rounded-xl space-y-4 text-left">
                <div>
                  <h3 className="text-sm font-extrabold text-white flex items-center gap-1.5">
                    <Sliders className="w-4 h-4 text-purple-400" /> Marketing Funnels
                  </h3>
                  <p className="text-[10px] text-slate-500 font-mono">Simulated multi-agent customer acquisition conversion rates</p>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-bold text-slate-300">1. Raw Scanned Leads</span>
                      <span className="font-mono text-cyan-400 font-black">10,000 (100%)</span>
                    </div>
                    <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-cyan-500 to-indigo-500 h-full rounded-full" style={{ width: "100%" }} />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-bold text-slate-300">2. Active Agent Dial Contact</span>
                      <span className="font-mono text-indigo-400 font-black">5,200 (52%)</span>
                    </div>
                    <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full" style={{ width: "52%" }} />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-bold text-slate-300">3. Verified High-Intent (AI Filtered)</span>
                      <span className="font-mono text-purple-400 font-black">1,850 (18.5%)</span>
                    </div>
                    <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-purple-500 to-fuchsia-500 h-full rounded-full" style={{ width: "18.5%" }} />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-bold text-slate-300">4. Signed SLA Contracts</span>
                      <span className="font-mono text-fuchsia-400 font-black">520 (5.2%)</span>
                    </div>
                    <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-fuchsia-500 to-pink-500 h-full rounded-full" style={{ width: "5.2%" }} />
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Active Operations Team Logs */}
            <div className="p-4 border border-slate-850 bg-slate-950/70 rounded-xl text-left font-mono">
              <span className="text-[10px] text-zinc-500 font-bold block mb-2 uppercase tracking-widest">★ Active CEO Operations Room</span>
              <div className="space-y-1 text-xs text-slate-300">
                <p><span className="text-cyan-400">[09:30 AM]</span> Sovereign CEO Node: Booting complete. All 8 sub-agent communication protocols running cryptographically.</p>
                <p><span className="text-cyan-400">[09:55 AM]</span> Agent Astra-X: Continuous lead filtration process complete. Identified 3 new arbitrage gaps.</p>
                <p><span className="text-cyan-400">[10:15 AM]</span> Security Engine: SSL session handshakes checked. Risk posture remains exceptionally low (device trust 99.4%).</p>
                <p><span className="text-emerald-400">[10:30 AM]</span> Goal Optimizer: Currently tracing 30-day target metric (₹1 Lakh projection). Achieved simulated 124%.</p>
              </div>
            </div>
          </div>
        )}

        {/* ==================================== */}
        {/* TAB 2: AUTONOMOUS GOAL ENGINE */}
        {/* ==================================== */}
        {activeTab === "goal" && (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-4 text-left">
              <h2 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-450 flex items-center gap-2">
                <Target className="w-5 h-5 text-emerald-400" /> AUTONOMOUS SWARM GOAL DECOMPOSITION ENGINE
              </h2>
              <p className="text-[10px] text-slate-500 font-mono">State-driven automated recursive breakdown planner</p>
            </div>

            {/* Goal Input area */}
            <div className="p-5 border border-emerald-500/10 bg-emerald-950/5 rounded-xl space-y-4">
              <div className="flex flex-col space-y-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">State your macro business milestone:</label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={goalInput}
                    onChange={(e) => setGoalInput(e.target.value)}
                    placeholder="e.g., set up automated lead generation funnel and make 1 lakh rupees in 30 days"
                    className="flex-grow bg-slate-900 border border-slate-850 px-4 py-2.5 rounded-xl focus:border-emerald-500 hover:border-slate-700 outline-none transition-all text-xs text-white placeholder-slate-600 font-mono"
                  />
                  <button
                    onClick={triggerGoalEngine}
                    disabled={goalActive && goalProgress < 100}
                    className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 font-black text-slate-950 text-xs transition-all tracking-wide shadow shadow-emerald-950 cursor-pointer disabled:opacity-40"
                  >
                    {goalActive && goalProgress < 100 ? "Processing Swarms..." : "Initiate Goal Solver"}
                  </button>
                </div>
              </div>

              {/* Quick Preset Buttons */}
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-400">
                <span>Presets:</span>
                <button
                  onClick={() => setGoalInput("hey jsj, अगले 30 दिनों में ₹1 लाख कमाने की योजना बनाओ")}
                  className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[11px] font-mono hover:text-emerald-400"
                >
                  "अगले 30 दिनों में ₹1 लाख कमाने की योजना बनाओ" (Hindi Target)
                </button>
                <button
                  onClick={() => setGoalInput("Formulate autonomous SaaS marketing funnel on $100 budget")}
                  className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[11px] font-mono hover:text-emerald-400"
                >
                  "SaaS Marketing Funnel budget"
                </button>
              </div>
            </div>

            {goalActive && (
              <div className="space-y-6 animate-fadeIn">
                {/* Visual solver stage progress */}
                <div className="p-4 rounded-xl border border-slate-850 bg-slate-950/70 space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold flex items-center gap-1.5 text-slate-350">
                      <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                      Solver Stage: 
                      {goalStep === 1 && " Milestones Decomposed"}
                      {goalStep === 2 && " Delegating Swarm Tasks"}
                      {goalStep === 3 && " Execution of Pipelines"}
                      {goalStep === 4 && " Critical Deployment Complete!"}
                    </span>
                    <span className="font-mono font-bold text-emerald-400">{goalProgress}%</span>
                  </div>
                  {/* Animated Loader bar */}
                  <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 transition-all duration-700" style={{ width: `${goalProgress}%` }} />
                  </div>
                </div>

                {/* Grid for Active decomposed tasks list & Swarm Output Terminal */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* Decomposed Tasks Cards */}
                  <div className="space-y-3 text-left">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5 text-emerald-400" /> Milestone Decompositions & Agents
                    </h3>
                    
                    {goalTasks.map((task) => (
                      <div key={task.id} className="p-3.5 rounded-xl border border-slate-850 bg-slate-950/30 flex items-start justify-between gap-4">
                        <div className="space-y-1">
                          <p className="text-xs font-bold text-white font-sans">{task.title}</p>
                          <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500">
                            <span className="text-emerald-400 font-bold">👤 {task.assignedAgent}</span>
                            <span>•</span>
                            <span>Duration: {task.durationDays} Days</span>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          {task.status === "completed" ? (
                            <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                              Completed
                            </span>
                          ) : task.status === "processing" ? (
                            <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/30 animate-pulse">
                              Processing
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-slate-900 border border-slate-800 text-slate-500">
                              Standby
                            </span>
                          )}
                          <p className="text-[10px] font-mono font-bold text-slate-400 mt-1">{task.progress}%</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Swarm Communication Output Terminal Logs */}
                  <div className="p-4 border border-slate-850 bg-slate-950/70 rounded-xl space-y-3 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                        <span className="text-xs font-bold text-slate-300 font-mono flex items-center gap-1.5">
                          <Terminal className="w-4 h-4 text-emerald-400" /> Swarm Pipeline Logs
                        </span>
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                      </div>
                      <div className="space-y-2 font-mono text-xs text-slate-300 pt-3 max-h-60 overflow-y-auto">
                        {activeAgentsLog.map((log, idx) => (
                          <div key={idx} className="flex gap-2">
                            <span className="text-emerald-500 shrink-0">&gt;&gt;</span>
                            <p>{log}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-850 text-right">
                      <p className="text-[10px] text-slate-500 font-mono">Calculated Goal Confidence: <span className="text-emerald-400 font-bold">96.8% certainty rate</span></p>
                    </div>

                  </div>

                </div>

                {/* Daily Reports View */}
                {goalStep === 4 && (
                  <div className="p-4 border border-emerald-500/20 bg-emerald-950/5 rounded-xl space-y-3">
                    <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest">📋 Generated v48 Daily Agent Reports Logs</h4>
                    <div className="flex gap-2 pb-2 overflow-x-auto">
                      {[1, 5, 12, 20, 30].map((day) => (
                        <button
                          key={day}
                          onClick={() => setSelectedGoalReportDay(day)}
                          className={`px-3 py-1 rounded-lg border text-xs font-mono shrink-0 transition-all ${
                            selectedGoalReportDay === day
                              ? "bg-emerald-500 text-slate-950 font-black border-emerald-400"
                              : "bg-slate-950/40 border-slate-850 text-slate-400 hover:text-white"
                          }`}
                        >
                          Day {day} Report
                        </button>
                      ))}
                    </div>

                    <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-850 text-xs font-mono text-slate-350 space-y-1.5 leading-relaxed">
                      {selectedGoalReportDay === 1 && (
                        <>
                          <p className="text-emerald-400 font-bold">[Day 1 Report: SCAN & INGRESS LOCKED]</p>
                          <p>• Astra-X Scan identified major pricing/communication gap representing ₹45k potential in localized voice support for retail services.</p>
                          <p>• Allocated ₹2,500 initial token allocation to sandbox node pipeline.</p>
                          <p>• Extracted names of 15 hot target leads with intent-scores averaging above 85%.</p>
                        </>
                      )}
                      {selectedGoalReportDay === 5 && (
                        <>
                          <p className="text-emerald-400 font-bold">[Day 5 Report: LEADS VERIFIED]</p>
                          <p>• Connected with Sharma Realties and Agrawal Organic Foods via voice bridging agent.</p>
                          <p>• Auto-translated Hindi dialogues to Spanish backend CRM nodes.</p>
                          <p>• Secured verbal commitments for simulated pilot campaign; estimated contract value: ₹65,000.</p>
                        </>
                      )}
                      {selectedGoalReportDay === 12 && (
                        <>
                          <p className="text-emerald-400 font-bold">[Day 12 Report: PILOT RUN COMPLETED]</p>
                          <p>• Launched Hindi dialer scripts from Workflow marketplace.</p>
                          <p>• Handled 45 concurrent outbound dial operations with zero user intervention.</p>
                          <p>• Revenue unlocked: ₹32,000 received. Zero-Trust verification locked.</p>
                        </>
                      )}
                      {selectedGoalReportDay === 20 && (
                        <>
                          <p className="text-emerald-400 font-bold">[Day 20 Report: PILOT EXPANSION & SCALING]</p>
                          <p>• Automated Dial campaigns scaled to 120 leads daily.</p>
                          <p>• Added Arabic translation pipeline on request from partners.</p>
                          <p>• Accumulated simulated wallet cash: ₹84,500.</p>
                        </>
                      )}
                      {selectedGoalReportDay === 30 && (
                        <>
                          <p className="text-emerald-400 font-bold">[Day 30 Report: COMPLETED GOAL RECONCILIATION]</p>
                          <p>• Finished full campaign billing check.</p>
                          <p>• Total Earning reached: ₹1,24,500 (Surpassed primary 1 Lakh target!).</p>
                          <p>• Ad Expenses total: ₹12,050. Net simulated margins: 90.3%.</p>
                        </>
                      )}
                    </div>
                  </div>
                )}

              </div>
            )}
          </div>
        )}

        {/* ==================================== */}
        {/* TAB 3: REVENUE INTELLIGENCE CENTER */}
        {/* ==================================== */}
        {activeTab === "revenue" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-slate-800 pb-4 gap-3">
              <div>
                <h2 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-450 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-400" /> REVENUE INTELLIGENCE RADAR LAB
                </h2>
                <p className="text-[10px] text-slate-500 font-mono">Arbitrage opportunity discovery and ROI risk forecasting layers</p>
              </div>
              <button
                onClick={startLaserRadarScan}
                disabled={radarScanning}
                className="px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-xs font-black text-white rounded-xl shadow transition-all cursor-pointer disabled:opacity-40"
              >
                {radarScanning ? "Sweeping Market Radar..." : "💡 Search Profitable Opportunities"}
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Opportunities list column */}
              <div className="lg:col-span-2 space-y-4">
                
                {/* Radar visualization box */}
                {radarScanning && (
                  <div className="p-8 border border-purple-500/20 bg-purple-950/10 rounded-xl flex flex-col items-center justify-center space-y-3 relative overflow-hidden">
                    {/* Pulsing radar lines */}
                    <div className="w-24 h-24 border border-purple-500/40 rounded-full flex items-center justify-center animate-ping" />
                    <div className="absolute w-40 h-40 border border-purple-500/20 rounded-full animate-pulse" />
                    <span className="text-xs font-mono font-bold text-purple-400 animate-pulse">AI autonomous sweeping system: scans Tier-2 Hindi regions...</span>
                  </div>
                )}

                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">🛰️ Scanned High-Margin Arbitrages</h3>
                
                <div className="space-y-3">
                  {scannedOpps.map((opp) => (
                    <div key={opp.id} className="p-4 rounded-xl border border-slate-850 bg-slate-950/40 hover:border-purple-500/30 transition-all flex flex-col sm:flex-row justify-between gap-3 text-left">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black text-white font-sans">{opp.niche}</span>
                          <span className="px-2 py-0.5 rounded text-[9px] font-bold tracking-widest bg-purple-950 text-purple-400 border border-purple-900/30">
                            ROI {opp.roiMultiplier}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 font-mono">{opp.gapText}</p>
                      </div>

                      <div className="sm:text-right flex sm:flex-col justify-between items-center sm:items-end gap-1.5 shrink-0">
                        <p className="text-xs font-mono text-emerald-400 font-bold">Value: {opp.profitPotential}</p>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-black tracking-widest border ${
                          opp.riskRating === "Low" 
                            ? "bg-green-500/10 text-green-400 border-green-500/20"
                            : "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
                        }`}>
                          Risk: {opp.riskRating}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Hot leads extracted ticker */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">🔥 Lead Extraction Pipeline (Target Leads)</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {leads.map((lead) => (
                      <div key={lead.id} className="p-3.5 border border-slate-850 bg-slate-950/60 rounded-xl space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-extrabold text-white">{lead.name}</span>
                          <span className="text-[10px] bg-slate-900 px-1.5 py-0.5 rounded text-cyan-400 font-bold font-mono">
                            {lead.intentScore}% Intent
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-400 space-y-0.5 font-mono">
                          <p>Niche: {lead.niche}</p>
                          <p className="truncate">Mail: {lead.contact}</p>
                          <p className="text-emerald-400 font-bold">Val: {lead.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Slider for custom predictive analyzer calculations */}
              <div className="p-5 border border-slate-850 bg-slate-950/50 rounded-xl space-y-4">
                <div>
                  <h3 className="text-sm font-extrabold text-white flex items-center gap-1.5">
                    <Sliders className="w-4 h-4 text-purple-400" /> ROI Calculator Predictor
                  </h3>
                  <p className="text-[10px] text-slate-500 font-mono">Select parameters to project margins and break-even forecasts</p>
                </div>

                <div className="space-y-4 pt-2">
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-bold text-slate-300">
                      <span>Investment Budget:</span>
                      <span className="text-emerald-400 font-mono">₹{userInvestment.toLocaleString()}</span>
                    </div>
                    <input
                      type="range"
                      min="5000"
                      max="100000"
                      step="5000"
                      value={userInvestment}
                      onChange={(e) => setUserInvestment(Number(e.target.value))}
                      className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-purple-500 mt-1 outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300">Selected Niche Strategy:</label>
                    <select
                      value={userNiche}
                      onChange={(e) => setUserNiche(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-850 p-2.5 rounded-xl text-xs text-white font-mono outline-none"
                    >
                      <option value="Automated LeadSourcing & Voice Bridge">Automated LeadSourcing & Voice Bridge</option>
                      <option value="Multilingual AI Content Automation">Multilingual AI Content Automation</option>
                      <option value="Global Language Translation Client Tunnel">Global Language Translation Client Tunnel</option>
                      <option value="Coding Auto-scaling server Pipelines">Coding Auto-scaling server Pipelines</option>
                    </select>
                  </div>

                  {/* Projected metrics display */}
                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-850 space-y-2.5">
                    <span className="text-[9px] font-mono font-black text-purple-400 uppercase tracking-widest block">Projected Arbitrage Yields</span>
                    
                    <div className="flex justify-between text-xs font-mono border-b border-slate-850 pb-2">
                      <span className="text-slate-400 text-left">Forecasted Revenue:</span>
                      <span className="text-white font-black">₹{roiForecast.revenue.toLocaleString()}</span>
                    </div>

                    <div className="flex justify-between text-xs font-mono border-b border-slate-850 pb-2">
                      <span className="text-slate-400 text-left">Predicted Node Margin:</span>
                      <span className="text-green-400 font-black">{roiForecast.margin}% Net margin</span>
                    </div>

                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-slate-400 text-left">Break Even Timeline:</span>
                      <span className="text-yellow-400 font-black">{roiForecast.breakEven} days avg</span>
                    </div>
                  </div>

                  <div className="p-3 border border-purple-500/10 bg-purple-950/5 rounded-lg text-[11px] text-slate-400 leading-relaxed font-sans">
                    <span className="text-purple-400 font-bold block mb-1">★ JSJ Strategy Guard Insight</span>
                    v48 models indicate allocating larger budgets towards <strong>multilingual Hindi speech nodes</strong> carries maximum ROI multiplier (average 4.5x target efficiency).
                  </div>

                </div>
              </div>

            </div>
          </div>
        )}

        {/* ==================================== */}
        {/* TAB 4: AI AVATAR COMMAND CENTER */}
        {/* ==================================== */}
        {activeTab === "avatar" && (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-4 text-left">
              <h2 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-450 flex items-center gap-2">
                <Radio className="w-5 h-5 text-pink-400" /> AI HOLOPHONIC AVATAR COMMAND UNIT
              </h2>
              <p className="text-[10px] text-slate-500 font-mono">Interactive Vector SVG Matrix with state-linked facial kinetics</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* SVG 3D-styled Interactive Avatar box */}
              <div className="p-5 border border-slate-850 bg-slate-950/70 rounded-xl flex flex-col items-center justify-center space-y-4">
                
                {/* Avatar SVG Container */}
                <div className="relative w-56 h-56 rounded-full flex items-center justify-center border border-slate-800 bg-slate-900/40 shadow-inner">
                  
                  {/* Rotating orbital scanning ring */}
                  <div className="absolute inset-2 border-2 border-dashed border-cyan-500/20 rounded-full animate-spin" style={{ animationDuration: "12s" }} />
                  <div className="absolute inset-6 border border-dotted border-pink-500/30 rounded-full animate-spin" style={{ animationDuration: "20s" }} />

                  {/* State dependent glowing gradient radial light background */}
                  <div className={`absolute w-32 h-32 rounded-full blur-2xl opacity-20 transition-all duration-500 bg-gradient-to-tr ${
                    avatarEmotion === "Calm" ? "from-blue-500 to-cyan-500" :
                    avatarEmotion === "Aggressive" ? "from-red-500 to-fuchsia-500" :
                    avatarEmotion === "Analytical" ? "from-[#7B61FF] to-indigo-500" :
                    avatarEmotion === "Optimistic" ? "from-emerald-400 to-[#00E5FF]" :
                    "from-yellow-500 to-orange-500"
                  }`} />

                  {/* Interactive SVG Face Vector */}
                  <svg className="w-44 h-44 z-10 overflow-visible" viewBox="0 0 100 100">
                    <defs>
                      <linearGradient id="faceGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#00E5FF" />
                        <stop offset="100%" stopColor="#7B61FF" />
                      </linearGradient>
                      <linearGradient id="protectiveGlow" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#FB923C" />
                        <stop offset="100%" stopColor="#EF4444" />
                      </linearGradient>
                    </defs>

                    {/* Outer glowing head container */}
                    <ellipse 
                      cx="50" 
                      cy="48" 
                      rx="34" 
                      ry="40" 
                      fill="none" 
                      stroke={avatarEmotion === "Shielded" ? "url(#protectiveGlow)" : "url(#faceGlow)"} 
                      strokeWidth="2" 
                      className="opacity-70 animate-pulse"
                      strokeDasharray={avatarGesture === "Scanning" ? "4,4" : "none"}
                    />

                    {/* Laser Horizon bar sweep if Scanning */}
                    {avatarGesture === "Scanning" && (
                      <line x1="16" y1="40" x2="84" y2="40" stroke="#00E5FF" strokeWidth="1.5" className="animate-bounce" />
                    )}

                    {/* Eyes - Left and Right */}
                    <g fill={avatarEmotion === "Calm" ? "#67e8f9" : avatarEmotion === "Aggressive" ? "#f43f5e" : "#818cf8"}>
                      {/* Left Cyber Eye */}
                      <circle cx="36" cy="40" r="3.5" className="animate-pulse" />
                      <circle cx="36" cy="40" r="1.5" fill="#ffffff" />
                      
                      {/* Right Cyber Eye */}
                      <circle cx="64" cy="40" r="3.5" className="animate-pulse" />
                      <circle cx="64" cy="40" r="1.5" fill="#ffffff" />
                    </g>

                    {/* Eye accessories: Cyber eyebrow markers or analytics grids */}
                    <path d="M 30 34 Q 36 32 42 34" fill="none" stroke="#475569" strokeWidth="1" />
                    <path d="M 58 34 Q 64 32 70 34" fill="none" stroke="#475569" strokeWidth="1" />

                    {/* Interactive Voice Synced Lip-sync Mouth node */}
                    <g>
                      {/* Generates a wave arc depending on lipsync state */}
                      <path 
                        d={`M 36,58 Q 50,${58 + (avatarLipsyncValue * 0.4)} 64,58`} 
                        fill="none" 
                        stroke={isSpeaking ? "#ec4899" : "#00ffcc"} 
                        strokeWidth={isSpeaking ? "3" : "1.5"} 
                        className="transition-all duration-75"
                      />
                    </g>

                    {/* Tech circuit dots and trace lines */}
                    <g stroke="#334155" strokeWidth="0.5" fill="none">
                      <polyline points="50,15 50,28" />
                      <circle cx="50" cy="15" r="1" fill="#00E5FF" />
                      
                      <polyline points="20,48 10,48" />
                      <circle cx="10" cy="48" r="1" fill="#ec4899" />

                      <polyline points="80,48 90,48" />
                      <circle cx="90" cy="48" r="1" fill="#a855f7" />
                    </g>
                  </svg>

                  {/* Play visual voice feedback wave overlay */}
                  {isSpeaking && (
                    <div className="absolute bottom-4 flex gap-1 justify-center items-center">
                      {[...Array(6)].map((_, i) => (
                        <span 
                          key={i} 
                          className="w-1.5 bg-pink-500 rounded-full animate-bounce" 
                          style={{ 
                            height: `${Math.floor(Math.random() * 24 + 6)}px`,
                            animationDelay: `${i * 100}ms` 
                          }} 
                        />
                      ))}
                    </div>
                  )}

                </div>

                <div className="text-center space-y-1">
                  <p className="text-sm font-black text-white">JSJ AI Core Holo Node</p>
                  <p className="text-[11px] font-mono text-cyan-400">Status: {isSpeaking ? "🗣️ SPEAKING SYNTHETIC VOICE" : "💤 LISTENING IDLE"}</p>
                </div>

                {/* Simulated playback triggers */}
                <div className="w-full">
                  <button
                    onClick={playSimulatedAudio}
                    disabled={isSpeaking}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-black bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white shadow shadow-pink-950/40 cursor-pointer disabled:opacity-40"
                  >
                    {isSpeaking ? (
                      <>
                        <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                        Speaking Real-time Lip-sync...
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 text-white fill-white" />
                        Play Synthetic Response Audio
                      </>
                    )}
                  </button>
                </div>

              </div>

              {/* Avatar Telemetries and Controls */}
              <div className="lg:col-span-2 space-y-4 text-left">
                
                {/* Interactive controller selectors */}
                <div className="p-4 border border-slate-850 bg-slate-950/40 rounded-xl space-y-4">
                  <h3 className="text-xs font-bold text-slate-350 uppercase tracking-widest">⚙️ Facial Matrix Control Parameters</h3>
                  
                  {/* Select Emotion */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 font-mono">Select Active Persona/Emotion:</label>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {(["Calm", "Aggressive", "Analytical", "Optimistic", "Shielded"] as const).map((emo) => (
                        <button
                          key={emo}
                          onClick={() => {
                            setAvatarEmotion(emo);
                            setAvatarSystemLog(`Calibrated persona emotional grid matrix to: ${emo}`);
                          }}
                          className={`p-2 rounded-lg border text-[11px] font-bold font-mono transition-all ${
                            avatarEmotion === emo
                              ? "bg-pink-500 text-slate-950 border-pink-400"
                              : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                          }`}
                        >
                          {emo === "Calm" && "💙 Calm"}
                          {emo === "Aggressive" && "❤️ Aggressive"}
                          {emo === "Analytical" && "💜 Analytical"}
                          {emo === "Optimistic" && "💚 Optimistic"}
                          {emo === "Shielded" && "🧡 Shielded"}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Select Gesture Trigger */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 font-mono">Simulate Gesture Triggers:</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {(["Idle", "Scanning", "Salute", "Deploying"] as const).map((gst) => (
                        <button
                          key={gst}
                          onClick={() => {
                            setAvatarGesture(gst);
                            setAvatarSystemLog(`Triggered physical kinetic gesture: ${gst}`);
                          }}
                          className={`p-2 rounded-lg border text-[11px] font-bold font-mono transition-all ${
                            avatarGesture === gst
                              ? "bg-cyan-500 text-slate-950 border-cyan-400 animate-pulse"
                              : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                          }`}
                        >
                          ⚙️ {gst}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Terminal logs showing Avatar output */}
                <div className="p-4 border border-slate-850 bg-slate-950/70 rounded-xl space-y-3 font-mono">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5"><Terminal className="w-4 h-4 text-pink-400" /> Cyber-Avatar Audio Stream Logs</span>
                    <span className="text-[10px] font-mono text-pink-400">99.2% Sync rate</span>
                  </div>
                  <div className="text-xs text-slate-350 space-y-1.5">
                    <p><span className="text-pink-500">[AUDIO_STREAM]</span> {avatarSystemLog}</p>
                    <p><span className="text-pink-400">[FACIAL_MATH]</span> Lip-sync coordinates standard deviation: H={avatarLipsyncValue}px, mouth curve calculation active.</p>
                    <p><span className="text-pink-400">[COGNITIVE]</span> Matching neural layers with Hindi Global Language Brain nodes.</p>
                  </div>
                </div>

              </div>
              
            </div>
          </div>
        )}

        {/* ==================================== */}
        {/* TAB 5: GLOBAL LANGUAGE BRAIN */}
        {/* ==================================== */}
        {activeTab === "lang" && (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-4 text-left">
              <h2 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-450 flex items-center gap-2">
                <Globe className="w-5 h-5 text-amber-400" /> GLOBAL LANGUAGE & VOICE BRAIN SYSTEM
              </h2>
              <p className="text-[10px] text-slate-500 font-mono">Multi-language vocal auto-detection and synthetic translation pipeline</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left Selector: Supported languages */}
              <div className="p-4 border border-slate-850 bg-slate-950/40 rounded-xl space-y-4 text-left">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-350 uppercase tracking-widest">🌍 Core Brain Locales</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono text-slate-450">Auto-Detect:</span>
                    <button
                      onClick={() => setLanguageAutoDetect(!languageAutoDetect)}
                      className={`w-10 h-5 rounded-full transition-all relative ${
                        languageAutoDetect ? "bg-amber-400" : "bg-slate-800"
                      }`}
                    >
                      <span className={`absolute top-0.5 w-4 h-4 bg-slate-950 rounded-full transition-all ${
                        languageAutoDetect ? "right-0.5" : "left-0.5"
                      }`} />
                    </button>
                  </div>
                </div>

                <div className="space-y-2 mt-2">
                  {[
                    { flag: "🇮🇳", id: "Hindi", name: "Hindi / Hinglish", code: "hi-IN" },
                    { flag: "🇺🇸", id: "English", name: "English (US)", code: "en-US" },
                    { flag: "🇸🇦", id: "Arabic", name: "Arabic (Gulf)", code: "ar-SA" },
                    { flag: "🇪🇸", id: "Spanish", name: "Spanish (ES)", code: "es-ES" },
                    { flag: "🇫🇷", id: "French", name: "French (Cordon)", code: "fr-FR" },
                    { flag: "🇨🇳", id: "Chinese", name: "Chinese (Mandarin)", code: "zh-CN" }
                  ].map((l) => (
                    <button
                      key={l.id}
                      onClick={() => {
                        setSelectedLanguage(l.id as any);
                        triggerVoiceTranslation(l.id as any);
                      }}
                      className={`w-full flex items-center justify-between p-3 rounded-xl border text-xs font-semibold transition-all ${
                        selectedLanguage === l.id
                          ? "bg-amber-400/10 text-amber-400 border-amber-400/40"
                          : "bg-slate-900/50 border-slate-850 hover:border-slate-700 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-base">{l.flag}</span>
                        <span>{l.name}</span>
                      </div>
                      <span className="font-mono text-[10px] text-slate-500 font-bold">{l.code}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Translation simulation details panel */}
              <div className="lg:col-span-2 space-y-4 text-left">
                
                {/* Live simulation playground */}
                <div className="p-4 border border-slate-850 bg-slate-950/40 rounded-xl space-y-3">
                  <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                    <span className="text-xs font-bold text-slate-350 font-mono">⚡ Multi-language Voice Input simulation</span>
                    <span className="text-[10px] font-mono font-bold text-amber-400 animate-pulse">Auto-responder Active</span>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs text-slate-400">Simulation original speech text voice transcript (simulate voice intake):</label>
                    <textarea
                      value={languageTranscript}
                      onChange={(e) => setLanguageTranscript(e.target.value)}
                      className="w-full h-16 bg-slate-900 border border-slate-850 px-3 py-2 rounded-xl text-xs text-white placeholder-slate-600 focus:border-amber-400 font-mono outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <button
                      onClick={() => {
                        setLanguageTranscript("अगले 30 दिनों में 1 लाख कमाने की योजना बनाओ");
                        setSelectedLanguage("Hindi");
                        triggerVoiceTranslation("Hindi");
                      }}
                      className="p-2 rounded bg-slate-900 hover:bg-slate-850 border border-slate-800 text-[10px] font-mono text-slate-400 hover:text-white"
                    >
                      "अगले 30 दिनों..." [Hindi Preset]
                    </button>
                    <button
                      onClick={() => {
                        setLanguageTranscript("تنفيذ خطة ربح 100,000 روبية مع قوى الذكاء الاصطناعي");
                        setSelectedLanguage("Arabic");
                        triggerVoiceTranslation("Arabic");
                      }}
                      className="p-2 rounded bg-slate-900 hover:bg-slate-850 border border-slate-800 text-[10px] font-mono text-slate-400 hover:text-white"
                    >
                      "تنفيذ خطة ربح..." [Arabic Preset]
                    </button>
                  </div>
                </div>

                {/* Translation output screen result card */}
                <div className="p-4 border border-slate-850 bg-slate-950/70 rounded-xl space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase tracking-widest text-[#FFF] flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-amber-400" /> Auto-response Global Output Translation
                    </span>
                    <span className="text-[10px] bg-slate-900 px-2 py-0.5 rounded border border-slate-850 text-slate-450 font-mono">
                      v48 Translation Core
                    </span>
                  </div>

                  {translationProcessing ? (
                    <div className="py-6 flex flex-col items-center justify-center space-y-2">
                      <RefreshCw className="w-6 h-6 text-amber-400 animate-spin" />
                      <span className="text-xs font-mono text-slate-450">Decompressing language syntax matrices...</span>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-3 text-xs bg-slate-900/40 p-3 rounded-lg border border-slate-850 font-mono">
                        <div>
                          <p className="text-slate-500 font-bold">DETECTED LANGUAGE</p>
                          <p className="text-white mt-1 font-extrabold">{translationResult.detected}</p>
                        </div>
                        <div>
                          <p className="text-slate-500 font-bold">CONFIDENCE SCORE</p>
                          <p className="text-emerald-400 mt-1 font-extrabold">{translationResult.confidence}</p>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-550 font-bold uppercase tracking-wider block font-mono">English Literal Interpretation Translation:</label>
                        <div className="p-3 bg-slate-900 rounded-lg text-xs font-mono text-slate-200 leading-normal border border-slate-850">
                          {translationResult.translation}
                        </div>
                      </div>

                      {/* Unified Simulated Auto-response Audio section */}
                      <div className="p-3 border border-amber-500/10 bg-amber-950/5 rounded-lg flex items-center justify-between gap-4">
                        <div className="space-y-0.5">
                          <p className="text-xs font-bold text-[#e0a82e]">Simulated Translation Voice response</p>
                          <p className="text-[10px] text-slate-400 font-mono">Outputs fully synchronized lip-sync speech automatically</p>
                        </div>
                        
                        <button
                          onClick={playSimulatedAudio}
                          className="px-3.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-500 font-black text-slate-950 text-xs transition-all shadow flex items-center gap-1 cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" /> Speak
                        </button>
                      </div>

                    </div>
                  )}

                </div>

              </div>

            </div>
          </div>
        )}

        {/* ==================================== */}
        {/* TAB 6: AUTONOMOUS WORKFLOW MARKETPLACE */}
        {/* ==================================== */}
        {activeTab === "workflows" && (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-4 text-left">
              <h2 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-450 flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-indigo-400" /> AUTONOMOUS SWARM WORKFLOW MARKETPLACE
              </h2>
              <p className="text-[10px] text-slate-500 font-mono">Build, distribute, and sell high-margin autonomous pipelines</p>
            </div>

            {/* Top row: Publish workflow form */}
            <div className="p-5 border border-slate-850 bg-slate-950/40 rounded-xl">
              <h3 className="text-sm font-extrabold text-white flex items-center gap-1.5 mb-4">
                <Plus className="w-4 h-4 text-indigo-400" /> Publish Your Custom Workflow Recipe
              </h3>
              
              <form onSubmit={handlePublishWorkflow} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-mono text-slate-400 font-bold block uppercase tracking-wider">Workflow Title:</label>
                  <input
                    type="text"
                    required
                    value={newWorkflowName}
                    onChange={(e) => setNewWorkflowName(e.target.value)}
                    placeholder="e.g., automated email scanner"
                    className="w-full bg-slate-900 border border-slate-850 p-2 rounded-lg text-xs font-mono outline-none text-white focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-mono text-slate-400 font-bold block uppercase tracking-wider">Brief Description:</label>
                  <input
                    type="text"
                    value={newWorkflowDesc}
                    onChange={(e) => setNewWorkflowDesc(e.target.value)}
                    placeholder="e.g., automatically scrapes tech leads..."
                    className="w-full bg-slate-900 border border-slate-850 p-2 rounded-lg text-xs font-mono outline-none text-white focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-mono text-slate-400 font-bold block uppercase tracking-wider">Category Tag:</label>
                  <select
                    value={newWorkflowCat}
                    onChange={(e) => setNewWorkflowCat(e.target.value as any)}
                    className="w-full bg-slate-900 border border-slate-850 p-2 rounded-lg text-xs font-mono outline-none text-white focus:border-indigo-500"
                  >
                    <option value="Marketing">Marketing Automation</option>
                    <option value="Sales">Sales Funnels</option>
                    <option value="Content">Content Systems</option>
                    <option value="Coding">Coding Platforms</option>
                  </select>
                </div>

                <div className="space-y-1 text-left flex flex-col justify-end">
                  <button
                    type="submit"
                    className="w-full py-2 bg-gradient-to-r from-indigo-500 to-indigo-700 hover:from-indigo-650 hover:to-indigo-700 text-xs font-black text-white rounded-lg shadow-md hover:shadow-indigo-900/30 transition-all cursor-pointer"
                  >
                    🚀 Publish & Distribute
                  </button>
                </div>
              </form>
            </div>

            {/* List of workflow templates */}
            <div className="space-y-3">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest text-left">🛒 Active In-demand Workflows Listing</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {marketplaceItems.map((item) => (
                  <div key={item.id} className="p-4 rounded-xl border border-slate-850 bg-slate-950/20 hover:border-indigo-500/20 transition-all text-left flex justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-extrabold text-white">{item.title}</span>
                        <span className="px-2 py-0.5 rounded text-[9px] font-bold tracking-wider font-mono bg-indigo-950 text-indigo-400 border border-indigo-900/20">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-normal">{item.description}</p>
                      
                      <div className="flex items-center gap-3.5 text-[10px] font-mono text-slate-500 font-bold">
                        <span>Deploy Author: {item.author}</span>
                        <span>•</span>
                        <span className="text-yellow-400">★ {item.rating.toFixed(1)} Rating</span>
                      </div>
                    </div>

                    <div className="text-right shrink-0 flex flex-col justify-between items-end gap-2">
                      <div className="space-y-0.5">
                        <p className="text-xs font-mono font-black text-white">{item.price}</p>
                        <p className="text-[10px] font-mono text-slate-500 font-bold">{item.usesCount} Active Uses</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setAvatarSystemLog(`Successfully purchased autonomous workflow recipe '${item.title}'! Added sandbox run configs.`);
                          alert(`Simulated Purchase Complete! Workflow node '${item.title}' is initialized on your v48 OS.`);
                        }}
                        className="px-2.5 py-1 rounded bg-indigo-600 hover:bg-indigo-700 text-[10px] font-bold text-white transition-all shadow"
                      >
                        Launch Node
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ==================================== */}
        {/* TAB 7: PREDICTIVE INTELLIGENCE */}
        {/* ==================================== */}
        {activeTab === "predictive" && (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-4 text-left">
              <h2 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-450 flex items-center gap-2">
                <Zap className="w-5 h-5 text-fuchsia-400" /> PREDICTIVE ARTICULATION & STRATEGY ENGINE
              </h2>
              <p className="text-[10px] text-slate-500 font-mono">Future trend forecasts, risk alert thresholds, and macro actions</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-left">
              
              {/* Future trends block */}
              <div className="p-4 border border-slate-850 bg-slate-950/40 rounded-xl space-y-4">
                <h3 className="text-xs font-bold text-slate-350 uppercase tracking-widest flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-fuchsia-400 animate-pulse" /> AI Trend Prediction Monitor
                </h3>

                <div className="space-y-3">
                  {trendAlerts.map((t) => (
                    <div key={t.id} className="p-3 bg-slate-900/40 rounded-xl border border-slate-850 flex items-center justify-between gap-3 text-xs">
                      <div className="space-y-0.5 font-sans">
                        <p className="font-bold text-white">{t.trend}</p>
                        <p className="text-[11px] font-mono text-slate-450">Projected impact rate: <span className="text-fuchsia-400">{t.growth}</span></p>
                      </div>
                      
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold tracking-wider uppercase ${
                        t.riskRating === "Low risk" 
                          ? "bg-green-500/10 text-green-400 border border-green-500/20"
                          : "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20"
                      }`}>
                        {t.riskRating}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strategy recommendations cards */}
              <div className="p-4 border border-slate-850 bg-slate-950/40 rounded-xl space-y-4">
                <h3 className="text-xs font-bold text-slate-350 uppercase tracking-widest flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-fuchsia-400" /> Strategic Operational Directives
                </h3>

                <div className="space-y-3">
                  {strategicRecoms.map((rec, i) => (
                    <div key={i} className="p-3 bg-slate-900/10 rounded-xl border border-pink-500/15 flex gap-3 text-xs leading-normal">
                      <span className="w-5 h-5 rounded-full bg-pink-500/10 text-pink-400 flex items-center justify-center shrink-0 font-bold font-mono">
                        {i + 1}
                      </span>
                      <p className="text-slate-300 font-sans">{rec}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Prediction details chart alert */}
            <div className="p-4 border border-[#bf5af2]/15 bg-[#bf5af2]/5 rounded-xl text-left">
              <span className="text-xs text-fuchsia-400 font-black flex items-center gap-1.5 uppercase font-mono tracking-widest mb-1">
                ⚠️ Sentinel Caution Signal Alert
              </span>
              <p className="text-xs text-slate-350 leading-relaxed font-sans mt-1">
                Adwords global keywords bidding prices display an upward inflation of +18% in Hindi speech transcription automation niches. 
                <strong>Recommendation:</strong> Instruct sub-agents Astra-X and HinglishNarrator to rely primarily on organic localized SEO WhatsApp outreach pipelines through the active Voice WhatsApp Bridge to keep CPC cost-metrics flat.
              </p>
            </div>

          </div>
        )}

        {/* ==================================== */}
        {/* TAB 8: ENCRYPTION & ZERO-TRUST SECURITY CORE */}
        {/* ==================================== */}
        {activeTab === "security" && (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-4 text-left">
              <h2 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-450 flex items-center gap-2">
                <Shield className="w-5 h-5 text-red-400" /> ZERO-TRUST AUTONOMOUS SECURITY COMPLIANCE NUCLEUS
              </h2>
              <p className="text-[10px] text-slate-500 font-mono">Tactile Biometrics validation matrix, Device Trust diagnostics, and agent tunnels</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
              
              {/* Fingerprint module card */}
              <div className="p-5 border border-slate-850 bg-slate-950/40 rounded-xl space-y-4 flex flex-col items-center justify-center text-center">
                <span className="text-xs font-bold text-slate-350 uppercase tracking-widest font-mono">🔐 Tactile Biometric Access</span>
                
                {/* Fingerprint Interactive Area */}
                <div 
                  onClick={() => {
                    if (!fingerprintScanning) handleFingerprintScan();
                  }}
                  className={`w-32 h-32 rounded-2xl border-2 cursor-pointer transition-all flex flex-col items-center justify-center relative overflow-hidden bg-slate-900 hover:bg-slate-850/60 ${
                    biometricStatus === "authorized" 
                      ? "border-green-400 shadow shadow-green-950" 
                      : fingerprintScanning 
                        ? "border-amber-400 animate-pulse" 
                        : "border-slate-800 hover:border-slate-600"
                  }`}
                >
                  {/* Glowing Laser Scan sweep bar */}
                  {fingerprintScanning && (
                    <div className="absolute top-0 w-full h-1 bg-green-400 animate-bounce shadow-lg shadow-green-400" />
                  )}

                  <Fingerprint className={`w-14 h-14 ${
                    biometricStatus === "authorized" 
                      ? "text-green-400" 
                      : fingerprintScanning 
                        ? "text-amber-400 animate-pulse" 
                        : "text-slate-400"
                  }`} />

                  <span className="text-[9px] font-mono font-black uppercase text-slate-500 mt-2 block tracking-widest">
                    {biometricStatus === "authorized" ? "Verified" : fingerprintScanning ? "Scanning..." : "Tap to Scan"}
                  </span>
                </div>

                <div className="space-y-1 text-center">
                  <p className="text-[11px] font-mono text-slate-450 leading-relaxed">
                    Provides biometric sandbox authorization access to raw encrypted sub-agent pipelines.
                  </p>
                  {biometricStatus === "authorized" && (
                    <span className="text-xs text-green-400 font-bold block mt-1">🔓 Session Auth Token Granted.</span>
                  )}
                </div>
              </div>

              {/* Encryption data visual stream */}
              <div className="lg:col-span-2 space-y-4">
                
                {/* Device Trust scores metrics */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  <div className="p-3 border border-slate-850 bg-slate-950/70 rounded-xl text-xs">
                    <p className="text-slate-500 font-bold font-mono">DEVICE TRUST SCORE</p>
                    <p className="text-lg font-black font-mono text-white mt-0.5">{deviceTrustScore}% Verified</p>
                  </div>
                  <div className="p-3 border border-slate-850 bg-slate-950/70 rounded-xl text-xs">
                    <p className="text-slate-500 font-bold font-mono">SANDBOX TUNNELS</p>
                    <p className="text-lg font-black font-mono text-emerald-400 mt-0.5">8/8 Secure</p>
                  </div>
                  <div className="col-span-2 md:col-span-1 p-3 border border-slate-850 bg-slate-950/70 rounded-xl text-xs">
                    <p className="text-slate-500 font-bold font-mono">SESSION THREATS</p>
                    <p className="text-lg font-black font-mono text-green-400 mt-0.5">0.00% Score</p>
                  </div>
                </div>

                {/* Encrypted agent communications pipeline visualizer */}
                <div className="p-4 border border-slate-850 bg-slate-950/70 rounded-xl space-y-2.5">
                  <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                    <span className="text-xs font-bold text-slate-350 font-mono">🛰️ Encrypted Sub-Agent Flowing Packets</span>
                    <span className="text-[10px] font-mono text-red-400 bg-red-950 px-2 py-0.5 rounded border border-red-900/30">AES-256 Enabled</span>
                  </div>

                  <div className="bg-slate-900 p-2.5 rounded-lg text-xs font-mono text-red-400 line-clamp-1">
                    {encryptedFlowText}
                  </div>

                  {/* Decrypted logs shown ONLY after thumbprint verified */}
                  <div className="space-y-2 text-xs font-mono mt-1 pt-1">
                    <p className="text-slate-500 font-bold uppercase tracking-wider block">Decrypted Payload Output (requires biometric auth):</p>
                    {biometricStatus === "authorized" ? (
                      <div className="space-y-1.5 p-3 rounded-lg border border-green-500/20 bg-green-950/5 text-slate-300">
                        {decryptedTextLog.map((logStr, idx) => (
                          <div key={idx} className="flex gap-2">
                            <span className="text-green-400 shrink-0">√</span>
                            <p>{logStr}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-6 text-center border border-dashed border-slate-850 rounded-lg text-slate-500">
                        🔒 Authenticate your biometrics thumb scan inside the left console to reveal encrypted swarms communications.
                      </div>
                    )}
                  </div>

                </div>

              </div>

            </div>
          </div>
        )}

      </div>

      {/* ======================================================== */}
      {/* 📊 INTERACTIVE VERSION CAPABILITY PROGRESSIVE MATRIX */}
      {/* ======================================================== */}
      <div className={`p-6 rounded-2xl border text-left ${
        theme === "dark" ? "bg-slate-950/90 border-slate-850" : "bg-white border-zinc-200"
      }`}>
        <h3 className="text-sm font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 uppercase tracking-widest mb-4">
          📈 COMPARATIVE VERION SYSTEM CAPABILITIES ROADMAP
        </h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-xs font-sans text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-850 text-slate-450 font-mono font-bold">
                <th className="py-3 px-4">VERSION</th>
                <th className="py-3 px-4">CAPABILITY SCORE</th>
                <th className="py-3 px-4">CORE SYSTEM BOUNDARIES</th>
                <th className="py-3 px-4 text-center">AUTONOMOUS STATE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-850/40 text-slate-300">
              <tr className="hover:bg-slate-900/20 transition-all">
                <td className="py-3.5 px-4 font-bold text-slate-400">v46 Voice Assistant</td>
                <td className="py-3.5 px-4 font-mono font-bold text-amber-500">90 / 100</td>
                <td className="py-3.5 px-4">Classic Voice Intake Dialogs, Single thread response, manual triggers</td>
                <td className="py-3.5 px-4 text-center">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-slate-500">Manual</span>
                </td>
              </tr>
              <tr className="hover:bg-slate-900/20 transition-all">
                <td className="py-3.5 px-4 font-bold text-cyan-400">v47 Voice Workforce</td>
                <td className="py-3.5 px-4 font-mono font-bold text-[#ec4899]">96 / 100</td>
                <td className="py-3.5 px-4">Dedicated audio cloning, basic multi-agent swarms, basic security bridges</td>
                <td className="py-3.5 px-4 text-center">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-pink-950/40 text-pink-400">Assisted</span>
                </td>
              </tr>
              <tr className="hover:bg-indigo-900/10 transition-all bg-cyan-950/10">
                <td className="py-3.5 px-4 font-bold text-cyan-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-yellow-500 animate-pulse" />
                  JSJ AI v48 Engine
                </td>
                <td className="py-3.5 px-4 font-mono font-bold text-green-400">100 / 100 Peak</td>
                <td className="py-3.5 px-4 font-bold text-white">
                  Autonomous Goal decomposition Solver, Real-time CEO Wallet trackers, lip-sync interactive avatar vector, Zero-Trust Secure communication pipelines.
                </td>
                <td className="py-3.5 px-4 text-center">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-green-950 text-green-400 border border-green-900/30 animate-pulse">
                    Full Autonomous OS
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Help Modal Quick Guide Accordion */}
      <div className={`p-4 rounded-xl border text-left ${
        theme === "dark" ? "bg-slate-950/20 border-slate-850 text-slate-400" : "bg-slate-50 border-slate-200 text-slate-600"
      }`}>
        <p className="text-[11px] font-sans">
          <strong className="text-slate-350">★ JSJ AI Developer Sandbox Notes:</strong> All v48 systems operate securely nested inside port <strong>3000</strong>. 
          To test multilingual translations, use the preset buttons inside the <strong>Language Brain</strong> tab or input a direct Hindi command.
          The Lip-sync synthetic voice responses are fully compatible across modern WebKit audio synthesis pipelines.
        </p>
      </div>

    </div>
  );
}
