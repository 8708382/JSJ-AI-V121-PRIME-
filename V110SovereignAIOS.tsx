import React, { useState, useEffect } from "react";
import { 
  Sparkles, Smartphone, Mic, Cpu, Database, Layers, Code,
  Zap, Battery, HardDrive, Wifi, Activity, CheckCircle2,
  RefreshCw, Play, Send, ShieldCheck, Share2, Copy, Check,
  Terminal, Sliders, Sun, Moon, ArrowRight, Radio, ExternalLink,
  Home, Eye, CheckSquare, MessageSquare, Settings, Puzzle, ShieldAlert,
  Target, Key, HeartPulse, Rocket, Boxes, Octagon, BellRing, FlaskConical,
  Network, Store, Users2, Gauge, Brain, Compass, Globe, Swords, HelpCircle, History
} from "lucide-react";

import { 
  V110Tab, AIModelType, AgentType, ChatMessage, Memory2Block, 
  DeviceContact, SystemTelemetry, UniversalAction, OrchestrationResult
} from "../types/v110";

import CommandCenterHome from "./v110/CommandCenterHome";
import TaskModePanel from "./v110/TaskModePanel";
import VisionIntelligencePanel from "./v110/VisionIntelligencePanel";
import SmartAIRouterPanel from "./v110/SmartAIRouterPanel";
import AndroidControlCenter from "./v110/AndroidControlCenter";
import VoiceWakeCenter from "./v110/VoiceWakeCenter";
import MemoryVault2 from "./v110/MemoryVault2";
import AgentSwarmPanel from "./v110/AgentSwarmPanel";
import DeveloperExplorer from "./v110/DeveloperExplorer";
import AgentOrchestratorPanel from "./v110/AgentOrchestratorPanel";
import ActionEnginePanel from "./v110/ActionEnginePanel";
import SkillsMarketplacePanel from "./v110/SkillsMarketplacePanel";
import ActionEngineModal from "./v110/ActionEngineModal";
import ToolActivityStream from "./v110/ToolActivityStream";
import GoalModePanel from "./v110/GoalModePanel";
import CapabilityTokensPanel from "./v110/CapabilityTokensPanel";
import SelfHealingCenter from "./v110/SelfHealingCenter";
import AgentMessageBusPanel from "./v110/AgentMessageBusPanel";

// V110.3 Sovereign HyperCore Panels
import MissionControlPanel from "./v110_3/MissionControlPanel";
import MetaOrchestratorPanel from "./v110_3/MetaOrchestratorPanel";
import KnowledgeGraphPanel from "./v110_3/KnowledgeGraphPanel";
import MultiDeviceSyncPanel from "./v110_3/MultiDeviceSyncPanel";
import AdvancedVoice3Panel from "./v110_3/AdvancedVoice3Panel";
import ScreenAppIntelligencePanel from "./v110_3/ScreenAppIntelligencePanel";
import CostGovernorSecurityPanel from "./v110_3/CostGovernorSecurityPanel";
import PluginSdkPanel from "./v110_3/PluginSdkPanel";

// V110.4 Sovereign Evolution Engine Panels
import EmergencyKillSwitchPanel from "./v110_4/EmergencyKillSwitchPanel";
import ContextCompressionPanel from "./v110_4/ContextCompressionPanel";
import UniversalToolGatewayPanel from "./v110_4/UniversalToolGatewayPanel";
import SimulationModePanel from "./v110_4/SimulationModePanel";
import WorkflowBuilderPanel from "./v110_4/WorkflowBuilderPanel";
import AdaptivePersonalityPanel from "./v110_4/AdaptivePersonalityPanel";
import ProactiveModePanel from "./v110_4/ProactiveModePanel";
import CollaborationWorkspacePanel from "./v110_4/CollaborationWorkspacePanel";
import IntelligenceScorePanel from "./v110_4/IntelligenceScorePanel";
import SkillMarketplacePanel from "./v110_4/SkillMarketplacePanel";

// V110.5 Sovereign Nexus Panels
import SovereignCopilotPanel from "./v110_5/SovereignCopilotPanel";
import CognitiveControlPlanePanel from "./v110_5/CognitiveControlPlanePanel";
import WorldStateEnginePanel from "./v110_5/WorldStateEnginePanel";
import ConflictResolutionPanel from "./v110_5/ConflictResolutionPanel";
import AutonomousTestingLabPanel from "./v110_5/AutonomousTestingLabPanel";
import DigitalTwinSandboxPanel from "./v110_5/DigitalTwinSandboxPanel";
import IntelligentResourceGovernorPanel from "./v110_5/IntelligentResourceGovernorPanel";
import ExplainableActionsPanel from "./v110_5/ExplainableActionsPanel";
import EventIntelligenceBusPanel from "./v110_5/EventIntelligenceBusPanel";
import CriticAgentPanel from "./v110_5/CriticAgentPanel";
import SovereignAuditTimelinePanel from "./v110_5/SovereignAuditTimelinePanel";

// V110.6 Sovereign Mesh OS Master Dashboard
import SovereignMeshNexusDashboard from "./v110_6/SovereignMeshNexusDashboard";

import { AgentOrchestrator } from "../services/AgentOrchestrator";
import { JSJActionEngine } from "../services/ActionEngine";

interface V110SovereignAIOSProps {
  theme: "light" | "dark";
  profile?: any;
  onScreenNavigate?: (screen: string) => void;
}

export default function V110SovereignAIOS({
  theme,
  profile,
  onScreenNavigate
}: V110SovereignAIOSProps) {
  // Active Navigation Tab (Defaults to Home Command Center)
  const [activeTab, setActiveTab] = useState<V110Tab>("home");
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  // Modal State for High/Critical Risk Actions
  const [pendingModalAction, setPendingModalAction] = useState<UniversalAction | null>(null);
  const [modalPendingResolver, setModalPendingResolver] = useState<((confirmed: boolean) => void) | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  // System Telemetry State (V110 Ultra-Optimized)
  const [telemetry, setTelemetry] = useState<SystemTelemetry>({
    cpuUsage: 11,
    ramUsageGB: 1.72,
    batteryLevel: 78,
    isCharging: false,
    batterySaver: true,
    networkLatencyMs: 14,
    isOfflineMode: false,
    wakeWordActive: true,
    wakeConfidenceThreshold: 0.85,
    activeModel: "auto-router"
  });

  // Contacts Store
  const [contacts, setContacts] = useState<DeviceContact[]>([
    { id: "c1", name: "Imran", phone: "+91 99887-76655", email: "imran@gmail.com", relationship: "Collaborator", avatarColor: "bg-amber-400" },
    { id: "c2", name: "Papa", phone: "+91 98765-43210", email: "papa@jsj.com", relationship: "Family", avatarColor: "bg-emerald-500" },
    { id: "c3", name: "Rahul", phone: "+91 91234-56789", email: "rahul@gmail.com", relationship: "Friend", avatarColor: "bg-indigo-500" },
    { id: "c4", name: "Mummy", phone: "+91 95555-44444", email: "mummy@jsj.com", relationship: "Family", avatarColor: "bg-rose-500" }
  ]);

  // Memory 2.0 Encrypted Store (4 Partitions with Importance & Confidence)
  const [memories, setMemories] = useState<Memory2Block[]>([
    { id: "m1", key: "User Identity", value: "Sohil (Lead Architect & Developer)", category: "user_pref", encryptedHash: "0x9F82A4...B19", timestamp: "2026-08-14 01:00", accessCount: 14, importance: 10, confidence: 100, expiryType: "permanent" },
    { id: "m2", key: "Preferred Dialect", value: "Hinglish (Hindi + English Conversational)", category: "user_pref", encryptedHash: "0x3C19E7...72A", timestamp: "2026-08-14 01:05", accessCount: 22, importance: 8, confidence: 98, expiryType: "permanent" },
    { id: "m3", key: "Project Architecture", value: "JSJ AI V110 OS: 6 Autonomous Agents, Vision OCR, Android Hardware Bridge", category: "system_setting", encryptedHash: "0x77B211...CC9", timestamp: "2026-08-14 01:10", accessCount: 39, importance: 9, confidence: 99, expiryType: "permanent" },
    { id: "m4", key: "Important Note", value: "Project deadline set for tomorrow. Multi-agent review complete.", category: "custom_trigger", encryptedHash: "0x12D4FA...991", timestamp: "2026-08-14 01:15", accessCount: 8, importance: 7, confidence: 90, expiryType: "temporary" }
  ]);

  // Live Chat & Command Execution History
  const [chatLogs, setChatLogs] = useState<ChatMessage[]>([
    {
      id: "init",
      sender: "system",
      text: "⚡ JSJ AI v110.1 Sovereign Intelligence Core initialized. Real Agent Orchestrator, Persistent Tasks, and Universal Action Engine online.",
      timestamp: "01:23 AM",
      latencyMs: 8,
      routedModel: "Local OS Kernel"
    }
  ]);
  const [inputQuery, setInputQuery] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  // Periodic Telemetry Simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setTelemetry((prev) => ({
        ...prev,
        cpuUsage: Math.floor(Math.random() * 8) + 9,
        networkLatencyMs: prev.isOfflineMode ? 0 : Math.floor(Math.random() * 6) + 12
      }));
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Central Orchestration Query Handler
  const executeQuery = async (rawQuery: string) => {
    const query = rawQuery.trim();
    if (!query) return;

    const userMsg: ChatMessage = {
      id: "u_" + Date.now(),
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      latencyMs: 0,
      routedModel: telemetry.activeModel
    };

    setChatLogs((prev) => [...prev, userMsg]);
    setInputQuery("");
    setIsProcessing(true);

    try {
      // Execute through Real Agent Orchestrator pipeline
      const pipelineResult = await AgentOrchestrator.getInstance().orchestrate(
        query,
        memories,
        telemetry.activeModel
      );

      // Check if modal confirmation is needed for High/Critical action
      if (pipelineResult.requiresConfirmationModal && pipelineResult.confirmationAction) {
        setPendingModalAction(pipelineResult.confirmationAction);
      }

      const aiMsg: ChatMessage = {
        id: "ai_" + Date.now(),
        sender: "ai",
        text: pipelineResult.replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        latencyMs: 140,
        routedModel: pipelineResult.routedModel,
        agentUsed: pipelineResult.agentUsed,
        toolActivities: pipelineResult.toolActivities,
        memoryContextUsed: pipelineResult.memoryContextUsed,
        actionTriggered: pipelineResult.actionTriggered,
        pipelineResult: pipelineResult
      };

      setChatLogs((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: "err_" + Date.now(),
        sender: "system",
        text: `Error during orchestration: ${err?.message || "Execution failed"}`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        latencyMs: 0,
        routedModel: "Kernel"
      };
      setChatLogs((prev) => [...prev, errorMsg]);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleModalConfirm = (confirmed: boolean) => {
    if (modalPendingResolver) {
      modalPendingResolver(confirmed);
      setModalPendingResolver(null);
    }
    setPendingModalAction(null);
    if (confirmed) {
      showToast("Security Permission Granted.");
    } else {
      showToast("Action Cancelled by User.");
    }
  };

  const triggerActionModal = (action: UniversalAction) => {
    setPendingModalAction(action);
    return new Promise<boolean>((resolve) => {
      setModalPendingResolver(() => resolve);
    });
  };

  const [isSystemHalted, setIsSystemHalted] = useState(false);

  const navTabs: { id: V110Tab; label: string; icon: any }[] = [
    { id: "home", label: "Command Center", icon: Home },
    { id: "dashboard", label: "💬 V110 Sovereign Chatbot", icon: MessageSquare },
    { id: "mesh_os", label: "⚡ Sovereign Mesh OS", icon: Zap },
    { id: "copilot", label: "🌟 Sovereign Copilot", icon: Compass },
    { id: "control_plane", label: "🧠 Control Plane", icon: Cpu },
    { id: "world_state", label: "🌍 World State", icon: Globe },
    { id: "conflict_resolution", label: "⚔️ Conflict Resolver", icon: Swords },
    { id: "testing_lab", label: "🧪 Testing Lab", icon: FlaskConical },
    { id: "digital_twin", label: "👥 Digital Twin", icon: Copy },
    { id: "resource_governor", label: "⚡ Resource Governor", icon: Gauge },
    { id: "explainable_actions", label: "💡 Explainable Actions", icon: HelpCircle },
    { id: "event_bus", label: "📡 Event Bus", icon: Radio },
    { id: "critic_agent", label: "🛡️ Critic Agent", icon: ShieldAlert },
    { id: "audit_timeline", label: "📜 Audit Timeline", icon: History },
    { id: "kill_switch", label: "🛑 Kill Switch", icon: Octagon },
    { id: "proactive", label: "🔔 Proactive Mode", icon: BellRing },
    { id: "simulation", label: "🧪 Simulation Mode", icon: FlaskConical },
    { id: "workflow_builder", label: "🧩 Workflow Builder", icon: Boxes },
    { id: "adaptive_personality", label: "🎭 Adaptive Style", icon: Sparkles },
    { id: "universal_tools", label: "🌐 Tool Gateway", icon: Network },
    { id: "compression", label: "🧠 Context Distill", icon: Brain },
    { id: "collaboration", label: "👥 Multi-Agent Mesh", icon: Users2 },
    { id: "intelligence_score", label: "📈 Intelligence Score", icon: Gauge },
    { id: "marketplace", label: "🏪 Skill Store", icon: Store },
    { id: "mission_control", label: "🚀 Mission Control", icon: Rocket },
    { id: "meta_orchestrator", label: "⚡ Meta-Orchestrator", icon: Cpu },
    { id: "knowledge_graph", label: "🕸️ Knowledge Graph", icon: Share2 },
    { id: "multidevice", label: "🌐 Multi-Device Sync", icon: Smartphone },
    { id: "voice3", label: "🎙️ Voice 3.0", icon: Mic },
    { id: "screen_intel", label: "👁️ Screen Intelligence", icon: Eye },
    { id: "vault_governor", label: "🛡️ Vault & Governor", icon: ShieldCheck },
    { id: "plugin_sdk", label: "🧩 Plugin SDK", icon: Boxes },
    { id: "orchestrator", label: "🧠 Orchestrator", icon: Cpu },
    { id: "goals", label: "🎯 Goal Mode", icon: Target },
    { id: "tasks", label: "Task Engine", icon: CheckSquare },
    { id: "healing", label: "❤️ Self-Healing", icon: HeartPulse },
    { id: "tokens", label: "🔑 Capability Tokens", icon: Key },
    { id: "amp", label: "📡 Agent Bus (AMP)", icon: Radio },
    { id: "actions", label: "⚡ Action Engine", icon: Zap },
    { id: "skills", label: "🧩 Skills Registry", icon: Puzzle },
    { id: "vision", label: "Vision Core", icon: Eye },
    { id: "memory", label: "Memory 2.0", icon: Database },
    { id: "router", label: "Smart Router", icon: Layers },
    { id: "device", label: "Android Hub", icon: Smartphone },
    { id: "voice", label: "Voice Wake", icon: Mic },
    { id: "swarm", label: "Swarm Hub", icon: Activity },
    { id: "dev", label: "Dev Explorer", icon: Code }
  ];

  return (
    <div className={`min-h-screen pb-16 ${
      theme === "dark" ? "bg-slate-950 text-slate-100" : "bg-zinc-50 text-zinc-900"
    }`}>
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-xl bg-slate-900 border border-amber-400/80 text-amber-300 text-xs font-bold shadow-2xl flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Action Engine Security Modal for High/Critical Risk */}
      {pendingModalAction && (
        <ActionEngineModal
          action={pendingModalAction}
          onApprove={() => handleModalConfirm(true)}
          onReject={() => handleModalConfirm(false)}
          theme={theme}
        />
      )}

      {/* Top OS Header Bar */}
      <header className={`sticky top-0 z-40 border-b backdrop-blur-md px-4 py-3 ${
        theme === "dark" ? "bg-slate-950/90 border-slate-800" : "bg-white/90 border-zinc-200"
      }`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-slate-950 font-black text-sm shadow-md transition-all ${
              isSystemHalted 
                ? "bg-rose-600 text-white animate-pulse" 
                : "bg-gradient-to-br from-amber-400 to-yellow-600 shadow-amber-500/20"
            }`}>
              {isSystemHalted ? "🛑" : "JSJ"}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-black text-sm tracking-tight">JSJ AI V110.6</h1>
                <span className={`px-1.5 py-0.5 text-[9px] font-black uppercase rounded ${
                  isSystemHalted 
                    ? "bg-rose-600 text-white animate-pulse" 
                    : "bg-emerald-400 text-slate-950 font-bold"
                }`}>
                  {isSystemHalted ? "HALTED VIA KILL SWITCH" : "SOVEREIGN MESH OS"}
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-mono">Device Mesh • Continuous AI • Atomic Task Handoff • Offline Core</p>
            </div>
          </div>

          {/* Quick Telemetry Chips */}
          <div className="hidden sm:flex items-center gap-2 font-mono text-[11px]">
            <div className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-1.5 text-emerald-400">
              <Battery className="w-3.5 h-3.5" />
              <span>{telemetry.batteryLevel}%</span>
            </div>
            <div className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-1.5 text-cyan-400">
              <HardDrive className="w-3.5 h-3.5" />
              <span>6.28GB Free</span>
            </div>
            <div className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-1.5 text-amber-400">
              <Wifi className="w-3.5 h-3.5" />
              <span>{telemetry.networkLatencyMs}ms</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (onScreenNavigate) {
                  onScreenNavigate("chat");
                } else {
                  setActiveTab("dashboard");
                }
              }}
              className="px-3 py-1.5 rounded-xl text-xs font-bold border border-cyan-500/60 bg-cyan-500/15 text-cyan-400 hover:bg-cyan-500/25 flex items-center gap-1.5 transition-all shadow-sm"
              title="Connect & Open Live Sovereign Chatbot"
            >
              <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
              <span>Connect Chatbot</span>
            </button>

            <button
              onClick={() => {
                navigator.clipboard.writeText(window.location.origin);
                setCopiedLink(true);
                setTimeout(() => setCopiedLink(false), 2000);
                showToast("Application URL copied!");
              }}
              className="px-3 py-1.5 rounded-xl text-xs font-bold border border-slate-700 bg-slate-900 text-slate-300 hover:text-amber-400 flex items-center gap-1.5 transition-all"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copiedLink ? "Copied" : "Share"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Horizontal Tab Selector */}
      <div className="max-w-7xl mx-auto px-4 pt-4">
        <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-none">
          {navTabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-xl font-bold text-xs whitespace-nowrap flex items-center gap-1.5 border transition-all ${
                  isSelected
                    ? "bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-black border-amber-300 shadow-md shadow-amber-500/20"
                    : theme === "dark"
                      ? "bg-slate-900/60 hover:bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                      : "bg-white hover:bg-zinc-50 border-zinc-200 text-zinc-700 shadow-sm"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Body Routing */}
      <main className="max-w-7xl mx-auto px-4 pt-4">
        {/* VIEW 0: COMMAND CENTER HOME */}
        {activeTab === "home" && (
          <CommandCenterHome 
            theme={theme}
            telemetry={telemetry}
            memories={memories}
            userName="Sohil"
            onNavigateTab={(t) => setActiveTab(t as V110Tab)}
            onQuickAction={(cmd) => {
              setActiveTab("dashboard");
              executeQuery(cmd);
            }}
            onShowToast={showToast}
          />
        )}

        {/* V110.6 VIEW: SOVEREIGN MESH OS DASHBOARD */}
        {activeTab === "mesh_os" && (
          <SovereignMeshNexusDashboard theme={theme} />
        )}

        {/* V110.5 KILLER FEATURE: SOVEREIGN COPILOT MODE */}
        {activeTab === "copilot" && (
          <SovereignCopilotPanel theme={theme} />
        )}

        {/* V110.5 VIEW: COGNITIVE CONTROL PLANE */}
        {activeTab === "control_plane" && (
          <CognitiveControlPlanePanel theme={theme} />
        )}

        {/* V110.5 VIEW: WORLD STATE ENGINE */}
        {activeTab === "world_state" && (
          <WorldStateEnginePanel theme={theme} />
        )}

        {/* V110.5 VIEW: CONFLICT RESOLUTION ENGINE */}
        {activeTab === "conflict_resolution" && (
          <ConflictResolutionPanel theme={theme} />
        )}

        {/* V110.5 VIEW: AUTONOMOUS TESTING LAB */}
        {activeTab === "testing_lab" && (
          <AutonomousTestingLabPanel theme={theme} />
        )}

        {/* V110.5 VIEW: DIGITAL TWIN / SYSTEM SANDBOX */}
        {activeTab === "digital_twin" && (
          <DigitalTwinSandboxPanel theme={theme} />
        )}

        {/* V110.5 VIEW: INTELLIGENT RESOURCE GOVERNOR */}
        {activeTab === "resource_governor" && (
          <IntelligentResourceGovernorPanel theme={theme} />
        )}

        {/* V110.5 VIEW: EXPLAINABLE AI ACTIONS */}
        {activeTab === "explainable_actions" && (
          <ExplainableActionsPanel theme={theme} />
        )}

        {/* V110.5 VIEW: EVENT INTELLIGENCE BUS */}
        {activeTab === "event_bus" && (
          <EventIntelligenceBusPanel theme={theme} />
        )}

        {/* V110.5 VIEW: SELF-REVIEW & CRITIC AGENT */}
        {activeTab === "critic_agent" && (
          <CriticAgentPanel theme={theme} />
        )}

        {/* V110.5 VIEW: SOVEREIGN AUDIT TIMELINE */}
        {activeTab === "audit_timeline" && (
          <SovereignAuditTimelinePanel theme={theme} />
        )}

        {/* V110.4 VIEW: EMERGENCY KILL SWITCH */}
        {activeTab === "kill_switch" && (
          <EmergencyKillSwitchPanel 
            theme={theme} 
            onStatusChange={(killed) => setIsSystemHalted(killed)} 
          />
        )}

        {/* V110.4 VIEW: PROACTIVE MODE */}
        {activeTab === "proactive" && (
          <ProactiveModePanel theme={theme} />
        )}

        {/* V110.4 VIEW: SIMULATION MODE (DRY-RUN ENGINE) */}
        {activeTab === "simulation" && (
          <SimulationModePanel theme={theme} />
        )}

        {/* V110.4 VIEW: AI WORKFLOW BUILDER */}
        {activeTab === "workflow_builder" && (
          <WorkflowBuilderPanel theme={theme} />
        )}

        {/* V110.4 VIEW: ADAPTIVE PERSONALITY ENGINE */}
        {activeTab === "adaptive_personality" && (
          <AdaptivePersonalityPanel theme={theme} />
        )}

        {/* V110.4 VIEW: UNIVERSAL TOOL GATEWAY */}
        {activeTab === "universal_tools" && (
          <UniversalToolGatewayPanel theme={theme} />
        )}

        {/* V110.4 VIEW: CONTEXT COMPRESSION & DISTILLATION */}
        {activeTab === "compression" && (
          <ContextCompressionPanel theme={theme} />
        )}

        {/* V110.4 VIEW: MULTI-AGENT COLLABORATION MESH */}
        {activeTab === "collaboration" && (
          <CollaborationWorkspacePanel theme={theme} />
        )}

        {/* V110.4 VIEW: SOVEREIGN INTELLIGENCE SCORE & LEARNING LAYER */}
        {activeTab === "intelligence_score" && (
          <IntelligenceScorePanel theme={theme} />
        )}

        {/* V110.4 VIEW: AGENT MARKETPLACE & SKILL STORE */}
        {activeTab === "marketplace" && (
          <SkillMarketplacePanel theme={theme} />
        )}

        {/* V110.3 VIEW: MISSION CONTROL (GOAL MODE 2.0) */}
        {activeTab === "mission_control" && (
          <MissionControlPanel theme={theme} />
        )}

        {/* V110.3 VIEW: META-ORCHESTRATOR & DYNAMIC MODEL ROUTER 2.0 */}
        {activeTab === "meta_orchestrator" && (
          <MetaOrchestratorPanel theme={theme} />
        )}

        {/* V110.3 VIEW: KNOWLEDGE GRAPH MEMORY & CONFLICT RESOLVER */}
        {activeTab === "knowledge_graph" && (
          <KnowledgeGraphPanel theme={theme} />
        )}

        {/* V110.3 VIEW: MULTI-DEVICE SOVEREIGN SYNC */}
        {activeTab === "multidevice" && (
          <MultiDeviceSyncPanel theme={theme} />
        )}

        {/* V110.3 VIEW: ADVANCED VOICE INTELLIGENCE 3.0 */}
        {activeTab === "voice3" && (
          <AdvancedVoice3Panel theme={theme} />
        )}

        {/* V110.3 VIEW: SCREEN & APP INTELLIGENCE */}
        {activeTab === "screen_intel" && (
          <ScreenAppIntelligencePanel theme={theme} />
        )}

        {/* V110.3 VIEW: SOVEREIGN SECURITY VAULT & COST GOVERNOR */}
        {activeTab === "vault_governor" && (
          <CostGovernorSecurityPanel theme={theme} />
        )}

        {/* V110.3 VIEW: PLUGIN & SKILL SDK (PHASE L) */}
        {activeTab === "plugin_sdk" && (
          <PluginSdkPanel theme={theme} />
        )}

        {/* VIEW 1: SOVEREIGN DASHBOARD & LIVE CHAT WITH ACTIVITY STREAM */}
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            <div className={`p-5 rounded-2xl border flex flex-col ${
              theme === "dark" ? "bg-slate-900/60 border-slate-800" : "bg-white border-zinc-200 shadow-sm"
            }`}>
              <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-amber-400/20 text-amber-400 flex items-center justify-center">
                    <MessageSquare className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-200 block">
                      V110 Sovereign Chatbot & Multi-Agent Console
                    </span>
                    <span className="text-[10px] text-emerald-400 font-mono font-semibold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Connected to V110 Core & Sovereign Mesh OS
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {onScreenNavigate && (
                    <button
                      onClick={() => onScreenNavigate("chat")}
                      className="px-2.5 py-1 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 text-xs font-bold flex items-center gap-1.5 transition-all"
                      title="Open Fullscreen Sovereign Chatbot"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Fullscreen Chat</span>
                    </button>
                  )}
                  <div className="hidden sm:flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-slate-500 font-mono">Model:</span>
                    <span className="text-amber-400 font-mono font-bold">{telemetry.activeModel}</span>
                  </div>
                </div>
              </div>

              {/* Chat Message Scroll */}
              <div className="space-y-4 min-h-[280px] max-h-[480px] overflow-y-auto pr-1 mb-4">
                {chatLogs.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                  >
                    <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono mb-1">
                      <span>{msg.sender.toUpperCase()}</span>
                      <span>•</span>
                      <span>{msg.timestamp}</span>
                      {msg.routedModel && (
                        <>
                          <span>•</span>
                          <span className="text-amber-400">[{msg.routedModel}]</span>
                        </>
                      )}
                    </div>

                    {/* Tool Activity Stream (ChatGPT-style step progress) */}
                    {msg.pipelineResult && (
                      <div className="w-full max-w-xl mb-2">
                        <ToolActivityStream 
                          activities={msg.pipelineResult.toolActivities}
                          memoryContext={msg.pipelineResult.memoryContextUsed}
                          actionTriggered={msg.pipelineResult.actionTriggered}
                          theme={theme}
                        />
                      </div>
                    )}

                    <div
                      className={`p-3.5 rounded-2xl text-xs max-w-xl leading-relaxed whitespace-pre-wrap ${
                        msg.sender === "user"
                          ? "bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-semibold"
                          : msg.sender === "system"
                            ? "bg-slate-950 border border-slate-800 text-slate-400 font-mono"
                            : theme === "dark"
                              ? "bg-slate-950 border border-slate-800 text-slate-200"
                              : "bg-zinc-100 border border-zinc-200 text-zinc-800"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}

                {isProcessing && (
                  <div className="space-y-2 max-w-xl">
                    <div className="flex items-center gap-2 text-xs text-amber-400 font-mono animate-pulse">
                      <Sparkles className="w-3.5 h-3.5 animate-spin" />
                      <span>Real Agent Orchestrator: Classifying intent & searching context...</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Input Query Bar */}
              <div className="flex gap-2 pt-2 border-t border-slate-800/60">
                <input
                  type="text"
                  value={inputQuery}
                  onChange={(e) => setInputQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && executeQuery(inputQuery)}
                  placeholder="Hey JSJ, torch on karo / Imran ko call lagao / meri app ka plan banao..."
                  className={`flex-grow px-4 py-2.5 rounded-xl text-xs border focus:outline-none focus:ring-1 focus:ring-amber-400 font-sans ${
                    theme === "dark"
                      ? "bg-slate-950 border-slate-800 text-slate-100 placeholder-slate-500"
                      : "bg-zinc-50 border-zinc-300 text-zinc-900 placeholder-zinc-400"
                  }`}
                />
                <button
                  onClick={() => executeQuery(inputQuery)}
                  disabled={isProcessing || !inputQuery.trim()}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-bold text-xs shadow hover:opacity-90 transition-all disabled:opacity-50 flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Execute</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: AGENT ORCHESTRATOR PANEL */}
        {activeTab === "orchestrator" && (
          <AgentOrchestratorPanel
            theme={theme}
            memories={memories}
            onShowToast={showToast}
          />
        )}

        {/* VIEW: GOAL MODE (AUTONOMOUS MILESTONES) */}
        {activeTab === "goals" && (
          <GoalModePanel
            theme={theme}
          />
        )}

        {/* VIEW 3: TASK MODE ENGINE (PERSISTENT TASKS) */}
        {activeTab === "tasks" && (
          <TaskModePanel 
            theme={theme}
            onShowToast={showToast}
          />
        )}

        {/* VIEW: SELF-HEALING TASK ENGINE & DLQ */}
        {activeTab === "healing" && (
          <SelfHealingCenter
            theme={theme}
          />
        )}

        {/* VIEW: CAPABILITY TOKEN SYSTEM */}
        {activeTab === "tokens" && (
          <CapabilityTokensPanel
            theme={theme}
          />
        )}

        {/* VIEW: AGENT MESSAGE BUS (AMP) */}
        {activeTab === "amp" && (
          <AgentMessageBusPanel
            theme={theme}
          />
        )}

        {/* VIEW 4: UNIVERSAL ACTION ENGINE */}
        {activeTab === "actions" && (
          <ActionEnginePanel
            theme={theme}
            onShowToast={showToast}
            onTriggerModal={triggerActionModal}
          />
        )}

        {/* VIEW 5: SKILLS MARKETPLACE & PLUGIN REGISTRY */}
        {activeTab === "skills" && (
          <SkillsMarketplacePanel
            theme={theme}
            onShowToast={showToast}
          />
        )}

        {/* VIEW 6: VISION INTELLIGENCE & SCREEN OCR */}
        {activeTab === "vision" && (
          <VisionIntelligencePanel 
            theme={theme}
            onShowToast={showToast}
          />
        )}

        {/* VIEW 7: MEMORY BRAIN 2.0 (4 PARTITIONS + CONTEXT RANKING) */}
        {activeTab === "memory" && (
          <MemoryVault2 
            theme={theme}
            memories={memories}
            onAddMemory={(newMem) => {
              const created: Memory2Block = {
                ...newMem,
                id: "m" + (memories.length + 1),
                encryptedHash: "0x" + Math.random().toString(16).substring(2, 8).toUpperCase() + "...AES",
                timestamp: new Date().toISOString().replace("T", " ").substring(0, 16),
                accessCount: 1,
                importance: newMem.importance || 8,
                confidence: newMem.confidence || 95,
                expiryType: newMem.expiryType || "permanent"
              };
              setMemories(prev => [created, ...prev]);
            }}
            onDeleteMemory={(id) => {
              setMemories(prev => prev.filter(m => m.id !== id));
              showToast("Memory deleted from vault.");
            }}
            onClearAll={() => {
              setMemories([]);
              showToast("Memory vault cleared.");
            }}
            onShowToast={showToast}
          />
        )}

        {/* VIEW 8: SMART AI ROUTER */}
        {activeTab === "router" && (
          <SmartAIRouterPanel 
            theme={theme}
            activeModel={telemetry.activeModel}
            onModelSelect={(m) => {
              setTelemetry(prev => ({ ...prev, activeModel: m }));
              showToast(`Switched active AI engine to ${m}`);
            }}
            isOfflineMode={telemetry.isOfflineMode}
            onToggleOffline={() => {
              setTelemetry(prev => ({ ...prev, isOfflineMode: !prev.isOfflineMode }));
              showToast(telemetry.isOfflineMode ? "Connected to Cloud AI Network" : "Switched to Local Offline Engine");
            }}
            onRunTestQuery={(q) => {
              setActiveTab("dashboard");
              executeQuery(q);
            }}
          />
        )}

        {/* VIEW 9: ANDROID CONTROL CENTER */}
        {activeTab === "device" && (
          <AndroidControlCenter 
            theme={theme}
            telemetry={telemetry}
            onUpdateTelemetry={(fn) => setTelemetry(fn)}
            contacts={contacts}
            onAddContact={(c) => setContacts(prev => [...prev, { ...c, id: "c" + (prev.length + 1) }])}
            onDeleteContact={(id) => setContacts(prev => prev.filter(c => c.id !== id))}
            onInitiateCall={(name, ph) => showToast(`Calling ${name} (${ph})...`)}
            onLaunchApp={(app, pkg) => showToast(`Launched ${app} [${pkg}]`)}
            onShowToast={showToast}
          />
        )}

        {/* VIEW 10: VOICE WAKE CENTER */}
        {activeTab === "voice" && (
          <VoiceWakeCenter 
            theme={theme}
            telemetry={telemetry}
            onUpdateTelemetry={(fn) => setTelemetry(fn)}
            onExecuteVoiceCommand={(cmd) => {
              setActiveTab("dashboard");
              executeQuery(cmd);
            }}
            onShowToast={showToast}
          />
        )}

        {/* VIEW 11: SWARM HUB */}
        {activeTab === "swarm" && (
          <AgentSwarmPanel 
            theme={theme}
            onRunAgentTask={(agentId, prompt) => {
              setActiveTab("dashboard");
              executeQuery(`[${agentId.toUpperCase()}] ${prompt}`);
            }}
            onShowToast={showToast}
          />
        )}

        {/* VIEW 12: DEVELOPER EXPLORER */}
        {activeTab === "dev" && (
          <DeveloperExplorer 
            theme={theme}
            onShowToast={showToast}
          />
        )}
      </main>
    </div>
  );
}
