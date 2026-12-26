/**
 * JSJ AI V115 — Sovereign Intelligence Orchestration Layer Master OS
 * Complete integration layer combining Unified Brain, 16 Agent Swarm,
 * TaskGraph V4, Evidence Graph, Human Approval Center, and Developer Console.
 */

import React, { useState } from "react";
import { V115OrchestrationChat } from "./V115OrchestrationChat";
import { V115AgentSwarmCenter } from "./V115AgentSwarmCenter";
import { V115TaskGraphV4Panel } from "./V115TaskGraphV4Panel";
import { V115EvidenceGraphView } from "./V115EvidenceGraphView";
import { V115UserApprovalCenterV2 } from "./V115UserApprovalCenterV2";
import { V115DeveloperConsoleV3 } from "./V115DeveloperConsoleV3";
import V116AndroidBridgeWidget from "../V116AndroidBridgeWidget";
import {
  Brain,
  Users,
  GitCommit,
  FileText,
  ShieldAlert,
  Terminal,
  Sparkles,
  Zap,
  Activity,
  ChevronRight,
  Smartphone
} from "lucide-react";

type V115ActiveTab = "CHAT" | "SWARM" | "TASKGRAPH" | "EVIDENCE" | "APPROVALS" | "DEV_CONSOLE" | "ANDROID_BRIDGE";

interface Props {
  onSwitchVersion?: (ver: string) => void;
}

export const V115SovereignOrchestrationOS: React.FC<Props> = ({ onSwitchVersion }) => {
  const [activeTab, setActiveTab] = useState<V115ActiveTab>("CHAT");

  const tabs: Array<{ id: V115ActiveTab; label: string; icon: React.FC<{ className?: string }> }> = [
    { id: "CHAT", label: "Unified Brain Chat", icon: Brain },
    { id: "SWARM", label: "16 Agent Swarm", icon: Users },
    { id: "TASKGRAPH", label: "TaskGraph V4", icon: GitCommit },
    { id: "EVIDENCE", label: "Evidence Graph", icon: FileText },
    { id: "APPROVALS", label: "Human Approvals", icon: ShieldAlert },
    { id: "DEV_CONSOLE", label: "Developer Matrix", icon: Terminal },
    { id: "ANDROID_BRIDGE", label: "V116 Android Bridge", icon: Smartphone }
  ];

  return (
    <div className="w-full min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Sovereign Navigation Banner */}
      <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 px-4 sm:px-8 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-cyan-500/30 border border-cyan-400/40">
              <Sparkles className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-black tracking-tight bg-gradient-to-r from-white via-cyan-200 to-indigo-300 bg-clip-text text-transparent">
                  JSJ AI V115
                </h1>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 font-bold border border-cyan-500/30">
                  SOVEREIGN ORCHESTRATION LAYER
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Unified Brain • 16-Agent Swarm • TaskGraph V4 • Evidence Graph • Zero-Trust Guardrails
              </p>
            </div>
          </div>

          {/* Lineage & Telemetry Switcher */}
          <div className="flex items-center gap-2 text-xs font-mono">
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400">
              <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span>Dedicated to Sohil Sir</span>
            </div>

            {onSwitchVersion && (
              <select
                onChange={(e) => onSwitchVersion(e.target.value)}
                defaultValue="v115"
                className="bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1.5 text-xs text-slate-300 font-mono outline-none"
              >
                <option value="v115">V115 Sovereign Orchestration</option>
                <option value="v114SovereignAgenticOS">V114 Agentic OS</option>
                <option value="v113SovereignCore">V113 Sovereign Core</option>
                <option value="v112SuperCore">V112 Cognitive SuperCore</option>
                <option value="v111EvolutionOS">V111 Evolution OS</option>
                <option value="v110SovereignAIOS">V110 Sovereign AI OS</option>
              </select>
            )}
          </div>
        </div>

        {/* Tab Navigation Pill Bar */}
        <div className="max-w-7xl mx-auto mt-3 flex items-center gap-1 overflow-x-auto no-scrollbar pt-1">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-cyan-500/20 via-indigo-500/20 to-purple-500/20 text-white border border-cyan-400/40 shadow-sm"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/60"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-cyan-400" : "text-slate-500"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Main OS Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {activeTab === "CHAT" && <V115OrchestrationChat />}
        {activeTab === "SWARM" && <V115AgentSwarmCenter />}
        {activeTab === "TASKGRAPH" && <V115TaskGraphV4Panel />}
        {activeTab === "EVIDENCE" && <V115EvidenceGraphView />}
        {activeTab === "APPROVALS" && <V115UserApprovalCenterV2 />}
        {activeTab === "DEV_CONSOLE" && <V115DeveloperConsoleV3 />}
        {activeTab === "ANDROID_BRIDGE" && <V116AndroidBridgeWidget />}
      </main>
    </div>
  );
};
