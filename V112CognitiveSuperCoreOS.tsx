import React, { useState } from "react";
import { 
  Brain, 
  MessageSquare, 
  Layers, 
  Database, 
  Image as ImageIcon, 
  Smartphone, 
  Cpu, 
  Activity, 
  ShieldAlert, 
  Sparkles, 
  Zap, 
  RefreshCw, 
  History 
} from "lucide-react";
import { V112ChatExperience } from "./V112ChatExperience";
import { V112TaskGraphPanel } from "./V112TaskGraphPanel";
import { V112SemanticMemoryPanel } from "./V112SemanticMemoryPanel";
import { V112SuperModelRouterPanel } from "./V112SuperModelRouterPanel";
import { V112HealthMatrixPanel } from "./V112HealthMatrixPanel";
import { V111DeviceBridgePanel } from "../v111/V111DeviceBridgePanel";
import { V111ImageStudio } from "../v111/V111ImageStudio";
import EmergencyKillSwitchPanel from "../v110_4/EmergencyKillSwitchPanel";

interface V112CognitiveSuperCoreOSProps {
  onSwitchToLegacy?: (version: string) => void;
}

export const V112CognitiveSuperCoreOS: React.FC<V112CognitiveSuperCoreOSProps> = ({
  onSwitchToLegacy
}) => {
  const [activeTab, setActiveTab] = useState<
    "chat" | "tasks" | "memory" | "image" | "device" | "models" | "health" | "safe_changes"
  >("chat");

  const tabs = [
    { id: "chat", label: "Cognitive Chat", icon: <MessageSquare className="w-4 h-4" /> },
    { id: "tasks", label: "TaskGraph (DAG)", icon: <Layers className="w-4 h-4" /> },
    { id: "memory", label: "Semantic Memory", icon: <Database className="w-4 h-4" /> },
    { id: "image", label: "Image SuperStudio", icon: <ImageIcon className="w-4 h-4" /> },
    { id: "device", label: "Device Bridge", icon: <Smartphone className="w-4 h-4" /> },
    { id: "models", label: "SuperModel Router", icon: <Cpu className="w-4 h-4" /> },
    { id: "health", label: "11 Subsystems Health", icon: <Activity className="w-4 h-4" /> },
    { id: "safe_changes", label: "Safe Deployment", icon: <ShieldAlert className="w-4 h-4" /> }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Header */}
      <header className="bg-slate-900/90 border-b border-slate-800 sticky top-0 z-40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Brand Identity */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-cyan-500 to-emerald-400 p-0.5 shadow-lg shadow-indigo-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Brain className="w-5 h-5 text-cyan-400 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-black tracking-wide bg-gradient-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent">
                  JSJ AI V112 — COGNITIVE SUPERCORE
                </h1>
                <span className="px-2 py-0.5 bg-gradient-to-r from-indigo-950 to-cyan-950 text-cyan-300 border border-cyan-800/60 rounded-full text-[10px] font-bold">
                  SUPERCORE OS
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Maximum Intelligence • Maximum Speed • Reliable Autonomous AI
              </p>
            </div>
          </div>

          {/* Quick Version Switcher */}
          <div className="flex items-center gap-2 self-start md:self-auto">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400">
              <History className="w-3.5 h-3.5 text-indigo-400" />
              <span>Version:</span>
              <select
                defaultValue="V112"
                onChange={(e) => onSwitchToLegacy?.(e.target.value)}
                className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer"
              >
                <option value="V112" className="bg-slate-900">V112 SuperCore (Active)</option>
                <option value="V111" className="bg-slate-900">V111.1 Autonomous</option>
                <option value="V110.6" className="bg-slate-900">V110.6 Mesh Core</option>
                <option value="V110" className="bg-slate-900">V110 Sovereign OS</option>
                <option value="V109" className="bg-slate-900">V109 Adaptive</option>
                <option value="V108" className="bg-slate-900">V108 Base</option>
              </select>
            </div>
          </div>
        </div>

        {/* Horizontal Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 flex gap-1 overflow-x-auto no-scrollbar border-t border-slate-800/60 pt-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-2.5 text-xs font-semibold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? "border-cyan-400 text-cyan-300 bg-cyan-950/20"
                  : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl w-full mx-auto p-4 flex-1">
        {activeTab === "chat" && <V112ChatExperience />}
        {activeTab === "tasks" && <V112TaskGraphPanel />}
        {activeTab === "memory" && <V112SemanticMemoryPanel />}
        {activeTab === "image" && <V111ImageStudio />}
        {activeTab === "device" && <V111DeviceBridgePanel />}
        {activeTab === "models" && <V112SuperModelRouterPanel />}
        {activeTab === "health" && <V112HealthMatrixPanel />}
        {activeTab === "safe_changes" && <EmergencyKillSwitchPanel theme="dark" />}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900/60 border-t border-slate-800/80 py-3 text-center text-xs text-slate-500 font-mono">
        JSJ AI V112 Cognitive SuperCore • Dedicated to Sohil Sir • Dual-Speed Engine Active
      </footer>
    </div>
  );
};
