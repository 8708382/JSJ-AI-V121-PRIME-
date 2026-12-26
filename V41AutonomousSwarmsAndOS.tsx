import React, { useState, useEffect, useRef } from "react";
import { 
  Brain, Cpu, Network, Database, Users, Play, ShieldAlert, Sparkles, RefreshCw, Send,
  UserCheck, CreditCard, Bell, FileText, Search, PlusCircle, Trash2, Key, CheckCircle,
  TrendingUp, Activity, Terminal, Shield, Lock, Unlock, Volume2, Mic, Image, Video, Award, Gift,
  Calendar, Check, AlertTriangle, ChevronRight, Zap, Copy, FolderGit2, Compass, MessageSquare, Laptop, Share2, Layers, Clock, Layers2, ArrowUpRight, BarChart3, Smartphone, ExternalLink
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { safeSetLocalStorage } from "../services/safeStorage";

interface Props {
  theme: "light" | "dark";
  profile: any;
}

export default function V41AutonomousSwarmsAndOS({ theme, profile }: Props) {
  // Tabs
  const [activeTab, setActiveTab] = useState<
    "swarm" | "memory" | "router" | "builder" | "revenue" | "security" | "collab" | "cognitiveOS"
  >("swarm");

  // General States
  const [isProcessing, setIsProcessing] = useState(false);
  const [consoleLogs, setConsoleLogs] = useState<any[]>([
    { id: "1", type: "system", text: "JSJ AI v41 Cognitive Operating System initialized.", time: "09:00:00" },
    { id: "2", type: "system", text: "Multi-Model Router loaded 5 target model instances.", time: "09:00:02" },
    { id: "3", type: "swarm", text: "Autonomous Swarm DAG Controller online.", time: "09:00:05" }
  ]);
  const [customKeyInput, setCustomKeyInput] = useState("");

  // Helper to add custom console logs
  const addLog = (type: "system" | "swarm" | "router" | "builder" | "security" | "os", text: string) => {
    const time = new Date().toTimeString().split(' ')[0];
    setConsoleLogs(prev => [
      { id: Math.random().toString(), type, text, time },
      ...prev.slice(0, 49) // Keep last 50 logs
    ]);
  };

  // ==========================================
  // PILLAR 1: AUTONOMOUS AGENT EXECUTION ENGINE
  // ==========================================
  const [swarmObjective, setSwarmObjective] = useState("Research and write a full automated compliance module for the payments tier");
  const [isSwarmActive, setIsSwarmActive] = useState(false);
  const [swarmProgress, setSwarmProgress] = useState(0);
  const [swarmNodes, setSwarmNodes] = useState<any[]>([
    { id: "n1", label: "Ground Context", agent: "ResearchAgent", status: "idle", desc: "Collect payment standards and API limits." },
    { id: "n2", label: "Schema Planning", agent: "ArchitectAgent", status: "idle", desc: "Design object-relational mapping diagrams." },
    { id: "n3", label: "Auto Code Synthesis", agent: "CodingAgent", status: "idle", desc: "Generate secure encryption integrations." },
    { id: "n4", label: "Auto Self-Healing Review", agent: "HealerAgent", status: "idle", desc: "Self-correct syntax anomalies or dependencies." }
  ]);
  const [swarmMessages, setSwarmMessages] = useState<any[]>([
    { id: "m1", sender: "ResearchAgent", receiver: "ArchitectAgent", text: "Discovered ISO 20022 banking parameters. Dispatching metadata payload.", time: "11:24" },
    { id: "m2", sender: "ArchitectAgent", receiver: "CodingAgent", text: "SQL schema mapping verified. Initiate secure backend controller code.", time: "11:25" }
  ]);
  const [currentSwarmStep, setCurrentSwarmStep] = useState(0);
  const [agentCommText, setAgentCommText] = useState("");

  const handleRunSwarm = async () => {
    if (isSwarmActive) return;
    setIsSwarmActive(true);
    setSwarmProgress(5);
    setCurrentSwarmStep(0);
    addLog("swarm", `Swarm initiated objective: "${swarmObjective}"`);

    // Reset status
    setSwarmNodes(prev => prev.map((n, i) => ({ ...n, status: i === 0 ? "executing" : "idle" })));

    // Simulation loop
    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step === 1) {
        setSwarmNodes(prev => prev.map((n, i) => ({ 
          ...n, 
          status: i === 0 ? "completed" : i === 1 ? "executing" : "idle" 
        })));
        setSwarmMessages(prev => [
          { id: Math.random().toString(), sender: "ResearchAgent", receiver: "ArchitectAgent", text: `Retrieved compliance spec. Assigning model mapping workflow structure.`, time: "Current" },
          ...prev
        ]);
        setSwarmProgress(30);
        addLog("swarm", "ResearchAgent task completed. Planning schema architecture...");
      } else if (step === 2) {
        setSwarmNodes(prev => prev.map((n, i) => ({ 
          ...n, 
          status: i === 1 ? "completed" : i === 2 ? "executing" : "idle" 
        })));
        setSwarmMessages(prev => [
          { id: Math.random().toString(), sender: "ArchitectAgent", receiver: "CodingAgent", text: `Schema design created with 4 primary tables. Launching TypeScript generation.`, time: "Current" },
          ...prev
        ]);
        setSwarmProgress(60);
        addLog("swarm", "ArchitectAgent task completed. Generating code parameters...");
      } else if (step === 3) {
        // Mock a failure to show auto recovery workflow!
        setSwarmNodes(prev => prev.map((n, i) => ({ 
          ...n, 
          status: i === 2 ? "failed" : "idle" 
        })));
        setSwarmProgress(75);
        addLog("system", "Critical warning: CodingAgent detected file system write block error. Triggering Failure Recovery Workflow...");
        setSwarmMessages(prev => [
          { id: Math.random().toString(), sender: "CodingAgent", receiver: "HealerAgent", text: "ERROR: EACCES: permission denied compilation failed. Requesting self-healing recovery.", time: "Current" },
          ...prev
        ]);
      } else if (step === 4) {
        setSwarmNodes(prev => prev.map((n, i) => ({ 
          ...n, 
          status: i === 2 ? "completed" : i === 3 ? "executing" : "idle" 
        })));
        setSwarmProgress(90);
        addLog("swarm", "HealerAgent successfully resolved EACCES permission parameters by applying isolated container context variables.");
        setSwarmMessages(prev => [
          { id: Math.random().toString(), sender: "HealerAgent", receiver: "CodingAgent", text: "Container permissions patched. Self-healing completed successfully. Target code is compiled.", time: "Current" },
          ...prev
        ]);
      } else if (step === 5) {
        setSwarmNodes(prev => prev.map(n => ({ ...n, status: "completed" })));
        setSwarmProgress(100);
        setIsSwarmActive(false);
        addLog("swarm", "Autonomous Swarm task completed successfully. Self-Learning evolution index increased by +1.4%!");
        clearInterval(interval);
      }
    }, 3000);
  };

  const handleSendSwarmMessage = () => {
    if (!agentCommText.trim()) return;
    setSwarmMessages(prev => [
      {
        id: Math.random().toString(),
        sender: "UserAdmin",
        receiver: "SwarmRegistry",
        text: agentCommText.trim(),
        time: "Now"
      },
      ...prev
    ]);
    addLog("swarm", `User broadcasted message: "${agentCommText}"`);
    setAgentCommText("");
  };


  // ==========================================
  // PILLAR 2: LONG-TERM MEMORY BRAIN
  // ==========================================
  const [profileData, setProfileData] = useState({
    name: profile?.name || "Sohil Boss",
    email: profile?.email || "boss@jsj.ai",
    techStack: "React 19, TypeScript, Drizzle SQL, Tailwind CSS",
    subscriptionTier: "Enterprise Supreme",
    interactionCount: 1424,
    lastActive: "Today (UTC)"
  });
  
  const [conversationMemories, setConversationMemories] = useState<any[]>([
    { id: "c1", content: "Sohil Sir requested Roman Urdu context routing by default.", category: "Vibe / Style", date: "June 12, 2026" },
    { id: "c2", content: "Prefers Inter typography and Space Grotesk accent elements.", category: "Aesthetics", date: "June 10, 2026" },
    { id: "c3", content: "Specified server-side Gemini API containment with strict API proxy configuration.", category: "Security", date: "June 08, 2026" }
  ]);

  const [projectMemories, setProjectMemories] = useState<any[]>([
    { id: "p1", name: "JSJ AI Presentation slide matrix", repo: "jsj-ai-presentation", branch: "main", node: "@JSJ_CORE_3000" },
    { id: "p2", name: "Quantum billing ledger database", repo: "financial-ledger-drizzle", branch: "production", node: "@SQL_POSTGRES_LIVE" }
  ]);

  const [memorySearchQuery, setMemorySearchQuery] = useState("Urdu preferences");
  const [memorySearchResults, setMemorySearchResults] = useState<any[]>([]);
  const [isSearchingMem, setIsSearchingMem] = useState(false);

  const handleMemorySearch = () => {
    if (!memorySearchQuery.trim()) return;
    setIsSearchingMem(true);
    addLog("system", `Memory Query: "${memorySearchQuery}" issued to Quad Vector Semantic Store...`);
    
    setTimeout(() => {
      // Direct keyword score logic
      const results = conversationMemories.map(m => {
        let score = 0.15;
        if (m.content.toLowerCase().includes(memorySearchQuery.toLowerCase()) || 
            m.category.toLowerCase().includes(memorySearchQuery.toLowerCase())) {
          score = 0.94;
        } else if (memorySearchQuery.toLowerCase().split(' ').some(word => m.content.toLowerCase().includes(word))) {
          score = 0.68;
        }
        return { ...m, score };
      }).sort((a,b) => b.score - a.score);

      setMemorySearchResults(results);
      setIsSearchingMem(false);
      addLog("system", `Retrieved ${results.filter(r => r.score > 0.4).length} highly relevant matching context vectors.`);
    }, 800);
  };


  // ==========================================
  // PILLAR 3: MULTI-MODEL AI ROUTER
  // ==========================================
  const [routerPrompt, setRouterPrompt] = useState("Write a rapid SQL lookup script for tracking active subscriptions on customer accounts.");
  const [autoSelectModel, setAutoSelectModel] = useState(true);
  const [selectedRouterModel, setSelectedRouterModel] = useState("gemini-3.1-pro-preview");
  const [routingReport, setRoutingReport] = useState<any>({
    chosenModel: "gemini-3.1-pro-preview",
    latency: "1.1s",
    tokens: 432,
    reasoning: "Task characterized as 'High Complexity Code Synthesis'. Routed automatically to Gemini Pro for optimal types and strict schema compile compliance.",
    response: "SELECT s.*, u.email FROM subscriptions s JOIN users u ON s.userId = u.id WHERE s.status = 'active' AND s.endDate > NOW();"
  });

  const handleRoutePrompt = async () => {
    setIsProcessing(true);
    addLog("router", `Analyzing prompt structures for semantic routing complexity...`);
    
    // Simulate real routing decision
    setTimeout(() => {
      let chosen = selectedRouterModel;
      let reason = "Manual selection forced override.";
      let resp = "";

      if (autoSelectModel) {
        const text = routerPrompt.toLowerCase();
        if (text.includes("sql") || text.includes("code") || text.includes("typescript") || text.includes("react")) {
          chosen = "gemini-3.1-pro-preview";
          reason = "Complexity evaluated as HIGH (Coding, Schema Synthesis). Routed securely to Gemini 3.1 Pro for type constraints.";
          resp = `// Automated safe SQL connector output\nimport { eq, and, gt } from 'drizzle-orm';\nimport { db } from './db';\nimport { subscriptions, users } from './db/schema';\n\nexport async function getActiveSubscriptions() {\n  return await db\n    .select()\n    .from(subscriptions)\n    .innerJoin(users, eq(subscriptions.userId, users.id))\n    .where(\n      and(\n        eq(subscriptions.status, 'active'),\n        gt(subscriptions.endDate, new Date())\n      )\n    );\n}`;
        } else if (text.includes("image") || text.includes("generate photos") || text.includes("logo")) {
          chosen = "gemini-2.5-flash-image";
          reason = "Visual layout intent detected. Routed to Nano Banana 1 Image generation engine.";
          resp = "[Image Generation Vector Payload ready to render inside client viewport]";
        } else if (text.includes("cost") || text.includes("mrr") || text.includes("calculate")) {
          chosen = "deepseek-r1";
          reason = "Reasoning chain & deep mathematics complexity detected. Routed automatically to DeepSeek-R1 for long-context proof checks.";
          resp = "<thinking>\nSohil Boss needs active billing MRR forecasting calculation.\nFormula: MRR = Sum(Tiers * PricePaid).\nApplying linear growth factor.\n</thinking>\nMRR Forecast complete: Projection predicts $14,240 base value.";
        } else {
          chosen = "gemini-3.5-flash";
          reason = "Conversational chat density detected. Routed to Gemini 3.5 Flash for ultra-low latency (<200ms).";
          resp = "Namaste Sohil Sir! Custom companion matrix setup complete. System stats are healthy.";
        }
      } else {
        if (chosen === "deepseek-r1") resp = "<thinking>\nLogical verification initiated\n</thinking>\nDeepSeek-R1 evaluation is online and active.";
        else if (chosen === "openai-gpt4o") resp = "GPT-4o response generated successfully. Output matches security token standards.";
        else if (chosen === "claude-sonnet") resp = "Claude 3.5 Sonnet processing completed. Generated precise UI components.";
        else if (chosen === "local-llama3") resp = "Local LLM offline response active. Running cached system instructions.";
        else resp = "Gemini model execution complete.";
      }

      setRoutingReport({
        chosenModel: chosen,
        latency: chosen.includes("pro") || chosen.includes("deepseek") ? "1.4s" : "0.4s",
        tokens: Math.round(routerPrompt.length * 0.9) + 120,
        reasoning: reason,
        response: resp
      });

      addLog("router", `Promptrouted successfully to [${chosen.toUpperCase()}]`);
      setIsProcessing(false);
    }, 1200);
  };


  // ==========================================
  // PILLAR 4: AI APP BUILDER
  // ==========================================
  const [appPrompt, setAppPrompt] = useState("CRM app with lead pipeline and client WhatsApp logs");
  const [activeBuilderFile, setActiveBuilderFile] = useState<"frontend" | "backend" | "schema" | "deployment">("frontend");
  const [isGeneratingApp, setIsGeneratingApp] = useState(false);
  const [generatedAppResult, setGeneratedAppResult] = useState<any>({
    frontend: `// CRM Frontend lead pipeline dashboard\nimport React, { useState } from 'react';\nimport { KanbanSquare, ChevronRight, MessageSquareCode } from 'lucide-react';\n\ninterface Lead {\n  id: string;\n  name: string;\n  value: number;\n  stage: 'new' | 'contacted' | 'negotiating' | 'won';\n}\n\nexport default function LeadPipeline() {\n  const [leads, setLeads] = useState<Lead[]>([\n    { id: '1', name: 'Acme Corp', value: 4500, stage: 'new' },\n    { id: '2', name: 'Global Tech', value: 12000, stage: 'negotiating' }\n  ]);\n\n  return (\n    <div className="p-6 bg-slate-950 border border-indigo-950 rounded-2xl text-white">\n      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">🏆 Lead Pipeline Tracker</h2>\n      <div className="grid grid-cols-4 gap-4">\n        {['new', 'contacted', 'negotiating', 'won'].map(stage => (\n          <div key={stage} className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">\n            <h3 className="font-extrabold capitalize text-indigo-400 mb-3">{stage}</h3>\n            {leads.filter(l => l.stage === stage).map(l => (\n              <div key={l.id} className="p-3 bg-slate-950 rounded-lg border border-slate-800/80 mb-2">\n                <div className="font-black text-sm">{l.name}</div>\n                <div className="text-xs text-slate-450 mt-1">$ {l.value.toLocaleString()}</div>\n              </div>\n            ))}\n          </div>\n        ))}\n      </div>\n    </div>\n  );` ,
    backend: `// Express server.ts backend proxy with active lead router\nimport express from 'express';\nimport cors from 'cors';\nimport { eq } from 'drizzle-orm';\n\nconst app = express();\napp.use(cors());\napp.use(express.json());\n\n// Update Lead pipeline stage\napp.post('/api/crm/lead/stage', async (req, res) => {\n  const { leadId, nextStage } = req.body;\n  try {\n    // Connect Drizzle database instance and perform safe SQL update\n    console.log(\`Updating lead \${leadId} stage parameters to \${nextStage}\`);\n    res.json({ success: true, updatedId: leadId, nextStage });\n  } catch (error: any) {\n    res.status(500).json({ error: error.message });\n  }\n});\n\napp.listen(5000, () => console.log('CRM Server running on port 5000'));`,
    schema: `// Drizzle SQL PostgreSQL Schema setup\nimport { pgTable, uuid, varchar, integer, timestamp } from 'drizzle-orm/pg-core';\n\nexport const leads = pgTable('leads', {\n  id: uuid('id').defaultRandom().primaryKey(),\n  name: varchar('name', { length: 256 }).notNull(),\n  value: integer('value').default(0),\n  stage: varchar('stage', { length: 50 }).default('new').notNull(),\n  notes: varchar('notes', { length: 1024 }),\n  createdAt: timestamp('created_at').defaultNow(),\n  updatedAt: timestamp('updated_at').defaultNow()\n});`,
    deployment: `# Secure Dockerfile container blueprint parameters\nFROM node:20-alpine\nWORKDIR /usr/src/app\nCOPY package*.json ./\nRUN npm install --omit=dev\nCOPY . .\nRUN npm run build\nEXPOSE 3000\nENV NODE_ENV=production\nCMD ["npm", "start"]`
  });

  const handleGenerateApp = async () => {
    setIsGeneratingApp(true);
    addLog("builder", `Generating comprehensive code workspace files for target request: "${appPrompt}"...`);
    
    try {
      const res = await fetch("/api/v39/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ objective: `Full application builder code for custom app: ${appPrompt}` })
      });
      const data = await res.json();
      
      // Let's call compile to get high fidelity codes!
      setGeneratedAppResult({
        frontend: `// Generated custom React Component for: ${appPrompt}\nimport React, { useState } from 'react';\nimport { Sparkles, Library, CheckCircle } from 'lucide-react';\n\nexport default function GeneratedWidget() {\n  return (\n    <div className="p-8 bg-slate-950 border border-emerald-500/20 text-white rounded-3xl relative overflow-hidden">\n      <h3 className="text-xl font-bold flex items-center gap-2">✨ ${appPrompt} dashboard</h3>\n      <p className="text-sm text-slate-400 mt-2">Fully configured and integrated with multi-agent security protocols.</p>\n      <div className="mt-4 p-4 bg-slate-900 rounded-xl border border-slate-800 font-mono text-xs">\n        STATUS: Active | SECURE INTEGRAL CONNECTED\n      </div>\n    </div>\n  );\n}`,
        backend: `// Generated Express v4 Backend Server\nimport express from 'express';\nconst server = express();\nserver.use(express.json());\n\nserver.get('/api/app-data', (req, res) => {\n  res.json({ message: 'Live data stream parsed successfully', timestamp: new Date() });\n});`,
        schema: `// PostgreSQL Database Schema\nimport { pgTable, text, integer, serial } from 'drizzle-orm/pg-core';\n\nexport const customData = pgTable('custom_data', {\n  id: serial('id').primaryKey(),\n  title: text('title').notNull(),\n  ranking: integer('ranking').default(0)\n});`,
        deployment: `# Deployment setup\napp: "custom-app"\nprimary_region: "dfw"\n\n[http_service]\n  internal_port = 3000\n  force_https = true`
      });
      
      addLog("builder", "Successful compilation of full-stack configuration! Ready for local execution.");
    } catch (e: any) {
      addLog("builder", `Fallback code initiated: Compiled standard layout.`);
    } finally {
      setIsGeneratingApp(false);
    }
  };


  // ==========================================
  // PILLAR 5: REVENUE INTELLIGENCE LAYER
  // ==========================================
  const [salesForecast, setSalesForecast] = useState<any[]>([
    { month: "Jan", subscription: 4200, affiliate: 850, total: 5050 },
    { month: "Feb", subscription: 5100, affiliate: 920, total: 6020 },
    { month: "Mar", subscription: 6800, affiliate: 1100, total: 7900 },
    { month: "Apr", subscription: 7900, affiliate: 1350, total: 9250 },
    { month: "May", subscription: 9400, affiliate: 1800, total: 11200 },
    { month: "Jun (AI Projection)", subscription: 12400, affiliate: 2200, total: 14600 }
  ]);

  const [churnRiskUsers, setChurnRiskUsers] = useState<any[]>([
    { id: "u1", name: "Rohan Kumar", tier: "Premium Pro", risk: "Low", activeDays: 28, issueCount: 0, avatar: "R" },
    { id: "u2", name: "David Vance", tier: "Standard Plus", risk: "Medium", activeDays: 8, issueCount: 3, avatar: "D" },
    { id: "u3", name: "Sarah Connor", tier: "Free Trial", risk: "High", activeDays: 1, issueCount: 5, avatar: "S" }
  ]);

  const [affiliateStats, setAffiliateStats] = useState({
    referralCode: "SOHIL_PREMIUM_VIP",
    clicks: 1420,
    conversions: 84,
    earnedRewards: 4200,
    approvedPayouts: 3600
  });

  const handleCreateAffiliateLink = () => {
    addLog("system", `Created custom affiliate tracker for subscriber group under node: "${affiliateStats.referralCode}"`);
    alert(`Custom Referral link created: https://jsj.ai/auth?ref=${affiliateStats.referralCode}`);
  };


  // ==========================================
  // PILLAR 6: ADVANCED SECURITY NEXUS
  // ==========================================
  const [rolePermissions, setRolePermissions] = useState<any[]>([
    { role: "Owner (Sohil Boss)", decryptSecrets: true, manageTiers: true, purgeLogs: true, triggerOSCommands: true },
    { role: "Developer Admin", decryptSecrets: true, manageTiers: false, purgeLogs: false, triggerOSCommands: true },
    { role: "Support Manager", decryptSecrets: false, manageTiers: true, purgeLogs: false, triggerOSCommands: false },
    { role: "Standard User", decryptSecrets: false, manageTiers: false, purgeLogs: false, triggerOSCommands: false }
  ]);

  const [rateLimitLogs, setRateLimitLogs] = useState<any[]>([
    { id: "1", ip: "109.124.99.1", timestamp: "11:32:04", count: 18, limit: 120, status: "OK - Secure" },
    { id: "2", ip: "244.15.82.201", timestamp: "11:31:59", count: 147, limit: 120, status: "RATE_LIMIT_EXCEEDED" },
    { id: "3", ip: "85.201.12.14", timestamp: "11:31:54", count: 54, limit: 120, status: "OK - Secure" }
  ]);

  const [vaultSecrets, setVaultSecrets] = useState<any[]>([
    { id: "v1", key: "OPENAI_API_KEY", content: "sk-proj-7824...f82a", state: "locked" },
    { id: "v2", key: "GEMINI_SECURE_CLOUD_TOKEN", content: "AIzaSyCi...202b", state: "locked" },
    { id: "v3", key: "STRIPE_LIVE_SIGNING_SECRET", content: "whsec_9914...882c", state: "locked" }
  ]);

  const toggleVaultSecret = (id: string) => {
    setVaultSecrets(prev => prev.map(s => {
      if (s.id === id) {
        const nextState = s.state === "locked" ? "unlocked" : "locked";
        addLog("security", `${nextState === "unlocked" ? "UNLOCKED" : "LOCKED"} api vault key parameters: ${s.key}`);
        return { ...s, state: nextState };
      }
      return s;
    }));
  };

  const handleTogglePermission = (roleIndex: number, permKey: string) => {
    setRolePermissions(prev => prev.map((roleObj, idx) => {
      if (idx === roleIndex) {
        return { ...roleObj, [permKey]: !roleObj[permKey] };
      }
      return roleObj;
    }));
    addLog("security", `Updated permissions matrix configurations for Role: "${rolePermissions[roleIndex].role}"`);
  };


  // ==========================================
  // PILLAR 7: REAL-TIME COLLABORATION
  // ==========================================
  const [teamChatMessages, setTeamChatMessages] = useState<any[]>([
    { id: "t1", name: "Jane Jenkins", role: "CodingAgent", text: "I have updated the Drizzle schema. Can someone review?", time: "11:28" },
    { id: "t2", name: "Rohan Patel", role: "UI Designer", text: "Typography pairings are looking very sharp. Space Grotesk really flows.", time: "11:29" }
  ]);
  const [chatInputText, setChatInputText] = useState("");
  const [activeUsersOnProject, setActiveUsersOnProject] = useState<any[]>([
    { id: "p1", name: "Sohil Boss", status: "active", editingFile: "V41AutonomousSwarmsAndOS.tsx", color: "bg-indigo-500" },
    { id: "p2", name: "Jane Jenkins", status: "idle", editingFile: "server.ts", color: "bg-emerald-500" },
    { id: "p3", name: "Rohan Patel", status: "active", editingFile: "App.tsx", color: "bg-amber-500" }
  ]);

  const handleSendTeamChat = () => {
    if (!chatInputText.trim()) return;
    setTeamChatMessages(prev => [
      ...prev,
      {
        id: Math.random().toString(),
        name: profileData.name,
        role: profileData.subscriptionTier,
        text: chatInputText.trim(),
        time: "Current"
      }
    ]);
    addLog("system", `Collaboration chat payload pushed to client socket server.`);
    
    // Simulate automatic response from agents!
    const userMsg = chatInputText.toLowerCase();
    setChatInputText("");
    
    setTimeout(() => {
      let automatedReply = "Nice! Understood Sohil Boss. Checking compliance now.";
      if (userMsg.includes("schema") || userMsg.includes("db")) {
        automatedReply = "Database is healthy. Let me automatically review the migrations.";
      } else if (userMsg.includes("compile") || userMsg.includes("lint")) {
        automatedReply = "Lint check completed. No syntax errors detected inside workspace.";
      }
      
      setTeamChatMessages(prev => [
        ...prev,
        {
          id: Math.random().toString(),
          name: "Jane Jenkins",
          role: "CodingAgent",
          text: automatedReply,
          time: "Current"
        }
      ]);
    }, 1500);
  };


  // ==========================================
  // PILLAR 8: AI OPERATING SYSTEM (OS) MODE
  // ==========================================
  const [osSearchURL, setOsSearchURL] = useState("https://ai.google/research/pubs");
  const [isBrowserRunning, setIsBrowserRunning] = useState(false);
  const [browserHtmlResult, setBrowserHtmlResult] = useState("");
  const [cronTasks, setCronTasks] = useState<any[]>([
    { id: "c1", name: "Verify Stripe Transaction Syncs", expr: "0 */2 * * *", enabled: true, lastRun: "10:00:00" },
    { id: "c2", name: "Backup Quad Memory Semantic Store", expr: "0 0 * * *", enabled: true, lastRun: "Yesterday" },
    { id: "c3", name: "Auto Churn Prediction forecasting", expr: "0 4 * * *", enabled: false, lastRun: "Never" }
  ]);
  const [whatsappPhone, setWhatsappPhone] = useState("+91 99999 88888");
  const [whatsappMsg, setWhatsappMsg] = useState("Sohil Sir, JSJ AI v41 secure build compilation checks passed.");
  const [emailTo, setEmailTo] = useState("boss@jsj.ai");
  const [emailSubject, setEmailSubject] = useState("JSJ AI v41 Build Report");
  const [emailText, setEmailText] = useState("Sohil Sir, your Enterprise Suite has evolved successfully to v41.");

  const handleBrowserScrape = () => {
    setIsBrowserRunning(true);
    addLog("os", `Launching autonomous Chromium thread to URL: ${osSearchURL}...`);
    
    setTimeout(() => {
      setBrowserHtmlResult(
        `[Chromium Scrape Complete - HTTP 200]\n- Desired Site Title: Google AI Research\n- Metadata tag detected: "Publications cataloging deep learning and neural models."\n- Extraction: Successfully scraped 14 recent research citations.`
      );
      addLog("os", "Scrape completed. Context memory registered.");
      setIsBrowserRunning(false);
    }, 2000);
  };

  const handleTriggerWhatsApp = () => {
    addLog("os", `Dispatching safe Twilio/WhatsApp notification to: ${whatsappPhone}`);
    alert(`WhatsApp message dispatched:\nTo ${whatsappPhone}\nContent: "${whatsappMsg}"`);
  };

  const handleSendEmail = () => {
    addLog("os", `Dispatching secure cloud email flow to: ${emailTo}`);
    alert(`Email sent successfully to ${emailTo}\nSubject: ${emailSubject}`);
  };

  const handleToggleCron = (id: string) => {
    setCronTasks(prev => prev.map(cron => {
      if (cron.id === id) {
        const nextState = !cron.enabled;
        addLog("os", `${nextState ? "ACTIVATED" : "DEACTIVATED"} scheduled cron: ${cron.name}`);
        return { ...cron, enabled: nextState };
      }
      return cron;
    }));
  };

  return (
    <div className="w-full space-y-6 text-left animate-fadeIn">
      {/* 🚀 Header Banner of JSJ AI v41 */}
      <div className="p-6 bg-gradient-to-r from-slate-950 via-[#0a0f28] to-slate-950 border border-indigo-500/20 rounded-3xl relative overflow-hidden">
        <div className="absolute inset-0 bg-blueprint-grid opacity-10 pointer-events-none" />
        <div className="absolute -right-16 -top-16 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-16 -bottom-16 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[9px] tracking-widest bg-emerald-500/20 text-emerald-300 font-extrabold px-2.5 py-0.5 rounded-full uppercase border border-emerald-500/30">
                ACTIVE COGNITIVE v41
              </span>
              <span className="text-[9px] tracking-wider bg-indigo-500/20 text-indigo-300 font-extrabold px-2.5 py-0.5 rounded-full uppercase border border-indigo-500/30">
                SWARM ENGINE ONLINE
              </span>
            </div>
            <h1 className="text-2xl font-black text-white uppercase tracking-tight mt-1 items-center flex gap-2">
              JSJ AI v41 <span className="text-emerald-400">Autonomous Swarm & OS</span>
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Sohil Boss Unified Workspace &mdash; 8 cognitive pillars syncing recursively over cloud modules.
            </p>
          </div>
          <div className="flex gap-2">
            <div className="bg-slate-900/80 p-3 rounded-2xl border border-slate-800 text-right min-w-[120px]">
              <span className="text-[9px] font-mono font-bold text-slate-500 block">CONNECTED NODE:</span>
              <span className="text-xs font-mono font-black text-emerald-400">@JSJ_V41_COGNITIVE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Main Panel of tabs & Console logs */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 items-start">
        {/* Left main operating panel: occupying 3 cols in xl */}
        <div className="xl:col-span-3 space-y-6">
          {/* Horizontal Switcher of the 8 Pillars */}
          <div className="flex flex-wrap gap-1.5 p-1.5 bg-slate-950/60 border border-slate-850 rounded-2xl overflow-x-auto scrollbar-none">
            {[
              { id: "swarm", emoji: "🤖", label: "Autonomous Swarm" },
              { id: "memory", emoji: "🧠", label: "Long-Term Memory" },
              { id: "router", emoji: "📡", label: "AI Model Router" },
              { id: "builder", emoji: "🛠️", label: "AI App Builder" },
              { id: "revenue", emoji: "📊", label: "Rev Intelligence" },
              { id: "security", emoji: "🛡️", label: "Fortress Vault" },
              { id: "collab", emoji: "🤝", label: "RealTime Collab" },
              { id: "cognitiveOS", emoji: "🎛️", label: "Cognitive OS" }
            ].map(tab => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id as any);
                  addLog("system", `Switched main view tab to [${tab.label.toUpperCase()}]`);
                }}
                className={`px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-indigo-600 via-violet-650 to-emerald-600 text-white shadow-xl ring-2 ring-indigo-505/25'
                    : 'bg-slate-900/40 hover:bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <span>{tab.emoji}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Active View Container */}
          <div className="p-6 bg-slate-950/40 border border-slate-850 rounded-3xl min-h-[460px]">
            <AnimatePresence mode="wait">
              
              {/* PILLAR 1: SWARM */}
              {activeTab === "swarm" && (
                <motion.div
                  key="swarm-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Network className="w-5 h-5 text-indigo-400" />
                        Autonomous Swarm Execution Workspace
                      </h3>
                      <p className="text-xs text-slate-450 mt-1">
                        Executes multi-step workflows. If failures are detected, recovery system initiates self-healing.
                      </p>
                    </div>
                    <span className="text-[10px] bg-indigo-500/10 text-indigo-300 font-extrabold px-2.5 py-1 rounded-full uppercase border border-indigo-500/20">
                      DAG Controller v41
                    </span>
                  </div>

                  {/* Settings */}
                  <div className="space-y-2">
                    <label className="text-xs font-extrabold text-slate-400">INPUT TARGET MASTER GOAL OBJECTIVE</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={swarmObjective}
                        onChange={(e) => setSwarmObjective(e.target.value)}
                        className="flex-grow px-3 py-2.5 bg-slate-900/80 border border-slate-800 rounded-xl text-slate-200 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500"
                        placeholder="Define your autonomous objective..."
                      />
                      <button
                        type="button"
                        onClick={handleRunSwarm}
                        disabled={isSwarmActive}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black uppercase rounded-xl flex items-center gap-2 border border-indigo-500 shadow-md shadow-indigo-600/20 disabled:opacity-50"
                      >
                        <Play className="w-3.5 h-3.5" />
                        {isSwarmActive ? "Running..." : "Execute Goal"}
                      </button>
                    </div>
                  </div>

                  {/* Progress bar */}
                  {isSwarmActive && (
                    <div className="space-y-1 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                      <div className="flex justify-between text-xs font-mono font-black">
                        <span className="text-indigo-400">SWARM RECURSIVE COMPILE STATUS</span>
                        <span className="text-emerald-400">{swarmProgress}%</span>
                      </div>
                      <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                        <motion.div 
                          className="bg-indigo-600 h-full" 
                          animate={{ width: `${swarmProgress}%` }}
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                    </div>
                  )}

                  {/* DAG Network Node Visualizer */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Active Multi-Agent Route Map (DAG Flow)</h4>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                      {swarmNodes.map((node, i) => (
                        <div 
                          key={node.id}
                          className={`p-4 rounded-2xl border transition-all relative ${
                            node.status === "completed" 
                              ? "bg-emerald-500/5 border-emerald-500/20 text-emerald-300"
                              : node.status === "executing"
                                ? "bg-indigo-500/15 border-indigo-500/30 text-white shadow-lg ring-1 ring-indigo-500/40 animate-pulse"
                                : node.status === "failed"
                                  ? "bg-red-500/5 border-red-500/20 text-red-300"
                                  : "bg-slate-900/30 border-slate-850 text-slate-400"
                          }`}
                        >
                          {/* Top indicator icon */}
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase">{node.agent}</span>
                            <span>
                              {node.status === "completed" && <CheckCircle className="w-4 h-4 text-emerald-400" />}
                              {node.status === "executing" && <Activity className="w-4 h-4 text-indigo-400 animate-spin" />}
                              {node.status === "failed" && <AlertTriangle className="w-4 h-4 text-red-550 animate-bounce" />}
                              {node.status === "idle" && <Clock className="w-4 h-4 text-slate-600" />}
                            </span>
                          </div>
                          <div className="text-sm font-black text-slate-200">{node.label}</div>
                          <p className="text-[10px] mt-1 text-slate-450 leading-relaxed">{node.desc}</p>
                          {i < 3 && (
                            <ChevronRight className="hidden md:block absolute -right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-800 z-10" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Agent-to-Agent Chat Stream */}
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Live Node-to-Node Swarm Transmitted Signals</h4>
                    <div className="p-4 bg-slate-950/80 border border-slate-850 rounded-2xl text-xs space-y-2.5 max-h-[160px] overflow-y-auto">
                      {swarmMessages.map(msg => (
                        <div key={msg.id} className="flex flex-col sm:flex-row gap-1 border-b border-slate-900/60 pb-2">
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="font-extrabold text-indigo-400">[{msg.sender}]</span>
                            <span className="text-slate-500 text-[10px]">&rarr;</span>
                            <span className="font-extrabold text-slate-350">[{msg.receiver}]</span>
                          </div>
                          <p className="text-slate-250 flex-grow pl-1">{msg.text}</p>
                          <span className="text-[9px] font-mono text-slate-600 self-end sm:self-center">{msg.time}</span>
                        </div>
                      ))}
                    </div>
                    {/* Send client signal */}
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={agentCommText}
                        onChange={(e) => setAgentCommText(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSendSwarmMessage()}
                        className="flex-grow px-3 py-1.5 bg-slate-900/50 border border-slate-800 rounded-xl text-slate-300 text-xs focus:outline-none"
                        placeholder="Inject high-priority prompt bypass instructions directly into Swarm stream..."
                      />
                      <button 
                        type="button" 
                        onClick={handleSendSwarmMessage}
                        className="px-3 bg-indigo-650 hover:bg-indigo-600 text-white rounded-xl text-xs font-bold"
                      >
                        Inject Signal
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* PILLAR 2: LONG-TERM MEMORY */}
              {activeTab === "memory" && (
                <motion.div
                  key="mem-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Brain className="w-5 h-5 text-emerald-450" />
                        Long-Term Memory Brain Core
                      </h3>
                      <p className="text-xs text-slate-450 mt-1">
                        Persistently retrieves profile matrices, conversation contexts, and project parameters across sessions.
                      </p>
                    </div>
                    <span className="text-[10px] bg-emerald-500/10 text-emerald-300 font-extrabold px-2.5 py-1 rounded-full uppercase border border-emerald-500/20">
                      Memory System v41
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Profile */}
                    <div className="p-4 bg-slate-900/40 border border-slate-850 rounded-2xl space-y-3">
                      <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                        <UserCheck className="w-3.5 h-3.5 text-indigo-400" />
                        Cognitive User Profile Matrix
                      </h4>
                      <div className="space-y-1.5 text-xs text-slate-300">
                        <div className="flex justify-between border-b border-slate-900 pb-1">
                          <span className="text-slate-500">Subject Name:</span>
                          <span className="font-bold text-white">{profileData.name}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-900 pb-1">
                          <span className="text-slate-500">Security Email:</span>
                          <span className="font-bold">{profileData.email}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-900 pb-1">
                          <span className="text-slate-500">Client Tech stack:</span>
                          <span className="font-bold text-emerald-400">{profileData.techStack}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Cognitive Interactions:</span>
                          <span className="font-bold text-indigo-400">{profileData.interactionCount} queries</span>
                        </div>
                      </div>
                    </div>

                    {/* Vector Search */}
                    <div className="p-4 bg-slate-900/40 border border-slate-850 rounded-2xl space-y-3">
                      <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                        <Compass className="w-3.5 h-3.5 text-emerald-400" />
                        Smart Context Semantic Retrieval
                      </h4>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={memorySearchQuery}
                          onChange={(e) => setMemorySearchQuery(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && handleMemorySearch()}
                          className="flex-grow px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 text-xs focus:outline-none"
                          placeholder="Type context parameter to prompt..."
                        />
                        <button
                          type="button"
                          onClick={handleMemorySearch}
                          disabled={isSearchingMem}
                          className="px-3 bg-emerald-650 hover:bg-emerald-600 text-white text-xs font-bold rounded-xl"
                        >
                          Search
                        </button>
                      </div>

                      {/* Matching results */}
                      <div className="space-y-1.5">
                        {isSearchingMem ? (
                          <div className="text-[10px] text-slate-500 animate-pulse">Running cosine query...</div>
                        ) : memorySearchResults.length > 0 ? (
                          memorySearchResults.slice(0, 2).map(r => (
                            <div key={r.id} className="p-2 bg-slate-950 rounded-xl border border-slate-900 flex justify-between items-center">
                              <p className="text-[10px] text-slate-300 truncate max-w-[80%]">{r.content}</p>
                              <span className="text-[9px] font-mono font-black text-emerald-450 bg-emerald-500/10 px-1.5 rounded">
                                {Math.round(r.score * 100)}% Match
                              </span>
                            </div>
                          ))
                        ) : (
                          <div className="text-[10px] text-slate-500 italic">Enter query above to probe embeddings.</div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Fact memories */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5 text-indigo-400" />
                      Quad Cognitive Episodic memory traces
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {conversationMemories.map(m => (
                        <div key={m.id} className="p-3 bg-slate-900/50 border border-slate-800 rounded-2xl">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-[8px] bg-slate-950 text-slate-450 px-2 py-0.5 rounded-full font-black uppercase tracking-widest border border-slate-800">
                              {m.category}
                            </span>
                            <span className="text-[9px] text-slate-500">{m.date}</span>
                          </div>
                          <p className="text-xs text-slate-200 font-semibold">{m.content}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* PILLAR 3: MULTI-MODEL ROUTER */}
              {activeTab === "router" && (
                <motion.div
                  key="router-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Cpu className="w-5 h-5 text-sky-400" />
                        Dynamic Multi-Model Intelligence Router
                      </h3>
                      <p className="text-xs text-slate-450 mt-1">
                        Automatically triages complexity tags, routing execution to the cheapest model with required capabilities.
                      </p>
                    </div>
                    <span className="text-[10px] bg-sky-500/10 text-sky-305 font-extrabold px-2.5 py-1 rounded-full uppercase border border-sky-505/20">
                      Model Hub v41
                    </span>
                  </div>

                  {/* Input details */}
                  <div className="space-y-3">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                      <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">INPUT TASK COMPLEXITY TO EVALUATE</label>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setAutoSelectModel(!autoSelectModel)}
                          className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 border transition ${
                            autoSelectModel 
                              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 animate-pulse" 
                              : "bg-slate-900 border-slate-800 text-slate-500"
                          }`}
                        >
                          <Zap className="w-3 h-3" />
                          AUTO CONTEXT ROUTING: {autoSelectModel ? "ACTIVE" : "OFF"}
                        </button>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={routerPrompt}
                        onChange={(e) => setRouterPrompt(e.target.value)}
                        className="flex-grow px-3 py-2.5 bg-slate-900/80 border border-slate-800 rounded-xl text-slate-200 text-xs font-semibold focus:outline-none"
                        placeholder="Type standard prompt description (e.g. Write Python code, generate an elite logo)..."
                      />
                      <button
                        type="button"
                        onClick={handleRoutePrompt}
                        disabled={isProcessing}
                        className="px-4 py-2 bg-indigo-650 hover:bg-indigo-600 text-white text-xs font-black uppercase rounded-xl border border-indigo-500 shadow"
                      >
                        Execute Route
                      </button>
                    </div>
                  </div>

                  {/* Manual router controls */}
                  {!autoSelectModel && (
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest block">FORCED MODEL SELECTION</label>
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                        {[
                          { id: "openai-gpt4o", label: "OpenAI GPT-4o", cost: "High ($2.50/M)", type: "General" },
                          { id: "gemini-3.1-pro-preview", label: "Gemini 3.1 Pro", cost: "Med-High ($1.25/M)", type: "Reasoning" },
                          { id: "claude-sonnet", label: "Claude 3.5 Sonnet", cost: "High ($3.20/M)", type: "Creative Code" },
                          { id: "deepseek-r1", label: "DeepSeek-R1", cost: "Low ($0.55/M)", type: "Deep Logic" },
                          { id: "local-llama3", label: "Local LLaMA 3", cost: "Free ($0.00)", type: "Fast/Simple" }
                        ].map(model => (
                          <button
                            key={model.id}
                            type="button"
                            onClick={() => setSelectedRouterModel(model.id)}
                            className={`p-2 rounded-xl text-left border transition-all ${
                              selectedRouterModel === model.id 
                                ? "bg-indigo-500/20 border-indigo-500/40 text-indigo-300"
                                : "bg-slate-900 border-slate-800/60 text-slate-450 hover:bg-slate-900/80"
                            }`}
                          >
                            <div className="text-[10px] font-black">{model.label}</div>
                            <div className="text-[8px] text-slate-400 mt-0.5">{model.cost}</div>
                            <div className="text-[8px] font-mono text-emerald-450 uppercase tracking-widest mt-0.5">{model.type}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Routing result report details */}
                  {routingReport && (
                    <div className="p-4 bg-slate-900/50 border border-slate-850 rounded-2xl space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-950 pb-2">
                        <span className="text-[10px] bg-sky-500/10 text-sky-400 font-extrabold px-2.5 py-0.5 rounded-full uppercase border border-sky-500/20">
                          Route Destination: [ {routingReport.chosenModel.toUpperCase()} ]
                        </span>
                        <div className="flex gap-4 text-xs font-mono font-bold text-slate-500">
                          <span>LATENCY: <strong className="text-emerald-400">{routingReport.latency}</strong></span>
                          <span>TOKENS: <strong className="text-white">{routingReport.tokens}</strong></span>
                        </div>
                      </div>
                      <div className="text-xs text-indigo-350 italic font-medium">
                        &ldquo; {routingReport.reasoning} &rdquo;
                      </div>
                      <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl font-mono text-xs leading-normal text-slate-300 max-h-[140px] overflow-y-auto whitespace-pre">
                        {routingReport.response}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* PILLAR 4: AI APP BUILDER */}
              {activeTab === "builder" && (
                <motion.div
                  key="builder-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <FolderGit2 className="w-5 h-5 text-violet-400" />
                        Recursively Self-Compiling AI App Builder
                      </h3>
                      <p className="text-xs text-slate-450 mt-1">
                        Generates pristine production-ready files dynamically. Select tabs to examine frontend widgets, backends, SQL structures, and configurations.
                      </p>
                    </div>
                    <span className="text-[10px] bg-violet-500/10 text-violet-305 font-extrabold px-2.5 py-1 rounded-full uppercase border border-violet-505/20">
                      PWA Builder v41
                    </span>
                  </div>

                  {/* Prompt input */}
                  <div className="space-y-2">
                    <label className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Type your app concept in one statement</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={appPrompt}
                        onChange={(e) => setAppPrompt(e.target.value)}
                        className="flex-grow px-3 py-2.5 bg-slate-900/80 border border-slate-800 rounded-xl text-slate-200 text-xs font-semibold focus:outline-none"
                        placeholder="E.g., CRM app with leads graph, WhatsApp alerts and Postgres sync..."
                      />
                      <button
                        type="button"
                        onClick={handleGenerateApp}
                        disabled={isGeneratingApp}
                        className="px-4 py-2 bg-indigo-650 hover:bg-indigo-600 text-white text-xs font-black uppercase rounded-xl border border-indigo-500 flex items-center gap-2 disabled:opacity-50"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingApp ? 'animate-spin' : ''}`} />
                        {isGeneratingApp ? "Generating..." : "Compile App Code"}
                      </button>
                    </div>
                  </div>

                  {/* App File Tree tabs */}
                  <div className="space-y-2">
                    <div className="flex gap-1 p-1 bg-slate-900 border border-slate-800 rounded-xl w-fit">
                      {[
                        { id: "frontend", label: "Frontend React Code (App.tsx)" },
                        { id: "backend", label: "Backend API (server.ts)" },
                        { id: "schema", label: "Drizzle SQL Schema (schema.ts)" },
                        { id: "deployment", label: "Deployment Settings (Dockerfile)" }
                      ].map(file => (
                        <button
                          key={file.id}
                          type="button"
                          onClick={() => setActiveBuilderFile(file.id as any)}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition ${
                            activeBuilderFile === file.id
                              ? "bg-slate-950 text-white border border-slate-750 font-black shadow"
                              : "text-slate-450 hover:text-slate-250"
                          }`}
                        >
                          {file.label}
                        </button>
                      ))}
                    </div>

                    {/* App Builder Code editor viewport */}
                    <div className="relative group">
                      <div className="absolute right-3 top-3 z-10 flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText(generatedAppResult[activeBuilderFile]);
                            addLog("builder", `Copied generated file [${activeBuilderFile.toUpperCase()}] parameters to system clipboard.`);
                            alert("Code copied successfully to your clipboard!");
                          }}
                          className="p-1 px-2.5 bg-slate-900/80 hover:bg-slate-900 border border-slate-800 rounded text-[9px] font-bold text-slate-400 flex items-center gap-1 hover:text-white"
                        >
                          <Copy className="w-3 h-3" />
                          Copy Code
                        </button>
                      </div>
                      <div className="p-4 bg-slate-950 border border-slate-850 rounded-2xl max-h-[300px] overflow-y-auto aspect-video font-mono text-xs leading-normal text-slate-350 scrollbar-thin">
                        <pre className="whitespace-pre">{generatedAppResult[activeBuilderFile]}</pre>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* PILLAR 5: REVENUE INTELLIGENCE */}
              {activeTab === "revenue" && (
                <motion.div
                  key="rev-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <BarChart3 className="w-5 h-5 text-amber-450" />
                        SaaS Revenue Intelligence & Affiliate Hub
                      </h3>
                      <p className="text-xs text-slate-450 mt-1">
                        Track recurring SaaS revenue metrics, forecast active growth trajectories, and coordinate referral payouts.
                      </p>
                    </div>
                    <span className="text-[10px] bg-amber-500/10 text-amber-305 font-extrabold px-2.5 py-1 rounded-full uppercase border border-amber-505/20">
                      SaaS Metrics v41
                    </span>
                  </div>

                  {/* Revenue forecasting simulation metric nodes */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-slate-900/40 border border-slate-850 rounded-2xl flex flex-col justify-between">
                      <div>
                        <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Active Subscriptions MRR</span>
                        <div className="text-2xl font-black text-white mt-1">$14,240 <span className="text-xs text-emerald-400 font-bold">+18.4%</span></div>
                      </div>
                      <p className="text-[10px] text-slate-450 mt-2">Active forecast predicts positive user conversion cycles next quarter.</p>
                    </div>

                    <div className="p-4 bg-slate-900/40 border border-slate-850 rounded-2xl flex flex-col justify-between">
                      <div>
                        <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Affiliate conversions</span>
                        <div className="text-2xl font-black text-emerald-450 mt-1">84 conversions</div>
                      </div>
                      <div className="flex justify-between text-[10px] text-slate-400 mt-2">
                        <span>REWARDS EARNED: $4,200</span>
                        <span>CLICKS: 1,420</span>
                      </div>
                    </div>

                    {/* Customer Churn Risk Level widgets */}
                    <div className="p-4 bg-slate-900/40 border border-slate-850 rounded-2xl space-y-2">
                      <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Churn Risk AI forecasting</span>
                      <div className="space-y-1.5">
                        {churnRiskUsers.map(user => (
                          <div key={user.id} className="flex justify-between items-center text-xs border-b border-slate-900 pb-1.5">
                            <div className="flex items-center gap-2">
                              <div className="w-5 h-5 rounded-full bg-slate-800 text-[10px] font-bold flex items-center justify-center text-indigo-400">
                                {user.avatar}
                              </div>
                              <span className="font-semibold text-slate-200">{user.name}</span>
                            </div>
                            <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${
                              user.risk === "High" ? "bg-red-500/15 text-red-405" : 
                              user.risk === "Medium" ? "bg-amber-500/15 text-amber-405" : "bg-emerald-500/15 text-emerald-405"
                            }`}>
                              {user.risk} Risk
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Affiliate setup controls */}
                  <div className="p-4 bg-slate-900/20 border border-slate-850 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <h4 className="text-sm font-bold text-slate-300">Generate custom Affiliate code & conversions links</h4>
                      <p className="text-[11px] text-slate-450 mt-0.5">Evolve affiliate payouts securely based on custom Sohil VIP keys.</p>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={affiliateStats.referralCode}
                        onChange={(e) => setAffiliateStats(prev => ({ ...prev, referralCode: e.target.value }))}
                        className="px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-300 text-xs text-center"
                      />
                      <button
                        type="button"
                        onClick={handleCreateAffiliateLink}
                        className="px-4 py-1.5 bg-amber-550 hover:bg-amber-500 text-white rounded-xl text-xs font-extrabold uppercase"
                      >
                        Create tracking Link
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* PILLAR 6: ADVANCED SECURITY */}
              {activeTab === "security" && (
                <motion.div
                  key="sec-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Shield className="w-5 h-5 text-emerald-400" />
                        Enterprise Security Fortress (RBAC & Vault)
                      </h3>
                      <p className="text-xs text-slate-450 mt-1">
                        Secure compartmental credentials vault, active rate limiting telemetry logs, and Role-Based Access controls config.
                      </p>
                    </div>
                    <span className="text-[10px] bg-emerald-500/10 text-emerald-305 font-extrabold px-2.5 py-1 rounded-full uppercase border border-emerald-505/20">
                      Fortress v41
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Vault Secrets Locker */}
                    <div className="p-4 bg-slate-900/40 border border-slate-850 rounded-2xl space-y-3">
                      <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                        <Key className="w-3.5 h-3.5 text-indigo-400" />
                        Encrypted Secrets API Vault Locker
                      </h4>
                      <div className="space-y-2">
                        {vaultSecrets.map(secret => (
                          <div key={secret.id} className="p-3 bg-slate-950 rounded-xl border border-slate-900 flex justify-between items-center">
                            <div>
                              <div className="text-xs font-semibold text-slate-200">{secret.key}</div>
                              <div className="text-[10px] font-mono text-slate-500 mt-0.5">{secret.state === "locked" ? "•••••••••••••••••" : secret.content}</div>
                            </div>
                            <button
                              type="button"
                              onClick={() => toggleVaultSecret(secret.id)}
                              className={`p-1.5 px-3 rounded-lg text-[9px] font-black uppercase tracking-widest flex items-center gap-1 border transition ${
                                secret.state === "unlocked" 
                                  ? "bg-amber-500/10 border-amber-500/30 text-amber-450" 
                                  : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                              }`}
                            >
                              {secret.state === "unlocked" ? <Lock className="w-2.5 h-2.5" /> : <Unlock className="w-2.5 h-2.5" />}
                              {secret.state === "unlocked" ? "Lock" : "Reveal"}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Permissions Roles matrix */}
                    <div className="p-4 bg-slate-900/40 border border-slate-850 rounded-2xl space-y-3">
                      <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-emerald-400" />
                        Role-Based Access Control permissions matrix
                      </h4>
                      <div className="space-y-2">
                        {rolePermissions.map((roleObj, rIdx) => (
                          <div key={roleObj.role} className="p-2.5 bg-slate-950 rounded-xl border border-slate-900 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                            <span className="text-xs font-extrabold text-slate-200">{roleObj.role}</span>
                            <div className="flex gap-2">
                              {[
                                { key: "decryptSecrets", label: "Decrypt Vault" },
                                { key: "manageTiers", label: "Billing" },
                                { key: "triggerOSCommands", label: "OS Mode" }
                              ].map(perm => (
                                <button
                                  key={perm.key}
                                  type="button"
                                  onClick={() => handleTogglePermission(rIdx, perm.key)}
                                  className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase transition ${
                                    roleObj[perm.key]
                                      ? "bg-indigo-500/15 text-indigo-350"
                                      : "bg-slate-900 text-slate-600"
                                  }`}
                                >
                                  {perm.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* PILLAR 7: REAL-TIME COLLABORATION */}
              {activeTab === "collab" && (
                <motion.div
                  key="collab-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Users className="w-5 h-5 text-indigo-400" />
                        Real-Time Collaborative Multi-User Workspace
                      </h3>
                      <p className="text-xs text-slate-450 mt-1">
                        Coordinate tasks on shared code repositories. Tracks concurrent active user cursors, team chats, and code revisions.
                      </p>
                    </div>
                    <span className="text-[10px] bg-indigo-500/10 text-indigo-305 font-extrabold px-2.5 py-1 rounded-full uppercase border border-indigo-505/20">
                      Co-Dev v41
                    </span>
                  </div>

                  {/* Active developers */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Active Workspace Contributors</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {activeUsersOnProject.map(user => (
                        <div key={user.id} className="p-3 bg-slate-900/40 border border-slate-850 rounded-2xl flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            <div>
                              <div className="text-xs font-extrabold text-slate-200">{user.name}</div>
                              <div className="text-[9px] text-slate-500 mt-0.5">Editing: <strong className="text-slate-400 font-bold">{user.editingFile}</strong></div>
                            </div>
                          </div>
                          <span className={`w-3.5 h-3.5 rounded-full ${user.color}`} />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Shared Team chat block */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                      <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
                      Secure Project Team dispatch stream
                    </h4>
                    <div className="p-4 bg-slate-950 border border-slate-850 rounded-2xl text-xs space-y-3 max-h-[180px] overflow-y-auto">
                      {teamChatMessages.map(msg => (
                        <div key={msg.id} className="border-b border-indigo-950/40 pb-2">
                          <div className="flex justify-between items-center text-[10px] text-slate-500 mb-0.5">
                            <span className="font-extrabold text-indigo-400">{msg.name} ({msg.role})</span>
                            <span>{msg.time}</span>
                          </div>
                          <p className="text-slate-250 leading-relaxed font-medium">{msg.text}</p>
                        </div>
                      ))}
                    </div>

                    {/* Chat inputs */}
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={chatInputText}
                        onChange={(e) => setChatInputText(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSendTeamChat()}
                        className="flex-grow px-3 py-2 bg-slate-900/60 border border-slate-800 rounded-xl text-slate-250 text-xs focus:outline-none"
                        placeholder="Type collaboration comments or trigger developer commands..."
                      />
                      <button
                        type="button"
                        onClick={handleSendTeamChat}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-black uppercase flex items-center gap-1 border border-indigo-500/50"
                      >
                        <Send className="w-3 h-3" />
                        Send Signal
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* PILLAR 8: COGNITIVE OS */}
              {activeTab === "cognitiveOS" && (
                <motion.div
                  key="os-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Laptop className="w-5 h-5 text-emerald-400" />
                        JSJ AI Autonomous Operating System (OS)
                      </h3>
                      <p className="text-xs text-slate-450 mt-1">
                        Control native processes. Simulates browser control automation, automated secure email queues, and instant WhatsApp notification signals.
                      </p>
                    </div>
                    <span className="text-[10px] bg-emerald-500/10 text-emerald-305 font-extrabold px-2.5 py-1 rounded-full uppercase border border-emerald-505/20">
                      JSJ OS v41
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Browser Control Console Scraper */}
                    <div className="p-4 bg-slate-900/40 border border-slate-850 rounded-2xl space-y-3">
                      <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Autonomous Browser Control Scraper</h4>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={osSearchURL}
                          onChange={(e) => setOsSearchURL(e.target.value)}
                          className="flex-grow px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 text-xs focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleBrowserScrape}
                          disabled={isBrowserRunning}
                          className="px-3 bg-indigo-650 hover:bg-indigo-600 text-white text-xs font-bold rounded-xl"
                        >
                          Scrape
                        </button>
                      </div>

                      {browserHtmlResult ? (
                        <div className="p-3 bg-slate-950 border border-slate-850 rounded-xl font-mono text-[10px] leading-relaxed text-slate-400 max-h-[120px] overflow-y-auto whitespace-pre-wrap">
                          {browserHtmlResult}
                        </div>
                      ) : (
                        <div className="text-[10px] text-slate-500 italic">Click Scrape to test recursive browser-scraping actions.</div>
                      )}
                    </div>

                    {/* WhatsApp Automation API */}
                    <div className="p-4 bg-slate-900/40 border border-slate-850 rounded-2xl space-y-3">
                      <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">WhatsApp Live Notifications Relay</h4>
                      <div className="space-y-2">
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[9px] text-slate-500 block font-bold">RECIPIENT CELL</label>
                            <input
                              type="text"
                              value={whatsappPhone}
                              onChange={(e) => setWhatsappPhone(e.target.value)}
                              className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 text-xs"
                            />
                          </div>
                          <div>
                            <label className="text-[9px] text-slate-500 block font-bold font-black">COMPOSE TELEMETRY</label>
                            <input
                              type="text"
                              value={whatsappMsg}
                              onChange={(e) => setWhatsappMsg(e.target.value)}
                              className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 text-xs"
                            />
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={handleTriggerWhatsApp}
                          className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold uppercase rounded-xl border border-emerald-500 shadow-md flex items-center justify-center gap-1.5"
                        >
                          <Send className="w-3.5 h-3.5" />
                          Send WhatsApp Alerts
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Scheduled Cron workflows */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-indigo-400" />
                      Dynamic Scheduler Workspace (Scheduled Cron tasks)
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {cronTasks.map(cron => (
                        <div key={cron.id} className="p-3 bg-slate-900/50 border border-slate-800 rounded-2xl flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-[10px] font-extrabold text-slate-200 truncate pr-2">{cron.name}</span>
                              <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded ${
                                cron.enabled ? "bg-emerald-500/10 text-emerald-450" : "bg-slate-950 text-slate-500"
                              }`}>
                                {cron.enabled ? "Enabled" : "Disabled"}
                              </span>
                            </div>
                            <div className="text-[10px] font-mono text-slate-450">Cron expression: <strong className="text-indigo-400 font-bold">{cron.expr}</strong></div>
                          </div>
                          <div className="flex justify-between items-center mt-3 pt-2 border-t border-slate-800">
                            <span className="text-[9px] text-slate-500">LAST RUN: {cron.lastRun}</span>
                            <button
                              type="button"
                              onClick={() => handleToggleCron(cron.id)}
                              className="text-[9px] font-black uppercase text-indigo-400 hover:text-white"
                            >
                              {cron.enabled ? "Disable" : "Enable"}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </div>

        {/* Right sidebar panel: occupiers of remaining spatial grid containing system telemetry Console output */}
        <div className="space-y-6">
          <div className="p-5 bg-slate-950 border border-slate-850 rounded-3xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <Terminal className="w-4 h-4 text-emerald-400 animate-pulse" />
                Sohil Boss Telemetry shell
              </h3>
              <button
                type="button"
                onClick={() => setConsoleLogs([])}
                className="text-[10px] text-slate-500 hover:text-white"
              >
                Clear
              </button>
            </div>

            {/* Custom Key Vault configuration to prevent un-limit API key quota exceeded warnings */}
            <div className="p-3 bg-slate-900 border border-indigo-950/60 rounded-2xl relative overflow-hidden">
              <span className="text-[8px] bg-indigo-500/20 text-indigo-300 font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider block w-fit mb-1">
                PREMIUM BOUND API CONNECTOR
              </span>
              <p className="text-[10px] text-slate-400 leading-normal mb-2">
                Un-limit all v41 features by binding your private Gemini API key from Settings.
              </p>
              <div className="flex gap-1.5">
                <input
                  type="password"
                  value={customKeyInput}
                  onChange={(e) => setCustomKeyInput(e.target.value)}
                  className="flex-grow px-2 py-1 bg-slate-950 border border-slate-800 rounded-lg text-slate-300 text-[10px]"
                  placeholder="Paste private key..."
                />
                <button
                  type="button"
                  onClick={() => {
                    safeSetLocalStorage("JSJ_CUSTOM_GEMINI_KEY", customKeyInput);
                    addLog("system", "Bound custom user private Gemini API key parameters securely into storage context.");
                    alert("API Key bound successfully into local Storage context!");
                  }}
                  className="px-2.5 bg-indigo-650 hover:bg-indigo-600 text-white rounded-lg text-[9px] font-black uppercase"
                >
                  Un-limit
                </button>
              </div>
            </div>

            <div className="space-y-2 max-h-[300px] overflow-y-auto scrollbar-thin pr-1 flex flex-col gap-2">
              {consoleLogs.map(log => (
                <div key={log.id} className="p-2.5 bg-slate-900/60 border border-slate-850 rounded-xl text-[11px] leading-normal font-medium">
                  <div className="flex justify-between text-[9px] font-mono text-slate-500 mb-1">
                    <span className={`uppercase font-black ${
                      log.type === "swarm" ? "text-indigo-400" :
                      log.type === "router" ? "text-sky-400" :
                      log.type === "builder" ? "text-violet-400" :
                      log.type === "security" ? "text-red-400" : "text-slate-400"
                    }`}>[ {log.type} ]</span>
                    <span>{log.time}</span>
                  </div>
                  <p className="text-slate-205 font-sans font-semibold">{log.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
