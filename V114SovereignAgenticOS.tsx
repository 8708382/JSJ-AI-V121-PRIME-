import React, { useState, useEffect } from "react";
import {
  Sparkles,
  Users,
  GitFork,
  ShieldAlert,
  Terminal,
  MessageSquare,
  Shield,
  Activity,
  Layers,
  Cpu,
  CheckCircle2
} from "lucide-react";
import { V114AgenticChatExperience } from "./V114AgenticChatExperience";
import { V114AgentCenter } from "./V114AgentCenter";
import { V114TaskGraphV3Panel } from "./V114TaskGraphV3Panel";
import { V114UserApprovalCenter } from "./V114UserApprovalCenter";
import { V114DeveloperConsoleV2 } from "./V114DeveloperConsoleV2";
import { AgentCoordinator } from "../../v114/AgentCoordinator";
import { v114EventBus } from "../../v114/V114EventBus";

export const V114SovereignAgenticOS: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"chat" | "agents" | "tasks" | "approvals" | "dev">("chat");
  const [pendingApprovalsCount, setPendingApprovalsCount] = useState<number>(0);

  const checkApprovals = () => {
    setPendingApprovalsCount(AgentCoordinator.getPendingApprovals().length);
  };

  useEffect(() => {
    checkApprovals();
    const unsub1 = v114EventBus.subscribe("PERMISSION_REQUESTED", checkApprovals);
    const unsub2 = v114EventBus.subscribe("PERMISSION_RESOLVED", checkApprovals);
    return () => {
      unsub1();
      unsub2();
    };
  }, []);

  return (
    <div id="v114-sovereign-os" className="flex flex-col h-full bg-slate-950 text-slate-100 overflow-hidden font-sans">
      {/* Top OS Navigation Bar */}
      <header className="px-4 py-3 bg-slate-900/90 border-b border-slate-800/90 backdrop-blur-md flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 shadow-md shadow-indigo-950/40">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm font-black tracking-wider uppercase text-white">
                JSJ AI V114
              </h1>
              <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-cyan-950 text-cyan-400 border border-cyan-800/60 tracking-wider">
                Sovereign Agentic Intelligence
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Autonomous Council • DAG TaskGraph V3 • Zero-Trust Guardrails
            </p>
          </div>
        </div>

        {/* Tab Navigation Pill Bar */}
        <nav className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-950 border border-slate-800/80">
          <button
            onClick={() => setActiveTab("chat")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition flex items-center gap-1.5 ${
              activeTab === "chat"
                ? "bg-cyan-600 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            Agent Chat
          </button>

          <button
            onClick={() => setActiveTab("agents")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition flex items-center gap-1.5 ${
              activeTab === "agents"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            Agent Council (12)
          </button>

          <button
            onClick={() => setActiveTab("tasks")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition flex items-center gap-1.5 ${
              activeTab === "tasks"
                ? "bg-purple-600 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            }`}
          >
            <GitFork className="w-3.5 h-3.5" />
            TaskGraph V3
          </button>

          <button
            onClick={() => setActiveTab("approvals")}
            className={`relative px-3 py-1.5 text-xs font-semibold rounded-lg transition flex items-center gap-1.5 ${
              activeTab === "approvals"
                ? "bg-amber-600 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            Approvals
            {pendingApprovalsCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                {pendingApprovalsCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab("dev")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition flex items-center gap-1.5 ${
              activeTab === "dev"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            Dev Console
          </button>
        </nav>
      </header>

      {/* Main Active Tab Body */}
      <main className="flex-1 overflow-hidden relative">
        {activeTab === "chat" && <V114AgenticChatExperience />}
        {activeTab === "agents" && <V114AgentCenter />}
        {activeTab === "tasks" && <V114TaskGraphV3Panel />}
        {activeTab === "approvals" && <V114UserApprovalCenter />}
        {activeTab === "dev" && <V114DeveloperConsoleV2 />}
      </main>
    </div>
  );
};
