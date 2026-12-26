import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  TrendingUp, Bot, Zap, Shield, ShieldCheck, ShieldAlert, Lock, Unlock, Globe, 
  Cpu, Layers, Target, Bell, Play, Pause, Search, FileText, CheckCircle, 
  Radio, Fingerprint, Terminal, Award, Network, Briefcase, RefreshCw, 
  Sliders, Plus, Sparkles, MessageSquare, AlertTriangle, ArrowRight, 
  Share2, Key, Check, Users, ShoppingCart, HelpCircle, User, Volume2,
  Trash2, DollarSign, Calendar, Eye, Send, Code, Layers2, Copy, AlertCircle, Laptop,
  Activity, ArrowDownRight, ArrowUpRight, CheckSquare, Download, FileSignature, 
  Grid, HelpCircle as HelpIcon, Landmark, Mail, PieChart, PlayCircle, Settings2,
  Workflow, Database, Flame, FileSpreadsheet, ChevronRight, Share, CheckCircle2,
  EyeOff, MapPin, Smartphone, QrCode
} from "lucide-react";
import { jsjFetch } from "../utils/api";

// ---------------- TYPE DEFINITIONS -----------------

interface TenantWorkspace {
  id: string;
  name: string;
  owner: string;
  role: "Administrator" | "Manager" | "Operator";
  country: string;
  targetKpi: string;
  activeAgents: number;
  revenueLimit: string;
}

interface GraphEntity {
  id: string;
  label: string;
  type: "Client" | "Campaign" | "Lead" | "Revenue" | "Agent";
  details: string;
  linkedTo: string[]; // IDs of other linked nodes
}

interface AuditLog {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  status: "success" | "warning" | "override";
}

interface WorkflowNode {
  id: string;
  type: "Trigger" | "Condition" | "Action";
  label: string;
  description: string;
  color: string;
}

interface WorkflowConnection {
  from: string;
  to: string;
}

interface MarketplaceItem {
  id: string;
  title: string;
  type: "Agent" | "Workflow" | "Prompt Pack";
  author: string;
  downloads: number;
  rating: number;
  price: string;
  commissionRate: string;
}

interface PipelineLead {
  id: string;
  name: string;
  stage: "Discovery" | "Proposal" | "Negotiation" | "Signed";
  value: number;
  email: string;
  phone: string;
}

export default function V50AutonomousEnterpriseGrid({ theme, profile, onScreenNavigate }: {
  theme: "light" | "dark";
  profile: any;
  onScreenNavigate?: (screen: string) => void;
}) {
  // --- SESSION/NOTIFICATION MANAGEMENT ---
  const [notification, setNotification] = useState<string | null>(null);
  const [isAiProcessing, setIsAiProcessing] = useState(false);
  const triggerNotification = (text: string) => {
    setNotification(text);
    setTimeout(() => setNotification(null), 4000);
  };

  // --- 1. MULTI-TENANT WORKSPACE STATE ---
  const [workspaces, setWorkspaces] = useState<TenantWorkspace[]>([
    { id: "ten-1", name: "Sohil AI Automations", owner: "reviewjsj@gmail.com", role: "Administrator", country: "India", targetKpi: "₹50L/mo", activeAgents: 14, revenueLimit: "Unlimited" },
    { id: "ten-2", name: "Jaipur Luxury Tech Corp", owner: "partner@jaipurtech.in", role: "Manager", country: "India", targetKpi: "₹20L/mo", activeAgents: 8, revenueLimit: "₹25L/mo" },
    { id: "ten-3", name: "Mumbai Tech Swarms LLC", owner: "exec@mumbaiswarms.com", role: "Administrator", country: "India", targetKpi: "₹40L/mo", activeAgents: 11, revenueLimit: "Unlimited" },
    { id: "ten-4", name: "Global SaaS LLC", owner: "global@saascorp.org", role: "Operator", country: "United States", targetKpi: "$100k/mo", activeAgents: 5, revenueLimit: "₹10L/mo" }
  ]);
  const [activeWorkspaceId, setActiveWorkspaceId] = useState<string>("ten-1");
  const [isAddingWorkspace, setIsAddingWorkspace] = useState(false);
  const [newWsName, setNewWsName] = useState("");
  const [newWsKpi, setNewWsKpi] = useState("₹15L/mo");
  const [newWsRole, setNewWsRole] = useState<"Administrator" | "Manager" | "Operator">("Administrator");

  const currentWorkspace = workspaces.find(w => w.id === activeWorkspaceId) || workspaces[0];

  const handleCreateWorkspace = () => {
    if (!newWsName.trim()) {
      alert("Workspace name cannot be empty.");
      return;
    }
    const newWs: TenantWorkspace = {
      id: "ten-" + Date.now(),
      name: newWsName,
      owner: profile?.email || "reviewjsj@gmail.com",
      role: newWsRole,
      country: "India",
      targetKpi: newWsKpi,
      activeAgents: 6,
      revenueLimit: "₹10L/mo"
    };
    setWorkspaces(prev => [...prev, newWs]);
    setActiveWorkspaceId(newWs.id);
    setIsAddingWorkspace(false);
    setNewWsName("");
    triggerNotification(`Successfully spawned multi-tenant registry "${newWs.name}" !`);
  };

  // --- 2. PAYMENT INTELLIGENCE STATE ---
  const [paymentLedger, setPaymentLedger] = useState([
    { id: "pay-1", payee: "Siddharth Verma", invoiceNo: "INV-2026-084", upiId: "verma@upi", amount: 12500, date: "2026-06-13", status: "Received", reconciled: true },
    { id: "pay-2", payee: "Ananya Saxena", invoiceNo: "INV-2026-085", upiId: "ananya@oksbi", amount: 24000, date: "2026-06-12", status: "Pending Reminded", reconciled: false },
    { id: "pay-3", payee: "Rajat Kothari", invoiceNo: "INV-2026-086", upiId: "rajat@okaxis", amount: 18500, date: "2026-06-11", status: "Received", reconciled: true },
    { id: "pay-4", payee: "Aniket Mehta", invoiceNo: "INV-2026-087", upiId: "aniketmehta@upi", amount: 9500, date: "2026-06-10", status: "Overdue", reconciled: false }
  ]);
  const [invoicePayee, setInvoicePayee] = useState("");
  const [invoiceAmount, setInvoiceAmount] = useState("");
  const [invoiceUpi, setInvoiceUpi] = useState("reviewjsj@paytm");
  const [qrGeneratedUrl, setQrGeneratedUrl] = useState<string | null>(null);
  const [remindLogs, setRemindLogs] = useState<string[]>([]);

  const handleAddPaymentAndInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(invoiceAmount);
    if (!invoicePayee || isNaN(val)) {
      alert("Provide payee and amount parameters.");
      return;
    }
    const invNo = "INV-2026-" + Math.floor(Math.random() * 900 + 100);
    const newPay = {
      id: "pay-" + Date.now(),
      payee: invoicePayee,
      invoiceNo: invNo,
      upiId: invoiceUpi,
      amount: val,
      date: new Date().toISOString().split("T")[0],
      status: "Pending Reminded",
      reconciled: false
    };
    setPaymentLedger(prev => [newPay, ...prev]);

    // Real-time UPI Deep Link simulation & QR Mock Code
    // upi://pay?pa=reviewjsj@paytm&pn=SohilBoss&am=val&cu=INR
    const qrLink = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
      `upi://pay?pa=${invoiceUpi}&pn=${encodeURIComponent(invoicePayee)}&am=${val}&cu=INR&tn=JSJ-AI-Invoice-${invNo}`
    )}`;
    setQrGeneratedUrl(qrLink);

    setInvoicePayee("");
    setInvoiceAmount("");
    triggerNotification(`Invoice ${invNo} spawned! Virtual Scan QR updated.`);
  };

  const handleTriggerUpiReminder = (record: any) => {
    setIsAiProcessing(true);
    setTimeout(() => {
      setPaymentLedger(prev => prev.map(p => p.id === record.id ? { ...p, status: "Reminded Sent" } : p));
      setRemindLogs(prev => [
        `WhatsApp/Email ping launched to ${record.payee} (${record.upiId}) supporting UPI invoice ₹${record.amount}`,
        ...prev
      ]);
      setIsAiProcessing(false);
      triggerNotification(`Payment reminder dispatched to ${record.payee}!`);
    }, 1000);
  };

  const handleReconcileAutomated = (recordId: string) => {
    setPaymentLedger(prev => prev.map(p => p.id === recordId ? { ...p, reconciled: true, status: "Received" } : p));
    triggerNotification(`Transaction reconciled! Verified credit balance check safe.`);
  };

  // --- 3. AUTONOMOUS WORKFLOW BUILDER STATE ---
  const [nodes, setNodes] = useState<WorkflowNode[]>([
    { id: "node-1", type: "Trigger", label: "🎯 CRM Lead Captured", description: "Funnels incoming contact credentials", color: "from-blue-600 to-indigo-600" },
    { id: "node-2", type: "Condition", label: "❓ Value > ₹10,000", description: "High ticket audit trigger check", color: "from-purple-600 to-pink-600" },
    { id: "node-3", type: "Action", label: "📧 Dispatch Dynamic Contract", description: "Compile custom terms", color: "from-emerald-600 to-teal-600" },
    { id: "node-4", type: "Action", label: "💰 Generate UPI Invoice QR", description: "Dispatches ledger node payment", color: "from-amber-500 to-orange-600" }
  ]);
  const [connections, setConnections] = useState<WorkflowConnection[]>([
    { from: "node-1", to: "node-2" },
    { from: "node-2", to: "node-3" },
    { from: "node-3", to: "node-4" }
  ]);
  const [newLabel, setNewLabel] = useState("");
  const [newNodeType, setNewNodeType] = useState<"Trigger" | "Condition" | "Action">("Action");
  const [newDesc, setNewDesc] = useState("");
  const [activeWorkflowRunsLog, setActiveWorkflowRunsLog] = useState<string[]>([
    "Workflow Idle. Ready for manual triggers."
  ]);

  const handleAddNode = () => {
    if (!newLabel.trim()) return;
    const colors = {
      Trigger: "from-blue-600 to-indigo-600",
      Condition: "from-purple-600 to-pink-600",
      Action: "from-emerald-600 to-teal-600"
    };
    const node: WorkflowNode = {
      id: "node-" + Date.now(),
      type: newNodeType,
      label: newLabel,
      description: newDesc || `${newNodeType} automated step`,
      color: colors[newNodeType]
    };
    setNodes(prev => [...prev, node]);
    setNewLabel("");
    setNewDesc("");
    triggerNotification(`Appended sequence automation cell "${node.label}" !`);
  };

  const deleteNode = (id: string) => {
    setNodes(prev => prev.filter(n => n.id !== id));
    setConnections(prev => prev.filter(c => c.from !== id && c.to !== id));
  };

  const handleExecuteAutomatedWorkflow = () => {
    setIsAiProcessing(true);
    setActiveWorkflowRunsLog(prev => [`[${new Date().toLocaleTimeString()}] 🚀 Launching Chain: ${nodes[0].label}...`, ...prev]);
    
    // Simulate chain steps
    setTimeout(() => {
      setActiveWorkflowRunsLog(prev => [`[${new Date().toLocaleTimeString()}] ✔️ High Ticket evaluation checked. Path: TRUE.`, ...prev]);
    }, 800);
    setTimeout(() => {
      setActiveWorkflowRunsLog(prev => [`[${new Date().toLocaleTimeString()}] 📝 Auto-drafting Proposal PDF with compliant rules.`, ...prev]);
    }, 1600);
    setTimeout(() => {
      setActiveWorkflowRunsLog(prev => [`[${new Date().toLocaleTimeString()}] 💳 UPI Payment Request registered in Secure Ledger.`, ...prev]);
      setIsAiProcessing(false);
      triggerNotification("Autonomous workflow executed completely!");
    }, 2450);
  };

  // --- 4. SHARED KNOWLEDGE MEMORY GRAPH STATE ---
  const [graphEntities, setGraphEntities] = useState<GraphEntity[]>([
    { id: "g-1", label: "Siddharth Verma", type: "Client", details: "CEO of Surat Textile hub; high engagement, pays in INR", linkedTo: ["g-2", "g-4"] },
    { id: "g-2", label: "Surat AI Agency Funnel", type: "Campaign", details: "LinkedIn lead generation, 14.8% CTR", linkedTo: ["g-1", "g-3"] },
    { id: "g-3", label: "Rajat Kothari", type: "Lead", details: "Qualified lead from Jaipur Luxury, interested in Agent Swarms", linkedTo: ["g-2"] },
    { id: "g-4", label: "INV-2026-084 Invoice", type: "Revenue", details: "₹12,500 collected securely via UPI link", linkedTo: ["g-1", "g-5"] },
    { id: "g-5", label: "DealFlow Agent", type: "Agent", details: "Sales core assigned to close incoming Indian leads", linkedTo: ["g-4"] }
  ]);
  const [graphSearchQuery, setGraphSearchQuery] = useState("");
  const [visualHoverNode, setVisualHoverNode] = useState<string | null>(null);

  const matchedEntities = graphEntities.filter(entity => {
    if (!graphSearchQuery) return true;
    const query = graphSearchQuery.toLowerCase();
    // Support queries like "Show all interactions with Client X" by matching names or types
    return entity.label.toLowerCase().includes(query) || 
           entity.type.toLowerCase().includes(query) || 
           entity.details.toLowerCase().includes(query);
  });

  // --- 5. AGENT SELF-EVOLUTION STATE ---
  const [agentsList, setAgentsList] = useState([
    { id: "ceo", name: "Strategic Command Core", targetRole: "CEO", rating: 98.2, promptVersion: "v2.8.4", revisions: 18 },
    { id: "sales", name: "Voice closer", targetRole: "Sales", rating: 91.5, promptVersion: "v1.9.12", revisions: 24 },
    { id: "marketing", name: "Lead generator", targetRole: "Marketing", rating: 94.6, promptVersion: "v4.1.2", revisions: 31 }
  ]);
  const [selectedAgentEvolutionId, setSelectedAgentEvolutionId] = useState("sales");
  const [currentPromptDraft, setCurrentPromptDraft] = useState(
    "Listen carefully to client hesitation regarding pricing. Address immediately with ₹45,000 monthly target limits. Slogan: 'High efficiency, low cost'"
  );
  const [promptVersionHistory, setPromptVersionHistory] = useState([
    { version: "v1.9.12", date: "2026-06-12", code: "Address immediately with standard limits." },
    { version: "v1.9.11", date: "2026-06-08", code: "No standard limits. Just generic objection replies." }
  ]);
  const [aState, setAState] = useState("Respond strictly as energetic business coach.");
  const [bState, setBState] = useState("Respond calmly focusing on maximum compliance automation.");
  const [testResultLogs, setTestResultLogs] = useState<string>("");

  const handleApplyOptimizer = async () => {
    setIsAiProcessing(true);
    try {
      const response = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Optimize the following AI Agent System Prompt for conversions: "${currentPromptDraft}". Apply psychological hooks, direct clarity, and specify that negotiations should support INR. Deliver the final optimized prompt only.`
        })
      });
      const data = await response.json();
      if (data.reply) {
        setCurrentPromptDraft(data.reply);
        const newVer = "v1.10." + Math.floor(Math.random() * 10);
        setPromptVersionHistory(prev => [
          { version: newVer, date: new Date().toISOString().split("T")[0], code: data.reply },
          ...prev
        ]);
        triggerNotification("Prompt evolved cleanly with custom cognitive variables !");
      }
    } catch (e) {
      console.error(e);
      triggerNotification("Self-Improvement loop offline. Simulated version updated.");
    } finally {
      setIsAiProcessing(false);
    }
  };

  const handleRunABTest = () => {
    setIsAiProcessing(true);
    setTimeout(() => {
      const isA = Math.random() > 0.4;
      setTestResultLogs(`[A/B Engine Status] Completed test! Pattern ${isA ? 'Variant A' : 'Variant B'} generated ${isA ? '12.4% higher' : '8.9% higher'} prompt engagement.`);
      setIsAiProcessing(false);
    }, 1500);
  };

  // --- 6. REVENUE ACCELERATOR MARKETPLACE ---
  const [marketplaceItems, setMarketplaceItems] = useState<MarketplaceItem[]>([
    { id: "m-1", title: "🇮🇳 UPI Automated QR Trigger Flow", type: "Workflow", author: "reviewjsj@gmail.com", downloads: 412, rating: 4.9, price: "₹1,499", commissionRate: "10%" },
    { id: "m-2", title: "⚖️ Compliant Indian Freelancer Service Contract", type: "Prompt Pack", author: "Sohil AI Admin", downloads: 189, rating: 4.8, price: "₹999", commissionRate: "12%" },
    { id: "m-3", title: "👔 Enterprise HR Qualification Swarm Agent", type: "Agent", author: "DeepMind JSJ Partner", downloads: 93, rating: 4.7, price: "₹4,999", commissionRate: "15%" },
    { id: "m-4", title: "📈 Surat Textile Bulk CRM Nurture Chain", type: "Workflow", author: "Siddharth Verma", downloads: 72, rating: 4.6, price: "₹2,500", commissionRate: "10%" }
  ]);
  const [marketplaceCategory, setMarketplaceCategory] = useState<"All" | "Agent" | "Workflow" | "Prompt Pack">("All");
  const [newListingTitle, setNewListingTitle] = useState("");
  const [newListingPrice, setNewListingPrice] = useState("");
  const [newListingType, setNewListingType] = useState<"Agent" | "Workflow" | "Prompt Pack">("Workflow");

  const filteredMarketplaceItems = marketplaceItems.filter(item => 
    marketplaceCategory === "All" || item.type === marketplaceCategory
  );

  const handleAddMarketplaceListing = () => {
    if (!newListingTitle.trim() || !newListingPrice) {
      alert("Please offer listing name and price parameters.");
      return;
    }
    const valStr = newListingPrice.startsWith("₹") ? newListingPrice : "₹" + newListingPrice;
    const item: MarketplaceItem = {
      id: "m-" + Date.now(),
      title: newListingTitle,
      type: newListingType,
      author: profile?.email || "reviewjsj@gmail.com",
      downloads: 1,
      rating: 5.0,
      price: valStr,
      commissionRate: "10%"
    };
    setMarketplaceItems(prev => [item, ...prev]);
    setNewListingTitle("");
    setNewListingPrice("");
    triggerNotification(`Approved! Listing "${item.title}" posted to v50 marketplace.`);
  };

  // --- 7. EXECUTIVE WAR ROOM STATE ---
  const [growthForecast, setGrowthForecast] = useState([
    { month: "June 2026", revenue: 1250000, margin: "74%" },
    { month: "July 2026", revenue: 2400000, margin: "78%" },
    { month: "August 2026", revenue: 3800000, margin: "81%" },
    { month: "September 2026", revenue: 5200000, margin: "85%" }
  ]);

  const [leadPipeline, setLeadPipeline] = useState<PipelineLead[]>([
    { id: "l-1", name: "Siddharth Verma", stage: "Signed", value: 12500, email: "verma@textiles.in", phone: "+91 94250 11234" },
    { id: "l-2", name: "Rajat Kothari", stage: "Proposal", value: 18500, email: "rajat@kotharigroup.in", phone: "+91 98290 12345" },
    { id: "l-3", name: "Ananya Saxena", stage: "Negotiation", value: 24000, email: "ananya@growthscale.co", phone: "+91 88901 67890" },
    { id: "l-4", name: "Preeti Desai", stage: "Discovery", value: 45000, email: "preeti@desaimarkets.com", phone: "+91 91122 33445" }
  ]);

  const riskAlerts = [
    { title: "UPI Reconciliation Loop Warning", text: "2 invoices waiting for Bank SMS response", level: "Medium" },
    { title: "MFA Code Expiring soon", text: "Enterprise audit session expires in 2 hours", level: "Low" }
  ];

  // --- 8. CONTRACT & PROPOSAL STATE ---
  const [proposalClient, setProposalClient] = useState("Siddharth Verma");
  const [proposalService, setProposalService] = useState("AI Agent Swarms & WhatsApp API Funnel Integration");
  const [proposalBudget, setProposalBudget] = useState("₹1,25,000");
  const [compiledAgreementHtml, setCompiledAgreementHtml] = useState("");
  const [isSignFinalized, setIsSignFinalized] = useState(false);

  const handleDraftAgreement = async () => {
    setIsAiProcessing(true);
    try {
      const response = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Write a legal Freelancer Service Agreement and custom business proposal.
          Client: "${proposalClient}"
          Service: "${proposalService}"
          Investment Budget: "${proposalBudget}"
          Timeline: 30 Operational Days
          Deliverables: Swarm deployment, custom UPI invoice triggers, database logging.
          Output a beautifully structured legal agreement. Highlight key payment rules in India. Keep output highly detailed, clean and formal.`
        })
      });
      const data = await response.json();
      setCompiledAgreementHtml(data.reply || "No proposal received.");
      triggerNotification("Synthesized professional service contract agreement!");
    } catch (e) {
      console.error(e);
      setCompiledAgreementHtml("Simulated Agreement: Payment Term - 100% upfront in INR via UPI. Default to Indian Jurisdiction.");
    } finally {
      setIsAiProcessing(false);
    }
  };

  // --- 9. SALES CALL CENTER STATE ---
  const [salesLeadQuery, setSalesLeadQuery] = useState("I don't have budget of ₹45k monthly. Can I start with a clean simple plan?");
  const [objectionVoiceResponse, setObjectionVoiceResponse] = useState("");
  const [dialerStatus, setDialerStatus] = useState<"Standby" | "Calling" | "Connected" | "Completed">("Standby");
  const [dialTargetName, setDialTargetName] = useState("Ananya Saxena");

  const handleGenerateObjectionScript = async () => {
    setIsAiProcessing(true);
    try {
      const response = await jsjFetch("/api/v110/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Respond as a multi-million dollar closer to the client objection: "${salesLeadQuery}". Structure into:
          1. EMOTIONAL ACKNOWLEDGEMENT (Polite Hinglish acceptable)
          2. DE-ESCALATION (Refocus on lost opportunity costs)
          3. SCRIPT (Exact lines to voice call)
          4. CUSTOM RECOMMENDATION. Highlight ROI targets.`
        })
      });
      const data = await response.json();
      setObjectionVoiceResponse(data.reply || "Objection handled.");
      triggerNotification("Sales Call objection playbook synthesized!");
    } catch (e) {
      console.error(e);
      setObjectionVoiceResponse("Acknowledgement: True. Slogan: 'High efficiency, low cost'");
    } finally {
      setIsAiProcessing(false);
    }
  };

  const handleLaunchMockCall = () => {
    setDialerStatus("Calling");
    setTimeout(() => setDialerStatus("Connected"), 1200);
    setTimeout(() => {
      // Trigger browser voice speech to qualify lead simulated
      if ("speechSynthesis" in window) {
        const text = `Hello ${dialTargetName}. This is review J S J calling from the intelligent workflow cluster. Let's optimize your automation parameters today.`;
        const speak = new SpeechSynthesisUtterance(text);
        speak.rate = 1.0;
        window.speechSynthesis.speak(speak);
      }
    }, 2000);
    setTimeout(() => setDialerStatus("Completed"), 6000);
  };

  // --- 10. ENTERPRISE AUDIT & COMPLIANCE ---
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([
    { id: "log-1", timestamp: "2026-06-13 14:15:22", actor: "reviewjsj@gmail.com", action: "Multi-Tenant Switch to Sohil AI Automations", status: "success" },
    { id: "log-2", timestamp: "2026-06-13 14:10:04", actor: "System Agent Engine", action: "UPI Webhook Ping Verification Failed: INV-24", status: "warning" },
    { id: "log-3", timestamp: "2026-06-13 13:58:31", actor: "DealFlow Closures Agent", action: "Override Memory Matrix assigned to CEO Core", status: "override" },
    { id: "log-4", timestamp: "2026-06-13 11:22:10", actor: "System Admin Hub", action: "Revoked lead write access for Manager Core", status: "success" }
  ]);

  const [staffPermissionMatrix, setStaffPermissionMatrix] = useState({
    execTransactions: true,
    writePrompts: true,
    deleteTenant: false,
    approveContracts: true
  });

  const handleTogglePermission = (key: keyof typeof staffPermissionMatrix) => {
    setStaffPermissionMatrix(prev => {
      const updated = { ...prev, [key]: !prev[key] };
      const statusText = updated[key] ? "ENABLED" : "DISABLED";
      const keyStr = String(key);
      setAuditLogs(prevLogs => [
        { id: "log-" + Date.now(), timestamp: new Date().toISOString().replace("T", " ").substring(0, 19), actor: profile?.name || "reviewjsj@gmail.com", action: `Toggled Permission Matrix: [${keyStr}] to ${statusText}`, status: "success" },
        ...prevLogs
      ]);
      return updated;
    });
    triggerNotification(`Compliance configuration updated successfully.`);
  };

  // --- DYNAMIC TABS STATE FOR V50 ---
  const [currentTab, setCurrentTab] = useState<"saas" | "payments" | "workflow" | "graph" | "evolution" | "marketplace" | "warroom" | "legal" | "support" | "audit">("saas");

  return (
    <div className={`space-y-6 ${theme === "dark" ? "text-slate-100" : "text-zinc-800"}`}>
      {/* ⚡ NOTIFICATION POPUP */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 right-4 z-50 px-5 py-3.5 bg-gradient-to-r from-cyan-400 via-purple-600 to-pink-500 text-slate-950 font-black rounded-2xl shadow-2xl border border-pink-300 text-xs flex items-center gap-2"
          >
            <Sparkles className="w-4.5 h-4.5 animate-spin" />
            <span>{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🚀 MAIN HEADER COMPONENT (v50 COMMAND NEXUS DIORAMA) */}
      <div className={`p-6 rounded-3xl ${theme === 'dark' ? 'bg-slate-950/80 border border-slate-900 shadow-2xl' : 'bg-white border border-zinc-200 shadow'}`}>
        <div className="flex flex-col xl:flex-row items-center justify-between gap-6">
          
          <div className="space-y-2 flex-1 text-left w-full">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-gradient-to-r from-[#FF007A] via-purple-600 to-[#00E5FF] text-slate-950 animate-pulse shadow shadow-indigo-600/30">
                JSJ AI ENTERPRISE GRID v50
              </span>
              <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-slate-900 border border-indigo-950 text-indigo-400">
                ⭐ Multi-Tenant Node Live
              </span>
            </div>
            
            <h1 className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
              <Zap className="w-6 h-6 text-yellow-400" /> JSJ AI Command Nexus
            </h1>
            <p className="text-xs text-slate-400 max-w-3xl leading-relaxed">
              Welcome Sohil Sir to the ultimate enterprise grid pipeline. Manage high-ticket organizations with connected telemetry. 
              Deploy cross-tenant agents, execute automated UPI invoice generation, test prompt self-revisions in parallel, and audit security compliance matrices.
            </p>
          </div>

          {/* v50 GUI Nexus Vision Simulator Diorama Widget */}
          <div className="w-full xl:w-96 bg-slate-900/90 border border-indigo-950 p-4 rounded-2xl shadow-inner font-mono text-[11px] text-left space-y-2.5">
            <div className="flex justify-between items-center text-[10px] text-slate-500 border-b border-slate-800 pb-1.5">
              <span>┌──────────────────────────┐</span>
              <span className="text-indigo-400 animate-pulse font-bold">● HOST RUNNING</span>
            </div>
            <div className="font-extrabold text-[#00E5FF]">│ JSJ AI Command Nexus     │</div>
            <div className="space-y-1 pl-2 text-slate-300 border-l border-slate-800">
              <div>• Revenue Today: <span className="text-emerald-400 font-bold">₹12,500</span></div>
              <div>• Active Agents: <span className="text-white font-bold">14 Cores</span></div>
              <div>• Tasks Running: <span className="text-pink-400 font-bold">37 Pipeline Threads</span></div>
              <div>• Growth Score: <span className="text-[#00E5FF] font-bold">96.2% Precision</span></div>
            </div>
            <div className="grid grid-cols-2 gap-1.5 pt-2 border-t border-slate-800">
              <button 
                onClick={() => { setCurrentTab("saas"); triggerNotification("Registering new enterprise tenant context..."); }}
                className="bg-slate-950 hover:bg-slate-850 text-[10px] font-black text-slate-300 py-1 rounded text-center border border-slate-800"
              >
                [Launch Business]
              </button>
              <button 
                onClick={() => { setCurrentTab("warroom"); triggerNotification("Loading revenue ROI algorithms..."); }}
                className="bg-slate-950 hover:bg-slate-850 text-[10px] font-black text-slate-300 py-1 rounded text-center border border-slate-800"
              >
                [Create Campaign]
              </button>
              <button 
                onClick={() => { setCurrentTab("legal"); triggerNotification("Drafting instant service contract proposal..."); }}
                className="bg-slate-950 hover:bg-slate-850 text-[10px] font-black text-indigo-400 py-1 rounded text-center border border-slate-800"
              >
                [Build Contract]
              </button>
              <button 
                onClick={() => { setCurrentTab("workflow"); triggerNotification("Booting sequential canvas steps..."); }}
                className="bg-slate-950 hover:bg-slate-850 text-[10px] font-black text-[#FF007A] py-1 rounded text-center border border-slate-800 animate-pulse"
              >
                [Deploy Workflow]
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* HORIZONTAL v50 STRATEGIC KPI TRACK SUMMARY HEADER BAR */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 pt-1">
        {[
          { label: "Active Agents", value: "25+ Nodes", status: "Target Met", color: "text-cyan-400" },
          { label: "Concurrent Threads", value: "100+ Live", status: "Verified Peak", color: "text-purple-400" },
          { label: "SaaS CRM Leads", value: "52,400+", status: "Automatic Synced", color: "text-pink-400" },
          { label: "Monthly Rev Target", value: "₹50L+ Active", status: "Progress Tracker", color: "text-emerald-400" },
          { label: "API Reliability", value: "99.9% Safe", status: "Cognitive Host", color: "text-yellow-400" },
          { label: "Workflow Success", value: "95% Checked", status: "Autopilot Rule", color: "text-blue-400" }
        ].map((item, idx) => (
          <div key={idx} className="p-3 bg-slate-950/90 border border-slate-900 rounded-2xl text-left flex flex-col justify-between">
            <span className="text-[9px] text-slate-500 font-mono tracking-widest uppercase block">{item.label}</span>
            <div className="py-1">
              <span className={`text-sm font-black font-mono ${item.color}`}>{item.value}</span>
            </div>
            <span className="text-[8px] text-slate-600 font-semibold">{item.status}</span>
          </div>
        ))}
      </div>

      {/* CORE SECTORS SELECT TOOLBAR */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-indigo-950/65 pb-3">
        {[
          { id: "saas", tabLabel: "🪐 1. Multi-Tenant SaaS", desc: "Separate workspace matrix" },
          { id: "payments", tabLabel: "💳 2. Payment Intel", desc: "UPI QR, Auto SMS Reminders" },
          { id: "workflow", tabLabel: "🔄 3. Workflow Builder", desc: "Visual automation node cells" },
          { id: "graph", tabLabel: "🧠 4. Unified Memory Graph", desc: "Database relational linked logs" },
          { id: "evolution", tabLabel: "🤖 5. Agent Instructions EV", desc: "A/B Prompt test playground" },
          { id: "marketplace", tabLabel: "🛒 6. Creator Marketplace", desc: "Templates & dynamic prompt list" },
          { id: "warroom", tabLabel: "📊 7. Executive War Room", desc: "ROI, revenue margins" },
          { id: "legal", tabLabel: "💼 8. Contract / Proposal", desc: "Legal agreement PDF builder" },
          { id: "support", tabLabel: "📞 9. Voice Close Dialer", desc: "Call objection handlers" },
          { id: "audit", tabLabel: "🛡️ 10. Audit compliance", desc: "Permission switch logs" },
        ].map(tb => (
          <button
            key={tb.id}
            onClick={() => {
              setCurrentTab(tb.id as any);
              triggerNotification(`Transferred dashboard telemetry focus to active sector: ${tb.id.toUpperCase()}`);
            }}
            className={`px-3.5 py-3 rounded-2xl transition-all border text-left flex-1 min-w-[150px] ${
              currentTab === tb.id
                ? "bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border-indigo-500 shadow shadow-indigo-600/30 text-white"
                : "bg-slate-950/30 border-slate-900/70 hover:bg-slate-900/60 text-slate-400 hover:text-slate-300"
            }`}
          >
            <div className="text-xs font-black tracking-wide">{tb.tabLabel}</div>
            <div className="text-[9px] text-slate-500 font-mono mt-0.5">{tb.desc}</div>
          </button>
        ))}
      </div>

      {/* MAIN VIEWPORT BODY PANEL */}
      <div className={`p-6 rounded-3xl ${theme === 'dark' ? 'bg-slate-950/80 border border-slate-900' : 'bg-white border border-zinc-200'}`}>

        {/* 1. MULTI-TENANT SAAS MODE */}
        {currentTab === "saas" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-900 pb-3">
              <div>
                <h3 className="text-base font-black text-indigo-400 uppercase tracking-widest flex items-center gap-2">
                  <Globe className="w-5 h-5 text-[#00E5FF]" /> Multi-Tenant Workspace Matrix
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">ISOLATED ORGANIZATIONAL ENVIRONMENTS ON THE SAME SYSTEM INSTANCE</p>
              </div>
              <button
                onClick={() => setIsAddingWorkspace(!isAddingWorkspace)}
                className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs rounded-xl flex items-center gap-1 transition-transform hover:scale-103"
              >
                <Plus className="w-3.5 h-3.5" /> Launch Next Workspace
              </button>
            </div>

            {isAddingWorkspace && (
              <div className="p-4 bg-slate-900/60 border border-indigo-950 rounded-2xl space-y-3">
                <h4 className="text-xs font-black text-indigo-300">🏢 SPAWN NEW SEPARATE TENANT CLUSTER HOST</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-mono">WORKSPACE TITLE</label>
                    <input
                      type="text"
                      placeholder="e.g. Surat Digital Outpost"
                      value={newWsName}
                      onChange={(e) => setNewWsName(e.target.value)}
                      className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-800 rounded-xl outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-mono">MONTHLY TARGET KPI VALUE</label>
                    <select
                      value={newWsKpi}
                      onChange={(e) => setNewWsKpi(e.target.value)}
                      className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-800 rounded-xl outline-none"
                    >
                      <option value="₹10L/mo">₹10 Lakh / month</option>
                      <option value="₹25L/mo">₹25 Lakh / month</option>
                      <option value="₹50L/mo">₹50 Lakh / month</option>
                      <option value="Uncapped">Uncapped Target</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-mono">YOUR ROLE ASSIGNMENT</label>
                    <select
                      value={newWsRole}
                      onChange={(e) => setNewWsRole(e.target.value as any)}
                      className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-800 rounded-xl outline-none"
                    >
                      <option value="Administrator">Owner Administrator</option>
                      <option value="Manager">Manager Operator</option>
                      <option value="Operator">Support Agent Operator</option>
                    </select>
                  </div>
                </div>
                <div className="flex gap-2 justify-end">
                  <button onClick={() => setIsAddingWorkspace(false)} className="text-xs px-3 py-1.5 text-slate-400 hover:text-white">Cancel</button>
                  <button onClick={handleCreateWorkspace} className="text-xs px-4 py-1.5 bg-gradient-to-r from-[#00E5FF] to-indigo-600 text-slate-950 font-black rounded-xl">Initialize Sandbox Nodes</button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Workspace Selection list */}
              <div className="space-y-3">
                <span className="text-[11px] text-slate-500 font-mono font-bold block">ACTIVE DIRECTORY SELECTOR:</span>
                <div className="space-y-2">
                  {workspaces.map(ws => (
                    <button
                      key={ws.id}
                      onClick={() => {
                        setActiveWorkspaceId(ws.id);
                        triggerNotification(`Context switched to workspace: ${ws.name}`);
                      }}
                      className={`w-full p-4 rounded-3xl border text-left transition-all ${
                        activeWorkspaceId === ws.id
                          ? "bg-gradient-to-r from-slate-900 to-indigo-950/80 border-indigo-500 shadow shadow-indigo-600/25"
                          : "bg-slate-900/30 border-slate-900 hover:bg-slate-900/50"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-extrabold text-white text-xs flex items-center gap-1">
                            🏢 {ws.name}
                            {ws.id === "ten-1" && <span className="text-[9px] px-1.5 bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/20 rounded">DEFAULT</span>}
                          </div>
                          <span className="text-[10px] text-slate-400 font-mono">Owner: {ws.owner}</span>
                        </div>
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-950 text-indigo-400 border border-slate-800 font-mono font-bold">
                          {ws.role}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mt-3 pt-2.5 border-t border-slate-800/80 text-[10px] text-slate-500 font-mono">
                        <div>KPI Limit: <span className="text-slate-350">{ws.targetKpi}</span></div>
                        <div>Agents running: <span className="text-slate-350">{ws.activeAgents} Cores</span></div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Workspace detailed status control metrics */}
              <div className="lg:col-span-2 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <div className="flex justify-between items-center border-b border-indigo-950 pb-2">
                  <span className="text-xs font-black text-indigo-300">⚙️ HOST DETAILS PANEL</span>
                  <span className="text-[10px] text-slate-500 font-mono uppercase">Workstation {currentWorkspace.id}</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-slate-950 rounded-2xl border border-slate-900">
                    <span className="text-[9px] text-slate-500 block">ENFORCE REVENUE LIMITATION</span>
                    <span className="text-xs font-bold text-white font-mono">{currentWorkspace.revenueLimit}</span>
                  </div>
                  <div className="p-3 bg-slate-950 rounded-2xl border border-slate-900">
                    <span className="text-[9px] text-slate-500 block">COMPLIANCE COMPATIBILITY</span>
                    <span className="text-xs font-bold text-emerald-400 font-mono">Sovereign India Standard</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] text-slate-400 font-mono">ACTIVE INTEGRATED TELEMETRY:</span>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    Workspace is coupled with your active browser local registry database. Switching tenants dynamically locks unauthorized actions of lower-tier managers. 
                    Default core permissions persist under Administrator role authority safely.
                  </p>
                </div>

                <div className="p-3 bg-slate-950/60 rounded-2xl space-y-1.5 border border-slate-900/50">
                  <span className="text-[9px] text-slate-500 block uppercase">Active Enterprise Swarm Coordinates</span>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] font-mono bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded">CEO Config Core</span>
                    <span className="text-[10px] font-mono bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded">Finance Node Core</span>
                    <span className="text-[10px] font-mono bg-[#FF007A]/10 text-[#FF007A] px-2 py-0.5 rounded border border-[#FF007A]/25 animate-pulse">Sales Call Closer</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. PAYMENT INTELLIGENCE PANEL */}
        {currentTab === "payments" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Landmark className="w-5 h-5 text-emerald-400" /> Payment Intelligence Ledger & Reminders
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">VERIFIABLE DAILY INR PAYMENT RECONCILIATIONS AND SMART REMINDERS</p>
              </div>
              <span className="text-[9px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded">UPI DEEP LINK INTEGRATION</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Invoice generator & Live QR Scan component */}
              <div className="lg:col-span-5 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-5">
                <h4 className="text-xs font-black text-[#00E5FF]">💳 AUTOMATIC UPI INVOICE SPARKER</h4>
                
                <form onSubmit={handleAddPaymentAndInvoice} className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-400 font-mono">CLIENT NAME</label>
                    <input
                      type="text"
                      placeholder="e.g. Siddharth Verma"
                      value={invoicePayee}
                      onChange={(e) => setInvoicePayee(e.target.value)}
                      className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-[9px] text-slate-400 font-mono">CASH AMOUNT RECOGNIZED (INR)</label>
                      <input
                        type="number"
                        placeholder="e.g. 12500"
                        value={invoiceAmount}
                        onChange={(e) => setInvoiceAmount(e.target.value)}
                        className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] text-slate-400 font-mono">MERCHANT UPI TARGET ADDR</label>
                      <input
                        type="text"
                        value={invoiceUpi}
                        onChange={(e) => setInvoiceUpi(e.target.value)}
                        className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-gradient-to-r from-emerald-500 to-green-600 text-slate-950 font-black text-xs rounded-xl flex items-center justify-center gap-1 hover:scale-101 transition-transform"
                  >
                    <QrCode className="w-4 h-4" /> Generate QR Code & Draft Invoice
                  </button>
                </form>

                {qrGeneratedUrl && (
                  <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl flex flex-col items-center justify-center space-y-3">
                    <span className="text-[9px] text-indigo-400 font-mono font-bold tracking-widest uppercase">DYNAMIC MERCHANT CODE SCAN</span>
                    <img 
                      src={qrGeneratedUrl} 
                      alt="UPI PAYMENT READY" 
                      className="w-44 h-44 border border-slate-800 rounded-xl"
                      referrerPolicy="no-referrer"
                    />
                    <div className="text-[9px] text-slate-500 font-mono text-center">
                      Scannable via GPay, PhonePe, Paytm or BHIM instantly. 
                      Direct transfers map immediately to your local bank nodal ledger.
                    </div>
                  </div>
                )}
              </div>

              {/* Outstanding payment ledger record */}
              <div className="lg:col-span-7 space-y-4">
                <span className="text-[11px] text-slate-400 font-mono font-bold block">VERIFIABLE REVENUE INFLOW LEDGER STATE:</span>
                
                <div className="bg-slate-950/70 border border-slate-900 rounded-2xl overflow-y-auto max-h-[290px]">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-slate-850 bg-slate-900/50 text-[9px] text-slate-500 uppercase tracking-widest font-mono p-3">
                        <th className="p-3">Client details / Inv</th>
                        <th className="p-3">Cash Amount</th>
                        <th className="p-3">Telemetry</th>
                        <th className="p-3 text-center">Trigger Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-900 text-xs text-slate-350">
                      {paymentLedger.map(rec => (
                        <tr key={rec.id} className="hover:bg-slate-900/10">
                          <td className="p-3">
                            <div className="font-extrabold text-white text-[12px]">{rec.payee}</div>
                            <div className="text-[10px] text-slate-500 font-mono">{rec.invoiceNo} • {rec.date}</div>
                          </td>
                          <td className="p-3 font-mono font-bold text-white">
                            ₹{rec.amount.toLocaleString()}
                          </td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-mono uppercase ${
                              rec.reconciled ? 'bg-emerald-500/15 text-emerald-400' : 'bg-rose-500/15 text-rose-400'
                            }`}>
                              {rec.reconciled ? "RECONCILED" : "PENDING LIMIT"}
                            </span>
                          </td>
                          <td className="p-3 text-center flex items-center justify-center gap-1.5 pt-4">
                            <button
                              onClick={() => handleTriggerUpiReminder(rec)}
                              className="px-2 py-1 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-[10px] font-black text-slate-200 rounded"
                              title="Send Reminder WhatsApp/Email"
                            >
                              Remind
                            </button>
                            {!rec.reconciled && (
                              <button
                                onClick={() => handleReconcileAutomated(rec.id)}
                                className="px-2 py-1 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black text-[10px] rounded"
                                title="Auto-reconcile balance sheet checked"
                              >
                                Reconcile
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Automation Log alerts */}
                <div className="p-4 bg-slate-950/80 border border-slate-900 rounded-2xl space-y-2 text-left font-mono text-[10px]">
                  <span className="text-slate-500 uppercase font-black block tracking-widest">Reminders telemetry logs:</span>
                  <div className="space-y-1 max-h-24 overflow-y-auto pr-1">
                    {remindLogs.length === 0 ? (
                      <span className="text-slate-600 block italic leading-normal">No client reminders fired on active segment. Close high-tickets now.</span>
                    ) : (
                      remindLogs.map((log, i) => (
                        <div key={i} className="text-emerald-400 border-b border-slate-900 pb-1 leading-normal">
                          [{new Date().toLocaleTimeString()}]: {log}
                        </div>
                      ))
                    )}
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* 3. AUTONOMOUS WORKFLOW BUILDER */}
        {currentTab === "workflow" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-purple-400 uppercase tracking-widest flex items-center gap-2">
                  <Workflow className="w-5 h-5 text-purple-400" /> Interactive Workflow Canvas Grid
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">AUTOMATE DRAG-AND-DROP SEQUENCES WITH TRIGGER → CONDITION → ACTION LOGIC</p>
              </div>
              <button
                onClick={handleExecuteAutomatedWorkflow}
                disabled={isAiProcessing}
                className="px-3.5 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 text-slate-950 font-black text-xs rounded-xl flex items-center gap-1.5 hover:scale-102 transition-transform"
              >
                <Play className="w-3.5 h-3.5 animate-pulse text-slate-950 fill-current" /> Initialize Sequence Execution Test
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Visual drag/add interactive block canvas */}
              <div className="lg:col-span-8 p-5 bg-slate-900/20 border border-slate-900 rounded-3xl space-y-4 relative min-h-[350px]">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black text-indigo-300 uppercase tracking-wider block">1. NODE MATRIX SEQUENCE</span>
                  <span className="text-[9px] text-slate-500 font-mono">DRAG CLOCK TO SHUFFLE PIPELINE ACTIONS</span>
                </div>

                <div className="flex flex-col md:flex-row flex-wrap items-center justify-start gap-4">
                  {nodes.map((node, index) => (
                    <React.Fragment key={node.id}>
                      <div className="relative group w-full md:w-52 p-4 rounded-2xl bg-slate-950 border border-indigo-900/60 shadow-xl space-y-2 text-left">
                        <div className="flex justify-between items-center bg-slate-900 p-1 rounded-lg">
                          <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${
                            node.type === "Trigger" ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" :
                            node.type === "Condition" ? "bg-purple-500/10 text-purple-400 border border-purple-500/20" :
                            "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          }`}>
                            {node.type}
                          </span>
                          <button
                            onClick={() => deleteNode(node.id)}
                            className="text-slate-500 hover:text-rose-500 p-0.5 rounded"
                            title="Drop Cell"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                        <h4 className="text-xs font-extrabold text-white">{node.label}</h4>
                        <p className="text-[10px] text-slate-400">{node.description}</p>
                      </div>

                      {index < nodes.length - 1 && (
                        <div className="hidden md:flex items-center justify-center">
                          <ChevronRight className="w-6 h-6 text-indigo-500 animate-pulse" />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {/* Add dynamic node helper box */}
                <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-3 mt-6">
                  <span className="text-[10px] text-slate-400 font-mono uppercase block">Add Step custom trigger condition:</span>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <input
                      type="text"
                      placeholder="Node parameter label..."
                      value={newLabel}
                      onChange={(e) => setNewLabel(e.target.value)}
                      className="text-xs p-2.5 bg-slate-900 text-white border border-slate-800 rounded-xl outline-none"
                    />
                    <select
                      value={newNodeType}
                      onChange={(e) => setNewNodeType(e.target.value as any)}
                      className="text-xs p-2.5 bg-slate-900 text-white border border-slate-800 rounded-xl outline-none"
                    >
                      <option value="Trigger">Sequence TRIGGER</option>
                      <option value="Condition">Gate CONDITION</option>
                      <option value="Action">Continuous ACTION</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Node description text..."
                      value={newDesc}
                      onChange={(e) => setNewDesc(e.target.value)}
                      className="text-xs p-2.5 bg-slate-900 text-white border border-slate-800 rounded-xl outline-none"
                    />
                  </div>
                  <button
                    onClick={handleAddNode}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-xs rounded-xl"
                  >
                    Add Automation Node Cell
                  </button>
                </div>
              </div>

              {/* Execution telemetry log panel */}
              <div className="lg:col-span-4 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <span className="text-xs font-black text-rose-300 uppercase tracking-wider block">2. ACTIVE SEQUENCE MONITOR LOG:</span>
                  
                  <div className="bg-slate-950 p-4 border border-slate-900 rounded-2xl font-mono text-[10px] space-y-2 h-56 overflow-y-auto pr-1">
                    {activeWorkflowRunsLog.map((log, i) => (
                      <div key={i} className={`pb-1 border-b border-slate-900/50 leading-normal ${
                        log.includes("✔️") ? "text-emerald-400 font-bold" :
                        log.includes("🚀") ? "text-[#00E5FF] font-black animate-pulse" :
                        "text-slate-400"
                      }`}>
                        {log}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-3 bg-indigo-950/20 border border-indigo-900/35 rounded-2xl font-mono text-[9px] text-slate-400 leading-relaxed text-left">
                  <h5 className="font-bold text-indigo-400 text-[10px] uppercase tracking-wider mb-1">Standard v50 Automation Blueprint</h5>
                  Our auto-payment pipeline intercepts incoming CRM leads. If estimated budget surpasses Surat textile threshold, 
                  the compliance engine spawns dynamic Freelancer agreements, hosts UPI QR scans and emails followups automatically.
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 4. UNIFIED MEMORY GRAPH */}
        {currentTab === "graph" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-[#00E5FF] uppercase tracking-widest flex items-center gap-2">
                  <Database className="w-5 h-5 text-[#00E5FF]" /> Unified Memory Graph Workspace
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">INTERCONNECTED RELATIONAL DATABASE COMPILING ENTITIES, LEADS & CAMPAIGNS IN A SINGLE REPOSITORY</p>
              </div>
              <span className="text-[9px] font-mono bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded">CROSS-CORRELATED LINK INDEX MATRIX</span>
            </div>

            <div className="p-4 bg-slate-900/20 border border-slate-900 rounded-3xl space-y-4">
              <div className="flex items-center gap-2 max-w-xl">
                <Search className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Query knowledge graph (e.g., 'Show all interactions with Client X', 'Campaign', 'Siddharth Verma')..."
                  value={graphSearchQuery}
                  onChange={(e) => setGraphSearchQuery(e.target.value)}
                  className="flex-1 text-xs py-2 px-3 bg-slate-950 text-white border border-slate-800 rounded-xl outline-none focus:border-indigo-500"
                />
                {graphSearchQuery && (
                  <button onClick={() => setGraphSearchQuery("")} className="text-xs text-slate-500 hover:text-white">Clear</button>
                )}
              </div>

              {/* Visual simulated network list of matchings */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {matchedEntities.map(node => (
                  <div
                    key={node.id}
                    onMouseEnter={() => setVisualHoverNode(node.id)}
                    onMouseLeave={() => setVisualHoverNode(null)}
                    className={`p-4 rounded-3xl border transition-all duration-300 relative ${
                      visualHoverNode === node.id 
                        ? "bg-slate-900 border-[#00E5FF] shadow-lg shadow-[#00E5FF]/10 scale-102"
                        : "bg-slate-950/70 border-slate-900"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className={`text-[9px] font-bold font-mono px-2 py-0.5 rounded ${
                        node.type === "Client" ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" :
                        node.type === "Campaign" ? "bg-purple-500/10 text-purple-400 border border-purple-500/20" :
                        node.type === "Lead" ? "bg-pink-500/10 text-pink-400 border border-pink-500/10" :
                        node.type === "Revenue" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/15" :
                        "bg-yellow-500/10 text-yellow-400 border border-yellow-500/10"
                      }`}>
                        {node.type}
                      </span>
                      <span className="text-[10px] text-slate-600 font-mono">#{node.id}</span>
                    </div>

                    <h4 className="text-sm font-black text-white">{node.label}</h4>
                    <p className="text-xs text-slate-400 mt-1.5 leading-normal">{node.details}</p>

                    <div className="mt-4 pt-3 border-t border-slate-900/50 space-y-1">
                      <span className="text-[9px] text-slate-500 font-mono block">Linked Network Dependencies:</span>
                      <div className="flex flex-wrap gap-1">
                        {node.linkedTo.map(linkId => {
                          const linkedItem = graphEntities.find(g => g.id === linkId);
                          return (
                            <span 
                              key={linkId} 
                              onClick={() => {
                                const label = linkedItem ? linkedItem.label : "";
                                setGraphSearchQuery(label);
                                triggerNotification(`Deep-linking graph view to: ${label}`);
                              }}
                              className="text-[9px] font-mono bg-slate-900 border border-slate-800 text-indigo-400 px-1.5 py-0.5 rounded hover:text-white cursor-pointer"
                            >
                              🔗 {linkedItem ? linkedItem.label : linkId}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {matchedEntities.length === 0 && (
                <div className="p-8 text-center bg-slate-950 rounded-2xl border border-dashed border-slate-900">
                  <p className="text-xs text-slate-500 font-mono">No linked knowledge entities match this active query schema.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 5. AGENT SELF-EVOLUTION PLAYGROUND */}
        {currentTab === "evolution" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-amber-400 uppercase tracking-widest flex items-center gap-2">
                  <Flame className="w-5 h-5 text-amber-400" /> Agent Instructions A/B Testing & Evolution
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">A/B TEST DIRECTIVES, ANALYZE CONVERSATIONAL PERFORMANCE ENGAGEMENTS, AND OPTIMIZE AUTOMATIC PROMPT PACK REVISIONS</p>
              </div>
              <button
                onClick={handleApplyOptimizer}
                disabled={isAiProcessing}
                className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs rounded-xl flex items-center gap-1 transition-transform"
              >
                <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Evolve Prompt Context
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Prompt Editor & History Log */}
              <div className="lg:col-span-8 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-black text-indigo-300">⚙️ SOVEREIGN AGENT DIRECTIVES EDIT BOARD</h4>
                  <span className="text-[9px] text-slate-500 font-mono font-bold">SYSTEM PROMPT WRITER</span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {agentsList.map(item => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setSelectedAgentEvolutionId(item.id);
                        if (item.id === 'ceo') {
                          setCurrentPromptDraft("Direct operations of Surat Nodal grid carefully. Keep strict INR tracking rules.");
                        } else if (item.id === 'sales') {
                          setCurrentPromptDraft("Listen carefully to client hesitation regarding pricing. Address immediately with ₹45,000 monthly target limits.");
                        } else {
                          setCurrentPromptDraft("Targeting Indian conglomerates on high conversion LinkedIn templates.");
                        }
                        triggerNotification(`Loaded instructions blueprint for ${item.name}`);
                      }}
                      className={`p-3 rounded-2xl border text-left ${
                        selectedAgentEvolutionId === item.id
                          ? "bg-slate-950 border-amber-500 text-white"
                          : "bg-slate-900/40 border-slate-900 text-slate-400"
                      }`}
                    >
                      <div className="text-xs font-black">{item.name}</div>
                      <div className="text-[9px] text-slate-500 font-mono">Ver: {item.promptVersion}</div>
                    </button>
                  ))}
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] text-slate-400 font-mono">ACTIVE SYSTEM INSTRUCTIONS PROMPT SYSTEM</label>
                  <textarea
                    value={currentPromptDraft}
                    onChange={(e) => setCurrentPromptDraft(e.target.value)}
                    className="w-full text-xs p-3.5 bg-slate-950 text-slate-300 border border-slate-850 rounded-xl font-mono outline-none focus:border-indigo-500 h-28"
                  />
                </div>

                {/* Version Revisions History */}
                <span className="text-[10px] text-slate-500 font-mono font-bold block">REVISION ARCHIVES:</span>
                <div className="space-y-2 max-h-28 overflow-y-auto pr-1">
                  {promptVersionHistory.map((hist, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-slate-950 border border-slate-900 text-[10px] font-mono flex justify-between items-center text-slate-400">
                      <div>
                        <span className="text-[#00E5FF] font-bold">{hist.version}</span> • <span className="text-slate-600">{hist.date}</span>
                        <div className="text-[9px] text-slate-500 truncate max-w-md mt-0.5">{hist.code}</div>
                      </div>
                      <button 
                        onClick={() => { setCurrentPromptDraft(hist.code); triggerNotification(`Reverted system rules to version ${hist.version}`); }}
                        className="text-xs text-indigo-400 hover:text-white"
                      >
                        Rollback
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* A/B Test Sandbox Area */}
              <div className="lg:col-span-4 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <span className="text-xs font-black text-rose-300 uppercase tracking-wider block">🔬 A/B TEST SANDBOX RUNNER:</span>
                  
                  <div className="space-y-2">
                    <div className="space-y-1">
                      <label className="text-[8px] text-slate-400 font-mono">VARIANT A DIRECTIVES:</label>
                      <input 
                        type="text" 
                        value={aState} 
                        onChange={(e) => setAState(e.target.value)}
                        className="w-full p-2 bg-slate-950 border border-slate-850 text-[10px] rounded text-slate-350"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[8px] text-slate-400 font-mono">VARIANT B DIRECTIVES:</label>
                      <input 
                        type="text" 
                        value={bState} 
                        onChange={(e) => setBState(e.target.value)}
                        className="w-full p-2 bg-slate-950 border border-slate-850 text-[10px] rounded text-slate-350"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleRunABTest}
                    className="w-full py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-xs rounded-xl"
                  >
                    Launch Conversion A/B Test Matchup
                  </button>
                </div>

                {testResultLogs && (
                  <div className="p-3 bg-slate-950 border border-indigo-950 rounded-2xl font-mono text-[9px] text-[#00E5FF] leading-normal text-left">
                    {testResultLogs}
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* 6. REVENUE ACCELERATOR MARKETPLACE */}
        {currentTab === "marketplace" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-pink-400 uppercase tracking-widest flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-pink-400" /> Revenue Accelerator Creator Marketplace
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">SELL HIGH-VALUE INTEGRATION TEMPLATES, COMPLIANT WORKFLOW CHAINS, AND COGNITIVE PROMPT PACKS</p>
              </div>
              <span className="text-[9px] font-mono bg-[#FF007A]/10 text-[#FF007A] border border-[#FF007A]/20 px-2 py-0.5 rounded">COMMISSION MODEL ACTIVE</span>
            </div>

            {/* Category selection */}
            <div className="flex items-center gap-2.5">
              {["All", "Agent", "Workflow", "Prompt Pack"].map((cat: any) => (
                <button
                  key={cat}
                  onClick={() => setMarketplaceCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                    marketplaceCategory === cat
                      ? "bg-slate-900 border-pink-500 text-white"
                      : "bg-slate-950/20 border-slate-850 text-slate-400 hover:text-white"
                  }`}
                >
                  {cat} Listings
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Listing grid items list */}
              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredMarketplaceItems.map(item => (
                  <div key={item.id} className="p-4 bg-slate-950/85 border border-slate-900 rounded-3xl space-y-3 relative group">
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] font-mono bg-slate-900 text-indigo-400 px-2 py-0.5 rounded">
                        {item.type.toUpperCase()}
                      </span>
                      <span className="text-xs font-black text-emerald-400">{item.price}</span>
                    </div>

                    <h4 className="text-xs font-extrabold text-white">{item.title}</h4>
                    <p className="text-[10px] text-slate-400 font-mono">Author ID: {item.author}</p>

                    <div className="flex justify-between items-center text-[9px] text-slate-500 pt-2.5 border-t border-slate-900/50">
                      <span>💼 Platform fee cut: {item.commissionRate}</span>
                      <span>⭐ Rating: {item.rating} ({item.downloads} downloads)</span>
                    </div>

                    <button
                      onClick={() => triggerNotification(`Successfully downloaded preset blueprint into active workflow cells!`)}
                      className="w-full py-1.5 bg-slate-900 hover:bg-slate-850 text-slate-200 text-[10px] font-black rounded-lg mt-2 font-mono"
                    >
                      Import Sandbox Blueprint Preset
                    </button>
                  </div>
                ))}
              </div>

              {/* Creators custom uploads engine */}
              <div className="lg:col-span-4 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <span className="text-xs font-black text-slate-300 uppercase tracking-widest block">📤 POST NEW TEMPLATE LISTING</span>
                
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-400 font-mono">LISTING NAME</label>
                    <input
                      type="text"
                      placeholder="e.g. Nagpur Logistics Swarm Config"
                      value={newListingTitle}
                      onChange={(e) => setNewListingTitle(e.target.value)}
                      className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-[9px] text-slate-400 font-mono">LISTING CLASSIFICATION</label>
                      <select
                        value={newListingType}
                        onChange={(e) => setNewListingType(e.target.value as any)}
                        className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none"
                      >
                        <option value="Agent">Intelligent Agent Core</option>
                        <option value="Workflow">Integrated Automated Workflow</option>
                        <option value="Prompt Pack">Custom System Prompt Pack</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] text-slate-400 font-mono">PRICE (INR)</label>
                      <input
                        type="text"
                        placeholder="e.g. ₹1,999"
                        value={newListingPrice}
                        onChange={(e) => setNewListingPrice(e.target.value)}
                        className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-850 rounded-xl outline-none"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleAddMarketplaceListing}
                    className="w-full py-2 bg-gradient-to-r from-pink-500 to-indigo-600 text-slate-950 font-black text-xs rounded-xl"
                  >
                    Confirm Creator Listing Post
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 7. EXECUTIVE WAR ROOM */}
        {currentTab === "warroom" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-indigo-400 uppercase tracking-widest flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[#00E5FF]" /> Executive War Room Operations
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">REVENUE FORECASTS, PIPELINE HEALTHS, AND AGENT PERFORMANCE MATRIX ANALYSIS</p>
              </div>
              <span className="text-[9px] font-mono bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded">REAL TIME TELEMETRY</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Revenue projection curves using standard safe HTML/SVG */}
              <div className="lg:col-span-8 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl space-y-4">
                <span className="text-xs font-black text-indigo-300 uppercase tracking-wider block">📈 4-MONTH VALUE TURNOVER FORECAST PROJECTION:</span>
                
                <div className="relative pt-4">
                  {/* Custom CSS representation of bar projection chart */}
                  <div className="h-44 flex items-end justify-between gap-4 bg-slate-950/60 p-4 rounded-2xl border border-slate-900">
                    {growthForecast.map((item, idx) => {
                      const hVal = idx === 0 ? "h-1/4" : idx === 1 ? "h-1/2" : idx === 2 ? "h-3/4" : "h-full";
                      return (
                        <div key={idx} className="flex-1 flex flex-col items-center justify-end h-full">
                          <span className="text-[9px] text-[#00E5FF] font-mono font-bold mb-1">₹{(item.revenue / 100000).toFixed(1)}L</span>
                          <div className={`w-full bg-gradient-to-t from-indigo-900 via-purple-600 to-[#FF007A] rounded-t-lg transition-all duration-1000 ${hVal}`} />
                          <span className="text-[8px] text-slate-500 font-mono mt-2 text-center uppercase">{item.month}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="p-3.5 bg-slate-950/50 rounded-2xl border border-slate-900">
                    <span className="text-[9px] text-slate-500 block">PROJECTED ROI MULTIPLIER RATE</span>
                    <span className="text-lg font-black text-emerald-400">4.16x Compound Increment</span>
                  </div>
                  <div className="p-3.5 bg-slate-950/50 rounded-2xl border border-slate-900">
                    <span className="text-[9px] text-slate-500 block">RECONCILIATION RISK EVALUATION</span>
                    <span className="text-lg font-black text-yellow-400">Minimal Variance Checked</span>
                  </div>
                </div>
              </div>

              {/* Active alerts & Critical threats */}
              <div className="lg:col-span-4 p-5 bg-slate-900/30 border border-slate-900 rounded-3xl flex flex-col justify-between space-y-4">
                <div className="space-y-4">
                  <span className="text-xs font-black text-rose-300 uppercase tracking-wider block">⚠️ COGNITIVE RISK ALERTS:</span>
                  
                  <div className="space-y-2">
                    {riskAlerts.map((alert, i) => (
                      <div key={i} className="p-3 rounded-2xl bg-slate-950 border border-slate-900 space-y-1">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-extrabold text-white">{alert.title}</span>
                          <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded ${
                            alert.level === 'High' ? 'bg-red-500/10 text-red-400' : 'bg-yellow-500/10 text-yellow-400'
                          }`}>
                            {alert.level}
                          </span>
                        </div>
                        <p className="text-[9px] text-slate-400">{alert.text}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-3.5 bg-slate-950/80 border border-slate-900 rounded-2xl space-y-2 text-left">
                  <span className="text-[9px] text-slate-500 font-mono block">PIPELINE CLOSURE HEALTH RATE:</span>
                  <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 w-3/4" />
                  </div>
                  <div className="flex justify-between text-[9px] font-mono text-slate-400">
                    <span>Target Completed: ₹1.25L</span>
                    <span>Pipeline Volume: ₹15L</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 8. CONTRACT & PROPOSAL ENGINE */}
        {currentTab === "legal" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                  <FileSignature className="w-5 h-5 text-emerald-400" /> Contract Agreement & Proposal Engine
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">GENERATE LEGAL INDIAN FREELANCE CONTRACTS AND CUSTOM PROPOSALS WITH BUILT-IN SIGNATURES</p>
              </div>
              <button
                onClick={handleDraftAgreement}
                className="px-3 py-1.5 bg-emerald-500 text-slate-950 font-black text-xs rounded-xl"
              >
                Synthesize Legal Agreement
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Inputs */}
              <div className="lg:col-span-4 p-5 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-4">
                <span className="text-xs font-black text-indigo-300">⚖️ SERVICE DOCKET CONFIG</span>
                
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-400 font-mono">TARGET CLIENT COMPANY</label>
                    <input
                      type="text"
                      value={proposalClient}
                      onChange={(e) => setProposalClient(e.target.value)}
                      className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-800 rounded-xl"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-400 font-mono">SERVICE OFFERS SPEC</label>
                    <input
                      type="text"
                      value={proposalService}
                      onChange={(e) => setProposalService(e.target.value)}
                      className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-800 rounded-xl"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-400 font-mono">PROPOSAL VALUE BUDGET</label>
                    <input
                      type="text"
                      value={proposalBudget}
                      onChange={(e) => setProposalBudget(e.target.value)}
                      className="w-full text-xs p-2.5 bg-slate-950 text-white border border-slate-800 rounded-xl"
                    />
                  </div>
                </div>

                <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-900 space-y-2">
                  <span className="text-[9px] text-slate-500 font-mono uppercase block">SIMULATED E-SIGN REGISTRY</span>
                  <div className="h-20 bg-slate-900 border border-dashed border-slate-800 rounded-lg flex items-center justify-center cursor-pointer hover:border-slate-700">
                    {isSignFinalized ? (
                      <span className="text-[#00E5FF] font-mono text-[10px] uppercase font-black">✔ VERIFIED SECURE SIGNATURE COMMITTED</span>
                    ) : (
                      <span className="text-slate-500 font-sans text-[10px]">Click Box to Draw Secure Signature</span>
                    )}
                  </div>
                  <button
                    onClick={() => { setIsSignFinalized(true); triggerNotification("E-Signature catalog registered!"); }}
                    className="w-full py-1.5 bg-slate-900 hover:bg-slate-850 text-xs font-black text-slate-200 rounded-xl font-mono"
                  >
                    Commit Verified E-Signature
                  </button>
                </div>
              </div>

              {/* Aggrements compiler screen output */}
              <div className="lg:col-span-8 p-5 bg-slate-900/35 border border-slate-900 rounded-3xl space-y-4">
                <span className="text-xs font-black text-indigo-300 block">📄 COMPILED PRINT READY AGREEMENT DOCKET</span>
                
                {compiledAgreementHtml ? (
                  <div className="text-xs p-4 bg-slate-950 border border-slate-900 rounded-2xl max-h-96 overflow-y-auto font-mono text-slate-300 leading-relaxed whitespace-pre-wrap">
                    {compiledAgreementHtml}
                  </div>
                ) : (
                  <div className="p-12 text-center bg-slate-950 border border-dashed border-slate-900 rounded-2xl font-mono text-[11px] text-slate-500">
                    No active legal dockets spawned yet. Use left parameters to compile system.
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* 9. SALES CALL CENTER */}
        {currentTab === "support" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-indigo-400 uppercase tracking-widest flex items-center gap-2">
                  <Smartphone className="w-5 h-5 text-indigo-400 animate-pulse" /> AI Sales Call objections Center
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">AUTOMATED SALES OBJECTION REPLIES AND HIGH CONVERSION COGNITIVE SCRIPTS</p>
              </div>
              <button
                onClick={handleGenerateObjectionScript}
                className="px-3.5 py-1.5 bg-[#FF007A] text-slate-950 font-black text-xs rounded-xl"
              >
                Synthesize Script playbook
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Inputs objection handler */}
              <div className="lg:col-span-5 p-5 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-4">
                <span className="text-xs font-black text-[#00E5FF]">🎙️ OBJECTION DE-ESCALATION CONFIG</span>
                
                <div className="space-y-2">
                  <label className="text-[9px] text-slate-400 font-mono">CLIENT OBJECTION PHRASE</label>
                  <textarea
                    value={salesLeadQuery}
                    onChange={(e) => setSalesLeadQuery(e.target.value)}
                    className="w-full text-xs p-3 bg-slate-950 text-white border border-slate-800 rounded-xl outline-none focus:border-indigo-500 h-28"
                  />
                </div>

                {/* Simulated voice dialer system */}
                <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl space-y-3">
                  <div className="flex justify-between items-center border-b border-slate-900 pb-2">
                    <span className="text-[9px] text-slate-500 font-mono uppercase">Intelligent Dialer</span>
                    <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono ${
                      dialerStatus === 'Standby' ? 'bg-slate-900 text-slate-400' : 'bg-red-500/10 text-red-500 animate-pulse'
                    }`}>
                      {dialerStatus}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={dialTargetName}
                      onChange={(e) => setDialTargetName(e.target.value)}
                      className="flex-1 bg-slate-900 border border-slate-800 p-2 text-[11px] rounded text-white"
                      placeholder="Callee name..."
                    />
                    <button
                      onClick={handleLaunchMockCall}
                      className="px-3 py-1.5 bg-emerald-500 text-slate-950 font-black text-xs rounded-lg"
                    >
                      Dial Call
                    </button>
                  </div>
                  <span className="text-[9px] text-slate-500 leading-tight block">Simulates outgoing lead qualification with automated text to speech prompt.</span>
                </div>
              </div>

              {/* Plays script response details */}
              <div className="lg:col-span-7 p-5 bg-slate-900/35 border border-slate-900 rounded-3xl space-y-4">
                <span className="text-xs font-black text-indigo-300 block">📞 REAL-TIME EXECUTIVE SPEECH PLAYBOOK</span>
                
                {objectionVoiceResponse ? (
                  <div className="space-y-3">
                    <div className="text-xs p-4 bg-slate-950 border border-slate-900 rounded-2xl font-mono text-slate-350 leading-relaxed whitespace-pre-wrap max-h-80 overflow-y-auto">
                      {objectionVoiceResponse}
                    </div>
                    <button
                      onClick={() => {
                        if ("speechSynthesis" in window) {
                          const utterance = new SpeechSynthesisUtterance(objectionVoiceResponse.substring(0, 250));
                          window.speechSynthesis.speak(utterance);
                          triggerNotification("Synthesized Objection Playbook Voice Playback !");
                        }
                      }}
                      className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-black text-white rounded-xl font-mono flex items-center gap-1.5"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Speak Playbook Out Loud
                    </button>
                  </div>
                ) : (
                  <div className="p-12 text-center bg-slate-950 border border-dashed border-slate-900 rounded-2xl font-mono text-[11px] text-slate-500">
                    No objection script parsed yet. Press top button.
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* 10. ENTERPRISE AUDIT & COMPLIANCE */}
        {currentTab === "audit" && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div className="flex border-b border-indigo-950 pb-2 justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-rose-400 uppercase tracking-widest flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#00E5FF]" /> Enterprise Audit, Permissions & Compliance
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">COMPREHENSIVE ACTIVITY LOGGER AND MULTI-ROLE SECURITY MATRICES PREVENTING ILLEGAL OVERRIDES</p>
              </div>
              <span className="text-[9px] font-mono bg-rose-500/10 text-rose-400 border border-rose-500/20 px-2 py-0.5 rounded">ISO-27001 SECURITIES LOGGED</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Permission switch controls */}
              <div className="lg:col-span-4 p-5 bg-slate-900/40 border border-slate-900 rounded-3xl space-y-4">
                <span className="text-xs font-black text-indigo-300">🛡️ SYSTEM AUTHORIZATION SWITCHES</span>
                
                <div className="space-y-3 font-sans text-xs">
                  {[
                    { key: "execTransactions", label: "Allow Swarm financial ledger transactions writing", color: "from-blue-650 to-indigo-650" },
                    { key: "writePrompts", label: "Modify self-evolution instructions prompt", color: "from-purple-650 to-pink-650" },
                    { key: "approveContracts", label: "Finalize freelancer dockets and proposal PDFs", color: "from-emerald-650 to-teal-650" },
                    { key: "deleteTenant", label: "Absolute purge authority over workspaces", color: "from-rose-650 to-red-650" }
                  ].map((perm) => (
                    <div key={perm.key} className="p-3 bg-slate-950 rounded-2xl border border-slate-900 flex justify-between items-center">
                      <span className="text-slate-300 font-semibold leading-normal">{perm.label}</span>
                      <button
                        onClick={() => handleTogglePermission(perm.key as any)}
                        className={`text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded transition-colors ${
                          staffPermissionMatrix[perm.key as keyof typeof staffPermissionMatrix] 
                            ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25"
                            : "bg-rose-500/15 text-rose-400 border border-rose-500/25"
                        }`}
                      >
                        {staffPermissionMatrix[perm.key as keyof typeof staffPermissionMatrix] ? "ENABLED" : "LOCKED"}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Audit trail view */}
              <div className="lg:col-span-8 p-5 bg-slate-900/35 border border-slate-900 rounded-3xl space-y-4">
                <span className="text-xs font-black text-indigo-300 block">🗄️ SECURE SECTOR ACTIVITY TRAIL</span>
                
                <div className="bg-slate-950 p-4 border border-slate-900 rounded-2xl font-mono text-[10px] space-y-3 max-h-80 overflow-y-auto">
                  {auditLogs.map((log) => (
                    <div key={log.id} className="pb-2 border-b border-slate-900/50 flex justify-between items-start gap-4 text-slate-400">
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-slate-600">[{log.timestamp}]</span>
                          <span className="text-white font-extrabold">{log.actor}</span>
                        </div>
                        <p className="text-slate-350 mt-1">{log.action}</p>
                      </div>
                      <span className={`text-[8px] font-black uppercase px-1.5 py-0.5 rounded leading-none shrink-0 ${
                        log.status === "success" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/25" :
                        log.status === "warning" ? "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20" :
                        "bg-rose-500/15 text-rose-400 border border-rose-500/20"
                      }`}>
                        {log.status.toUpperCase()}
                      </span>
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
