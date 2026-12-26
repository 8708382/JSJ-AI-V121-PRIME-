/**
 * JSJ AI V113 — SovereignIntelligenceCoreOS
 * Master Personal AI Operating System Workspace.
 * Integrates Sovereign Dual-Speed Chat, Research Agent, TaskGraph V2, Multi-Model Competition,
 * Intelligent Memory, Image Studio V2, Device Bridge, Capability Health Matrix, and Developer Console.
 */

import React, { useState, useEffect } from "react";
import {
  MessageSquare,
  BookOpen,
  Network,
  Scale,
  Brain,
  Palette,
  Smartphone,
  Activity,
  Cpu,
  ShieldAlert,
  Sparkles,
  ChevronRight,
  Layers,
  ArrowLeft
} from "lucide-react";
import { V113ChatExperience } from "./V113ChatExperience";
import { V113ResearchAgentPanel } from "./V113ResearchAgentPanel";
import { V113TaskGraphV2Panel } from "./V113TaskGraphV2Panel";
import { V113MultiModelCompPanel } from "./V113MultiModelCompPanel";
import { V113MemoryIntelligencePanel } from "./V113MemoryIntelligencePanel";
import { V113CapabilityHealthPanel } from "./V113CapabilityHealthPanel";
import { V113DeveloperBenchmarkPanel } from "./V113DeveloperBenchmarkPanel";
import { V111ImageStudio } from "../v111/V111ImageStudio";
import { V111DeviceBridgePanel } from "../v111/V111DeviceBridgePanel";
import EmergencyKillSwitchPanel from "../v110_4/EmergencyKillSwitchPanel";
import { v113EventBus } from "../../v113/V113EventBus";
import { JSJSystemStatus } from "../../v113/types";

type V113Tab =
  | "chat"
  | "research"
  | "taskgraph"
  | "competition"
  | "memory"
  | "image"
  | "device"
  | "health"
  | "dev"
  | "killswitch";

interface V113SovereignOSProps {
  onSwitchVersion?: (version: string) => void;
}

export const V113SovereignIntelligenceCoreOS: React.FC<V113SovereignOSProps> = ({ onSwitchVersion }) => {
  const [activeTab, setActiveTab] = useState<V113Tab>("chat");
  const [systemStatus, setSystemStatus] = useState<JSJSystemStatus>("Ready");

  useEffect(() => {
    const unsub = v113EventBus.on("STATUS_CHANGED", (payload) => {
      setSystemStatus(payload.data?.status || "Ready");
    });
    return unsub;
  }, []);

  const navTabs = [
    { id: "chat", label: "Sovereign Chat", icon: MessageSquare, badge: "⚡ L0-3" },
    { id: "research", label: "Research Agent", icon: BookOpen },
    { id: "taskgraph", label: "TaskGraph V2", icon: Network, badge: "DAG" },
    { id: "competition", label: "Model Competition", icon: Scale },
    { id: "memory", label: "Memory (5-Tier)", icon: Brain },
    { id: "image", label: "Art Engine", icon: Palette },
    { id: "device", label: "Device Bridge", icon: Smartphone },
    { id: "health", label: "Live Health Matrix", icon: Activity },
    { id: "dev", label: "Developer & Bench", icon: Cpu },
    { id: "killswitch", label: "Kill Switch", icon: ShieldAlert }
  ];

  return (
    <div className="flex flex-col h-screen w-full bg-slate-950 text-slate-100 font-sans overflow-hidden">
      {/* Top Global Command Bar */}
      <header className="h-14 bg-slate-900 border-b border-slate-800 px-4 flex items-center justify-between shrink-0 z-20">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-400 p-0.5 shadow-lg shadow-indigo-900/40 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold tracking-tight text-white">JSJ AI V113</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-700/60 font-semibold">
                  SOVEREIGN CORE
                </span>
              </div>
              <span className="text-[10px] text-slate-400 block -mt-0.5 font-mono">
                Dedicated to Sohil Sir • Autonomous AI
              </span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-2 pl-4 border-l border-slate-800">
            <span className="text-xs font-mono text-slate-400">Status:</span>
            <span className="px-2 py-0.5 rounded-full bg-slate-800 text-[11px] text-indigo-300 font-semibold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              ● {systemStatus}
            </span>
          </div>
        </div>

        {/* Action Controls & Version Switcher */}
        <div className="flex items-center gap-2">
          {onSwitchVersion && (
            <button
              type="button"
              onClick={() => onSwitchVersion("v112SuperCore")}
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors flex items-center gap-1"
            >
              <ArrowLeft className="w-3 h-3" />
              V112 Core
            </button>
          )}

          <div className="hidden sm:flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded-lg bg-emerald-950/70 border border-emerald-800/60 text-emerald-300">
            <span>Storage: Protected</span>
          </div>
        </div>
      </header>

      {/* Main Workspace Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Navigation Sidebar */}
        <aside className="w-16 sm:w-56 bg-slate-900/90 border-r border-slate-800 flex flex-col justify-between shrink-0">
          <div className="p-2 space-y-1">
            {navTabs.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as V113Tab)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/40"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
                  }`}
                  title={tab.label}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="hidden sm:inline truncate">{tab.label}</span>
                  {tab.badge && (
                    <span className="hidden sm:inline ml-auto text-[9px] font-mono px-1.5 py-0.2 rounded bg-slate-950/60 text-indigo-300 border border-slate-700">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Quick Version Drawer */}
          <div className="p-2 border-t border-slate-800 text-[10px] text-slate-500 font-mono hidden sm:block">
            <span>JSJ Suite Architecture</span>
            <div className="grid grid-cols-3 gap-1 mt-1">
              <button
                type="button"
                onClick={() => onSwitchVersion?.("v113SovereignCore")}
                className="px-1 py-0.5 rounded bg-indigo-950 text-indigo-300 font-bold border border-indigo-800"
              >
                V113
              </button>
              <button
                type="button"
                onClick={() => onSwitchVersion?.("v112SuperCore")}
                className="px-1 py-0.5 rounded bg-slate-800 text-slate-300 hover:text-white"
              >
                V112
              </button>
              <button
                type="button"
                onClick={() => onSwitchVersion?.("v111Evolution")}
                className="px-1 py-0.5 rounded bg-slate-800 text-slate-300 hover:text-white"
              >
                V111
              </button>
            </div>
          </div>
        </aside>

        {/* Active Tab Workspace Container */}
        <main className="flex-1 p-3 sm:p-5 overflow-hidden bg-slate-950 flex flex-col">
          {activeTab === "chat" && <V113ChatExperience />}
          {activeTab === "research" && <V113ResearchAgentPanel />}
          {activeTab === "taskgraph" && <V113TaskGraphV2Panel />}
          {activeTab === "competition" && <V113MultiModelCompPanel />}
          {activeTab === "memory" && <V113MemoryIntelligencePanel />}
          {activeTab === "image" && (
            <div className="h-full rounded-xl overflow-hidden border border-slate-800">
              <V111ImageStudio />
            </div>
          )}
          {activeTab === "device" && (
            <div className="h-full rounded-xl overflow-hidden border border-slate-800">
              <V111DeviceBridgePanel />
            </div>
          )}
          {activeTab === "health" && <V113CapabilityHealthPanel />}
          {activeTab === "dev" && <V113DeveloperBenchmarkPanel />}
          {activeTab === "killswitch" && (
            <div className="h-full rounded-xl overflow-hidden border border-slate-800">
              <EmergencyKillSwitchPanel theme="dark" />
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
