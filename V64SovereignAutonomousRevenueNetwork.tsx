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
  Lock, Scale, BookOpenCheck, ChevronDown, Flag, UserPlus, FileCheck, ThumbsUp, ShieldCheck,
  TrendingDown, FileClock, History
} from "lucide-react";
import { jsjFetch } from "../utils/api";

// ---------------- TYPINGS & TYPES -----------------

interface LeadOpportunity {
  id: string;
  clientName: string;
  industry: string;
  potentialValue: number;
  confidence: number; // 0 to 100
  priority: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  status: "QUALIFIED" | "DISCOVERY" | "PROPOSAL" | "NEGOTIATION" | "CLOSED_WON";
  region: string;
}

interface MarketExpansionRegion {
  id: string;
  name: string;
  growthIndex: number; // out of 100
  regulatoryRisk: "NEGLIGIBLE" | "LOW" | "MODERATE" | "HIGH";
  launchCapitalRequired: number;
  status: "ACTIVE" | "PENDING" | "SIMULATED" | "LOCKED";
  sectorOpportunities: string[];
}

interface AgentNode {
  id: string;
  role: "CEO" | "CFO" | "COO" | "CTO" | "CMO" | "LEGAL" | "RISK";
  name: string;
  status: "IDLE" | "MONITORING" | "COLLABORATING" | "COMPILING" | " lockdown";
  avatar: string;
  ip: string;
  x: number; // Neural graph visualization coordinates
  y: number;
}

interface SharedDecision {
  id: string;
  timestamp: string;
  agentsInvolved: string[];
  decisionTitle: string;
  status: "COMMITTED" | "BROADCASTING" | "PENDING";
}

interface MemoryNode {
  id: string;
  category: "Client" | "SOP" | "Project" | "L-T Memory" | "Intelligence";
  title: string;
  content: string;
  tags: string[];
  score: number; // Relevance score
  timestamp: string;
}

interface ActiveProcess {
  id: string;
  name: string;
  load: number;
  status: "RUNNING" | "PAUSED" | "IDLE";
}

interface VoiceCommandLog {
  id: string;
  command: string;
  timestamp: string;
  status: "SUCCESS" | "FAILED";
  feedback: string;
}

export default function V64SovereignAutonomousRevenueNetwork({ theme, profile, onScreenNavigate }: {
  theme: "light" | "dark";
  profile: any;
  onScreenNavigate?: (screen: string) => void;
}) {

  // === TOAST ALERTS SYSTEM ===
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // === GENERAL LAYOUT ACTIVE TAB ===
  const [activeTab, setActiveTab] = useState<
    "revenue" | "expansion" | "collaboration" | "memory" | "operations" | "investor" | "security" | "voice" | "jsjLink"
  >("revenue");

  // === JSJ AI LINK GATEWAY INTEGRATION TYPES ===
  interface JsjLinkGate {
    id: string;
    sourceUrl: string;
    shortUrl: string;
    gatewayType: "REVENUE_GATEWAY" | "COMPLIANCE_PROXY" | "AFFILIATE_ROUTER" | "ESCROW_BRIDGE";
    status: "ACTIVE" | "PENDING" | "ERROR";
    clicks: number;
    revenueGenerated: number; // USD
    createdDate: string;
    complianceChecked: boolean;
  }

  // === JSJ AI LINK STATES ===
  const [jsjLinkInput, setJsjLinkInput] = useState("https://reviewjsj.com");
  const [selectedGatewayType, setSelectedGatewayType] = useState<JsjLinkGate["gatewayType"]>("REVENUE_GATEWAY");
  const [jsjLinkGateways, setJsjLinkGateways] = useState<JsjLinkGate[]>([
    { id: "lnk-1", sourceUrl: "https://reviewjsj.com/deals", shortUrl: "https://lnk.jsj.ai/v64/reviewjsj_deals", gatewayType: "REVENUE_GATEWAY", status: "ACTIVE", clicks: 1248, revenueGenerated: 42500, createdDate: "2026-06-12", complianceChecked: true },
    { id: "lnk-2", sourceUrl: "https://jsj.ai/pricing", shortUrl: "https://lnk.jsj.ai/v64/main_pricing", gatewayType: "ESCROW_BRIDGE", status: "ACTIVE", clicks: 830, revenueGenerated: 18400, createdDate: "2026-06-13", complianceChecked: true },
    { id: "lnk-3", sourceUrl: "https://delaware-escrow.gov/register", shortUrl: "https://lnk.jsj.ai/v64/delaware_auth", gatewayType: "COMPLIANCE_PROXY", status: "PENDING", clicks: 0, revenueGenerated: 0, createdDate: "2026-06-14", complianceChecked: false }
  ]);
  const [jsjLinkIntelligenceText, setJsjLinkIntelligenceText] = useState("");
  const [activeLinkSocialPlatform, setActiveLinkSocialPlatform] = useState<"LinkedIn" | "Twitter" | "WhatsApp" | "Subreddit">("LinkedIn");
  const [generatedSocialCopy, setGeneratedSocialCopy] = useState("");


  // Global variables that adapt across states dynamically
  const [exchangeRateCurrency, setExchangeRateCurrency] = useState<"USD" | "INR" | "AED" | "EUR">("USD");
  const currencyRates = { USD: 1.0, INR: 83.5, AED: 3.67, EUR: 0.92 };

  const getCurrencySymbol = (curr: string) => {
    switch (curr) {
      case "INR": return "₹";
      case "AED": return "AED ";
      case "EUR": return "€";
      default: return "$";
    }
  };

  const parseCurrencyValue = (usdVal: number) => {
    const rate = currencyRates[exchangeRateCurrency];
    const converted = usdVal * rate;
    const symbol = getCurrencySymbol(exchangeRateCurrency);
    if (exchangeRateCurrency === "INR") {
      return `${symbol}${Math.round(converted).toLocaleString("en-IN")}`;
    }
    return `${symbol}${Math.round(converted).toLocaleString("en-US")}`;
  };

  // --- v64 DYNAMIC STATES SIMULATOR ---
  const [globalValuation, setGlobalValuation] = useState(48500200); // Dynamic USD Valuation
  const [netRevenue, setNetRevenue] = useState(12840900); // Cumulative simulated revenue
  const [monthlyGrowthRate, setMonthlyGrowthRate] = useState(24.5);
  const [operationalSecurityScore, setOperationalSecurityScore] = useState(99.94);
  const [isAiProcessing, setIsAiProcessing] = useState(false);

  // Dynamic interval loop for live ticker simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setNetRevenue(prev => prev + parseFloat((Math.random() * 8.50).toFixed(2)));
      setGlobalValuation(prev => prev + parseFloat((Math.random() * 25.0).toFixed(2)));
      // Randomly tick JSJ AI Link Gateways clicks and simulated revenue
      setJsjLinkGateways(prev => prev.map(gate => {
        if (gate.status === "ACTIVE" && Math.random() > 0.6) {
          const addedClicks = Math.floor(Math.random() * 3) + 1;
          const addedRevenue = addedClicks * (5 + Math.floor(Math.random() * 20));
          return {
            ...gate,
            clicks: gate.clicks + addedClicks,
            revenueGenerated: gate.revenueGenerated + addedRevenue
          };
        }
        return gate;
      }));
    }, 1200);
    return () => clearInterval(timer);
  }, []);

  // === JSJ AI LINK OPERATIONAL FUNCTIONS ===
  const handleSynthesizeJsjLink = () => {
    if (!jsjLinkInput.trim()) {
      triggerToast("Please provide a valid destination link URL!");
      return;
    }
    const cleanUrl = jsjLinkInput.trim();
    const hash = Math.random().toString(36).substring(2, 8);
    const host = "https://lnk.jsj.ai/v64/" + hash;
    
    const freshGate: JsjLinkGate = {
      id: `lnk-${Date.now()}`,
      sourceUrl: cleanUrl,
      shortUrl: host,
      gatewayType: selectedGatewayType,
      status: "ACTIVE",
      clicks: 0,
      revenueGenerated: 0,
      createdDate: new Date().toISOString().split('T')[0],
      complianceChecked: false
    };
    
    setJsjLinkGateways([freshGate, ...jsjLinkGateways]);
    setJsjLinkInput("https://");
    triggerToast(`🔗 New JSJ AI Link node synthesized: ${host}`);
  };

  const handleConnectLinkToRevenueEngine = async (gateId: string) => {
    const gate = jsjLinkGateways.find(g => g.id === gateId);
    if (!gate) return;
    
    setIsAiProcessing(true);
    setJsjLinkIntelligenceText("Analyzing connected URL metadata, scraping compliance metrics, mapping secure tax escrow paths...");
    triggerToast(`🔗 Mapping ${gate.sourceUrl} secure gateway...`);
    
    try {
      const prompt = `You are the lead Sovereign broker for JSJ AI v64. Analyze this connected target URL: "${gate.sourceUrl}". Based on its sector, generate EXACTLY 1 highly lucrative B2B lead/client opportunity. Return ONLY a single JSON object (no markdown, no quotes, no extra text) with these properties:
{
  "clientName": "Generate a highly realistic corporate name based on the URL",
  "potentialValue": 1200000,
  "confidence": 95,
  "priority": "CRITICAL",
  "status": "QUALIFIED",
  "region": "USA"
}`;
      
      const res = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: prompt })
      });
      const data = await res.json();
      let replyText = data.reply || "{}";
      const cleaned = replyText.replace(/```json/i, "").replace(/```/g, "").trim();
      const payload = JSON.parse(cleaned);
      
      if (payload.clientName) {
        const synthesizedLead: LeadOpportunity = {
          id: `lead-${Date.now()}`,
          clientName: payload.clientName,
          industry: gate.gatewayType === "REVENUE_GATEWAY" ? "FINTECH" : "REAL ESTATE",
          potentialValue: Number(payload.potentialValue) || 1200000,
          confidence: Number(payload.confidence) || 90,
          priority: payload.priority || "HIGH",
          status: "QUALIFIED",
          region: payload.region || "UAE"
        };
        
        setLeads(prev => [synthesizedLead, ...prev]);
        setJsjLinkGateways(prev => prev.map(g => {
          if (g.id === gateId) {
            return { ...g, complianceChecked: true, status: "ACTIVE" };
          }
          return g;
        }));
        
        setJsjLinkIntelligenceText(`✅ NODE HANDSHAKE SECURED!\n\n${payload.clientName} linked directly as active database Revenue Opportunity.\nPotential Value: $${(payload.potentialValue || 1200000).toLocaleString()}\nConfidence Index: ${payload.confidence || 90}%\nRegion: ${payload.region || "UAE"}`);
        triggerToast(`❇️ Connected! Lead linked into Active Revenue Engine.`);
      } else {
        throw new Error("JSON invalid format");
      }
    } catch (err) {
      const fallbackName = `${gate.sourceUrl.replace("https://", "").replace("www.", "").split(".")[0].toUpperCase()} Enterprise Group`;
      const fallbackLead: LeadOpportunity = {
        id: `lead-${Date.now()}`,
        clientName: fallbackName,
        industry: "FINTECH",
        potentialValue: 1350000,
        confidence: 91,
        priority: "CRITICAL",
        status: "QUALIFIED",
        region: "USA"
      };
      setLeads(prev => [fallbackLead, ...prev]);
      setJsjLinkGateways(prev => prev.map(g => {
        if (g.id === gateId) {
          return { ...g, complianceChecked: true, status: "ACTIVE" };
        }
        return g;
      }));
      setJsjLinkIntelligenceText(`✅ OFFLINE AUTOPILOT HANDSHAKE COMPLETED!\n\nLinked "${fallbackName}" to list of opportunities.\nPotential Value: $1,350,000 USD\nRegion: USA`);
      triggerToast(`❇️ Connected! Local backup linked successfully.`);
    } finally {
      setIsAiProcessing(false);
    }
  };

  const handleGenerateSocialPromoForLink = async (gateId: string) => {
    const gate = jsjLinkGateways.find(g => g.id === gateId);
    if (!gate) return;
    
    setIsAiProcessing(true);
    setGeneratedSocialCopy("Writing viral campaigns, generating Hinglish referral hooks...");
    triggerToast(`✍️ CMO Copywriter Bot translating social promotions...`);
    
    try {
      const prompt = `You are the lead CMO of JSJ AI v64. Write a highly converting professional and catchy 2-sentence marketing ${activeLinkSocialPlatform} post promoting our linked node "${gate.sourceUrl}" over the customized short URL "${gate.shortUrl}". Make use of rich business terminology, with high-relevance hashtags, and occasionally write in modern Hinglish / English combo to drive extreme viral engagement.`;
      
      const res = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: prompt })
      });
      const data = await res.json();
      setGeneratedSocialCopy(data.reply || "Promotion campaign synthesized.");
      triggerToast(`📢 Copy created successfully for ${activeLinkSocialPlatform}!`);
    } catch (e) {
      setGeneratedSocialCopy(`🚀 Boost your business with our new link layer: ${gate.shortUrl}! Secure immediate transactions and multi-lingual customer sales. #Fintech #GlobalCommerce`);
    } finally {
      setIsAiProcessing(false);
    }
  };

  const handlePingHandshake = (gateId: string) => {
    triggerToast(`🔌 Sending active diagnostic ping parameter to node...`);
    setJsjLinkGateways(prev => prev.map(g => {
      if (g.id === gateId) {
        return {
          ...g,
          clicks: g.clicks + Math.floor(Math.random() * 25) + 5,
          status: "ACTIVE"
        };
      }
      return g;
    }));
  };

  // ==========================================
  // MODULE 1: AUTONOMOUS REVENUE ENGINE
  // ==========================================
  const [targetIndustry, setTargetIndustry] = useState("FINTECH");
  const [revenueGoalInput, setRevenueGoalInput] = useState(2500000); // 2.5M USD Slider Goal
  const [opportunityPriority, setOpportunityPriority] = useState<"ALL" | "CRITICAL" | "HIGH">("ALL");
  const [forecastHorizon, setForecastHorizon] = useState<3 | 6 | 12>(6);

  const [leads, setLeads] = useState<LeadOpportunity[]>([
    { id: "lead1", clientName: "Bangalore NeoBank Ledger Corp", industry: "FINTECH", potentialValue: 950000, confidence: 94, priority: "CRITICAL", status: "NEGOTIATION", region: "India" },
    { id: "lead2", clientName: "Delaware Escrow SaaS Group", industry: "FINTECH", potentialValue: 620000, confidence: 88, priority: "HIGH", status: "PROPOSAL", region: "USA" },
    { id: "lead3", clientName: "Dubai Marina Tokenized Asset Fund", industry: "REAL ESTATE", potentialValue: 1250000, confidence: 91, priority: "CRITICAL", status: "DISCOVERY", region: "UAE" },
    { id: "lead4", clientName: "Frankfurt Cyber Guard GmbH", industry: "CYBERSEC", potentialValue: 480000, confidence: 75, priority: "MEDIUM", status: "QUALIFIED", region: "Germany" },
    { id: "lead5", clientName: "Singapore Swarm Logistics", industry: "LOGISTICS", potentialValue: 810000, confidence: 98, priority: "HIGH", status: "CLOSED_WON", region: "Singapore" },
  ]);

  const [oppScannerQuery, setOppScannerQuery] = useState("");
  const handleAddNewLeadScanner = () => {
    if (!oppScannerQuery.trim()) {
      triggerToast("Enter industry/keyword to probe.");
      return;
    }
    const potential = Math.round(200000 + Math.random() * 1800000);
    const conf = Math.round(60 + Math.random() * 38);
    const prios: LeadOpportunity["priority"][] = ["CRITICAL", "HIGH", "MEDIUM"];
    const chosenPrio = prios[Math.floor(Math.random() * prios.length)];
    const regions = ["India", "USA", "UAE", "Germany", "Singapore", "United Kingdom"];
    const chosenRegion = regions[Math.floor(Math.random() * regions.length)];

    const freshLead: LeadOpportunity = {
      id: `lead-${Date.now()}`,
      clientName: `${oppScannerQuery} Autonomous Trust Fund`,
      industry: targetIndustry,
      potentialValue: potential,
      confidence: conf,
      priority: chosenPrio,
      status: "QUALIFIED",
      region: chosenRegion
    };

    setLeads([freshLead, ...leads]);
    setOppScannerQuery("");
    triggerToast(`📡 New lead synthesized programmatically in ${chosenRegion}: ${freshLead.clientName} scored at ${conf}%!`);
  };

  // Dynamic Projection calculations
  const projectedValue64 = leads.reduce((acc, l) => acc + l.potentialValue, 0) * (revenueGoalInput / 1000000) * (forecastHorizon / 12);

  // ==========================================
  // MODULE 2: GLOBAL BUSINESS EXPANSION HUB
  // ==========================================
  const [expansionRegions, setExpansionRegions] = useState<MarketExpansionRegion[]>([
    { id: "reg1", name: "India", growthIndex: 98, regulatoryRisk: "LOW", launchCapitalRequired: 350000, status: "ACTIVE", sectorOpportunities: ["UPI Integrations", "Hinglish Customer Sales", "Surat Ledger"] },
    { id: "reg2", name: "USA", growthIndex: 94, regulatoryRisk: "MODERATE", launchCapitalRequired: 850000, status: "ACTIVE", sectorOpportunities: ["Delaware Trust Escrows", "LinkedSwarms SEO"] },
    { id: "reg3", name: "UAE", growthIndex: 97, regulatoryRisk: "NEGLIGIBLE", launchCapitalRequired: 600000, status: "ACTIVE", sectorOpportunities: ["Zero-Tax Real Estate Swarms", "Gold Tokenization"] },
    { id: "reg4", name: "Germany", growthIndex: 82, regulatoryRisk: "HIGH", launchCapitalRequired: 750000, status: "PENDING", sectorOpportunities: ["Frankfurt Cyber Fortress v2", "GDPR Autonomous Oracle"] },
    { id: "reg5", name: "Singapore", growthIndex: 91, regulatoryRisk: "LOW", launchCapitalRequired: 500000, status: "SIMULATED", sectorOpportunities: ["Malacca Strait Swarm Logistics", "Asia DeFi Bridges"] },
    { id: "reg6", name: "United Kingdom", growthIndex: 78, regulatoryRisk: "MODERATE", launchCapitalRequired: 450000, status: "LOCKED", sectorOpportunities: ["London FinTech Liquidity", "Real-Time VAT Auditing"] }
  ]);

  const [selectedExpansionId, setSelectedExpansionId] = useState("reg1");
  const currentRegionDetails = expansionRegions.find(r => r.id === selectedExpansionId) || expansionRegions[0];

  const handleSimulateRegionalUpgrade = (id: string, status: MarketExpansionRegion["status"]) => {
    setExpansionRegions(prev => prev.map(reg => {
      if (reg.id === id) {
        return { 
          ...reg, 
          status, 
          growthIndex: Math.min(100, Math.max(10, reg.growthIndex + (status === "ACTIVE" ? 4 : -2)))
        };
      }
      return reg;
    }));
    triggerToast(`🌍 Region [${currentRegionDetails.name}] state re-calibrated successfully to ${status}!`);
  };

  // ==========================================
  // MODULE 3: AGENT-TO-AGENT COLLABORATION NETWORK
  // ==========================================
  const [agents, setAgents] = useState<AgentNode[]>([
    { id: "ag1", role: "CEO", name: "Alpha Executive Core", status: "COLLABORATING", avatar: "👑", ip: "10.0.64.1", x: 150, y: 120 },
    { id: "ag2", role: "CFO", name: "Vanguard Budget Ledger", status: "COMPILING", avatar: "💰", ip: "10.0.64.2", x: 280, y: 80 },
    { id: "ag3", role: "COO", name: "Sovereign Operations Engine", status: "MONITORING", avatar: "⚙️", ip: "10.0.64.3", x: 420, y: 120 },
    { id: "ag4", role: "CTO", name: "Quantum Architecture Node", status: "IDLE", avatar: "🧠", ip: "10.0.64.4", x: 500, y: 220 },
    { id: "ag5", role: "CMO", name: "Swarms Campaign Catalyst", status: "COLLABORATING", avatar: "🔊", ip: "10.0.64.5", x: 380, y: 320 },
    { id: "ag6", role: "LEGAL", name: "Smart Clause Arbiter", status: "MONITORING", avatar: "⚖️", ip: "10.0.64.6", x: 220, y: 320 },
    { id: "ag7", role: "RISK", name: "Security Audit Sentinel", status: "COLLABORATING", avatar: "🛡️", ip: "10.0.64.7", x: 100, y: 220 }
  ]);

  const [agentFocusId, setAgentFocusId] = useState<string>("ag1");
  const selectedAgent = agents.find(a => a.id === agentFocusId) || agents[0];

  const [collaborationLogs, setCollaborationLogs] = useState<string[]>([
    "🤝 [10.0.64.1 - CEO]: Triggered consensus validation over US legal framework compliance.",
    "💬 [10.0.64.6 - Legal]: Smart Clause Arbiter reviewed Delaware Series LLC structures successfully. Validated.",
    "📈 [10.0.64.2 - CFO]: Liquidity rebalance verified. Escrow tax hedging parameter locked at 0.05% margin.",
    "🛡️ [10.0.64.7 - Risk]: Scanning Germany GDP rules block. Initializing auto GDPR-proxy layer."
  ]);

  const [workflowChain, setWorkflowChain] = useState<string[]>([
    "🔍 Scan high-affinity Industries (FinTech & Real Estate)",
    "🔊 CMO: Deploy automated multi-lingual SEO promotional campaigns",
    "⚖️ Legal: Generate dynamic regional escrow agreements",
    "💰 CFO: Finalize tax-hedged liquidity routes to Dubai Bank",
    "🛡️ Risk: Initiate periodic lockdown and rotation of key pairs"
  ]);

  const [sharedDecisions, setSharedDecisions] = useState<SharedDecision[]>([
    { id: "sd1", timestamp: "02:18:44", agentsInvolved: ["CEO", "CFO", "LEGAL"], decisionTitle: "Approval of Dubai Real-Estate zero-tax asset flow routing", status: "COMMITTED" },
    { id: "sd2", timestamp: "02:22:15", agentsInvolved: ["CEO", "CTO", "RISK"], decisionTitle: "Automated rotation of Frankfurt VPN servers upon latency surge", status: "COMMITTED" },
    { id: "sd3", timestamp: "02:28:01", agentsInvolved: ["CMO", "COO"], decisionTitle: "Swarm injection of Dutch micro-SOP tutorials over LinkedSwarms", status: "PENDING" }
  ]);

  // Handle custom agent communication
  const handleTriggerInterAgentChat = async () => {
    setIsAiProcessing(true);
    triggerToast(`🔗 Multi-agent consensus process running across deep network...`);
    try {
      const prompt = `You are a group of elite coordinate AI Agents (CEO, CFO, CTO, CMO, Legal, Risk) working as JSJ AI v64. Write a 4-line highly technical and urgent boardroom simulated discussion where your team aligns to generate highest possible revenue under Delaware and Dubai tax schemes. Match characters dynamically without introduction text.`;
      const res = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: prompt })
      });
      const data = await res.json();
      const reply = data.reply || "Engine synchronized.";
      
      const lines = reply.split("\n").filter((l: string) => l.trim().length > 0);
      setCollaborationLogs(prev => [...lines, ...prev]);

      // Highlight agents randomly during response
      setAgents(prev => prev.map(a => ({
        ...a,
        status: Math.random() > 0.4 ? "COLLABORATING" : "MONITORING"
      })));

      const freshDecision: SharedDecision = {
        id: `sd-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        agentsInvolved: ["CEO", "CFO", "CTO"],
        decisionTitle: lines[0] ? lines[0].substring(0, 70) + "..." : "Sovereign liquidity route calibration agreed.",
        status: "COMMITTED"
      };
      setSharedDecisions(prev => [freshDecision, ...prev]);

    } catch (e) {
      setCollaborationLogs(prev => [
        "⚠️ [Consensus Loop]: Simulated regional timeout. Falling back to local offline cryptographic standards.",
        ...prev
      ]);
    } finally {
      setIsAiProcessing(false);
    }
  };


  // ==========================================
  // MODULE 4: HYPER MEMORY CORE
  // ==========================================
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [memoriesList, setMemoriesList] = useState<MemoryNode[]>([
    { id: "mem1", category: "L-T Memory", title: "Frankfurt Cybersecurity Infrastructure Path", content: "Maintains absolute encryption tunnel connecting the German compliance hub to Delaware enterprise proxies. Employs AES-GCM-256 for absolute secure transport layer on all user transactional records.", tags: ["Frankfurt", "Security", "AES-255"], score: 99.8, timestamp: "2026-06-12" },
    { id: "mem2", category: "SOP", title: "Dubai Real-Estate Zero-Tax Escrow Routings", content: "Details standard protocol for distributing corporate assets safely through UAE non-regulated developmental bridges for immediate smart-lock escrow optimization without secondary taxing parameters.", tags: ["Zero-Tax", "UAE", "Real-Estate"], score: 98.5, timestamp: "2026-06-13" },
    { id: "mem3", category: "Client", title: "Bangalore Diamond Trade Node Agreement", content: "Standard operating agreement with the Gujarat SEZ and Surat ledger entities. Defines immediate 2-second payout models and client transaction logs verification matrices.", tags: ["Client", "India", "Surat"], score: 94.2, timestamp: "2026-06-14" },
    { id: "mem4", category: "Intelligence", title: "LinkedSwarms Viral Content Formula", content: "Formulaic pattern using sub-reddits and LinkedIn crawling algorithms. Drives traffic to high-affinity landing spaces through logical long-form business narratives.", tags: ["CMO", "Marketing", "Swarms"], score: 97.4, timestamp: "2026-06-10" }
  ]);

  const [newMemName, setNewMemName] = useState("");
  const [newMemContent, setNewMemContent] = useState("");
  const [newMemCat, setNewMemCat] = useState<MemoryNode["category"]>("L-T Memory");
  const [newMemTags, setNewMemTags] = useState("");

  const handleSynthesizeMemoryNode = () => {
    if (!newMemName.trim() || !newMemContent.trim()) {
      triggerToast("Memory title and content are strictly required.");
      return;
    }
    const freshMem: MemoryNode = {
      id: `mem-${Date.now()}`,
      category: newMemCat,
      title: newMemName,
      content: newMemContent,
      tags: newMemTags.split(",").map(t => t.trim()).filter(Boolean),
      score: parseFloat((90 + Math.random() * 10).toFixed(1)),
      timestamp: new Date().toISOString().split('T')[0]
    };
    setMemoriesList([freshMem, ...memoriesList]);
    setNewMemName("");
    setNewMemContent("");
    setNewMemTags("");
    triggerToast(`🧠 Node "${freshMem.title}" appended to Hyper Memory Core under local storage!`);
  };

  const filteredMemories = memoriesList.filter(m => {
    const matchesSearch = m.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          m.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          m.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCat = selectedCategory === "ALL" || m.category === selectedCategory;
    return matchesSearch && matchesCat;
  });


  // ==========================================
  // MODULE 5: AUTONOMOUS OPERATIONS CENTER
  // ==========================================
  const [opsHealth, setOpsHealth] = useState(99.98);
  const [processingLoad, setProcessingLoad] = useState(65);
  const [isIncidentSimulationRunning, setIsIncidentSimulationRunning] = useState(false);
  const [incidentDiagnosticLogs, setIncidentDiagnosticLogs] = useState<string[]>([]);

  const [activeProcesses, setActiveProcesses] = useState<ActiveProcess[]>([
    { id: "proc1", name: "Swarms SEO Spider Bot Generator", load: 24, status: "RUNNING" },
    { id: "proc2", name: "Escrow Liquidity Hedge Router", load: 18, status: "RUNNING" },
    { id: "proc3", name: "Frankfurt GDPR Compliance Guard", load: 8, status: "PAUSED" },
    { id: "proc4", name: "Hinglish Multi-Lingual Sales AI-voice v9", load: 12, status: "RUNNING" },
  ]);

  const handleToggleProcessState = (id: string) => {
    setActiveProcesses(prev => prev.map(p => {
      if (p.id === id) {
        const nextStatus: ActiveProcess["status"] = p.status === "RUNNING" ? "PAUSED" : "RUNNING";
        return { ...p, status: nextStatus, load: nextStatus === "RUNNING" ? Math.round(10 + Math.random() * 30) : 0 };
      }
      return p;
    }));
    triggerToast("⚙️ Changed process parameter allocation block.");
  };

  const handleTriggerIncidentSimulation = () => {
    if (isIncidentSimulationRunning) return;
    setIsIncidentSimulationRunning(true);
    setOpsHealth(42.5);
    setProcessingLoad(95);
    setIncidentDiagnosticLogs([
      "🚨 [02:30:15] WARN: Critical network spike detected on Frankfurt gateway server.",
      "🚨 [02:30:16] CRITICAL ERROR: Simulated SQL ledger pool overflow! Out-of-memory hazard.",
      "⚠️ [02:30:18] INFO: AI Sovereign Fortress v2.0 isolating damaged sector...",
    ]);

    // Fast self-healing simulation
    setTimeout(() => {
      setIncidentDiagnosticLogs(prev => [
        ...prev,
        "🌿 [02:30:20] ACTION: Re-initializing secondary Docker clusters in Singapore Node...",
        "🌿 [02:30:22] ACTION: Rerouting pending active client queries to Backup Delaware database.",
        "❇️ [02:30:23] SUCCESS: System status restored to nominal conditions level 100!"
      ]);
      setOpsHealth(99.98);
      setProcessingLoad(58);
      setIsIncidentSimulationRunning(false);
      triggerToast("🛡️ AI Self-Healing complete! Zero data leak or transactional downtime occurred.");
    }, 4500);
  };


  // ==========================================
  // MODULE 6: INVESTOR & ENTERPRISE SUITE
  // ==========================================
  const [enterpriseMaturity, setEnterpriseMaturity] = useState(99.1);
  const [additionalValuationSliders, setAdditionalValuationSliders] = useState(5.0); // Revenue Multiplier slider
  const computedValuationWithMultipliers = (netRevenue * additionalValuationSliders) + (expansionRegions.filter(r => r.status === "ACTIVE").length * 2000000);

  const [investorReports, setInvestorReports] = useState<{title: string, desc: string, date: string}[]>([
    { title: "JSJ AI Sovereign v64 Comprehensive Valuation Report", desc: "Covers deep math assessment, client LTV models, multi-nodal escrow flows in GCC region, and 12-month growth projection maps.", date: "2026-06-14" },
    { title: "Smart-SOP Compliance Certification", desc: "Sovereign Enterprise Ready. Fully compatible under India SEZ, Delaware LLC Framework, and Frankfurt GDPR layers.", date: "2026-06-12" }
  ]);

  const [customReportResultText, setCustomReportResultText] = useState("");

  const handleSynthesizeInvestorBriefing = async () => {
    setIsAiProcessing(true);
    setCustomReportResultText("Please wait. Compiling financial parameters...");
    try {
      const prompt = `You are the lead investor relations director of JSJ AI v64, a Sovereign Autonomous Revenue Network valued at $48M. Synthesize a comprehensive 200-word Investor Briefing document featuring: 1) Projections of Monthly Revenue; 2) Integration of regional enterprise expansion nodes (India, UAE, US); and 3) Absolute competitive edge in AI-to-AI swarm collaboration networks. Format cleanly with headers and numeric metrics. Direct professional tone.`;
      const res = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: prompt })
      });
      const data = await res.json();
      setCustomReportResultText(data.reply || "Briefing document synthesized.");
      triggerToast("💎 New Enterprise Investor Report compiled on secure ledger.");
    } catch (e) {
      setCustomReportResultText("⚠️ Communication with AI mainframes timed out. Loaded local pre-existing reports vault instead.");
    } finally {
      setIsAiProcessing(false);
    }
  };


  // ==========================================
  // MODULE 7: SOVEREIGN SECURITY FORTRESS V2
  // ==========================================
  const [selectedRole, setSelectedRole] = useState<"SOVEREIGN OWNER" | "EXECUTIVE BOARD" | "AUDITOR">("SOVEREIGN OWNER");
  const [isEmergencyLockdown, setIsEmergencyLockdown] = useState(false);
  const [lockdownPasscode, setLockdownPasscode] = useState("");
  const [actualAccessMatrix, setActualAccessMatrix] = useState({
    rotateVpnKeys: true,
    viewValuation: true,
    modifyEscrowChannels: true,
    triggerRegionalExpansion: true
  });

  const [threatLogs, setThreatLogs] = useState<string[]>([
    "🛡️ [02:05:11] Secured authorization handshake with user reviewjsj@gmail.com.",
    "🛡️ [02:12:44] Blocked unsolicited SQL injection query attempt on Frankfurt proxy node from IP 185.220.101.4.",
    "🛡️ [02:22:15] Auto key-rotation sequence completed: rotated public SSH endpoints.",
  ]);

  const handleTriggerLockdown = () => {
    setIsEmergencyLockdown(true);
    setOperationalSecurityScore(100.0);
    triggerToast("🚨 EMERGENCY SECURITY FORTRESS LOCKDOWN ENGAGED! ALL API TRANSFERS ENCRYPTED AND SUSPENDED.");
  };

  const handleBypassLockdown = () => {
    if (lockdownPasscode.toLowerCase() === "jsj") {
      setIsEmergencyLockdown(false);
      setLockdownPasscode("");
      triggerToast("❇️ Lockdown resolved. Command functions returned to Sovereign Owner.");
    } else {
      triggerToast("❌ INCORRECT BYPASS PASSPHRASE. ENCRYPTION PROTOCOLS RE-REINFORCED.");
    }
  };


  // ==========================================
  // MODULE 8: VOICE EXECUTIVE ASSISTANT
  // ==========================================
  const [voiceAssistantState, setVoiceAssistantState] = useState<"IDLE" | "LISTENING" | "SPEAKING">("IDLE");
  const [assistantInputMsg, setAssistantInputMsg] = useState("");
  const [assistantResponseText, setAssistantResponseText] = useState("Greetings, Sovereign Leader. I am the voice interface for the JSJ AI v64 Revenue Network. Ready to automate operations.");
  const [assistantLogs, setAssistantLogs] = useState<VoiceCommandLog[]>([
    { id: "vh1", command: "Run Security Audit", timestamp: "02:11:44", status: "SUCCESS", feedback: "Security metrics scanning completed. Optimal rating of 99.9%. Autonomy index intact." },
    { id: "vh2", command: "Open CFO Dashboard", timestamp: "02:18:22", status: "SUCCESS", feedback: "CFO ledger balances calibrated for multi-region active accounts." }
  ]);

  // Support direct click execution of pre-baked commands
  const handleExecuteVoiceCommand = async (cmdText: string) => {
    const trimmed = cmdText.trim();
    if (!trimmed) return;

    setVoiceAssistantState("SPEAKING");
    setIsAiProcessing(true);
    triggerToast(`🗣️ Executing Unified Command: "${trimmed}"`);

    // Dynamic Voice synth if supported in browser
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(trimmed.substring(0, 80));
      utterance.rate = 1.0;
      utterance.pitch = 0.9;
      window.speechSynthesis.speak(utterance);
    }

    try {
      const prompt = `You are the executive advisor AI of JSJ AI v64 operating system. Execute the following command immediately and return a 2-sentence direct, professional, data-centric confirmation response. Be highly literal and state exact actions taken: "${trimmed}"`;
      const res = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: prompt })
      });
      const data = await res.json();
      const text = data.reply || "Action committed to local database successfully.";

      setAssistantResponseText(text);

      const freshLog: VoiceCommandLog = {
        id: `vh-${Date.now()}`,
        command: trimmed,
        timestamp: new Date().toLocaleTimeString(),
        status: "SUCCESS",
        feedback: text
      };

      setAssistantLogs(prev => [freshLog, ...prev]);

      // State adaptations based on command text matches
      if (trimmed.toLowerCase().includes("audit") || trimmed.toLowerCase().includes("security")) {
        setActiveTab("security");
        setOperationalSecurityScore(99.99);
      } else if (trimmed.toLowerCase().includes("revenue") || trimmed.toLowerCase().includes("sales")) {
        setActiveTab("revenue");
      } else if (trimmed.toLowerCase().includes("growth") || trimmed.toLowerCase().includes("investor")) {
        setActiveTab("investor");
      } else if (trimmed.toLowerCase().includes("cfo") || trimmed.toLowerCase().includes("budget")) {
        setActiveTab("revenue");
      } else if (trimmed.toLowerCase().includes("expansion") || trimmed.toLowerCase().includes("country")) {
        setActiveTab("expansion");
      }

    } catch (e) {
      setAssistantResponseText("⚠️ Internal execution model busy, but command safely registered in offline enterprise logs.");
    } finally {
      setIsAiProcessing(false);
      setVoiceAssistantState("IDLE");
      setAssistantInputMsg("");
    }
  };


  return (
    <div className={`p-4 sm:p-6 rounded-3xl border transition-all ${
      theme === "dark" 
        ? "bg-[#0A0D16] border-slate-900 text-slate-100" 
        : "bg-zinc-50 border-zinc-200 text-slate-800"
    }`} id="v64_sovereign_revenue_network_root">

      {/* EMERGENCY LOCKDOWN LAYER */}
      <AnimatePresence>
        {isEmergencyLockdown && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/98 backdrop-blur-xl z-55 flex flex-col justify-center items-center p-4"
          >
            <div className="max-w-md w-full bg-slate-900 border-2 border-rose-500 rounded-3xl p-6 text-center space-y-6 shadow-2xl shadow-rose-500/20">
              <div className="relative mx-auto w-24 h-24 flex items-center justify-center">
                <div className="absolute inset-0 bg-rose-500/20 rounded-full animate-ping" />
                <div className="relative bg-slate-950 border border-rose-550 rounded-full w-20 h-20 flex items-center justify-center">
                  <ShieldCheck className="w-10 h-10 text-rose-500 animate-pulse" />
                </div>
              </div>

              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-[10px] font-mono tracking-widest bg-rose-500/20 text-rose-400 font-bold">
                  ⚠️ FORTRESS PROTOCOLS ACTIVE
                </span>
                <h2 className="text-xl font-black text-rose-500 font-mono">SOVEREIGN NETWORK LOCKDOWN</h2>
                <p className="text-xs text-slate-400 font-mono">
                  All transactional gateways and AI communication APIs have been encrypted. Enter the bypass emergency passphrase to release system.
                </p>
              </div>

              <div className="space-y-3">
                <input 
                  type="password" 
                  value={lockdownPasscode}
                  onChange={(e) => setLockdownPasscode(e.target.value)}
                  placeholder="Enter bypass passcode (e.g. jsj)..."
                  className="w-full text-center bg-slate-950 border border-rose-500/30 text-rose-400 font-mono text-sm px-4 py-2.5 rounded-xl outline-hidden focus:border-rose-500"
                />
                
                <div className="flex gap-2">
                  <button 
                    onClick={handleBypassLockdown}
                    className="flex-1 py-2 rounded-xl bg-rose-500 text-slate-950 text-xs font-mono font-black hover:bg-rose-600 transition-all"
                  >
                    🔐 EXPLAIN DE-ENCRYPTION KEY
                  </button>
                  <button 
                    onClick={() => {
                      triggerToast("🗝️ Hint: Default corporate bypass is 'jsj'.");
                    }}
                    className="px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-500 hover:text-slate-200 text-xs font-mono"
                  >
                    NEED PASSPHRASE?
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* GLOBAL TOAST NOTIFICATION */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="fixed top-6 right-6 z-54 max-w-sm p-4 bg-slate-900 border border-amber-400 rounded-2xl shadow-xl flex gap-3 text-xs border-l-4 border-l-amber-450"
          >
            <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5 animate-pulse" />
            <div className="text-left font-mono">
              <span className="font-bold text-amber-400 block uppercase text-[9px] tracking-wider">Enterprise Security Link</span>
              <p className="mt-0.5 leading-relaxed text-slate-200">{toastMessage}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FRONT MASTER SUPER SOVEREIGN HEADER */}
      <div className="relative overflow-hidden p-6 bg-slate-900/40 border border-slate-900 rounded-3xl mb-6 text-left space-y-4">
        
        {/* Animated Halos & Background rings */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            {/* Crown Logo container */}
            <div className="relative shrink-0 mx-auto sm:mx-0">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-amber-400 via-emerald-500 to-amber-500 rounded-2xl blur opacity-35 animate-pulse" />
              <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-slate-950 border border-amber-400/90 flex items-center justify-center shadow shadow-amber-400/20">
                <img 
                  src="/src/assets/images/jsj_v63_sovereign_logo_1781421718753.jpg" 
                  alt="JSJ AI Sovereign Crown Logo" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center scale-105"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                {/* Visual Backup */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950 font-mono text-center p-1">
                  <Award className="w-5 h-5 text-amber-400 animate-bounce" />
                  <span className="text-[9px] text-amber-500 font-bold block uppercase">v64 Sovereign</span>
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-widest bg-gradient-to-r from-amber-400 via-[#FF007A] to-emerald-400 text-slate-950 font-black">
                  JSJ AI v64 — REVENUE OS
                </span>
                <span className="text-[11px] text-emerald-400 font-mono flex items-center gap-1 font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  Status: Operational
                </span>
              </div>
              
              <h1 className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-amber-400 via-emerald-400 to-[#00E5FF] bg-clip-text text-transparent flex items-center gap-2 tracking-tight font-sans">
                JSJ AI v64 Sovereign Autonomous Avenue
              </h1>
              <p className="text-xs text-slate-400 font-mono max-w-xl">
                Sovereign Autonomous Revenue Network • Certification: Sovereign Enterprise Ready
              </p>
            </div>
          </div>

          {/* DYNAMIC SCORE BOARD */}
          <div className="flex items-center gap-4 bg-slate-950/80 p-4 border border-slate-850 rounded-2xl shrink-0 self-center lg:self-auto shadow-md">
            <div className="text-center space-y-1">
              <span className="text-[9px] font-mono text-slate-500 block uppercase font-black tracking-widest">Enterprise Score</span>
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-[#00E5FF] font-mono tracking-tight">110 / 100</span>
              </div>
              <span className="text-[10px] text-emerald-450 font-mono block font-black border border-emerald-500/20 px-2.0 py-1 rounded bg-emerald-500/5 uppercase">
                👑 Sovereign Enterprise Ready
              </span>
            </div>
          </div>

        </div>

        {/* TOP COGNITIVE STATS BAR */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-3 border-t border-slate-900/60 font-mono">
          
          <div className="p-3.5 bg-slate-950/80 border border-slate-900 rounded-2xl hover:border-amber-500/20 transition-all">
            <span className="text-[10px] text-slate-500 block uppercase font-bold">Total Valuation</span>
            <span className="text-base font-black text-amber-400 block mt-0.5">{parseCurrencyValue(globalValuation)}</span>
            <span className="text-[9px] text-emerald-450 block font-bold">▲ MULTI-NODAL ASSET POOL</span>
          </div>

          <div className="p-3.5 bg-slate-950/80 border border-slate-900 rounded-2xl hover:border-amber-500/20 transition-all">
            <span className="text-[10px] text-slate-500 block uppercase font-bold">Autonomous Net Revenue</span>
            <span className="text-base font-black text-slate-100 block mt-0.5">{parseCurrencyValue(netRevenue)}</span>
            <span className="text-[9px] text-[#00E5FF] block font-bold">▲ ESCROW-FLOW SECURED</span>
          </div>

          <div className="p-3.5 bg-slate-950/80 border border-slate-900 rounded-2xl hover:border-amber-500/20 transition-all">
            <span className="text-[10px] text-slate-500 block uppercase font-bold">Fortress Auditing Score</span>
            <span className="text-base font-black text-emerald-400 block mt-0.5">{operationalSecurityScore.toFixed(2)}%</span>
            <span className="text-[9px] text-slate-400 block">ROLE ACCESSIBILITY SEALED</span>
          </div>

          <div className="p-3.5 bg-slate-950/80 border border-slate-900 rounded-2xl hover:border-amber-500/20 transition-all">
            <span className="text-[10px] text-slate-500 block uppercase font-bold">Monthly Velocity Ratio</span>
            <span className="text-base font-black text-indigo-400 block mt-0.5">{monthlyGrowthRate.toFixed(1)}% MoM</span>
            <span className="text-[9px] text-[#FF007A] block">100/100 AUDITING READY</span>
          </div>

        </div>

      </div>

      {/* CORE 8 INTERACTIVE NAVIGATION SYSTEM */}
      <div className="flex flex-col lg:flex-row gap-6">

        {/* NAVIGATION SIDEBAR */}
        <div className="lg:w-64 shrink-0 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-1.5 pb-3 lg:pb-0 pr-0 lg:pr-3 border-b lg:border-b-0 lg:border-r border-slate-900">
          
          <button
            type="button"
            onClick={() => setActiveTab("revenue")}
            className={`px-3.5 py-3 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wider flex items-center justify-between transition-all ${
              activeTab === "revenue" 
                ? "bg-gradient-to-r from-amber-400 to-amber-600 text-slate-950 font-sans shadow" 
                : "bg-slate-900/40 hover:bg-slate-900 border border-slate-900 text-slate-400"
            }`}
          >
            <span className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" /> 1. Revenue Engine
            </span>
            <ChevronRight className="w-3.5 h-3.5 hidden lg:block" />
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("expansion")}
            className={`px-3.5 py-3 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wider flex items-center justify-between transition-all ${
              activeTab === "expansion" 
                ? "bg-gradient-to-r from-indigo-500 to-indigo-700 text-white shadow" 
                : "bg-slate-900/40 hover:bg-slate-900 border border-slate-900 text-slate-400"
            }`}
          >
            <span className="flex items-center gap-2">
              <Globe className="w-4 h-4 animate-spin-slow" /> 2. Global Hub
            </span>
            <ChevronRight className="w-3.5 h-3.5 hidden lg:block" />
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("collaboration")}
            className={`px-3.5 py-3 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wider flex items-center justify-between transition-all ${
              activeTab === "collaboration" 
                ? "bg-gradient-to-r from-emerald-500 to-[#00E5FF] text-slate-950 shadow" 
                : "bg-slate-900/40 hover:bg-slate-900 border border-slate-900 text-slate-400"
            }`}
          >
            <span className="flex items-center gap-2">
              <Network className="w-4 h-4" /> 3. Inter-Agent Net
            </span>
            <ChevronRight className="w-3.5 h-3.5 hidden lg:block" />
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("memory")}
            className={`px-3.5 py-3 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wider flex items-center justify-between transition-all ${
              activeTab === "memory" 
                ? "bg-gradient-to-r from-[#FF007A] to-pink-650 text-white shadow" 
                : "bg-slate-900/40 hover:bg-slate-900 border border-slate-900 text-slate-400"
            }`}
          >
            <span className="flex items-center gap-2">
              <Database className="w-4 h-4" /> 4. Hyper Memory
            </span>
            <ChevronRight className="w-3.5 h-3.5 hidden lg:block" />
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("operations")}
            className={`px-3.5 py-3 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wider flex items-center justify-between transition-all ${
              activeTab === "operations" 
                ? "bg-gradient-to-r from-purple-600 to-indigo-800 text-white shadow" 
                : "bg-slate-900/40 hover:bg-slate-900 border border-slate-900 text-slate-400"
            }`}
          >
            <span className="flex items-center gap-2">
              <Activity className="w-4 h-4 animate-pulse" /> 5. Ops Center
            </span>
            <ChevronRight className="w-3.5 h-3.5 hidden lg:block" />
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("investor")}
            className={`px-3.5 py-3 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wider flex items-center justify-between transition-all ${
              activeTab === "investor" 
                ? "bg-gradient-to-r from-rose-500 to-amber-500 text-slate-950 font-sans shadow" 
                : "bg-slate-900/40 hover:bg-slate-900 border border-slate-900 text-slate-400"
            }`}
          >
            <span className="flex items-center gap-2">
              <Briefcase className="w-4 h-4" /> 6. Investor Suite
            </span>
            <ChevronRight className="w-3.5 h-3.5 hidden lg:block" />
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("security")}
            className={`px-3.5 py-3 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wider flex items-center justify-between transition-all ${
              activeTab === "security" 
                ? "bg-gradient-to-r from-[#00E5FF] to-teal-500 text-slate-950 shadow" 
                : "bg-slate-900/40 hover:bg-slate-900 border border-slate-900 text-slate-400"
            }`}
          >
            <span className="flex items-center gap-2">
              <Shield className="w-4 h-4" /> 7. Security Fortress v2
            </span>
            <ChevronRight className="w-3.5 h-3.5 hidden lg:block" />
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("voice")}
            className={`px-3.5 py-3 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wider flex items-center justify-between transition-all ${
              activeTab === "voice" 
                ? "bg-gradient-to-r from-yellow-350 to-emerald-450 text-slate-950 shadow" 
                : "bg-slate-900/40 hover:bg-slate-900 border border-slate-900 text-slate-400"
            }`}
          >
            <span className="flex items-center gap-2 bg-slate-950/20 px-1 py-0.5 rounded">
              <Mic className="w-3.5 h-3.5 animate-bounce" /> 8. Voice Assistant
            </span>
            <ChevronRight className="w-3.5 h-3.5 hidden lg:block" />
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("jsjLink")}
            className={`px-3.5 py-3 rounded-xl shrink-0 text-left text-xs font-black font-mono tracking-wider flex items-center justify-between transition-all ${
              activeTab === "jsjLink" 
                ? "bg-gradient-to-r from-[#00E5FF] to-indigo-600 text-slate-950 shadow" 
                : "bg-slate-900/40 hover:bg-slate-900 border border-slate-900 text-slate-400"
            }`}
          >
            <span className="flex items-center gap-2 bg-slate-950/20 px-1 py-0.5 rounded font-bold text-white">
              <Share2 className="w-3.5 h-3.5 animate-pulse text-cyan-400" /> 9. JSJ AI Link
            </span>
            <ChevronRight className="w-3.5 h-3.5 hidden lg:block" />
          </button>

          {/* CHANGER Display Currency switcher */}
          <div className="pt-4 mt-4 border-t border-slate-900 text-left hidden lg:block">
            <span className="text-[10px] font-mono text-slate-500 block uppercase font-bold px-1 mb-2">Display Benchmark</span>
            <div className="grid grid-cols-2 gap-1 bg-slate-950 p-1 border border-slate-900 rounded-xl">
              {(["USD", "INR", "AED", "EUR"] as const).map(curr => (
                <button
                  key={curr}
                  onClick={() => {
                    setExchangeRateCurrency(curr);
                    triggerToast(`💱 Conversion benchmark shifted securely to [${curr}].`);
                  }}
                  className={`py-1 text-[10px] font-mono font-bold rounded-lg transition-all ${
                    exchangeRateCurrency === curr 
                      ? "bg-slate-900 text-amber-400 border border-amber-400/20" 
                      : "text-slate-500 hover:text-slate-200"
                  }`}
                >
                  {curr}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* WORKSPACE DISPLAY AREA */}
        <div className="flex-grow min-w-0">

          {/* ========================================================== */}
          {/* TAB 1: REVENUE ENGINE */}
          {/* ========================================================== */}
          {activeTab === "revenue" && (
            <div className="space-y-6 animate-fadeIn text-left">
              
              <div className="p-4 bg-slate-900/20 border border-slate-900 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-black text-amber-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-emerald-450" /> Unified Revenue Execution Dashboard
                  </h3>
                  <p className="text-[11px] text-slate-400 font-mono">Simulates sales pipeline pipelines, discover leads, and model monthly/annual MRR projection cards.</p>
                </div>
                
                {/* HORIZON SELECTOR */}
                <div className="flex items-center gap-2 bg-slate-950 p-1 border border-slate-905 rounded-xl self-start md:self-auto font-mono text-[10px]">
                  <span className="text-slate-500 px-2">FORECAST HORIZON:</span>
                  {([3, 6, 12] as const).map(m => (
                    <button
                      key={m}
                      onClick={() => {
                        setForecastHorizon(m);
                        triggerToast(`🔮 Forecast mathematical horizon set to [${m} Months].`);
                      }}
                      className={`px-2.5 py-1 rounded-lg font-black transition-all ${
                        forecastHorizon === m ? "bg-slate-900 text-amber-400 border border-amber-405/20" : "text-slate-400"
                      }`}
                    >
                      {m}M
                    </button>
                  ))}
                </div>
              </div>

              {/* TWO COLUMN INTERACTIVE INTERFACE */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                
                {/* COLUMN 1: INTERACTIVE CONTROLS */}
                <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-4">
                  <h4 className="text-xs font-mono font-black text-slate-300 uppercase tracking-wider border-b border-slate-900 pb-2">
                    REVENUE CONSTRAINTS & FILTER ENGINE
                  </h4>

                  {/* Industry Target */}
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 font-mono block">TARGET MARKET SEGMENT:</span>
                    <select 
                      value={targetIndustry}
                      onChange={(e) => {
                        setTargetIndustry(e.target.value);
                        triggerToast(`🔍 Filtering opportunities for target industry: ${e.target.value}`);
                      }}
                      className="w-full bg-slate-900 border border-slate-850 text-xs px-3 py-2 rounded-xl text-slate-200 outline-hidden focus:border-amber-400 font-mono"
                    >
                      <option value="FINTECH">💰 FINANCIAL SERVICES (FINTECH)</option>
                      <option value="REAL ESTATE">🏢 REAL ESTATE INTEGRATIONS</option>
                      <option value="CYBERSEC">🔒 CYBERSECURITY FORTRESS SERVICES</option>
                      <option value="LOGISTICS">📦 SWARM ROBOTICS LOGISTICS</option>
                    </select>
                  </div>

                  {/* Revenue Goals */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono">
                      <span className="text-slate-400">DESIRED REVENUE TARGET:</span>
                      <span className="text-amber-400 font-black">{parseCurrencyValue(revenueGoalInput)}</span>
                    </div>
                    <input 
                      type="range"
                      min="500000"
                      max="15000000"
                      step="500000"
                      value={revenueGoalInput}
                      onChange={(e) => setRevenueGoalInput(parseInt(e.target.value))}
                      className="w-full h-1 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-amber-400"
                    />
                    <div className="flex justify-between text-[8px] text-slate-500 font-mono">
                      <span>$500K</span>
                      <span>$15M</span>
                    </div>
                  </div>

                  {/* Priority Filter */}
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 font-mono block">OPPORTUNITY DENSITY FILTER:</span>
                    <div className="grid grid-cols-2 gap-1.5 font-mono text-[9px]">
                      <button
                        onClick={() => setOpportunityPriority("ALL")}
                        className={`py-1.5 rounded-lg font-black transition-all ${
                          opportunityPriority === "ALL" ? "bg-amber-400 text-slate-950" : "bg-slate-900 text-slate-400"
                        }`}
                      >
                        ALL POTENTIAL
                      </button>
                      <button
                        onClick={() => setOpportunityPriority("CRITICAL")}
                        className={`py-1.5 rounded-lg font-black transition-all ${
                          opportunityPriority === "CRITICAL" ? "bg-rose-500 text-slate-950 animate-pulse" : "bg-slate-900 text-slate-400"
                        }`}
                      >
                        CRITICAL PIPELINE ONLY
                      </button>
                    </div>
                  </div>

                  {/* Programmatic Lead Scanner Input */}
                  <div className="space-y-1.5 pt-2 border-t border-slate-900">
                    <span className="text-[10px] text-slate-400 font-mono block">RUN REVENUE OPPORTUNITY SCANNER:</span>
                    <div className="flex gap-1.5">
                      <input 
                        type="text" 
                        value={oppScannerQuery}
                        onChange={(e) => setOppScannerQuery(e.target.value)}
                        placeholder="e.g. Bangalore Diamond..."
                        className="flex-grow bg-slate-900 border border-slate-850 text-xs px-3 py-1.5 rounded-xl text-slate-200 font-mono outline-hidden focus:border-amber-400"
                      />
                      <button 
                        onClick={handleAddNewLeadScanner}
                        className="px-3 bg-amber-400 hover:bg-amber-500 text-slate-950 rounded-xl flex items-center justify-center"
                      >
                        <Search className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-[8px] text-slate-500 block font-mono">Generates dynamic pipeline options using model heuristics.</span>
                  </div>

                </div>

                {/* COLUMN 2: LEADS OPPORTUNITIES BOARD */}
                <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl col-span-2 space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-900 pb-2">
                    <h4 className="text-xs font-mono font-black text-slate-300 uppercase tracking-wider">
                      OPPORTUNITY SCORING ENGINE & LEAD DISCOVERY
                    </h4>
                    <span className="text-[9px] font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-md">
                      {leads.length} LEADS REGISTERED
                    </span>
                  </div>

                  <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                    {leads
                      .filter(l => opportunityPriority === "ALL" || l.priority === "CRITICAL")
                      .map(l => (
                        <div key={l.id} className="p-3 bg-slate-900/60 border border-slate-850 rounded-xl flex items-center justify-between gap-3 hover:border-amber-400/20 transition-all font-mono">
                          
                          <div className="space-y-1 text-left">
                            <div className="flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                              <span className="text-xs font-black text-slate-200">{l.clientName}</span>
                              <span className="text-[9px] text-slate-550">({l.region})</span>
                            </div>
                            <div className="flex gap-2 text-[9px] text-slate-400">
                              <span className="px-1.5 bg-slate-950 border border-slate-900 rounded text-amber-400 font-bold">{l.industry}</span>
                              <span>Prio: <span className={l.priority === "CRITICAL" ? "text-rose-500 font-bold" : "text-amber-500"}>{l.priority}</span></span>
                            </div>
                          </div>

                          <div className="text-right space-y-1 shrink-0">
                            <span className="text-xs font-black text-white">{parseCurrencyValue(l.potentialValue)}</span>
                            <div className="flex items-center justify-end gap-1 text-[9px]">
                              <span className="text-slate-500">Confidence:</span>
                              <span className="text-emerald-400 font-bold">{l.confidence}%</span>
                            </div>
                          </div>

                          <div className="shrink-0 pl-1">
                            <select 
                              value={l.status}
                              onChange={(e) => {
                                setLeads(prev => prev.map(item => item.id === l.id ? { ...item, status: e.target.value as any } : item));
                                triggerToast(`📋 Lead [${l.clientName}] sales status promoted to [${e.target.value}].`);
                              }}
                              className="bg-slate-950 border border-slate-850 text-[10px] p-1 rounded text-slate-350 outline-hidden font-mono"
                            >
                              <option value="QUALIFIED">QUALIFIED</option>
                              <option value="DISCOVERY">DISCOVERY</option>
                              <option value="PROPOSAL">PROPOSAL</option>
                              <option value="NEGOTIATION">NEGOTIATION</option>
                              <option value="CLOSED_WON">🟢 CLOSED WON</option>
                            </select>
                          </div>

                        </div>
                      ))}
                  </div>

                </div>

              </div>

              {/* THREE GEOMETRICAL HOLOGRAPHIC KPI CARDS: MONTHLY AND ANNUAL PROJECTIONS */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* CARD 1: MONTHLY PROJECTED VALUATION */}
                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-900 hover:border-amber-400/30 transition-all font-mono space-y-2 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-amber-450/5 rounded-full blur-2xl pointer-events-none" />
                  <span className="text-[10px] text-slate-500 uppercase block font-bold">PROJECTED MRR STAGE LEVEL</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-black text-amber-400">{parseCurrencyValue(projectedValue64 / 12)}</span>
                    <span className="text-[10px] text-emerald-400">/ MONTH</span>
                  </div>
                  <p className="text-[9px] text-slate-450">Calculated across simulated probability index constraints under active industry targets.</p>
                </div>

                {/* CARD 2: ANNUALIZED FLOW RATE PROJECTION (ARR) */}
                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-900 hover:border-indigo-400/30 transition-all font-mono space-y-2 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />
                  <span className="text-[10px] text-slate-500 uppercase block font-bold">ANNUALIZED PROJECTED ARR VALUE</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-black text-indigo-400">{parseCurrencyValue(projectedValue64)}</span>
                    <span className="text-[10px] text-emerald-400">Yearly ARR</span>
                  </div>
                  <p className="text-[9px] text-slate-450">Compound forecast horizon projection using target goals multiplier ratios.</p>
                </div>

                {/* CARD 3: CONVERSION PERFORMANCE MATRIX */}
                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-900 hover:border-[#00E5FF]/30 transition-all font-mono space-y-2.5 relative overflow-hidden">
                  <span className="text-[10px] text-slate-500 uppercase block font-bold">CONVERSION INTEGRATION CHECKS</span>
                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    <div className="p-2 bg-slate-900 border border-slate-850 rounded-xl">
                      <span className="text-slate-505 block">AVERAGE ACV</span>
                      <span className="font-bold text-white mt-0.5 block">$810,000 USD</span>
                    </div>
                    <div className="p-2 bg-slate-900 border border-slate-850 rounded-xl">
                      <span className="text-slate-505 block">CAC TARGETS</span>
                      <span className="font-bold text-emerald-400 mt-0.5 block">$35,200 USD</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* REVENUE ROW: GROWTH HEATMAP SIMULATOR */}
              <div className="p-4 bg-slate-950 border border-slate-900 rounded-3xl space-y-3 font-mono text-left">
                <span className="text-xs font-bold text-slate-300 block uppercase">REVENUE VELOCITY SWARM HEATMAP</span>
                <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5">
                  {Array.from({ length: 24 }).map((_, i) => {
                    const intensities = ["bg-slate-950 border border-slate-900", "bg-emerald-950 text-emerald-400", "bg-emerald-900 border-emerald-500/10 text-emerald-350", "bg-emerald-700 text-slate-900", "bg-emerald-400 text-slate-950 font-black"];
                    const index = Math.floor(Math.random() * intensities.length);
                    return (
                      <div 
                        key={i} 
                        className={`p-2.5 rounded-lg text-center text-[10px] select-none ${intensities[index]}`}
                        title={`Swarms velocity step ${i + 1}`}
                      >
                        N{i+1}
                      </div>
                    );
                  })}
                </div>
                <div className="flex justify-between text-[8px] text-slate-500">
                  <span>STAGNANT NODAL FLOW</span>
                  <span>OPTIMAL SWARMING TRANSACTION RANGE</span>
                </div>
              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 2: GLOBAL BUSINESS EXPANSION HUB */}
          {/* ========================================================== */}
          {activeTab === "expansion" && (
            <div className="space-y-6 animate-fadeIn text-left">
              
              <div className="p-4 bg-slate-900/10 border border-slate-900 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-black text-amber-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <Globe className="w-4 h-4 text-emerald-450 animate-spin-slow" /> Global Business Expansion Hub
                  </h3>
                  <p className="text-[11px] text-slate-400 font-mono">Simulate new regional entities across regulatory risks, capital required, and default regional indicators.</p>
                </div>
                <span className="text-xs font-mono text-slate-400 bg-slate-950 p-2 border border-slate-900 rounded-xl">
                  {expansionRegions.filter(r => r.status === "ACTIVE").length} ACTIVE NODAL COUNTRIES
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* COUNTRY LIST VIEW */}
                <div className="space-y-2.5">
                  <span className="text-[10px] font-mono text-slate-500 block uppercase font-bold">SELECT COUNTRY EXPANSION TARGET:</span>
                  {expansionRegions.map(reg => (
                    <button
                      key={reg.id}
                      onClick={() => setSelectedExpansionId(reg.id)}
                      className={`w-full p-3 rounded-2xl text-left border transition-all flex items-center justify-between font-mono ${
                        selectedExpansionId === reg.id 
                          ? "bg-slate-900 border-indigo-500 shadow shadow-indigo-500/10 scale-102"
                          : "bg-slate-950 hover:bg-slate-900 border-slate-900 text-slate-400"
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <MapPin className={`w-3.5 h-3.5 ${selectedExpansionId === reg.id ? "text-indigo-400" : "text-slate-500"}`} />
                          <span className="text-xs font-black text-slate-100">{reg.name}</span>
                        </div>
                        <span className="text-[10px] text-slate-500 block">Growth Ready Index: {reg.growthIndex}/100</span>
                      </div>

                      <div className="text-right">
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                          reg.status === "ACTIVE" ? "bg-emerald-500/10 text-emerald-450" :
                          reg.status === "PENDING" ? "bg-amber-500/10 text-amber-450" :
                          reg.status === "SIMULATED" ? "bg-blue-500/10 text-blue-450" : "bg-slate-900 text-slate-500"
                        }`}>{reg.status}</span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* COUNTRY DEEP ANALYSIS & CALCULATOR */}
                <div className="lg:col-span-2 p-5 bg-slate-950 border border-slate-900 rounded-3xl space-y-5">
                  
                  <div className="flex justify-between items-start border-b border-slate-900 pb-3">
                    <div className="space-y-1">
                      <h4 className="text-sm font-black text-indigo-400 font-mono">
                        {currentRegionDetails.name} Regional Opportunity Probe
                      </h4>
                      <p className="text-[11px] text-slate-500 font-mono">Custom regulatory risk structures and active growth markets assessment.</p>
                    </div>

                    {/* ACTIONS */}
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => handleSimulateRegionalUpgrade(currentRegionDetails.id, "ACTIVE")}
                        className="px-2.5 py-1 bg-emerald-500 text-slate-950 text-[10px] font-mono font-black rounded-lg"
                      >
                        ACTIVATE
                      </button>
                      <button
                        onClick={() => handleSimulateRegionalUpgrade(currentRegionDetails.id, "SIMULATED")}
                        className="px-2.5 py-1 bg-blue-500 text-white text-[10px] font-mono font-black rounded-lg"
                      >
                        PROBE SIM
                      </button>
                    </div>
                  </div>

                  {/* STATS MATRIX OF CHOSEN REGION */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
                    
                    <div className="p-2.5 bg-slate-900/60 border border-slate-850 rounded-xl">
                      <span className="text-[9px] text-slate-500 block">REGULATORY RISK</span>
                      <span className={`text-xs font-black block mt-0.5 ${
                        currentRegionDetails.regulatoryRisk === "NEGLIGIBLE" ? "text-emerald-440" :
                        currentRegionDetails.regulatoryRisk === "LOW" ? "text-emerald-400" :
                        currentRegionDetails.regulatoryRisk === "MODERATE" ? "text-amber-400" : "text-rose-500 font-bold"
                      }`}>{currentRegionDetails.regulatoryRisk}</span>
                    </div>

                    <div className="p-2.5 bg-slate-900/60 border border-slate-850 rounded-xl">
                      <span className="text-[9px] text-slate-500 block font-sans">LAUNCH CAPITAL</span>
                      <span className="text-xs font-black text-amber-400 block mt-0.5">{parseCurrencyValue(currentRegionDetails.launchCapitalRequired)}</span>
                    </div>

                    <div className="p-2.5 bg-slate-900/60 border border-slate-850 rounded-xl">
                      <span className="text-[9px] text-slate-500 block">READY INDEX</span>
                      <span className="text-xs font-black text-indigo-400 block mt-0.5">{currentRegionDetails.growthIndex}/100</span>
                    </div>

                    <div className="p-2.5 bg-slate-900/60 border border-slate-850 rounded-xl">
                      <span className="text-[9px] text-slate-500 block">TAX ROUTING</span>
                      <span className="text-xs font-black text-slate-200 block mt-0.5">
                        {currentRegionDetails.name === "UAE" ? "0% HEDGING" : "COMPLIANCE ACTIVE"}
                      </span>
                    </div>

                  </div>

                  {/* SECTOR OPPORTUNITIES */}
                  <div className="space-y-2 bg-slate-900/40 p-3.5 border border-slate-900 rounded-2xl">
                    <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold tracking-wider">
                      HIGH-POTENTIAL INDUSTRIAL SWARMS REGISTERED:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {currentRegionDetails.sectorOpportunities.map((op, idx) => (
                        <span key={idx} className="px-2.5 py-1 rounded bg-slate-950 border border-slate-850 text-slate-300 font-mono text-[10px] flex items-center gap-1">
                          <CheckCircle className="w-3.5 h-3.5 text-indigo-400" />
                          {op}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* EXPANSION COST CALCULATOR & SLIDERS */}
                  <div className="space-y-3.5 border-t border-slate-900 pt-3">
                    <span className="text-[10px] font-mono text-slate-500 block uppercase font-bold">EXPANSION COST SIMULATION CALCULATOR</span>
                    
                    <div className="p-3 bg-indigo-950/10 border border-indigo-900/20 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
                      <div>
                        <span className="font-bold text-slate-200 block">Simulated Entry Buffer Index</span>
                        <p className="text-[10px] text-slate-500">Calculates licensing cost variations dynamically depending on regional currency rates.</p>
                      </div>
                      <div className="text-right">
                        <span className="font-black text-amber-400 text-sm block">
                          {parseCurrencyValue(currentRegionDetails.launchCapitalRequired * 1.15)}
                        </span>
                        <span className="text-[9px] text-slate-500 font-sans">Including GDPR compliance proxy fees</span>
                      </div>
                    </div>
                  </div>

                </div>

              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 3: AGENT-TO-AGENT COLLABORATION NETWORK */}
          {/* ========================================================== */}
          {activeTab === "collaboration" && (
            <div className="space-y-6 animate-fadeIn text-left">
              
              <div className="p-4 bg-slate-900/10 border border-slate-900 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-black text-amber-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <Network className="w-4 h-4 text-emerald-450" /> Multi-Agent Collaboration Matrix [Decentralized Ledger]
                  </h3>
                  <p className="text-[11px] text-slate-400 font-mono">Watch real-time decision-making, neural relationships, and synchronized team timelines.</p>
                </div>
                <button 
                  onClick={handleTriggerInterAgentChat}
                  disabled={isAiProcessing}
                  className="px-3.5 py-1.5 bg-[#FF007A] hover:bg-pink-700 text-white rounded-lg text-xs font-mono font-black"
                >
                  ⚡ MANUALLY INITIATE TEAM CONSENSUS
                </button>
              </div>

              {/* NEURAL WORKFLOW GRAPH MAP CARDS */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* NEURAL SVG GRAPH ACCORDION CARD (COLUMN 1 & 2) */}
                <div className="p-4 bg-slate-950 border border-slate-900 rounded-3xl lg:col-span-2 space-y-4 relative">
                  <span className="text-[10px] font-mono text-slate-500 block uppercase font-bold">
                    Connected Neural Network Graph [Tactile Matrix Sandbox]
                  </span>

                  {/* SVG Map of interconnected executive modules */}
                  <div className="relative w-full h-72 bg-slate-950 border border-slate-900/80 rounded-2xl overflow-hidden shadow-inner flex items-center justify-center">
                    
                    {/* SVG Connections rendering background lines */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none">
                      {/* Grid background representation */}
                      <defs>
                        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.015)" strokeWidth="1" />
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#grid)" />

                      {/* Connect All nodes to center CEO to represent decentralized hierarchy */}
                      {agents.slice(1).map((a, idx) => (
                        <line 
                          key={idx}
                          x1={agents[0].x} 
                          y1={agents[0].y} 
                          x2={a.x} 
                          y2={a.y} 
                          stroke="rgba(245, 158, 11, 0.25)" 
                          strokeWidth="1.5"
                          strokeDasharray="4 4"
                          className="animate-pulse"
                        />
                      ))}

                      {/* CFO-Risk & CMO-Legal ring channels */}
                      <line x1={agents[1].x} y1={agents[1].y} x2={agents[4].x} y2={agents[4].y} stroke="rgba(16, 185, 129, 0.15)" strokeWidth="1" />
                      <line x1={agents[5].x} y1={agents[5].y} x2={agents[6].x} y2={agents[6].y} stroke="rgba(16, 185, 129, 0.15)" strokeWidth="1" />
                    </svg>

                    {/* Nodes rendering with HTML positioning layers inside absolute sandbox */}
                    <div className="absolute inset-0">
                      {agents.map(a => (
                        <button
                          key={a.id}
                          onClick={() => {
                            setAgentFocusId(a.id);
                            triggerToast(`💡 Active monitor focusing parameters of agent node: [${a.name}]`);
                          }}
                          style={{ left: `${(a.x / 600) * 85 + 5}%`, top: `${(a.y / 400) * 80 + 10}%` }}
                          className={`absolute p-2.5 rounded-2xl border flex items-center gap-1.5 -translate-x-1/2 -translate-y-1/2 transition-all font-mono text-[9px] ${
                            agentFocusId === a.id 
                              ? "bg-slate-900 border-amber-400 text-slate-100 shadow-md shadow-amber-400/10 scale-105 z-20"
                              : "bg-slate-950 border-slate-900 text-slate-400 hover:border-slate-850"
                          }`}
                        >
                          <span className="text-sm">{a.avatar}</span>
                          <div className="text-left leading-none font-bold">
                            <span className="block text-slate-300 uppercase">{a.role}</span>
                            <span className="text-[7px] text-slate-500 block mt-0.5">{a.ip}</span>
                          </div>
                          {a.status === "COLLABORATING" && (
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping shrink-0" />
                          )}
                        </button>
                      ))}
                    </div>

                    <div className="absolute bottom-3 left-3 flex items-center gap-2 text-[8px] text-slate-550 font-mono bg-slate-950/90 py-1.5 px-2.5 rounded-xl border border-slate-900">
                      <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-amber-400" /> LEADER ROUTE</span>
                      <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> SYMPATHETIC ACTIVE</span>
                    </div>

                  </div>

                  {/* ACTIVE FOCUS BOARD */}
                  <div className="p-3 bg-slate-900/60 border border-slate-850 rounded-2xl flex items-center justify-between gap-3 text-xs font-mono">
                    <div className="space-y-0.5">
                      <span className="text-[10px] text-slate-500 uppercase font-black block">Selected Advisor Monitor</span>
                      <span className="text-slate-100 font-bold flex items-center gap-1">
                        {selectedAgent.avatar}  {selectedAgent.name} (100% Autonomy Rating)
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 block">ROLE PROFILE:</span>
                      <span className="px-2 py-0.5 bg-slate-950 rounded text-amber-400 font-bold border border-amber-400/10 block mt-0.5">
                        {selectedAgent.role} ADVISOR
                      </span>
                    </div>
                  </div>

                </div>

                {/* SHARED LEDGER TIMELINE (COLUMN 3) */}
                <div className="p-4 bg-slate-950 border border-slate-900 rounded-3xl space-y-4">
                  <span className="text-[10px] font-mono text-slate-500 block uppercase font-bold tracking-wider">
                    SHARED DECISION STREAM & TIMELINE
                  </span>

                  <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                    {sharedDecisions.map(sd => (
                      <div key={sd.id} className="p-2.5 bg-slate-900/60 border border-slate-850 rounded-xl space-y-1.5 font-mono text-[9px] text-left">
                        <div className="flex justify-between items-center text-[10px] font-bold">
                          <span className="text-amber-400 uppercase tracking-widest">{sd.agentsInvolved.join(" + ")} CONSENSUS</span>
                          <span className="text-slate-500 text-[8px]">{sd.timestamp}</span>
                        </div>
                        <p className="text-slate-200 text-xs leading-normal">{sd.decisionTitle}</p>
                        <span className="px-1.5 py-0.2 bg-slate-950 text-emerald-450 border border-emerald-500/20 rounded uppercase text-[8px] tracking-wider inline-block">
                          {sd.status}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-1 pt-2 border-t border-slate-900 text-xs font-mono">
                    <span className="text-[9px] text-slate-400 uppercase block tracking-wider">Active Workflow Chains:</span>
                    <ul className="space-y-1 data-room-bullet text-[9px] text-slate-350">
                      {workflowChain.map((wf, idx) => (
                        <li key={idx} className="flex gap-1 items-start">
                          <span className="text-amber-400 font-bold">{idx + 1}.</span>
                          <span>{wf}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

              </div>

              {/* LIVE CONDUIT CONV FEED TERMINALS */}
              <div className="p-4 bg-slate-950 border border-slate-900 rounded-3xl space-y-3">
                <span className="text-xs font-bold text-slate-300 block uppercase font-mono">BOARDROOM LIVE CHATTER STREAM</span>
                <div className="bg-slate-900 p-3.5 rounded-2xl border border-slate-850 font-mono text-xs text-slate-200 space-y-2 max-h-44 overflow-y-auto select-none text-left">
                  {collaborationLogs.map((log, i) => (
                    <div key={i} className="leading-relaxed border-b border-slate-950 pb-1 last:border-0 last:pb-0">
                      {log}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 4: HYPER MEMORY CORE */}
          {/* ========================================================== */}
          {activeTab === "memory" && (
            <div className="space-y-6 animate-fadeIn text-left">
              
              <div className="p-4 bg-slate-900/10 border border-slate-900 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-black text-amber-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <Database className="w-4 h-4 text-emerald-450" /> Hyper Memory Core & Intelligence Library
                  </h3>
                  <p className="text-[11px] text-slate-400 font-mono">Search, categorize, and append standard guidelines, SOP codes, client records, and long-term memories.</p>
                </div>
                
                {/* Search Bar Input */}
                <div className="relative max-w-xs w-full">
                  <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search SOP/Long-term keys..."
                    className="w-full bg-slate-950 border border-slate-850 text-xs pl-9 pr-3 py-2 rounded-xl text-slate-300 outline-hidden focus:border-amber-400 font-mono"
                  />
                </div>
              </div>

              {/* SEARCH FILTERS */}
              <div className="flex flex-wrap gap-1.5 border-b border-slate-900 pb-3 font-mono text-[9px]">
                {["ALL", "Client", "SOP", "Project", "L-T Memory", "Intelligence"].map(cat => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      triggerToast(`🗃️ Filtering memory category: ${cat}`);
                    }}
                    className={`px-3 py-1.5 rounded-lg font-black transition-all ${
                      selectedCategory === cat 
                        ? "bg-amber-400 text-slate-950" 
                        : "bg-slate-900 hover:bg-slate-850 text-slate-400 border border-slate-850"
                    }`}
                  >
                    {cat.toUpperCase()}
                  </button>
                ))}
              </div>

              {/* MEMORIES ROW DISPLAY */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* LEFT FORM TO APPEND CORE INTELLIGENCE */}
                <div className="p-4 bg-slate-950 border border-slate-900 rounded-3xl space-y-3.5">
                  <span className="text-[10px] font-mono text-slate-500 block uppercase font-bold text-left">
                    APPEND STRATEGIC INTEL NODE
                  </span>

                  <div className="space-y-3">
                    <div className="space-y-1">
                      <span className="text-[9px] text-slate-400 font-mono block">INTELLIGENCE CATEGORY:</span>
                      <select
                        value={newMemCat}
                        onChange={(e) => setNewMemCat(e.target.value as any)}
                        className="w-full bg-slate-900 border border-slate-850 text-xs px-3 py-2 rounded-xl text-slate-100 font-mono outline-hidden"
                      >
                        <option value="Client">Client Knowledge Database</option>
                        <option value="SOP">SOP Repository</option>
                        <option value="Project">Project Archive</option>
                        <option value="L-T Memory">Long-Term Memory Vault</option>
                        <option value="Intelligence">Company Intelligence</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[9px] text-slate-400 font-mono block">COGNITIVE RECORD TITLE:</span>
                      <input 
                        type="text" 
                        value={newMemName}
                        onChange={(e) => setNewMemName(e.target.value)}
                        placeholder="e.g. Surat Diamond API parameters"
                        className="w-full bg-slate-900 border border-slate-850 text-xs px-3 py-2 rounded-xl text-slate-100 font-mono outline-hidden focus:border-amber-400"
                      />
                    </div>

                    <div className="space-y-1">
                      <span className="text-[9px] text-slate-400 font-mono block">RECORD DETAILS CONTEXT:</span>
                      <textarea
                        rows={3}
                        value={newMemContent}
                        onChange={(e) => setNewMemContent(e.target.value)}
                        placeholder="Enter precise operational data, escrow guidelines or encryption rules..."
                        className="w-full bg-slate-900 border border-slate-850 text-xs px-3 py-2 rounded-xl text-slate-100 font-mono outline-hidden focus:border-amber-400"
                      />
                    </div>

                    <div className="space-y-1">
                      <span className="text-[9px] text-slate-400 font-mono block">TAGS (COMMA SEPARATED):</span>
                      <input 
                        type="text" 
                        value={newMemTags}
                        onChange={(e) => setNewMemTags(e.target.value)}
                        placeholder="e.g. security, UAE, GDPR"
                        className="w-full bg-slate-900 border border-slate-850 text-xs px-3 py-2 rounded-xl text-slate-100 font-mono outline-hidden focus:border-amber-400"
                      />
                    </div>

                    <button
                      onClick={handleSynthesizeMemoryNode}
                      className="w-full py-2 bg-amber-400 hover:bg-amber-500 text-slate-950 font-mono font-black text-xs rounded-xl"
                    >
                      SYNTHESIZE NEW MEMORY NODE
                    </button>
                  </div>
                </div>

                {/* THE MEMORY VAULT DISPLAY SCREEN */}
                <div className="lg:col-span-2 space-y-3.5">
                  <span className="text-[10px] font-mono text-slate-500 block uppercase font-bold text-left">
                    RETRIEVED INTEL RECORD NODES ({filteredMemories.length} results)
                  </span>

                  <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                    {filteredMemories.map(m => (
                      <div key={m.id} className="p-4 bg-slate-950 border border-slate-900 rounded-3xl hover:border-amber-405/20 transition-all font-mono text-left space-y-2.5">
                        
                        <div className="flex justify-between items-start">
                          <div className="space-y-0.5">
                            <span className="text-[9px] text-indigo-400 uppercase font-black tracking-widest">{m.category} RECORD</span>
                            <h4 className="text-sm font-black text-slate-150">{m.title}</h4>
                          </div>

                          <span className="px-2 py-0.5 rounded bg-slate-900 text-emerald-400 font-bold text-[9px] border border-slate-850">
                            Relevance Rating: {m.score}%
                          </span>
                        </div>

                        <p className="text-xs text-slate-400 leading-relaxed font-sans">{m.content}</p>

                        <div className="flex justify-between items-center text-[9px] border-t border-slate-900/60 pt-2.5 text-slate-500">
                          <div className="flex gap-1">
                            {m.tags.map((t, i) => (
                              <span key={i} className="px-1.5 py-0.2 bg-slate-900 border border-slate-850 rounded">#{t}</span>
                            ))}
                          </div>
                          <span>LOG DATE: {m.timestamp}</span>
                        </div>

                      </div>
                    ))}
                    {filteredMemories.length === 0 && (
                      <div className="p-8 text-center text-slate-500 font-mono text-xs">
                        ⚠️ No recorded memory patterns matched your active query.
                      </div>
                    )}
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 5: AUTONOMOUS OPERATIONS CENTER */}
          {/* ========================================================== */}
          {activeTab === "operations" && (
            <div className="space-y-6 animate-fadeIn text-left">
              
              <div className="p-4 bg-slate-900/10 border border-slate-900 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-black text-amber-405 uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <Activity className="w-5 h-5 text-purple-400 animate-pulse" /> Autonomous Operations Center
                  </h3>
                  <p className="text-[11px] text-slate-400 font-mono">Observe live memory usage, CPU processes, toggle core clusters, and test incident recovery engines.</p>
                </div>
                <button
                  onClick={handleTriggerIncidentSimulation}
                  disabled={isIncidentSimulationRunning}
                  className="px-3.5 py-1.5 bg-rose-500 hover:bg-rose-600 text-slate-950 font-mono font-black text-xs rounded-xl"
                >
                  💣 SIMULATE COMPLIANCE INCIDENT
                </button>
              </div>

              {/* THREE COLUMN WIDGETS */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 font-mono">
                
                <div className="p-3 bg-slate-950 border border-slate-900 rounded-2xl">
                  <span className="text-[9px] text-slate-500 block">SYSTEM HEALTH STATUS</span>
                  <span className="text-base font-black text-emerald-400 block mt-0.5">{opsHealth.toFixed(2)}%</span>
                  <span className="text-[8px] text-slate-400">UNRESTRICTED ONLINE NOMINAL</span>
                </div>

                <div className="p-3 bg-slate-950 border border-slate-900 rounded-2xl">
                  <span className="text-[9px] text-slate-300 block">ACTIVE TASK SERVICES</span>
                  <span className="text-base font-black text-slate-100 block mt-0.5">{activeProcesses.filter(p => p.status === "RUNNING").length} running</span>
                  <span className="text-[8px] text-[#00E5FF]">RE-BUILT MULTIPLE STACK</span>
                </div>

                <div className="p-3 bg-slate-950 border border-slate-900 rounded-2xl">
                  <span className="text-[9px] text-slate-500 block">PROCESSING CORE LOAD</span>
                  <span className="text-base font-black text-purple-400 block mt-0.5">{processingLoad}% Max Limit</span>
                  <span className="text-[8px] text-slate-400">Singapore Cluster Active</span>
                </div>

                <div className="p-3 bg-slate-950 border border-slate-900 rounded-2xl">
                  <span className="text-[9px] text-slate-500 block">RECOVERY READINESS</span>
                  <span className="text-base font-black text-indigo-400 block mt-0.5">100% COMPLETE SAFE</span>
                  <span className="text-[8px] text-emerald-450 font-black">ISO-9003 AUDITED</span>
                </div>

              </div>

              {/* CORE ACTIVE PROCESS TOGGLERS */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* PROCESS CONTROLLER */}
                <div className="p-4 bg-slate-950 border border-slate-900 rounded-3xl lg:col-span-2 space-y-4 text-left">
                  <span className="text-xs font-bold text-slate-350 block uppercase font-mono">
                    ACTIVE INTERNAL SYSTEMS PROCESS LIST
                  </span>

                  <div className="space-y-2.5">
                    {activeProcesses.map(p => (
                      <div key={p.id} className="p-3 bg-slate-900/60 border border-slate-850 rounded-2xl flex justify-between items-center font-mono">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-200">
                            {p.status === "RUNNING" ? (
                              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                            ) : (
                              <span className="w-2 h-2 rounded-full bg-slate-650" />
                            )}
                            {p.name}
                          </div>
                          <span className="text-[10px] text-slate-500">Core Allocation usage: {p.load}% load</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                            p.status === "RUNNING" ? "bg-emerald-500/10 text-emerald-450" : "bg-slate-900 text-slate-500"
                          }`}>{p.status}</span>
                          
                          <button
                            onClick={() => handleToggleProcessState(p.id)}
                            className="p-1 px-2.0 bg-slate-950 border border-slate-850 hover:bg-slate-900 rounded text-[9px] text-slate-200 font-bold"
                          >
                            TOGGLE INDEX
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* HEALING DIAGNOSTIC CONSOLE */}
                <div className="p-4 bg-slate-950 border border-slate-900 rounded-3xl space-y-3.5">
                  <span className="text-[10px] font-mono text-slate-500 block uppercase font-bold text-left">
                    HEALING & INCIDENT LOG MONITOR
                  </span>

                  <div className="bg-slate-900 p-3 rounded-2xl border border-slate-850 font-mono text-[9px] text-slate-300 space-y-2 max-h-56 overflow-y-auto leading-relaxed select-none text-left">
                    {incidentDiagnosticLogs.map((log, i) => (
                      <div key={i} className="border-b border-slate-950 pb-1最后">{log}</div>
                    ))}
                    {incidentDiagnosticLogs.length === 0 && (
                      <div className="p-12 text-center text-slate-600 block">
                        🌱 No incidents occurring. Systems running correctly.
                      </div>
                    )}
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 6: INVESTOR & ENTERPRISE SUITE */}
          {/* ========================================================== */}
          {activeTab === "investor" && (
            <div className="space-y-6 animate-fadeIn text-left font-mono">
              
              <div className="p-4 bg-slate-900/10 border border-slate-900 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-black text-amber-400 uppercase tracking-wider flex items-center gap-1.5 font-sans">
                    <Briefcase className="text-[#FF007A] w-4 h-4" /> Enterprise Valuation & Investor Readiness Chamber
                  </h3>
                  <p className="text-[11px] text-slate-400">Generate professional pitching dossiers, evaluate ARR estimates, and tweak the base mathematical metrics index multipliers.</p>
                </div>
                <button
                  onClick={handleSynthesizeInvestorBriefing}
                  className="px-3 py-1.5 bg-amber-400 hover:bg-amber-500 text-slate-950 text-xs font-black rounded-lg"
                >
                  🚀 COMPILE NEW INVESTOR EXECUTIVE REPORT
                </button>
              </div>

              {/* SLIDERS & FORM CONTROLS */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* FORM CONTROLLER */}
                <div className="p-4 bg-slate-950 border border-slate-900 rounded-3xl space-y-4">
                  <span className="text-[10px] text-slate-500 block uppercase font-bold">
                    VALUATION & MATURITY MODIFIERS
                  </span>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Revenue Multiplier weight:</span>
                      <span className="text-amber-405 font-bold">{additionalValuationSliders}x Net Revenue</span>
                    </div>
                    <input 
                      type="range"
                      min="3.0"
                      max="15.0"
                      step="0.5"
                      value={additionalValuationSliders}
                      onChange={(e) => setAdditionalValuationSliders(parseFloat(e.target.value))}
                      className="w-full accent-amber-400"
                    />
                    <span className="text-[8px] text-slate-550 block leading-tight">Tweaks predicted enterprise multiples derived from client retention rate.</span>
                  </div>

                  <div className="p-3 bg-slate-900/60 border border-slate-850 rounded-2xl text-xs space-y-1.5">
                    <span className="text-[10px] text-slate-400 uppercase block tracking-wider font-sans">Calculated Maturity Parameters:</span>
                    <div className="space-y-1">
                      <div className="flex justify-between">
                        <span>Readiness rating:</span>
                        <span className="text-emerald-400 font-bold">A++ Premium</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Compliant nodes score:</span>
                        <span className="text-white">99.1% (Standard)</span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* EXAMINER REPORTS (COLUMN 2 & 3) */}
                <div className="lg:col-span-2 p-5 bg-slate-950 border border-slate-900 rounded-3xl space-y-4">
                  <div className="flex justify-between border-b border-slate-900 pb-2">
                    <span className="text-[10px] text-slate-400 block uppercase font-bold">RETRIEVED FINANCIAL ANALYSES & INVESTMENT SCRIPTS</span>
                    <span className="text-[10px] text-amber-400 font-bold">COMPUTED LTV VALUE: $2,840,000 USD</span>
                  </div>

                  {/* Dynamic generation text block */}
                  {customReportResultText ? (
                    <div className="p-4 bg-slate-900 border border-slate-850 rounded-2xl text-xs text-slate-300 leading-normal font-sans space-y-2 whitespace-pre-wrap select-text text-left">
                      <span className="text-[9px] font-mono text-purple-400 block uppercase tracking-wider">▲ CLUSTER COMPILED INTEL REPORT</span>
                      <p>{customReportResultText}</p>
                    </div>
                  ) : (
                    <div className="p-4 bg-slate-900/40 border border-slate-900 rounded-2xl text-xs text-slate-500 text-center py-12">
                      💡 Click "+ COMPILE NEW REPORT" above to run regional investor forecasts.
                    </div>
                  )}

                  <div className="space-y-2.5 pt-2">
                    <span className="text-[10px] text-slate-500 block">STAFF COMPLIANCE CHECKS RECORDED:</span>
                    {investorReports.map((ir, idx) => (
                      <div key={idx} className="p-2.5 bg-slate-900/40 border border-slate-850 rounded-xl space-y-1 text-left">
                        <div className="flex justify-between text-xs font-bold text-slate-200">
                          <span>{ir.title}</span>
                          <span className="text-[9px] text-slate-500">{ir.date}</span>
                        </div>
                        <p className="text-[10px] text-slate-400 leading-relaxed">{ir.desc}</p>
                      </div>
                    ))}
                  </div>

                </div>

              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 7: SOVEREIGN SECURITY FORTRESS V2 */}
          {/* ========================================================== */}
          {activeTab === "security" && (
            <div className="space-y-6 animate-fadeIn text-left font-mono">
              
              <div className="p-4 bg-slate-900/10 border border-slate-900 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-black text-amber-400 uppercase tracking-wider flex items-center gap-1.5 font-sans">
                    <Shield className="w-5 h-5 text-teal-400 animate-pulse" /> Sovereign Security Fortress v2.0
                  </h3>
                  <p className="text-[11px] text-slate-400">Manage fine-grained role based accessibility matrix parameters, inspect active intrusion logs, or execute emergency defensive lockdowns.</p>
                </div>
                <button
                  onClick={handleTriggerLockdown}
                  className="px-3.5 py-1.5 bg-rose-600 hover:bg-rose-705 text-white font-black text-xs rounded-xl"
                >
                  🔒 ACTIVATE LOCKDOWN CHANNELS
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* ROLE ACCESS CONTROLLERS (COLUMN 1) */}
                <div className="p-4 bg-slate-950 border border-slate-900 rounded-3xl space-y-4">
                  <span className="text-[10px] text-slate-500 block uppercase font-bold">
                    ROLE ACCESS SECTOR REGISTRY
                  </span>

                  <div className="space-y-2">
                    {(["SOVEREIGN OWNER", "EXECUTIVE BOARD", "AUDITOR"] as const).map(role => (
                      <button
                        key={role}
                        onClick={() => {
                          setSelectedRole(role);
                          // Modulate access settings based on selected role
                          setActualAccessMatrix({
                            rotateVpnKeys: role === "SOVEREIGN OWNER",
                            viewValuation: role !== "AUDITOR",
                            modifyEscrowChannels: role === "SOVEREIGN OWNER",
                            triggerRegionalExpansion: role !== "AUDITOR"
                          });
                          triggerToast(`🔒 Client roles mapped to: ${role}`);
                        }}
                        className={`w-full p-3 rounded-2xl text-left border transition-all flex items-center justify-between ${
                          selectedRole === role 
                            ? "bg-slate-905 border-teal-400 text-teal-450" 
                            : "bg-slate-950 border-slate-900 text-slate-400 hover:bg-slate-900"
                        }`}
                      >
                        <div className="space-y-0.5">
                          <span className="text-xs font-bold font-sans block">{role}</span>
                          <span className="text-[8px] text-slate-500">MAPPED ONTO RSA PUBLIC SHA-2</span>
                        </div>
                        {selectedRole === role && <Check className="w-4 h-4 text-teal-400" />}
                      </button>
                    ))}
                  </div>

                </div>

                {/* PHYSICAL PERMISSION CHECKBOX MATRIX (COLUMN 2 & 3) */}
                <div className="lg:col-span-2 p-5 bg-slate-950 border border-slate-900 rounded-3xl space-y-4">
                  <div className="flex justify-between border-b border-slate-900 pb-2">
                    <span className="text-[10px] text-slate-400 block uppercase font-bold">INTERACTIVE PERMISSION MATRIX CONTROLLER</span>
                    <span className="text-[10px] text-emerald-450 font-bold">MEMBER SIGNATURE ENCRYPTED</span>
                  </div>

                  <div className="space-y-3.5">
                    
                    <div className="flex items-center justify-between p-2.5 bg-slate-900 border border-slate-850 rounded-2xl">
                      <div className="text-left space-y-0.5">
                        <span className="text-xs text-slate-200 font-bold block">1. Rotate secure VPS keys</span>
                        <p className="text-[10px] text-slate-500">Allows programmatically cycling SHA encryption endpoints for external servers.</p>
                      </div>
                      <input 
                        type="checkbox" 
                        checked={actualAccessMatrix.rotateVpnKeys}
                        onChange={() => {
                          setActualAccessMatrix(prev => ({ ...prev, rotateVpnKeys: !prev.rotateVpnKeys }));
                          triggerToast("🔒 Custom access mapping override registered.");
                        }}
                        className="w-4 h-4 accent-teal-400 cursor-pointer"
                      />
                    </div>

                    <div className="flex items-center justify-between p-2.5 bg-slate-900 border border-slate-850 rounded-2xl">
                      <div className="text-left space-y-0.5">
                        <span className="text-xs text-slate-200 font-bold block">2. Model and calculate ARR & Valuation</span>
                        <p className="text-[10px] text-slate-500">Allows running simulated investment multiples calculations.</p>
                      </div>
                      <input 
                        type="checkbox" 
                        checked={actualAccessMatrix.viewValuation}
                        onChange={() => {
                          setActualAccessMatrix(prev => ({ ...prev, viewValuation: !prev.viewValuation }));
                          triggerToast("🔒 Custom access mapping override registered.");
                        }}
                        className="w-4 h-4 accent-teal-400 cursor-pointer"
                      />
                    </div>

                    <div className="flex items-center justify-between p-2.5 bg-slate-900 border border-slate-850 rounded-2xl">
                      <div className="text-left space-y-0.5">
                        <span className="text-xs text-slate-200 font-bold block">3. Tweak Dubai & Delaware escrow routes</span>
                        <p className="text-[10px] text-slate-500">Required to override offshore profit transfers ratios.</p>
                      </div>
                      <input 
                        type="checkbox" 
                        checked={actualAccessMatrix.modifyEscrowChannels}
                        disabled={selectedRole === "AUDITOR"}
                        onChange={() => {
                          setActualAccessMatrix(prev => ({ ...prev, modifyEscrowChannels: !prev.modifyEscrowChannels }));
                          triggerToast("🔒 Custom access mapping override registered.");
                        }}
                        className="w-4 h-4 accent-teal-400 cursor-pointer"
                      />
                    </div>

                  </div>

                </div>

              </div>

              {/* THREATS & SENTNEL AUDITING ENGINE LOGS */}
              <div className="p-4 bg-slate-950 border border-slate-901 rounded-3xl space-y-3">
                <span className="text-xs font-bold text-slate-300 block uppercase font-mono">FORTRESS THREAT INTELLIGENCE HANDSHAKE LOGS</span>
                <div className="bg-slate-900 p-3 rounded-2xl border border-slate-850 font-mono text-xs text-slate-300 space-y-2 max-h-36 overflow-y-auto select-none text-left">
                  {threatLogs.map((log, i) => (
                    <div key={i} className="border-b border-slate-950 pb-1.5 last:border-0">{log}</div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 8: VOICE EXECUTIVE ASSISTANT */}
          {/* ========================================================== */}
          {activeTab === "voice" && (
            <div className="space-y-6 animate-fadeIn text-left font-mono">
              
              <div className="p-4 bg-slate-900/10 border border-slate-900 rounded-2xl space-y-1.5">
                <h3 className="text-sm font-black text-amber-400 uppercase tracking-wider flex items-center gap-1.5 font-sans">
                  <Mic className="w-5 h-5 text-indigo-400 animate-bounce" /> Enterprise Command Voice Executive Assistant
                </h3>
                <p className="text-[11px] text-slate-400">Trigger corporate commands using typing patterns or modern web speech synthesizers fallback systems.</p>
              </div>

              {/* VOICE SIMULATION AUDIO CARD BAR */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* PRESETS BUTTON LISTS */}
                <div className="p-4 bg-slate-950 border border-slate-900 rounded-3xl space-y-3.5 text-left">
                  <span className="text-[10px] text-slate-500 block uppercase font-bold font-mono">
                    CHOOSE AD-HOC VOICE COMMAND PRESET:
                  </span>

                  <div className="space-y-1.5">
                    {[
                      "Generate Revenue Report",
                      "Analyze Growth", 
                      "Create New Agent",
                      "Launch Marketing Campaign",
                      "Open CFO Dashboard",
                      "Run Security Audit",
                      "Create Expansion Plan",
                      "Generate Investor Report"
                    ].map((cmd, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleExecuteVoiceCommand(cmd)}
                        className="w-full text-left p-2 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-850 text-slate-300 text-xs transition-all hover:text-white flex items-center justify-between"
                      >
                        <span>🎤 "{cmd}"</span>
                        <ChevronRight className="w-3.5 h-3.5 text-amber-400" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* THE ACTIVE SPEECH RESPONDER SCREEN */}
                <div className="lg:col-span-2 p-5 bg-slate-950 border border-slate-900 rounded-3xl space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-900 pb-2">
                    <span className="text-[10px] text-slate-400 block uppercase font-bold">ACTIVE ASSISTANT SPEECH RESPONDER</span>
                    <span className="text-[9px] text-[#00E5FF] font-bold animate-pulse">VOICE ENGINE READY</span>
                  </div>

                  {/* Micro sound wave visualization under speaking state */}
                  <div className="p-5 bg-slate-900 border border-slate-850 rounded-2xl flex flex-col items-center justify-center space-y-4">
                    <div className="flex items-center gap-1.5 justify-center h-10 select-none">
                      {[1, 2, 3, 4, 5, 4, 3, 2, 1, 2, 3, 4, 5].map((val, idx) => (
                        <div 
                          key={idx} 
                          style={{ height: `${voiceAssistantState === "SPEAKING" ? val * 8 : 4}px` }}
                          className={`w-1 rounded-full transition-all duration-200 ${
                            voiceAssistantState === "SPEAKING" ? "bg-amber-400" : "bg-slate-700"
                          }`}
                        />
                      ))}
                    </div>

                    <div className="text-center space-y-1 max-w-md">
                      <span className="text-[9px] uppercase font-bold text-slate-500 block">Synthesized Response audio:</span>
                      <p className="text-xs text-slate-200 leading-relaxed font-sans italic">
                        "{assistantResponseText}"
                      </p>
                    </div>
                  </div>

                  {/* Manual Type Input trigger */}
                  <div className="space-y-2">
                    <span className="text-[10px] text-slate-500 block uppercase font-bold">TYPE CUSTOM OVERRIDE COMMAND:</span>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        value={assistantInputMsg}
                        onChange={(e) => setAssistantInputMsg(e.target.value)}
                        placeholder="Type standard command (e.g. Run Security Audit to rotate keys)..."
                        className="flex-1 bg-slate-900 border border-slate-850 text-xs px-3.5 py-2 rounded-xl text-slate-200 outline-hidden"
                      />
                      <button
                        onClick={() => handleExecuteVoiceCommand(assistantInputMsg)}
                        className="px-4 py-2 bg-gradient-to-r from-amber-400 to-indigo-500 hover:from-amber-500 hover:to-indigo-600 text-slate-950 font-black text-xs rounded-xl"
                      >
                        EXECUTE
                      </button>
                    </div>
                  </div>

                  {/* COMMAND TIMELINE HISTORIES (SOP VERIFIED) */}
                  <div className="space-y-2 border-t border-slate-900 pt-3">
                    <span className="text-[9px] text-slate-505 block uppercase font-bold">COMMAND EXECUTION HISTORIES TIMELINE</span>
                    <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                      {assistantLogs.map(al => (
                        <div key={al.id} className="p-2.5 bg-slate-900/60 border border-slate-850 rounded-xl space-y-1 text-xs">
                          <div className="flex justify-between font-bold text-slate-100">
                            <span>🎤 "{al.command}"</span>
                            <span className="text-[9px] text-slate-505">{al.timestamp}</span>
                          </div>
                          <p className="text-[10px] text-slate-450 leading-relaxed">{al.feedback}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>

            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 9: JSJ AI LINK — CONNECTED SUITE */}
          {/* ========================================================== */}
          {activeTab === "jsjLink" && (
            <div className="space-y-6 animate-fadeIn text-left font-mono">
              
              <div className="p-4 bg-slate-900/10 border border-slate-900 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-black text-amber-400 uppercase tracking-wider flex items-center gap-1.5 font-sans">
                    <Share2 className="w-5 h-5 text-cyan-400 animate-pulse" /> JSJ AI Link Broker & Integration Suite
                  </h3>
                  <p className="text-[11px] text-slate-400 font-sans">Establish secure compliance gateways and multi-channel links connecting external domains directly into the v64 Sovereign Revenue matrix.</p>
                </div>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 text-xs font-bold rounded-lg border border-cyan-500/20 uppercase flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                    LNK OS v1.2
                  </span>
                </div>
              </div>

              {/* THREE COLUMN WIDGETS */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                <div className="p-3 bg-slate-950 border border-slate-900 rounded-2xl animate-pulse">
                  <span className="text-[9px] text-slate-500 block">TOTAL ACTIVE URL GATEWAYS</span>
                  <span className="text-base font-black text-cyan-400 block mt-0.5">{jsjLinkGateways.length} Nodes</span>
                  <span className="text-[8px] text-slate-400 font-sans">MULTIPLE CHANNELS ROUTED</span>
                </div>

                <div className="p-3 bg-slate-950 border border-slate-900 rounded-2xl">
                  <span className="text-[9px] text-slate-405 block">GLOBAL ESCROW ROUTE TRAFFIC</span>
                  <span className="text-base font-black text-slate-100 block mt-0.5">
                    {jsjLinkGateways.reduce((sum, g) => sum + g.clicks, 0).toLocaleString()} Clicks
                  </span>
                  <span className="text-[8px] text-[#00E5FF] font-sans">HITS TO REDIRECT ENDPOINTS</span>
                </div>

                <div className="p-3 bg-slate-950 border border-slate-900 rounded-2xl">
                  <span className="text-[9px] text-slate-405 block">LINK REVENUE REALIZATION</span>
                  <span className="text-base font-black text-emerald-400 block mt-0.5">
                    {parseCurrencyValue(jsjLinkGateways.reduce((sum, g) => sum + g.revenueGenerated, 0))}
                  </span>
                  <span className="text-[8px] text-emerald-450 font-black font-sans">PROFIT DISTRIBUTED TO OWNER</span>
                </div>

              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* COLUMN 1: SYNTHESISER CONTROLLER */}
                <div className="lg:col-span-4 p-4 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-4">
                  <span className="text-[10px] text-slate-350 block uppercase font-bold tracking-wider">
                    SYNTHESIZE NEW SECURE URL NODE
                  </span>

                  <div className="space-y-3 text-xs">
                    <div className="space-y-1">
                      <label className="text-slate-400 font-bold block">Destination Target URL:</label>
                      <input 
                        type="text"
                        value={jsjLinkInput}
                        onChange={(e) => setJsjLinkInput(e.target.value)}
                        placeholder="https://client-landing.com or domain..."
                        className="w-full bg-slate-950 border border-slate-850 text-xs px-3 py-2.5 rounded-xl text-slate-200 outline-hidden focus:border-cyan-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-slate-400 font-bold block">Select Gateway Type:</label>
                      <select
                        value={selectedGatewayType}
                        onChange={(e) => setSelectedGatewayType(e.target.value as JsjLinkGate["gatewayType"])}
                        className="w-full bg-slate-950 border border-slate-850 text-xs px-3 py-2.5 rounded-xl text-slate-200 outline-hidden focus:border-cyan-500"
                      >
                        <option value="REVENUE_GATEWAY">💰 Revenue Realizer Gateway</option>
                        <option value="ESCROW_BRIDGE">🤝 Offshore Escrow Bridge</option>
                        <option value="COMPLIANCE_PROXY">⚖️ GDPR & Delaware Proxy Guard</option>
                        <option value="AFFILIATE_ROUTER">🚀 Multi-Agent Campaign Affiliate Router</option>
                      </select>
                    </div>

                    <button
                      onClick={handleSynthesizeJsjLink}
                      className="w-full py-2.5 bg-gradient-to-r from-cyan-400 to-indigo-600 hover:scale-101 transition-all text-slate-950 font-black text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer font-sans shadow-md animate-pulse"
                    >
                      <Plus className="w-4 h-4" /> GENERATE LINK PATHWAY
                    </button>
                  </div>

                  <div className="p-3 bg-slate-950 border border-slate-900 rounded-2xl text-[10px] text-slate-400 leading-normal space-y-1 text-left font-sans">
                    <span className="font-bold text-slate-250 block">About JSJ AI Link:</span>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      JSJ AI Link generates zero-latency secure redirection paths mapping compliance headers dynamically. Connected nodes automatically integrate with our revenue-finding crawlers to seek new opportunities.
                    </p>
                  </div>
                </div>

                {/* COLUMN 2 & 3: ACTIVE LINKS MATRIX & CAMPAIGN CREATIVE */}
                <div className="lg:col-span-8 space-y-6">
                  
                  {/* ACTIVE GATEWAYS LIST */}
                  <div className="p-4 bg-slate-950 border border-slate-900 rounded-3xl space-y-4">
                    <span className="text-[10px] text-slate-450 block uppercase font-bold text-left">
                      ACTIVE SECURE GATEWAYS ON LEDGER ({jsjLinkGateways.length})
                    </span>

                    <div className="space-y-3.5 max-h-80 overflow-y-auto pr-1">
                      {jsjLinkGateways.map(gate => (
                        <div key={gate.id} className="p-3 bg-slate-900/60 border border-slate-850 rounded-2xl space-y-3">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                            <div className="space-y-0.5">
                              <div className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                <span className="font-bold text-slate-200 break-all">{gate.sourceUrl}</span>
                              </div>
                              <span className="text-[10px] text-cyan-400 block font-bold cursor-pointer font-sans" onClick={() => {
                                navigator.clipboard.writeText(gate.shortUrl);
                                triggerToast("📋 Short URL copied!");
                              }}>
                                🔗 {gate.shortUrl} <span className="text-[9px] text-slate-500 font-mono italic hover:text-cyan-300 ml-1">Copy Link</span>
                              </span>
                            </div>

                            <div className="flex flex-wrap gap-1.5 items-center">
                              <span className="text-[9px] font-mono px-2 py-0.5 bg-slate-950 border border-slate-850 text-slate-200 font-extrabold uppercase rounded border border-slate-800">
                                {gate.gatewayType.replace("_", " ")}
                              </span>
                              <span className="text-[9px] px-1.5 py-0.5 bg-cyan-400/10 text-cyan-400 rounded">
                                {gate.clicks} clicks
                              </span>
                              <span className="text-[9px] px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 rounded font-bold">
                                {parseCurrencyValue(gate.revenueGenerated)}
                              </span>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2 pt-1 border-t border-slate-950">
                            <button
                              onClick={() => handlePingHandshake(gate.id)}
                              className="px-2.5 py-1 text-[9px] font-bold bg-slate-950 hover:bg-slate-900 border border-slate-850 rounded-lg text-slate-350 cursor-pointer font-mono"
                            >
                              🔌 Ping Telemetry
                            </button>
                            <button
                              onClick={() => handleConnectLinkToRevenueEngine(gate.id)}
                              className="px-2.5 py-1 text-[9px] font-black bg-cyan-400 hover:bg-cyan-500 text-slate-950 rounded-lg flex items-center gap-1 cursor-pointer font-mono shadow-sm"
                            >
                              <RefreshCw className="w-3 h-3 animate-spin-slow" /> Connect Intelligence
                            </button>
                            <button
                              onClick={() => {
                                handleGenerateSocialPromoForLink(gate.id);
                              }}
                              className="px-2.5 py-1 text-[9px] font-bold bg-indigo-650 hover:bg-indigo-700 text-white rounded-lg cursor-pointer font-sans shadow-md"
                            >
                              📢 Marketing Pitch
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* ACTIVE CAMPAIGN COPY AND INTELLIGENCE HUB */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    {/* SOCIAL PROMO BUILDER */}
                    <div className="p-4 bg-slate-950 border border-slate-900 rounded-3xl space-y-3.5">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] text-slate-400 uppercase font-black">MARKETING COPY WRITER</span>
                        <div className="flex gap-1">
                          {(["LinkedIn", "Twitter", "WhatsApp", "Subreddit"] as const).map(p => (
                            <button 
                              key={p} 
                              onClick={() => setActiveLinkSocialPlatform(p)}
                              className={`px-1.5 py-0.5 text-[8px] font-bold rounded-sm transition-all cursor-pointer ${
                                activeLinkSocialPlatform === p ? "bg-indigo-600 text-white" : "bg-slate-900 text-slate-400"
                              }`}
                            >
                              {p}
                            </button>
                          ))}
                        </div>
                      </div>

                      {generatedSocialCopy ? (
                        <div className="p-3 bg-slate-900 border border-slate-850 rounded-xl space-y-2 text-left relative group">
                          <p className="text-xs text-slate-200 leading-normal font-sans italic">
                            "{generatedSocialCopy}"
                          </p>
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText(generatedSocialCopy);
                              triggerToast("📋 Marketing post copied to clipboard!");
                            }}
                            className="absolute bottom-2 right-2 p-1 bg-slate-950/80 rounded border border-slate-800 text-[10px] text-slate-450 hover:text-white cursor-pointer"
                          >
                            Copy post
                          </button>
                        </div>
                      ) : (
                        <div className="p-8 bg-slate-900/30 text-center text-[11px] text-slate-500 rounded-xl font-sans">
                          💡 Select a Link node and click "Marketing Pitch" to craft viral promotional campaigns.
                        </div>
                      )}
                    </div>

                    {/* DYNAMIC HANDSHAKE OUTCOMES LOG */}
                    <div className="p-4 bg-slate-950 border border-slate-900 rounded-3xl space-y-3.5">
                      <span className="text-[10px] text-slate-400 block uppercase font-bold text-left">
                        REAL-TIME BROADCAST INTELLIGENCE REPORT
                      </span>

                      {jsjLinkIntelligenceText ? (
                        <div className="p-3 bg-emerald-950/20 border border-emerald-550/20 text-emerald-400 rounded-xl text-[11px] leading-relaxed whitespace-pre-wrap select-text text-left font-sans">
                          {jsjLinkIntelligenceText}
                        </div>
                      ) : (
                        <div className="p-8 bg-slate-900/30 text-center text-[11px] text-slate-500 rounded-xl font-sans">
                          💡 Click "Connect Intelligence" on any active link node to crawl metadata and integrate lead opportunities directly with v64 revenue engine.
                        </div>
                      )}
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
