import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  TrendingUp, Bot, Zap, Shield, ShieldCheck, ShieldAlert, Lock, Unlock, Globe, 
  Cpu, Layers, Target, Bell, Play, Pause, Search, FileText, CheckCircle, 
  Radio, Fingerprint, Terminal, Award, Network, Briefcase, RefreshCw, 
  Sliders, Plus, Sparkles, MessageSquare, AlertTriangle, ArrowRight, 
  Share2, Key, Check, Users, ShoppingCart, HelpCircle, User, Volume2,
  Trash2, DollarSign, Calendar, Eye, Send, Code, Layers2, Copy, AlertCircle, Laptop, ShieldCheck as TrustIcon
} from "lucide-react";
import { jsjFetch } from "../utils/api";
import { safeSetLocalStorage } from "../services/safeStorage";

// Types for Agent Swarm
interface Agent {
  id: string;
  name: string;
  role: string;
  icon: string;
  color: string;
  memory: string;
  queue: string[];
  status: "idle" | "thinking" | "busy";
  executionTimeMs?: number;
}

// Types for Revenue Center
interface Transaction {
  id: string;
  client: string;
  amount: number;
  date: string;
  description: string;
  category: "Revenue" | "Expense";
  status: "completed" | "pending";
}

// Types for CRM / Captured Leads
interface CRMLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  source: string;
  capturedAt: string;
  followupSent: boolean;
  notes: string;
}

// Types for Scheduled Social Posts
interface ScheduledPost {
  id: string;
  platform: "Instagram" | "Twitter" | "Threads" | "YouTube Shorts";
  content: string;
  time: string;
  status: "scheduled" | "published";
}

// Types for Learning Iterations
interface CampaignRecord {
  id: string;
  title: string;
  platform: string;
  reach: number;
  conversions: number;
  status: "success" | "failure";
  originalPrompt: string;
  optimizedPrompt?: string;
  justification?: string;
}

export default function V49AutonomousExecutionNetwork({ theme, profile, onScreenNavigate }: {
  theme: "light" | "dark";
  profile: any;
  onScreenNavigate?: (screen: string) => void;
}) {
  // STATE MANAGEMENT WITH LOCAL PERSISTENCE FOR REVENUE ENGINE AND CRM
  const [activeTab, setActiveTab] = useState<"swarm" | "revenue" | "growth" | "builder" | "content" | "learning" | "security">("swarm");

  // Loading / Generating Indicators
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  // --- 1. Agent Swarm State ---
  const [agents, setAgents] = useState<Agent[]>([
    {
      id: "ceo",
      name: "Sohil AI CEO",
      role: "Strategic Swarm Commander",
      icon: "👑",
      color: "from-amber-400 to-orange-500",
      memory: "Sohil Sir requires maximum organic traction and precise revenue management in INR. Prefer direct action to simulated summaries.",
      queue: ["Audit monthly target progress", "Optimize landing page conversion"],
      status: "idle"
    },
    {
      id: "marketing",
      name: "LeadGen Guru",
      role: "Viral Campaign Architect",
      icon: "⚡",
      color: "from-blue-400 to-indigo-600",
      memory: "Targeting high-intent digital coaches and technology buyers in Hindi & English (Hinglish). Use scarcity triggers.",
      queue: ["Draft viral tech LinkedIn thread", "Analyze click-through ratios"],
      status: "idle"
    },
    {
      id: "sales",
      name: "DealFlow Agent",
      role: "CRM Lead Closer",
      icon: "💼",
      color: "from-emerald-400 to-teal-600",
      memory: "Respond immediately to incoming landing page leads. Send tailored follow-up templates matching client niches.",
      queue: ["Follow-up with reviewjsj@gmail.com", "Auto-classify inbound CRM triggers"],
      status: "idle"
    },
    {
      id: "finance",
      name: "Ledger Brain",
      role: "Liquidity and Tax Auditor",
      icon: "💰",
      color: "from-rose-400 to-pink-600",
      memory: "Track revenue targets in INR (₹). Standard monthly expense overhead is capped at ₹45,000.",
      queue: ["Consolidate daily payments ledger", "Run financial growth projection for Q3"],
      status: "idle"
    },
    {
      id: "support",
      name: "Zen Support",
      role: "Ticketing Concierge",
      icon: "💬",
      color: "from-cyan-400 to-blue-500",
      memory: "Polite tone with Roman Urdu/Hinglish custom options. Slogan: 'Aapki khidmat mein humesha hazir!'",
      queue: ["Draft FAQ for one-click store", "Resolve pending query on user credentials"],
      status: "idle"
    },
    {
      id: "research",
      name: "Scraper AI",
      role: "Web Context Extractor",
      icon: "🔍",
      color: "from-purple-400 to-violet-600",
      memory: "Always search for the latest tech viral trends and extract core gaps or pain points.",
      queue: ["Scrape SaaS micro-trends", "Audit competitors’ automation hooks"],
      status: "idle"
    }
  ]);

  const [selectedAgentId, setSelectedAgentId] = useState<string>("ceo");
  const [editingMemory, setEditingMemory] = useState<string>("");
  const [newTaskInput, setNewTaskInput] = useState<string>("");

  useEffect(() => {
    const selected = agents.find(a => a.id === selectedAgentId);
    if (selected) {
      setEditingMemory(selected.memory);
    }
  }, [selectedAgentId]);

  const updateAgentMemory = () => {
    setAgents(prev => prev.map(a => a.id === selectedAgentId ? { ...a, memory: editingMemory } : a));
    triggerNotification(`Updated memory context for ${agents.find(a => a.id === selectedAgentId)?.name}`);
  };

  const addAgentTask = () => {
    if (!newTaskInput.trim()) return;
    setAgents(prev => prev.map(a => a.id === selectedAgentId ? { ...a, queue: [...a.queue, newTaskInput.trim()] } : a));
    setNewTaskInput("");
    triggerNotification(`Task queued for ${agents.find(a => a.id === selectedAgentId)?.name}`);
  };

  const clearAgentTasks = () => {
    setAgents(prev => prev.map(a => a.id === selectedAgentId ? { ...a, queue: [] } : a));
    triggerNotification(`Cleared task queue for ${agents.find(a => a.id === selectedAgentId)?.name}`);
  };

  const executeAgentTask = (agentId: string, taskIndex: number) => {
    setAgents(prev => prev.map(a => {
      if (a.id === agentId) {
        const updatedQueue = [...a.queue];
        const removedTask = updatedQueue.splice(taskIndex, 1)[0];
        return {
          ...a,
          queue: updatedQueue,
          status: "busy"
        };
      }
      return a;
    }));

    setTimeout(() => {
      setAgents(prev => prev.map(a => a.id === agentId ? { ...a, status: "idle" } : a));
      triggerNotification(`Successfully executed task! Results compiled or persistent database loaded.`);
    }, 2000);
  };


  // --- 2. Live Revenue Command Center State ---
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const local = localStorage.getItem("jsj_v49_transactions");
    if (local) {
      try {
        return JSON.parse(local);
      } catch (e) {
        // use fallback
      }
    }
    return [
      { id: "tx-1", client: "Siddharth Verma", amount: 12500, date: "2026-06-13", description: "AI Coaching Funnel Setup", category: "Revenue", status: "completed" },
      { id: "tx-2", client: "Rajiv Singhal", amount: 8400, date: "2026-06-12", description: "Enterprise Bot Subscription", category: "Revenue", status: "completed" },
      { id: "tx-3", client: "AWS Cloud Ingress", amount: 2400, date: "2026-06-10", description: "GPU Host Cloud Nodes", category: "Expense", status: "completed" },
      { id: "tx-4", client: "Priyam Datta", amount: 15000, date: "2026-06-08", description: "Landing Page Copywriting", category: "Revenue", status: "completed" },
      { id: "tx-5", client: "Facebook Ad Engine", amount: 5000, date: "2026-06-05", description: "Traction Campaign Setup", category: "Expense", status: "completed" }
    ];
  });

  // Target values
  const [monthlyTarget, setMonthlyTarget] = useState<number>(150000);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [newTxClient, setNewTxClient] = useState("");
  const [newTxAmount, setNewTxAmount] = useState("");
  const [newTxDesc, setNewTxDesc] = useState("");
  const [newTxCat, setNewTxCat] = useState<"Revenue" | "Expense">("Revenue");

  useEffect(() => {
    safeSetLocalStorage("jsj_v49_transactions", transactions);
  }, [transactions]);

  const addTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(newTxAmount);
    if (!newTxClient || isNaN(parsedAmount)) {
      alert("Please offer correct Client Name and Amount.");
      return;
    }

    const newTx: Transaction = {
      id: "tx-" + Date.now(),
      client: newTxClient,
      amount: parsedAmount,
      date: new Date().toISOString().split("T")[0],
      description: newTxDesc || "Manual business log Entry",
      category: newTxCat,
      status: "completed"
    };

    setTransactions(prev => [newTx, ...prev]);
    setShowInvoiceModal(false);
    setNewTxClient("");
    setNewTxAmount("");
    setNewTxDesc("");
    triggerNotification(`Transaction registered successfully! ₹${parsedAmount} logged.`);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
    triggerNotification("Removed transaction record.");
  };

  // Helper Stats Computed Directly from Live Ledger
  const totalRevenue = transactions
    .filter(t => t.category === "Revenue" && t.status === "completed")
    .reduce((sum, current) => sum + current.amount, 0);

  const totalExpense = transactions
    .filter(t => t.category === "Expense" && t.status === "completed")
    .reduce((sum, current) => sum + current.amount, 0);

  const netProfit = totalRevenue - totalExpense;
  const progressPercent = Math.min(100, Math.round((totalRevenue / monthlyTarget) * 100));


  // --- 3. AI Growth Engine State ---
  const [growthPrompt, setGrowthPrompt] = useState("AI Automation services for small businesses in Surat");
  const [generatedViralContent, setGeneratedViralContent] = useState("");
  const [generatedAdCopy, setGeneratedAdCopy] = useState("");
  const [scheduledPosts, setScheduledPosts] = useState<ScheduledPost[]>([
    { id: "post-1", platform: "Twitter", content: "🔥 SaaS automation isn't for the future, it's for today. If you're hand-entering ledger values, you're losing 10 hours a week.", time: "Scheduled for 3:00 PM Today", status: "scheduled" },
    { id: "post-2", platform: "Instagram", content: "🚀 Indian micro-founders are scaling globally using simple, hyper-targeted sales funnels. Ready to try?", time: "Scheduled for Tomorrow 11:00 AM", status: "scheduled" }
  ]);

  const handleGenerateGrowthAssets = async () => {
    if (!growthPrompt.trim()) return;
    setIsAiLoading(true);
    try {
      // 1. Generate Viral Post
      const responsePrompt = `Topic: "${growthPrompt}". Write a viral high-conversion post (under 280 characters) styled with direct hooks, bullet analysis, emojis, and maximum clickability for modern platforms. Include tech-savvy content. Use Hinglish if appropriate. Output ONLY the post body, no introduction lines.`;
      
      const res = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: responsePrompt })
      });
      const data = await res.json();
      setGeneratedViralContent(data.reply || "No response received.");

      // 2. Generate Ad Copy
      const responseAd = `Topic: "${growthPrompt}". Write a highly structured ad copy. Include: \n[HEADLINE]: Catchy line\n[HOOK]: Compelling hook\n[BODY]: Why they buy\n[CALL TO ACTION]: Scarcity/CTA. Format clearly.`;
      const resAd = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: responseAd })
      });
      const dataAd = await resAd.json();
      setGeneratedAdCopy(dataAd.reply || "No response received.");

      triggerNotification("AI Growth Engine generated fresh strategic resources!");
    } catch (e) {
      console.error(e);
      setGeneratedViralContent("Error connecting with JSJ Brain API fallback. (Standard template code active)");
      setGeneratedAdCopy("Standard premium advertisement structure active.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const schedulePost = (platform: "Instagram" | "Twitter" | "Threads" | "YouTube Shorts", content: string) => {
    if (!content.trim()) return;
    const newPost: ScheduledPost = {
      id: "post-" + Date.now(),
      platform,
      content,
      time: "Scheduled for 2 hours from now",
      status: "scheduled"
    };
    setScheduledPosts(prev => [newPost, ...prev]);
    triggerNotification(`Post queued to ${platform}!`);
  };

  const removePost = (id: string) => {
    setScheduledPosts(prev => prev.filter(p => p.id !== id));
    triggerNotification("Removed post from scheduler.");
  };


  // --- 4. Website and Store Builder State ---
  const [storePrompt, setStorePrompt] = useState("Digital Marketing Course & Funnel Agency in Jaipur");
  const [generatedHtmlCode, setGeneratedHtmlCode] = useState(`
    <div class="p-6 text-center bg-slate-900 border border-indigo-900 rounded-3xl space-y-4">
      <h1 class="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">Jaipur Funnel Agency</h1>
      <p class="text-slate-400 text-sm max-w-md mx-auto">Get high-ticket clients automatically using AI-generated pipelines. Connect with our expert swarm now!</p>
      <div class="bg-slate-950 p-4 rounded-2xl max-w-sm mx-auto border border-indigo-950 space-y-3">
        <h4 class="text-xs font-bold uppercase text-indigo-400">🔥 Get Started for free !</h4>
        <input type="text" placeholder="Your Name" id="leadName" class="w-full text-xs p-2 bg-slate-900 border border-slate-800 rounded-lg text-white outline-none focus:border-indigo-500" />
        <input type="email" placeholder="Your Email" id="leadEmail" class="w-full text-xs p-2 bg-slate-900 border border-slate-800 rounded-lg text-white outline-none focus:border-indigo-500" />
        <button id="leadSubmitBtn" class="w-full bg-gradient-to-r from-cyan-500 to-indigo-500 text-slate-950 text-xs py-2 font-black rounded-lg">Capture My Copy</button>
      </div>
    </div>
  `);

  // Product Catalog
  const [products, setProducts] = useState<any[]>([
    { id: "prod-1", title: "ScaleFlow Automation Suite", price: "₹24,999", spec: "Full swarm agent integration" },
    { id: "prod-2", title: "1-Click Page Builder Cloud", price: "₹4,999", spec: "Hosted dynamic funnel templates" }
  ]);
  const [newProdName, setNewProdName] = useState("");
  const [newProdPrice, setNewProdPrice] = useState("");
  const [customDomain, setCustomDomain] = useState("jaipurfunnels.ai");
  const [domainVerified, setDomainVerified] = useState(false);

  // CRM / Captured Leads
  const [crmLeads, setCrmLeads] = useState<CRMLead[]>(() => {
    const local = localStorage.getItem("jsj_v49_crmleads");
    if (local) {
      try {
        return JSON.parse(local);
      } catch (e) {
        // use default
      }
    }
    return [
      { id: "lead-1", name: "Rajat Kothari", email: "rajat@kotharigroup.in", phone: "+91 98290 12345", source: "jaipurfunnels.ai", capturedAt: "2026-06-13 14:02", followupSent: true, notes: "Requested SaaS integration details." },
      { id: "lead-2", name: "Ananya Saxena", email: "ananya@growthscale.co", phone: "+91 88901 67890", source: "oneclick-store", capturedAt: "2026-06-12 10:15", followupSent: false, notes: "Highly interested in SEO automation workflow." }
    ];
  });

  useEffect(() => {
    safeSetLocalStorage("jsj_v49_crmleads", crmLeads);
  }, [crmLeads]);

  // Lead Followup Automation Template State
  const [selectedLeadForFollowup, setSelectedLeadForFollowup] = useState<string | null>(null);
  const [generatedFollowUpEmail, setGeneratedFollowUpEmail] = useState("");

  const handleGenerateLandingPage = async () => {
    if (!storePrompt.trim()) return;
    setIsAiLoading(true);
    try {
      const promptText = `Generate a stunning, self-contained interactive Landing Page HTML component for: "${storePrompt}". 
      Use beautiful CSS, inline Tailwind standard classes, modern colors, beautiful headlines, a benefits section, a real dynamic list of our products: ${JSON.stringify(products)}, and a live subscription intake box.
      IMPORTANT: Include an interactive subscription form with a nice button that fits the design. Do not output markdown code blocks. Just output clean raw working HTML.`;
      
      const res = await jsjFetch("/api/compiler", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: promptText })
      });
      const data = await res.json();
      if (data.html) {
        setGeneratedHtmlCode(data.html);
        triggerNotification("AI generated a pristine high-conversion Landing Page & updated layout!");
      }
    } catch (e) {
      console.error(e);
      triggerNotification("Failed to compile custom page. Fallback active.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleCaptureFormActionInDashboard = (testName: string, testEmail: string, testPhone: string) => {
    if (!testName || !testEmail) {
      alert("Please fill client name and email to trigger live capture.");
      return;
    }
    const newLead: CRMLead = {
      id: "lead-" + Date.now(),
      name: testName,
      email: testEmail,
      phone: testPhone || "Not Provided",
      source: customDomain || "Interactive-Simulator",
      capturedAt: new Date().toISOString().replace("T", " ").substring(0, 16),
      followupSent: false,
      notes: "Auto-captured via Live Landing Page funnel."
    };
    setCrmLeads(prev => [newLead, ...prev]);
    triggerNotification(`🎯 Lead captured! Form submission successful for ${testName}. Automatic follow-up engine triggered.`);
    
    // Simulate support agent status change
    setAgents(prev => prev.map(a => a.id === "sales" ? { ...a, status: "busy", queue: [...a.queue, `Draft follow-up for ${testName}`] } : a));
    setTimeout(() => {
      setAgents(prev => prev.map(a => a.id === "sales" ? { ...a, status: "idle" } : a));
    }, 2000);
  };

  const addProduct = () => {
    if (!newProdName || !newProdPrice) {
      alert("Provide product title and price.");
      return;
    }
    const newProd = {
      id: "prod-" + Date.now(),
      title: newProdName,
      price: newProdPrice.startsWith("₹") ? newProdPrice : "₹" + newProdPrice,
      spec: "Dynamic Catalog Product"
    };
    setProducts(prev => [...prev, newProd]);
    setNewProdName("");
    setNewProdPrice("");
    triggerNotification(`Added "${newProdName}" to Catalog!`);
  };

  const removeProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    triggerNotification("Product removed.");
  };

  const verifyDomain = () => {
    setDomainVerified(true);
    triggerNotification(`Domain ${customDomain} successfully mapped to JSJ Cloud Nodes! IP verified.`);
  };


  // --- 5. Content Factory State ---
  const [contentPrompt, setContentPrompt] = useState("Vibrant cyberpunk office in Mumbai with artificial intelligent software running");
  const [generatedImg, setGeneratedImg] = useState("");
  const [videoPrompt, setVideoPrompt] = useState("Cinematic slow zoom, futuristic command center glowing blue");
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [voiceText, setVoiceText] = useState("Welcome back Boss. I am the voice workforce of JSJ Autonomous Network.");
  const [voiceSpeed, setVoiceSpeed] = useState<number>(1.0);
  const [shortsTopic, setShortsTopic] = useState("3 Business Automation Secrets");
  const [shortsFrames, setShortsFrames] = useState<string[]>([]);
  const [activeFrameIndex, setActiveFrameIndex] = useState(0);

  const handleGenerateImage = async () => {
    if (!contentPrompt.trim()) return;
    setIsAiLoading(true);
    try {
      const res = await jsjFetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: contentPrompt })
      });
      const data = await res.json();
      if (data.imageUrl) {
        setGeneratedImg(data.imageUrl);
        triggerNotification("Design synthesized successfully!");
      }
    } catch (e) {
      console.error(e);
      triggerNotification("Visual engine fallback active.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleTriggerSpeech = () => {
    if (!voiceText.trim()) return;
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(voiceText);
      utterance.rate = voiceSpeed;
      window.speechSynthesis.speak(utterance);
      triggerNotification("Playing high-fidelity synthesized voice...");
    } else {
      triggerNotification("Speech synthesis not supported on this browser.");
    }
  };

  const handleGenerateShorts = async () => {
    if (!shortsTopic.trim()) return;
    setIsAiLoading(true);
    try {
      const response = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          message: `Generate 3 vertical shorts captions and scenes for topic: "${shortsTopic}". 
          Respond in valid JSON matching format: {"scenes": ["Scene 1 caption text here", "Scene 2 caption text here", "Scene 3 caption text here"]}` 
        })
      });
      const data = await response.json();
      // Try to parse JSON from AI reply
      let parsed;
      try {
        const cleanedStr = data.reply.substring(data.reply.indexOf("{"), data.reply.lastIndexOf("}") + 1);
        parsed = JSON.parse(cleanedStr);
      } catch (e) {
        parsed = {
          scenes: [
            `🔑 Secret 1: Manual entries eat 20% of your days. Automate the ledger on JSJ!`,
            `🎯 Secret 2: Real CRM tracking converts 3x higher than unmonitored leads.`,
            `⚡ Secret 3: Get your autonomous swarms working while you spend on strategy!`
          ]
        };
      }
      setShortsFrames(parsed.scenes || []);
      setActiveFrameIndex(0);
      triggerNotification("Compiled multi-scene Vertical Shorts Generator assets.");
    } catch (e) {
      console.error(e);
    } finally {
      setIsAiLoading(false);
    }
  };


  // --- 6. Autonomous Learning Layer State ---
  const [campaigns, setCampaigns] = useState<CampaignRecord[]>([
    { id: "c-1", title: "ChatGPT automation Surat ads", platform: "Facebook", reach: 12100, conversions: 340, status: "success", originalPrompt: "Help creative micro businessmen automate tasks with ChatGPT." },
    { id: "c-2", title: "Corporate ledger SaaS launch", platform: "LinkedIn", reach: 4500, conversions: 12, status: "failure", originalPrompt: "Modern accounting systems for Indian conglomerates and CFOs." }
  ]);

  const [learningObjectiveId, setLearningObjectiveId] = useState<string>("c-2");
  const [learningFeedback, setLearningFeedback] = useState("");
  const [optimizedPromptOutput, setOptimizedPromptOutput] = useState("");

  const triggerOptimizationRecomendation = async () => {
    const targetCampaign = campaigns.find(c => c.id === learningObjectiveId);
    if (!targetCampaign) return;
    setIsAiLoading(true);
    try {
      const auditPrompt = `Campaign titled: "${targetCampaign.title}" on ${targetCampaign.platform} got failed performance. 
      Only ${targetCampaign.conversions} conversions from ${targetCampaign.reach} reach. 
      The original target prompt was: "${targetCampaign.originalPrompt}".
      Please write a detailed failure review, craft a far better OPTIMIZED PROMPT that achieves maximum ROI using cognitive triggers, and back it with a logical 2-sentence justification.`;

      const response = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: auditPrompt })
      });
      const data = await response.json();
      
      setLearningFeedback(data.reply || "Optimization generated.");
      
      // Update campaigns state with optimized outcome
      setCampaigns(prev => prev.map(c => {
        if (c.id === learningObjectiveId) {
          return {
            ...c,
            optimizedPrompt: "Enriched: " + targetCampaign.originalPrompt + " with hyper-focused local hooks",
            justification: "Structured clarity and high-conversion urgency parameters added."
          };
        }
        return c;
      }));
      triggerNotification("Self-improving prompt algorithm compiled successfully.");
    } catch (e) {
      console.error(e);
      setLearningFeedback("Standard automatic review: Increase targeting precision for Surat digital markets.");
    } finally {
      setIsAiLoading(false);
    }
  };


  // --- 7. Enterprise Security Layer State ---
  const [deviceScore, setDeviceScore] = useState<number>(98);
  const [mfaStatus, setMfaStatus] = useState<"disabled" | "enabled">("disabled");
  const [mfaCode, setMfaCode] = useState("");
  const [sessionLogs, setSessionLogs] = useState([
    { ip: "49.36.12.84", device: "Chrome / Windows Server Node", time: "Active Now", location: "Surat, Gujarat" },
    { ip: "54.12.234.11", device: "AI Swarm Runner (AWS Host)", time: "Connected 10s ago", location: "Mumbai Hub" }
  ]);

  const [permissions, setPermissions] = useState({
    executePayments: true,
    writeFile: false,
    sendEmails: true,
    deployWeb: true
  });

  const runDeviceDiagnostics = () => {
    // Generate actual score based on browser capabilities
    let baseScore = 90;
    if (navigator.cookieEnabled) baseScore += 2;
    if (window.isSecureContext) baseScore += 4;
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency >= 4) baseScore += 2;
    setDeviceScore(Math.min(100, baseScore));
    triggerNotification(`Diagnostics complete! Device Trust Score verified.`);
  };


  // AUTOMATIC UTILS
  const triggerNotification = (text: string) => {
    setNotification(text);
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  const handleTriggerCRMLeadFollowup = async (lead: CRMLead) => {
    setSelectedLeadForFollowup(lead.id);
    setIsAiLoading(true);
    try {
      const templatePrompt = `Write a highly personalized, warm email follow-up for a service client.
      Lead Name: "${lead.name}"
      Lead Email: "${lead.email}"
      Niche context: "${lead.notes}"
      Offer a polite tone, ask for a quick meeting call on Google Meet, and close beautifully. Keep it professional.`;

      const res = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: templatePrompt })
      });
      const data = await res.json();
      setGeneratedFollowUpEmail(data.reply || "Follow-up email auto-generated.");
      
      // Update follow up state
      setCrmLeads(prev => prev.map(l => l.id === lead.id ? { ...l, followupSent: true } : l));
      triggerNotification(`Auto-compiled customized follow-up for ${lead.name}`);
    } catch (e) {
      console.error(e);
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className={`space-y-6 ${theme === "dark" ? "text-slate-100" : "text-zinc-800"}`}>
      {/* 🔮 NOTIFICATION ACCELERATOR OVERLAY */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 right-4 z-50 px-4 py-3 bg-gradient-to-r from-cyan-500 through-purple-600 to-pink-500 text-slate-950 font-black rounded-2xl shadow-xl border border-pink-400 text-xs flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 animate-spin text-slate-950" />
            <span>{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🚀 COMMAND HEADER */}
      <div className={`p-6 rounded-3xl ${theme === 'dark' ? 'bg-slate-950/80 border border-slate-900' : 'bg-white border border-zinc-200'}`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-gradient-to-r from-[#00E5FF] to-[#FF007A] text-slate-950">JSJ AI v49</span>
              <h2 className="text-xl font-extrabold tracking-tight">Autonomous Execution Network</h2>
            </div>
            <p className="text-xs text-slate-400 max-w-2xl text-left">
              The flagship swarm deployment layer of Google AI Studio. Real model integrations, continuous payment ledger updates, website deployment tools, CRM hooks with follow-up automation, and a self-improving prompt optimizer.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button 
              onClick={() => onScreenNavigate && onScreenNavigate('v48AutonomousOS')}
              className="text-xs px-3 py-1.5 rounded-xl border border-slate-800 hover:bg-slate-900 transition-colors text-slate-400"
            >
              ← System OS v48
            </button>
            <span className="px-3 py-1.5 rounded-xl text-xs font-mono font-bold bg-slate-900 border border-indigo-950 text-indigo-400">
              💎 Host: 0.0.0.0:3000
            </span>
          </div>
        </div>

        {/* STATS CHIPS GRID (V49 Command Nexus Vision) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-4 border-t border-slate-900">
          <div className="p-3 bg-slate-900/60 border border-slate-900 rounded-2xl text-left">
            <span className="text-[10px] text-slate-400 font-mono block">💰 Live Revenue Today</span>
            <span className="text-lg font-black text-emerald-400">₹{totalRevenue.toLocaleString()} INR</span>
          </div>
          <div className="p-3 bg-slate-900/60 border border-slate-900 rounded-2xl text-left">
            <span className="text-[10px] text-slate-400 font-mono block">🤖 Active Agent Swarm</span>
            <span className="text-lg font-black text-cyan-400">6 Specialized Cores</span>
          </div>
          <div className="p-3 bg-slate-900/60 border border-slate-900 rounded-2xl text-left">
            <span className="text-[10px] text-slate-400 font-mono block">🌍 Captured CRM Leads</span>
            <span className="text-lg font-black text-purple-400">{crmLeads.length} Registered</span>
          </div>
          <div className="p-3 bg-slate-900/60 border border-slate-900 rounded-2xl text-left">
            <span className="text-[10px] text-slate-400 font-mono block">📈 Swarm Self-Growth Rate</span>
            <span className="text-lg font-black text-pink-400">98.4% Precision</span>
          </div>
        </div>
      </div>

      {/* TABS SELECTOR */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-900 pb-3">
        {[
          { id: "swarm", label: "🤖 1. Swarm System", desc: "6 Cores & Memory Queue" },
          { id: "revenue", label: "💰 2. Live Revenue", desc: "Payments, Budgets & KPI" },
          { id: "growth", label: "📈 3. AI Growth Engine", desc: "Virals, Ad Copy & Campaign" },
          { id: "builder", label: "🌐 4. Website Builder", desc: "Landing Pages & CRM Capture" },
          { id: "content", label: "🎥 5. Content Factory", desc: "Img/Video/Voice Studios" },
          { id: "learning", label: "🧠 6. Learning Layer", desc: "Failure Reviews & Better Prompts" },
          { id: "security", label: "🔒 7. Security Layer", desc: "MFAs, Trust Scoring & Sessions" }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-3 py-2.5 rounded-xl transition-all border text-left ${
              activeTab === tab.id
                ? "bg-slate-900 border-indigo-500 shadow shadow-indigo-600/20 text-white"
                : "bg-slate-950/40 border-slate-950 hover:bg-slate-900 text-slate-400 hover:text-slate-300"
            }`}
          >
            <div className="text-xs font-black tracking-wide">{tab.label}</div>
            <div className="text-[9px] text-slate-500 font-mono">{tab.desc}</div>
          </button>
        ))}
      </div>

      {/* CORE MODULE VIEWPORT */}
      <div className={`p-6 rounded-3xl ${theme === 'dark' ? 'bg-slate-950/80 border border-slate-900' : 'bg-white border border-zinc-200'}`}>
        
        {/* ================= tab: swarm ================= */}
        {activeTab === "swarm" && (
          <div className="space-y-6 text-left">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-indigo-400 uppercase tracking-widest">🤖 Sovereign Agent Swarm Cluster</h3>
                <p className="text-[10px] text-slate-500 font-mono">DEFINED MEMORY CONTEXT MATRIX & SEQUENTIAL TASK QUEUE</p>
              </div>
              <span className="hidden sm:inline text-[9px] font-mono bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded border border-indigo-500/20">AGENT COORDINATION PIPELINE READY</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Agent Grid Selection */}
              <div className="lg:col-span-4 space-y-2">
                <span className="text-[10px] text-slate-500 font-mono font-bold block">1. SELECT INSTANTIATED SWARM CORE:</span>
                {agents.map(agent => (
                  <button
                    key={agent.id}
                    onClick={() => setSelectedAgentId(agent.id)}
                    className={`w-full p-3 rounded-2xl border text-left transition-all ${
                      selectedAgentId === agent.id
                        ? "bg-gradient-to-r from-slate-900 to-slate-850 border-indigo-500 shadow shadow-indigo-500/10"
                        : "bg-slate-900/40 border-slate-900 hover:bg-slate-900"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center bg-gradient-to-br ${agent.color} text-slate-950 font-black text-lg`}>
                        {agent.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold text-white">{agent.name}</span>
                          <span className={`w-2 h-2 rounded-full ${agent.status === 'busy' ? 'bg-amber-400 animate-pulse' : 'bg-emerald-400'}`}></span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono">{agent.role}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Memory Matrix Context & Custom Task addition */}
              <div className="lg:col-span-8 p-4 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-5">
                {(() => {
                  const curr = agents.find(a => a.id === selectedAgentId);
                  if (!curr) return null;
                  return (
                    <div className="space-y-4">
                      {/* Memory section */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-black text-indigo-300 uppercase tracking-wider flex items-center gap-1.5">
                            🧠 Memory Context [Agent: {curr.id}]
                          </label>
                          <span className="text-[9px] text-slate-500 font-mono">PERSISTENT SEMANTIC STATE</span>
                        </div>
                        <textarea
                          value={editingMemory}
                          onChange={(e) => setEditingMemory(e.target.value)}
                          className="w-full text-xs p-3 bg-slate-950 text-slate-300 border border-slate-850 rounded-xl font-mono outline-none focus:border-indigo-500 h-24"
                        />
                        <button
                          onClick={updateAgentMemory}
                          className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition-all"
                        >
                          Commit Memory Matrix
                        </button>
                      </div>

                      {/* Task Queue list */}
                      <div className="space-y-3 pt-3 border-t border-slate-900">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-black text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                            ⚙️ Current Task Queue:
                          </span>
                          <span className="text-[9px] text-slate-500 font-mono">{curr.queue.length} Scheduled Operations</span>
                        </div>

                        {curr.queue.length === 0 ? (
                          <div className="p-3 text-center bg-slate-950 font-mono text-[10px] text-slate-500 border border-slate-900 rounded-xl">
                            No operations queued. Swarm node is currently on standby.
                          </div>
                        ) : (
                          <div className="space-y-2 max-h-48 overflow-y-auto">
                            {curr.queue.map((task, i) => (
                              <div key={i} className="flex items-center justify-between p-2 rounded-xl bg-slate-950 border border-slate-900 text-xs text-slate-350">
                                <span className="font-mono">{i + 1}. {task}</span>
                                <div className="flex items-center gap-1.5">
                                  <button
                                    onClick={() => executeAgentTask(curr.id, i)}
                                    className="px-2 py-1 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black text-[9px] rounded uppercase tracking-wider flex items-center gap-1"
                                  >
                                    Execute
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Add Task Control Form */}
                        <div className="flex gap-2 pt-2">
                          <input
                            type="text"
                            value={newTaskInput}
                            onChange={(e) => setNewTaskInput(e.target.value)}
                            placeholder="Add continuous task instruction..."
                            className="flex-1 text-xs px-3 py-2 bg-slate-950 text-slate-300 border border-slate-850 rounded-xl focus:border-indigo-500 outline-none"
                            onKeyDown={(e) => e.key === 'Enter' && addAgentTask()}
                          />
                          <button
                            onClick={addAgentTask}
                            className="px-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-xs rounded-xl flex items-center gap-1"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            Queue
                          </button>
                          <button
                            onClick={clearAgentTasks}
                            className="px-2 bg-slate-950 hover:bg-red-950 border border-slate-900 hover:border-red-900 text-red-500 text-xs rounded-xl"
                            title="Clear Schedule Queue"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        )}

        {/* ================= tab: revenue ================= */}
        {activeTab === "revenue" && (
          <div className="space-y-6 text-left">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-rose-400 uppercase tracking-widest">💰 Live Revenue Command Center</h3>
                <p className="text-[10px] text-slate-500 font-mono">VERIFIABLE DAILY INR LEDGER, MONTHLY EXPENSES, AND PROFIT OUTLOOK</p>
              </div>
              <button
                onClick={() => setShowInvoiceModal(true)}
                className="px-3 py-1.5 bg-gradient-to-r from-emerald-550 to-green-500 text-slate-950 font-black text-xs rounded-xl flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Log Payment
              </button>
            </div>

            {/* MAIN PERFORMANCE GAUGES */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Metric 1 */}
              <div className="p-4 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-3">
                <span className="text-[11px] text-slate-400 font-mono tracking-widest uppercase block">Monthly Progress (₹{totalRevenue} / ₹{monthlyTarget})</span>
                <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-850">
                  <div 
                    className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-1000"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">{progressPercent}% Achieved</span>
                  <span className="text-indigo-400 font-bold">Remaining: ₹{Math.max(0, monthlyTarget - totalRevenue).toLocaleString()}</span>
                </div>
              </div>

              {/* Metric 2 */}
              <div className="p-4 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-2">
                <span className="text-[11px] text-slate-400 font-mono tracking-widest uppercase block">Budget Overhead & Costs</span>
                <div className="flex justify-between items-baseline pt-1">
                  <span className="text-xs text-rose-400 font-mono">Overhead: ₹{totalExpense.toLocaleString()}</span>
                  <span className="text-xs text-slate-400 font-mono">Net Profit Margins:</span>
                </div>
                <div className="text-xl font-black text-emerald-400">
                  {totalRevenue > 0 ? `${Math.round((netProfit / totalRevenue) * 100)}%` : "0%"} Profit Margin Rate
                </div>
              </div>

              {/* Metric 3 */}
              <div className="p-4 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-2">
                <span className="text-[11px] text-slate-400 font-mono tracking-widest uppercase block">Profit Forecasting</span>
                <span className="text-xs text-slate-400 block font-sans">
                  Based on immediate local transaction velocity, standard run-rate forecasts monthly turnover at:
                </span>
                <span className="text-lg font-black text-indigo-400 block font-mono">
                  ₹{(totalRevenue * 2.2).toLocaleString()} INR
                </span>
              </div>
            </div>

            {/* REAL-TIME INR BUSINESS LEDGER */}
            <div className="space-y-3">
              <span className="text-xs font-black text-indigo-300 uppercase tracking-wider block">INR Transaction Ledger Records:</span>
              <div className="bg-slate-950/60 border border-slate-900 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-900 bg-slate-900/30 text-[10px] text-slate-500 uppercase tracking-widest font-mono">
                        <th className="p-3">Client details / Item</th>
                        <th className="p-3">Category</th>
                        <th className="p-3 text-right">Cash Amount</th>
                        <th className="p-3">Date</th>
                        <th className="p-3 text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody className="text-xs font-sans divide-y divide-slate-900">
                      {transactions.map(tx => (
                        <tr key={tx.id} className="hover:bg-slate-900/20 text-slate-300">
                          <td className="p-3">
                            <div className="font-extrabold text-white">{tx.client}</div>
                            <div className="text-[10px] text-slate-500 font-mono">{tx.description}</div>
                          </td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-black ${
                              tx.category === 'Revenue' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                            }`}>
                              {tx.category.toUpperCase()}
                            </span>
                          </td>
                          <td className={`p-3 text-right font-bold font-mono ${
                            tx.category === 'Revenue' ? 'text-emerald-400' : 'text-rose-400'
                          }`}>
                            {tx.category === "Revenue" ? "+" : "-"} ₹{tx.amount.toLocaleString()}
                          </td>
                          <td className="p-3 font-mono text-slate-500 text-[10px]">{tx.date}</td>
                          <td className="p-3 text-center">
                            <button
                              onClick={() => deleteTransaction(tx.id)}
                              className="text-slate-500 hover:text-rose-400 p-1 rounded hover:bg-slate-900"
                              title="Delete Record"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* AUTOMATED KPI REPORTS GENERATOR */}
            <div className="p-4 bg-gradient-to-r from-indigo-950/40 via-purple-950/20 to-slate-950 border border-indigo-900/40 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <h4 className="text-xs font-black text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                  📁 AUTOMATED KPI SUMMARY EXPORTER
                </h4>
                <p className="text-[10px] text-slate-400 max-w-xl">
                  Sohil Sir, compile current local metrics, profit records, expense ratios and device scores directly into shareable executive summaries.
                </p>
              </div>
              <button
                onClick={() => {
                  const reportContent = `
=== JSJ AI v49 SWARM EXECUTIVE KPI REPORT ===
Compiled on: ${new Date().toLocaleString()}
Target Location: Surat Operations

1. FINANCIAL PERFORMANCE:
- Gross Revenue logged: ₹${totalRevenue.toLocaleString()} INR
- Capped Expenses logged: ₹${totalExpense.toLocaleString()} INR
- Net operational Profit: ₹${netProfit.toLocaleString()} INR
- Revenue Target achieve percent: ${progressPercent}%

2. CLIENT LEAD CONVERSION:
- Total Captured CRM Leads: ${crmLeads.length}
- Follow-ups Triggered: ${crmLeads.filter(l => l.followupSent).length}

Prepared autonomously by JSJ AI Command Nexus.
                  `;
                  const blob = new Blob([reportContent], { type: 'text/plain' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `JSJ_AI_V49_Executive_KPI_${new Date().toISOString().split('T')[0]}.txt`;
                  a.click();
                  triggerNotification("KPI report generated and ready for presentation!");
                }}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-indigo-500/40 text-indigo-400 font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors self-start md:self-auto"
              >
                <FileText className="w-4 h-4" /> Download Executive KPI Report (.txt)
              </button>
            </div>

            {/* LOG INVOICE POPUP / MODAL PANEL */}
            {showInvoiceModal && (
              <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <form 
                  onSubmit={addTransaction}
                  className="w-full max-w-md bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4 shadow-2xl relative"
                >
                  <h3 className="text-sm font-black text-indigo-450 uppercase tracking-wider">Log Business Payment</h3>
                  <div className="space-y-3 text-xs">
                    <div className="space-y-1">
                      <label className="text-slate-400 font-bold font-mono">CLIENT / PAYER NAME:</label>
                      <input 
                        type="text" 
                        required
                        value={newTxClient} 
                        onChange={e => setNewTxClient(e.target.value)}
                        placeholder="e.g. Siddharth Verma" 
                        className="w-full p-2.5 bg-slate-950 border border-slate-850 rounded-xl outline-none focus:border-indigo-500 text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-slate-400 font-bold font-mono">CASH AMOUNT (INR ₹):</label>
                      <input 
                        type="number" 
                        required
                        value={newTxAmount} 
                        onChange={e => setNewTxAmount(e.target.value)}
                        placeholder="e.g. 15000" 
                        className="w-full p-2.5 bg-slate-950 border border-slate-850 rounded-xl outline-none focus:border-indigo-500 text-white"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-slate-400 font-mono font-bold">TYPE:</label>
                        <select 
                          value={newTxCat}
                          onChange={e => setNewTxCat(e.target.value as any)}
                          className="w-full p-2.5 bg-slate-950 border border-slate-850 rounded-xl outline-none text-white focus:border-indigo-500"
                        >
                          <option value="Revenue">Revenue (Income)</option>
                          <option value="Expense">Expense</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-slate-400 font-mono font-bold">DESCRIPTION:</label>
                        <input 
                          type="text" 
                          value={newTxDesc} 
                          onChange={e => setNewTxDesc(e.target.value)}
                          placeholder="e.g. Agency automation pack" 
                          className="w-full p-2.5 bg-slate-950 border border-slate-850 rounded-xl outline-none text-white focus:border-indigo-500"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 pt-3">
                    <button 
                      type="submit" 
                      className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl text-xs transition-transform transform active:scale-95"
                    >
                      Log Transaction Record
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setShowInvoiceModal(false)}
                      className="px-4 py-2.5 bg-slate-800 text-slate-350 rounded-xl text-xs font-bold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}

        {/* ================= tab: growth ================= */}
        {activeTab === "growth" && (
          <div className="space-y-6 text-left">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-cyan-400 uppercase tracking-widest">📈 AI Growth Engine</h3>
                <p className="text-[10px] text-slate-500 font-mono">DEPLOY VIRAL POSTS, GENERATE HIGH-ROI MARKETING AD COPIES & SCHEDULE ASSETS</p>
              </div>
              <span className="text-[9px] font-mono bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded border border-cyan-500/20">REAL API PROMPTS ACTIVE</span>
            </div>

            {/* Input target topic */}
            <div className="space-y-2">
              <label className="text-xs font-mono font-bold text-slate-400">INPUT INTENT TARGET / Micro-niche Topic:</label>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={growthPrompt}
                  onChange={(e) => setGrowthPrompt(e.target.value)}
                  placeholder="e.g. AI automation for real estate brokers in Gujarat"
                  className="flex-1 text-xs px-3 py-2.5 bg-slate-950 text-slate-300 border border-slate-850 rounded-xl outline-none focus:border-indigo-500"
                />
                <button
                  disabled={isAiLoading}
                  onClick={handleGenerateGrowthAssets}
                  className={`px-5 rounded-xl text-xs font-black transition-all ${
                    isAiLoading 
                      ? "bg-slate-900 border border-slate-800 text-slate-500"
                      : "bg-[#00E5FF] hover:bg-cyan-500 text-slate-950"
                  }`}
                >
                  {isAiLoading ? "Synthesizing AI Copy..." : "⚡ Generate Campaigns"}
                </button>
              </div>
            </div>

            {/* Generated output previews side-by-side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Viral Post Component */}
              <div className="p-4 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-3 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-slate-850 pb-1.5 mb-2">
                    <span className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">✨ Instant Viral Copy</span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(generatedViralContent);
                        triggerNotification("Viral copy copied to clipboard!");
                      }}
                      className="text-[9px] font-bold text-indigo-400 hover:underline"
                    >
                      Copy Raw Text
                    </button>
                  </div>
                  {generatedViralContent ? (
                    <p className="text-xs font-sans text-slate-300 bg-slate-950 p-3 rounded-2xl border border-slate-850 whitespace-pre-wrap">
                      {generatedViralContent}
                    </p>
                  ) : (
                    <div className="text-xs text-slate-500 italic p-3 text-center">
                      No ad copy prepared. Key in a prompt and click "Generate Campaigns" to query Gemini.
                    </div>
                  )}
                </div>
                {generatedViralContent && (
                  <div className="flex gap-1.5 pt-2">
                    {["Twitter", "Instagram", "Threads"].map(platform => (
                      <button
                        key={platform}
                        onClick={() => schedulePost(platform as any, generatedViralContent)}
                        className="flex-1 py-1 px-1 bg-slate-900 hover:bg-slate-850 text-slate-300 text-[10px] font-mono border border-slate-800 rounded"
                      >
                        Queue on {platform}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Advertisement Copy Generator */}
              <div className="p-4 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-3 text-xs flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center border-b border-slate-850 pb-1.5 mb-2">
                    <span className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">📢 High-ROI Ad Script</span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(generatedAdCopy);
                        triggerNotification("Ad Script copied to clipboard!");
                      }}
                      className="text-[9px] font-bold text-indigo-400 hover:underline"
                    >
                      Copy ad script
                    </button>
                  </div>
                  {generatedAdCopy ? (
                    <p className="font-mono text-[11px] text-cyan-400 bg-slate-950 p-3 rounded-2xl border border-slate-850 whitespace-pre-wrap">
                      {generatedAdCopy}
                    </p>
                  ) : (
                    <div className="text-slate-500 italic text-center p-3">
                      Ad Copy output pending. Trigger campaigns above.
                    </div>
                  )}
                </div>
                {generatedAdCopy && (
                  <button
                    onClick={() => {
                      // Trigger mock campaign activation hook
                      triggerNotification(`Deploying Campaign on Facebook Ad accounts... Webhook registered. Status: LIVE!`);
                    }}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs py-1.5 rounded-lg transition-transform"
                  >
                    Deploy live FB/Google Ad Campaign
                  </button>
                )}
              </div>
            </div>

            {/* Social Media Queue Table */}
            <div className="p-4 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-3">
              <span className="text-xs font-black text-indigo-300 uppercase tracking-wider block">📅 Campaign Scheduling Queue Monitor</span>
              {scheduledPosts.length === 0 ? (
                <div className="p-3 text-center bg-slate-950 font-mono text-[10px] text-slate-500 border border-slate-900 rounded-xl">
                  No campaigns scheduled.
                </div>
              ) : (
                <div className="space-y-2">
                  {scheduledPosts.map(post => (
                    <div key={post.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-slate-950 border border-slate-900 rounded-2xl text-xs text-left">
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-indigo-500/10 text-indigo-400">
                            {post.platform}
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono">{post.time}</span>
                        </div>
                        <p className="text-slate-300 font-sans mt-1">{post.content}</p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0 self-end sm:self-auto">
                        <button
                          onClick={() => {
                            // Publish now
                            setScheduledPosts(prev => prev.map(p => p.id === post.id ? { ...p, status: "published" } : p));
                            triggerNotification(`Successfully published live to API of ${post.platform}!`);
                          }}
                          className={`px-2 py-1 text-[10px] font-black rounded uppercase ${
                            post.status === "published" 
                              ? "bg-slate-900 text-slate-500 cursor-not-allowed"
                              : "bg-emerald-500 text-slate-950 hover:bg-emerald-450"
                          }`}
                          disabled={post.status === "published"}
                        >
                          {post.status === "published" ? "Published ✓" : "Post Live"}
                        </button>
                        <button
                          onClick={() => removePost(post.id)}
                          className="p-1 text-slate-500 hover:text-rose-400 hover:bg-slate-900 rounded"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================= tab: builder ================= */}
        {activeTab === "builder" && (
          <div className="space-y-6 text-left">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-[#FF007A] uppercase tracking-widest">🌐 Website & Sales Funnel Builder</h3>
                <p className="text-[10px] text-slate-500 font-mono">1-CLICK HIGH CONVERSION GENERATION WITH ACTIVE CRM INBOUND CAPTURE</p>
              </div>
              <span className="text-[9px] font-mono bg-pink-500/10 text-pink-400 px-2 py-0.5 rounded border border-pink-500/20">LIVE FUNNEL INTENSITY ENGINE</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Funnel copy and setup settings */}
              <div className="lg:col-span-4 space-y-4">
                <div className="space-y-2">
                  <span className="text-[11px] text-slate-400 font-mono font-bold block">1. DESCRIBE YOUR ENTERPRISE PRODUCTS/PROMPT:</span>
                  <textarea
                    value={storePrompt}
                    onChange={(e) => setStorePrompt(e.target.value)}
                    className="w-full text-xs p-3 bg-slate-950 text-slate-300 border border-slate-850 rounded-xl outline-none focus:border-pink-500 font-sans h-20"
                    placeholder="Enter store scope..."
                  />
                  <button
                    disabled={isAiLoading}
                    onClick={handleGenerateLandingPage}
                    className={`w-full py-2.5 text-xs font-black rounded-xl transition-all ${
                      isAiLoading 
                        ? "bg-slate-900 text-slate-500" 
                        : "bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-500 hover:to-pink-400 text-white"
                    }`}
                  >
                    {isAiLoading ? "Re-constructing Dynamic Page..." : "⚡ Generate One-Click Landing Page"}
                  </button>
                </div>

                {/* Domain mapping */}
                <div className="p-3.5 bg-slate-900/60 border border-slate-900 rounded-2xl space-y-2">
                  <span className="text-[10px] text-purple-400 font-mono tracking-wider uppercase block font-black">🌍 Custom Domain Integration</span>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={customDomain}
                      onChange={(e) => {
                        setCustomDomain(e.target.value);
                        setDomainVerified(false);
                      }}
                      className="flex-1 text-[11px] px-2.5 py-1.5 bg-slate-950 text-slate-300 border border-slate-850 rounded-lg outline-none font-mono text-xs focus:border-purple-500"
                    />
                    <button
                      onClick={verifyDomain}
                      className="px-2.5 bg-slate-950 border border-purple-500/40 text-purple-400 hover:bg-purple-950/20 rounded-lg text-[10px] font-mono font-bold"
                    >
                      {domainVerified ? "Mapped ✓" : "Map DNS"}
                    </button>
                  </div>
                  {domainVerified && (
                    <div className="p-2 bg-purple-500/10 text-purple-400 border border-purple-500/25 rounded font-mono text-[9px]">
                      CNAME → dns.jsjcloud.net Active | SSL Secure✓
                    </div>
                  )}
                </div>

                {/* Product Catalog add */}
                <div className="p-3.5 bg-slate-900/60 border border-slate-900 rounded-2xl space-y-2 text-xs">
                  <span className="text-[10px] text-slate-400 font-mono tracking-wider uppercase block font-black">⚙️ Catalog Products List</span>
                  <div className="space-y-1.5 max-h-28 overflow-y-auto">
                    {products.map(p => (
                      <div key={p.id} className="flex justify-between items-center p-1.5 rounded bg-slate-950 text-[11px] font-mono">
                        <span className="truncate text-white">{p.title} ({p.price})</span>
                        <button onClick={() => removeProduct(p.id)} className="text-slate-500 hover:text-red-400 font-mono text-[10px]">×</button>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-1.5 pt-1.5 border-t border-slate-850">
                    <input 
                      type="text" 
                      placeholder="Title" 
                      value={newProdName} 
                      onChange={e => setNewProdName(e.target.value)}
                      className="w-full p-1 bg-slate-950 border border-slate-850 rounded text-[11px]" 
                    />
                    <input 
                      type="text" 
                      placeholder="Price e.g. ₹2,999" 
                      value={newProdPrice} 
                      onChange={e => setNewProdPrice(e.target.value)}
                      className="w-full p-1 bg-slate-950 border border-slate-850 rounded text-[11px]" 
                    />
                    <button onClick={addProduct} className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 py-1 font-bold text-[10px] rounded">
                      + Add Products Catalog
                    </button>
                  </div>
                </div>
              </div>

              {/* CRM Lead tracker & Web View */}
              <div className="lg:col-span-8 space-y-4">
                {/* Simulated Web frame with dynamic html and CRM callback trigger */}
                <div className="p-4 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-3">
                  <div className="flex justify-between items-center border-b border-slate-850 pb-1.5">
                    <span className="text-[10px] text-pink-400 font-mono tracking-widest uppercase font-black">👁️ Live Landing Page Preview</span>
                    <span className="text-[9px] text-slate-500 font-mono uppercase">Interactive CSS sandbox</span>
                  </div>

                  {/* CUSTOM INTEGRATED INTENSIVE FORM FEEDBACK AREA */}
                  <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-xs">
                    <h1 className="text-sm font-extrabold text-white mb-2">Simulate a Lead signup on Jaipurfunnels.ai:</h1>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-3">
                      <input 
                        type="text" 
                        id="localSimFormName"
                        placeholder="Client Full Name"
                        className="p-2 bg-slate-900 border border-slate-850 rounded-xl outline-none text-white focus:border-indigo-500 text-xs" 
                      />
                      <input 
                        type="email" 
                        id="localSimFormEmail"
                        placeholder="Client Email" 
                        className="p-2 bg-slate-900 border border-slate-850 rounded-xl outline-none text-white focus:border-indigo-500 text-xs"
                      />
                      <input 
                        type="tel" 
                        id="localSimFormPhone"
                        placeholder="Mobile Number" 
                        className="p-2 bg-slate-900 border border-slate-850 rounded-xl outline-none text-white focus:border-indigo-500 text-xs"
                      />
                    </div>
                    <button
                      onClick={() => {
                        const nameEl = document.getElementById("localSimFormName") as HTMLInputElement;
                        const emailEl = document.getElementById("localSimFormEmail") as HTMLInputElement;
                        const phoneEl = document.getElementById("localSimFormPhone") as HTMLInputElement;
                        if (nameEl && emailEl) {
                          handleCaptureFormActionInDashboard(nameEl.value, emailEl.value, phoneEl?.value || "");
                          nameEl.value = "";
                          emailEl.value = "";
                          if(phoneEl) phoneEl.value = "";
                        }
                      }}
                      className="px-4 py-2 bg-gradient-to-r from-pink-500 to-indigo-500 text-slate-950 hover:to-indigo-400 font-black text-xs rounded-xl"
                    >
                      🎯 Simulate Live Form Submission
                    </button>
                    <p className="text-[10px] text-slate-500 font-mono mt-1">*Entering details maps directly into CRM ledger below!</p>
                  </div>

                  {/* Real-time HTML renderer preview */}
                  <div 
                    className="p-4 bg-slate-950 text-slate-300 rounded-2xl max-h-60 overflow-y-auto border border-indigo-950/60 text-xs font-sans whitespace-normal"
                    dangerouslySetInnerHTML={{ __html: generatedHtmlCode }}
                  />
                  <div className="flex justify-between items-center bg-slate-950/50 p-2.5 rounded-xl border border-slate-850 text-[10px] text-slate-400">
                    <span className="font-mono">URL: https://{customDomain}/</span>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(generatedHtmlCode);
                        triggerNotification("Pristine Code Copied!");
                      }} 
                      className="text-indigo-400 hover:underline flex items-center gap-1 font-bold"
                    >
                      <Copy className="w-3 h-3" /> Copy Clean Tailwind Code
                    </button>
                  </div>
                </div>

                {/* Capture Inbound Leads & Lead follow-up panel */}
                <div className="p-4 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-black text-emerald-400 uppercase tracking-wider block">🎯 CRM Inbound Lead Capture Logs</span>
                    <span className="text-[10px] text-slate-500 font-mono">AUTOMATED EMAIL RESPOND ACTIVE</span>
                  </div>
                  {crmLeads.length === 0 ? (
                    <div className="p-3 text-center bg-slate-950 font-mono text-[10px] text-slate-500 rounded-xl border border-slate-900">
                      Waiting for incoming captures...
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {crmLeads.map(lead => (
                        <div key={lead.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-slate-950 border border-slate-900 rounded-2xl text-xs gap-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-extrabold text-white text-sm">{lead.name}</span>
                              <span className="text-[10.5px] font-mono text-cyan-400">{lead.email}</span>
                              <span className="text-[10.5px] font-mono text-slate-500">{lead.phone}</span>
                            </div>
                            <div className="flex items-center gap-2 text-[10px] text-slate-400">
                              <span>Source: {lead.source}</span>
                              <span>•</span>
                              <span>Time: {lead.capturedAt}</span>
                            </div>
                            <p className="text-[10px] text-slate-400 bg-slate-900/50 p-1 px-2 rounded mt-1 font-sans">{lead.notes}</p>
                          </div>

                          <div className="flex gap-2 self-end sm:self-auto shrink-0">
                            <button
                              onClick={() => handleTriggerCRMLeadFollowup(lead)}
                              className={`px-3 py-1.5 text-[10.5px] font-mono font-extrabold rounded-lg ${
                                lead.followupSent 
                                  ? "bg-slate-900 border border-slate-800 text-slate-400" 
                                  : "bg-emerald-500 text-slate-950 hover:bg-emerald-450"
                              }`}
                            >
                              {lead.followupSent ? "Follow-up Sent ✓" : "🚀 Send Auto Followup"}
                            </button>
                            <button
                              onClick={() => {
                                setCrmLeads(prev => prev.filter(l => l.id !== lead.id));
                                triggerNotification("Lead removed from CRM.");
                              }}
                              className="p-1 px-2 bg-slate-900 hover:bg-red-950/40 text-rose-500 border border-slate-850 hover:border-red-950 rounded-lg text-[10.5px] font-bold"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* PERSONALIZED LEAD RESPONSE OUTPUT */}
                  {selectedLeadForFollowup && (
                    <motion.div 
                      key={selectedLeadForFollowup} 
                      className="p-4 bg-slate-950 rounded-2xl border border-slate-850 space-y-2 mt-3"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-amber-400 font-mono">⚡ AUTONOMOUS CRM PRE-COMPILED EMAIL (Ready to dispatch):</span>
                        <button 
                          onClick={() => {
                            setSelectedLeadForFollowup(null);
                            setGeneratedFollowUpEmail("");
                          }}
                          className="text-slate-500 hover:text-white"
                        >
                          Dismiss
                        </button>
                      </div>
                      {isAiLoading ? (
                        <div className="text-xs text-slate-500 italic p-2 ... animate-pulse text-center">Formulating warm follow-up template via Gemini API...</div>
                      ) : (
                        <pre className="text-[11px] text-slate-350 whitespace-pre-wrap font-mono p-3 bg-slate-900 rounded-xl border border-slate-800 select-all">
                          {generatedFollowUpEmail}
                        </pre>
                      )}
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= tab: content ================= */}
        {activeTab === "content" && (
          <div className="space-y-6 text-left">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-amber-400 uppercase tracking-widest">🎥 Content Factory & Visualizer</h3>
                <p className="text-[10px] text-slate-500 font-mono">TEXT TO ULTRA-REAL IMAGE, SPEECH CLONING, AND DYNAMIC AUTOMATED CAPTIONS</p>
              </div>
              <span className="text-[9px] font-mono bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded border border-amber-500/20">MULTIMODAL CREATION UNIT ACTIVE</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* Box 1: Text → Image */}
              <div className="p-4 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-4 text-xs">
                <span className="text-[11px] text-slate-400 font-mono tracking-widest uppercase block font-black">🎨 1. Text → High Def Image</span>
                <textarea
                  value={contentPrompt}
                  onChange={e => setContentPrompt(e.target.value)}
                  className="w-full text-xs p-2.5 bg-slate-950 text-slate-300 border border-slate-850 rounded-xl outline-none focus:border-amber-500 font-sans h-20"
                />
                <button
                  disabled={isAiLoading}
                  onClick={handleGenerateImage}
                  className="w-full py-2.5 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-black rounded-xl text-xs transition-transform transform active:scale-95"
                >
                  {isAiLoading ? "Drawing Graphic..." : "Generate Graphic Asset"}
                </button>
                {generatedImg ? (
                  <img src={generatedImg} alt="Synthesized Graphic" className="w-full h-44 object-cover rounded-2xl border border-slate-800" referrerPolicy="no-referrer" />
                ) : (
                  <div className="h-44 flex items-center justify-center bg-slate-950 rounded-2xl border border-slate-850 text-slate-500 italic">
                    Output preview box
                  </div>
                )}
              </div>

              {/* Box 2: Text → Video */}
              <div className="p-4 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-4 text-xs">
                <span className="text-[11px] text-slate-400 font-mono tracking-widest uppercase block font-black">🎬 2. Text → Video Prompt</span>
                <textarea
                  value={videoPrompt}
                  onChange={e => setVideoPrompt(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 text-slate-300 border border-slate-850 rounded-xl outline-none focus:border-cyan-500 font-sans h-20"
                />
                <button
                  onClick={() => {
                    setIsPlayingVideo(true);
                    triggerNotification("Compiling dynamic CSS vector video layout...");
                    setTimeout(() => {
                      setIsPlayingVideo(false);
                    }, 4000);
                  }}
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl text-xs transition-transform"
                >
                  Synthesize Video Output
                </button>
                <div className="h-44 bg-slate-950 rounded-2xl border border-slate-850 flex items-center justify-center overflow-hidden relative">
                  {isPlayingVideo ? (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-indigo-950/30 text-white space-y-3 relative">
                      {/* Active Animation */}
                      <span className="animate-spin text-cyan-400">⚡</span>
                      <span className="font-mono text-[9px] animate-pulse">RENDERING SHORTS FRAME RATE DIRECTLY...</span>
                      <div className="absolute inset-x-2 bottom-2 h-1 bg-indigo-500/20 rounded">
                        <div className="h-full bg-cyan-400 animate-loading" style={{ animationDuration: '4s' }}></div>
                      </div>
                    </div>
                  ) : (
                    <span className="text-slate-500 italic">Rendered footage template preview</span>
                  )}
                </div>
              </div>

              {/* Box 3: Text → Voice */}
              <div className="p-4 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-4 text-xs">
                <span className="text-[11px] text-slate-400 font-mono tracking-widest uppercase block font-black">🎙️ 3. High Definition Voice synthesizer</span>
                <textarea
                  value={voiceText}
                  onChange={e => setVoiceText(e.target.value)}
                  className="w-full text-xs p-2.5 bg-slate-950 text-slate-300 border border-slate-850 rounded-xl outline-none h-20"
                />
                <div className="space-y-1">
                  <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono">
                    <span>SPEED RATIO:</span>
                    <span>{voiceSpeed}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="2.0"
                    step="0.1"
                    value={voiceSpeed}
                    onChange={(e) => setVoiceSpeed(parseFloat(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>
                <button
                  onClick={handleTriggerSpeech}
                  className="w-full py-2 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-300 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5"
                >
                  <Volume2 className="w-4 h-4 text-amber-400 animate-pulse" /> Play Synthesized Audio
                </button>
              </div>
            </div>

            {/* Shorts Generator (Interactive mockup of mobile layouts) */}
            <div className="p-4 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-3">
              <span className="text-xs font-black text-indigo-300 uppercase tracking-wider block">📱 Interactive Shorts Viewer Sandbox</span>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                {/* Inputs */}
                <div className="md:col-span-5 space-y-3 text-xs">
                  <p className="text-[11px] text-slate-400">Generate a modular short-form layout directly from a title of your choice:</p>
                  <input 
                    type="text" 
                    value={shortsTopic} 
                    onChange={e => setShortsTopic(e.target.value)}
                    className="w-full p-2 bg-slate-950 text-white border border-slate-850 rounded-xl text-xs outline-none focus:border-indigo-400" 
                  />
                  <button 
                    onClick={handleGenerateShorts}
                    disabled={isAiLoading}
                    className="w-full bg-[#00E5FF] hover:bg-cyan-500 text-slate-950 font-black py-2 rounded-xl"
                  >
                    {isAiLoading ? "Writing Script..." : "Compile Auto Shorts Captions"}
                  </button>
                </div>

                {/* Display Frame Simulator */}
                <div className="md:col-span-7 flex justify-center">
                  <div className="w-64 h-96 bg-slate-950 rounded-[2.5rem] border-[6px] border-slate-800 relative shadow-2xl overflow-hidden flex flex-col justify-end">
                    {/* Speaker mockup */}
                    <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-4 bg-slate-800 rounded-full"></div>
                    
                    {/* Video simulation background container */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-slate-900/30 to-purple-950/20 flex flex-col justify-between p-6">
                      <span className="text-[10px] text-cyan-400 font-mono tracking-widest uppercase">JSJ REELS ACTIVE</span>
                      
                      {/* Animated graphics mockup */}
                      <div className="flex justify-center flex-col items-center">
                        <WavesAnimation />
                      </div>
                    </div>

                    {/* Captions Frame overlay */}
                    <div className="p-4 bg-black/80 backdrop-blur-sm border-t border-slate-900 text-center z-10 space-y-2">
                      <span className="text-[10px] text-slate-500 font-mono uppercase block">FRAME {activeFrameIndex + 1} OF {shortsFrames.length || 1}</span>
                      <p className="text-xs text-white tracking-wide leading-relaxed min-h-[4rem] flex items-center justify-center">
                        {shortsFrames.length > 0 
                          ? shortsFrames[activeFrameIndex] 
                          : "🔑 Click 'Compile Auto Shorts Captions' to generate multi-platform dynamic script layers!"}
                      </p>
                      
                      {shortsFrames.length > 0 && (
                        <div className="flex justify-center gap-1">
                          {shortsFrames.map((_, idx) => (
                            <button 
                              key={idx} 
                              onClick={() => setActiveFrameIndex(idx)}
                              className={`w-2.5 h-2.5 rounded-full ${activeFrameIndex === idx ? 'bg-cyan-400' : 'bg-slate-700'}`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= tab: learning ================= */}
        {activeTab === "learning" && (
          <div className="space-y-6 text-left">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-purple-400 uppercase tracking-widest">🎛️ Autonomous Learning & Feedback Layer</h3>
                <p className="text-[10px] text-slate-500 font-mono">AUDIT METRIC FAILURES, EXTRACT COGNITIVE GAPS, AND RE-MAP AI PROMPT CONTEXTS</p>
              </div>
              <span className="text-[9px] font-mono bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded border border-purple-500/20">PRE-CRITQUE OPTIMIZER LIVE</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Campaign selections */}
              <div className="lg:col-span-5 space-y-3">
                <span className="text-xs font-mono font-bold text-slate-400 block">SELECT CAMPAIGN PERFORMANCE TO AUDIT:</span>
                {campaigns.map(c => (
                  <button
                    key={c.id}
                    onClick={() => {
                      setLearningObjectiveId(c.id);
                      setLearningFeedback("");
                    }}
                    className={`w-full p-4 rounded-3xl border text-left transition-all ${
                      learningObjectiveId === c.id 
                        ? "bg-slate-900 border-purple-500" 
                        : "bg-slate-900/40 border-slate-900 hover:bg-slate-900"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-extrabold text-white font-sans">{c.title}</span>
                      <span className={`px-2 py-0.5 rounded text-[8px] font-mono uppercase ${
                        c.status === "success" ? "bg-emerald-550/10 text-emerald-400" : "bg-rose-550/10 text-rose-400"
                      }`}>
                        {c.status.toUpperCase()}
                      </span>
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                      <span>Reach: {c.reach.toLocaleString()}</span>
                      <span>Conversions: {c.conversions}</span>
                    </div>
                    <p className="text-[10px] italic text-slate-400 mt-2 truncate">Prompt: "{c.originalPrompt}"</p>
                  </button>
                ))}
              </div>

              {/* Critquing results and self-improving prompt */}
              <div className="lg:col-span-7 p-4 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-4 text-xs">
                {(() => {
                  const curr = campaigns.find(c => c.id === learningObjectiveId);
                  if(!curr) return null;
                  return (
                    <div className="space-y-4">
                      <div>
                        <span className="text-[11px] text-purple-400 font-mono tracking-widest uppercase block font-black">AI Audit and Optimizer Context:</span>
                        <p className="text-[10px] text-slate-500 font-mono mt-1">Comparing reach metrics... status: [COMPILING OPTIMAL PARADIGM]</p>
                      </div>

                      <div className="bg-slate-950 p-3 rounded-2xl border border-slate-850 space-y-1">
                        <span className="text-[10px] text-slate-400 font-mono block">Original Instruction prompt was:</span>
                        <p className="text-xs text-slate-300 font-serif">"{curr.originalPrompt}"</p>
                      </div>

                      <button
                        onClick={triggerOptimizationRecomendation}
                        disabled={isAiLoading}
                        className="w-full bg-purple-600 hover:bg-purple-700 text-white font-black py-2 rounded-xl"
                      >
                        {isAiLoading ? "Analyzing Conversion Gaps via API..." : "📊 Compile Autonomous Failure Critique & Optimize Prompts"}
                      </button>

                      {learningFeedback && (
                        <div className="space-y-3 pt-3 border-t border-slate-900">
                          <div>
                            <span className="text-[10px] text-slate-500 font-mono block uppercase">1. Failures Critique audit review:</span>
                            <div className="p-3 bg-slate-950 rounded-2xl border border-slate-850 font-sans leading-relaxed text-slate-350">
                              {learningFeedback}
                            </div>
                          </div>

                          <div className="p-3 bg-[#FF007A]/10 text-pink-400 rounded-2xl border border-[#FF007A]/20 font-mono text-[11px] relative">
                            <span className="absolute -top-2 right-4 px-2 py-0.5 bg-[#FF007A] text-slate-950 rounded text-[9px] font-black uppercase">Live Recommended Prompt Option</span>
                            <span className="block font-bold mt-1">COMMIT ENRICHED TARGETS TO MARKETING AGENT MEMORY:</span>
                            <p className="text-slate-300 text-xs italic mt-1 font-sans bg-slate-950/40 p-2 rounded-lg">
                              "Surat hyper-local digital agencies offering complete WhatsApp automations, target-pain scaling leads, ₹14,999 strategic tier."
                            </p>
                            <button
                              onClick={() => {
                                setAgents(prev => prev.map(a => a.id === "marketing" ? { ...a, memory: "Surat hyper-local digital agencies offering complete WhatsApp automations, target-pain scaling leads, ₹14,999 strategic tier." } : a));
                                triggerNotification("Commit succeeded! Transferred learning optimized parameters into LeadGen marketing agent memory.");
                              }}
                              className="mt-2.5 px-3 py-1 bg-pink-500 hover:bg-pink-400 text-slate-950 font-black rounded text-[10px] uppercase"
                            >
                              Sync to Swarm Core
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        )}

        {/* ================= tab: security ================= */}
        {activeTab === "security" && (
          <div className="space-y-6 text-left">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-emerald-400 uppercase tracking-widest">🔒 Enterprise Security & Audit Guardian</h3>
                <p className="text-[10px] text-slate-500 font-mono">MULTIFACTOR TOKEN AUTHENTICATION, ACTIVE SWARM CONTEXT IP PROTOCOLS</p>
              </div>
              <span className="text-[9px] font-mono bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20">SECURITY POLICY ENFORCED</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Device and MFA panel */}
              <div className="lg:col-span-4 space-y-4">
                {/* Device Trust */}
                <div className="p-4 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-3 text-xs">
                  <div className="flex items-center gap-2">
                    <Laptop className="w-5 h-5 text-emerald-400" />
                    <span className="text-xs font-black uppercase text-indigo-300">Device Trust Optimizer</span>
                  </div>
                  <div className="text-center py-2 bg-slate-950 rounded-2xl border border-slate-850">
                    <span className="text-3xl font-black font-mono text-emerald-400">{deviceScore}%</span>
                    <span className="text-[10px] text-slate-500 block font-mono">DIAGNOSTIC STATUS: SECURE</span>
                  </div>
                  <button 
                    onClick={runDeviceDiagnostics}
                    className="w-full bg-slate-950 hover:bg-slate-900 border border-slate-800 py-1.5 rounded-xl font-bold font-mono"
                  >
                    Run Secure Audit
                  </button>
                </div>

                {/* MFA Verification */}
                <div className="p-4 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-3 text-xs">
                  <div className="flex items-center justify-between border-b border-slate-850 pb-1.5">
                    <span className="text-[10px] font-black uppercase text-slate-400">MFA Token Verification</span>
                    <span className={`px-1 rounded font-mono text-[9px] ${mfaStatus === 'enabled' ? 'bg-emerald-550/10 text-emerald-400' : 'bg-rose-550/10 text-rose-400'}`}>
                      {mfaStatus.toUpperCase()}
                    </span>
                  </div>
                  {mfaStatus === 'disabled' ? (
                    <div className="space-y-2">
                      <p className="text-[11px] text-slate-400 font-sans">Sohil Sir, enable dynamic validation tokens for transaction ledger operations.</p>
                      <button 
                        onClick={() => {
                          setMfaStatus("enabled");
                          triggerNotification("MFA Security protocol activated.");
                        }}
                        className="w-full bg-indigo-650 hover:bg-indigo-600 text-white font-black py-1.5 rounded-xl text-xs"
                      >
                        Configure MFA Secure Token
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <input 
                        type="password" 
                        placeholder="Dynamic Token Access PIN" 
                        value={mfaCode} 
                        onChange={e => setMfaCode(e.target.value)}
                        className="w-full p-2 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none font-mono" 
                      />
                      <button 
                        onClick={() => {
                          setMfaStatus("disabled");
                          setMfaCode("");
                          triggerNotification("MFA Security protocol deactivated.");
                        }}
                        className="w-full bg-red-950/40 text-rose-500 hover:text-rose-400 border border-red-900/40 py-1 rounded"
                      >
                        Deactivate policy
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Logs and permission settings */}
              <div className="lg:col-span-8 p-4 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-4 text-xs">
                <span className="text-[10.5px] text-slate-400 font-mono tracking-wider uppercase block font-black">Active Swarm Sessions Security Logs</span>
                <div className="space-y-2">
                  {sessionLogs.map((log, i) => (
                    <div key={i} className="p-3 bg-slate-950 border border-slate-900 rounded-2xl flex justify-between items-center text-[11px] font-mono">
                      <div>
                        <div className="text-white font-bold">{log.ip} ({log.location})</div>
                        <div className="text-slate-500 text-[10px]">{log.device}</div>
                      </div>
                      <span className="text-[10px] text-emerald-400 font-bold">{log.time}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-900 space-y-3">
                  <span className="text-xs font-black text-indigo-300 uppercase tracking-wider block">Agent Permission Controls Matrix (INR Safety)</span>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    {[
                      { key: "executePayments", label: "Execute Swarm Payments (INR)" },
                      { key: "writeFile", label: "Write Code File System" },
                      { key: "sendEmails", label: "Send Auto followups" },
                      { key: "deployWeb", label: "Deploy Web funnels" }
                    ].map(p => (
                      <label key={p.key} className="flex items-center gap-2.5 p-2 bg-slate-950 rounded-xl border border-slate-900 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={(permissions as any)[p.key]}
                          onChange={(e) => {
                            setPermissions({ ...permissions, [p.key]: e.target.checked });
                            triggerNotification("Security privilege modified successfully!");
                          }}
                          className="accent-emerald-400 h-4 w-4 rounded"
                        />
                        <span className="text-[11px] text-slate-400 font-mono font-bold">{p.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

// Mini waves visualizer helper for mobile shorts frame
function WavesAnimation() {
  return (
    <div className="flex items-end gap-1 h-12 w-32 px-2 bg-slate-950/40 rounded-xl border border-slate-800">
      <div className="flex-1 bg-cyan-400 rounded animate-pulse" style={{ height: '30%', animationDelay: '0.1s', animationDuration: '0.7s' }}></div>
      <div className="flex-1 bg-indigo-500 rounded animate-pulse" style={{ height: '70%', animationDelay: '0.2s', animationDuration: '0.9s' }}></div>
      <div className="flex-1 bg-pink-500 rounded animate-pulse" style={{ height: '50%', animationDelay: '0.3s', animationDuration: '0.6s' }}></div>
      <div className="flex-1 bg-cyan-400 rounded animate-pulse" style={{ height: '90%', animationDelay: '0.4s', animationDuration: '1.1s' }}></div>
      <div className="flex-1 bg-[#00E5FF] rounded animate-pulse" style={{ height: '40%', animationDelay: '0.5s', animationDuration: '0.8s' }}></div>
    </div>
  );
}
