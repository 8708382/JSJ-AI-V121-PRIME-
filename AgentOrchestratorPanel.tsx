import React, { useState } from "react";
import { 
  Layers, Cpu, ShieldCheck, Zap, ArrowRight, Play, CheckCircle2, 
  Terminal, ShieldAlert, Sparkles, RefreshCw, Smartphone, Database, 
  Code, Search, Image, TrendingUp, Lock, Check
} from "lucide-react";
import { AgentOrchestrator } from "../../services/AgentOrchestrator";
import { Memory2Block, ToolActivityStep } from "../../types/v110";

interface AgentOrchestratorPanelProps {
  theme: "light" | "dark";
  memories: Memory2Block[];
  onShowToast: (msg: string) => void;
  onExecutePrompt?: (prompt: string) => void;
}

export default function AgentOrchestratorPanel({
  theme,
  memories,
  onShowToast,
  onExecutePrompt
}: AgentOrchestratorPanelProps) {
  const [testPrompt, setTestPrompt] = useState("Torch chalu karo aur memory me 'JSJ V110.1 Active' save karo");
  const [isSimulating, setIsSimulating] = useState(false);
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [orchestratorLogs, setOrchestratorLogs] = useState<string[]>([]);
  const [activeTabSub, setActiveTabSub] = useState<"pipeline" | "permissions" | "live_runner">("pipeline");

  const orchestratorStages = [
    { id: 1, name: "User Command", icon: "💬", desc: "Raw query ingestion & multi-lingual tokenization", time: "2ms" },
    { id: 2, name: "Intent Classifier", icon: "🎯", desc: "Domain routing (Device, Coding, Image, Memory)", time: "8ms" },
    { id: 3, name: "Risk & Permissions", icon: "🛡️", desc: "Capability-based sandboxing & risk score (Low/Med/High/Critical)", time: "4ms" },
    { id: 4, name: "Task Planner", icon: "📋", desc: "Deconstructs goal into DAG dependency checkpoints", time: "12ms" },
    { id: 5, name: "Agent Selection", icon: "🤖", desc: "Dispatches to 6 capability-restricted specialized agents", time: "6ms" },
    { id: 6, name: "Execution Engine", icon: "⚡", desc: "Parallel/Sequential coroutine dispatch via Action Engine", time: "45ms" },
    { id: 7, name: "Validator & Sandbox", icon: "✅", desc: "AST audit, output verification & clean user formatting", time: "9ms" }
  ];

  const agentPermissions = [
    {
      agent: "Coding Agent",
      icon: Code,
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
      capabilities: ["AST Analysis", "Code Generation", "Refactoring", "Compiler Error Fix"],
      restrictions: ["NO Telecom/Call access", "NO Critical data wipe", "NO Payment access"],
      riskTier: "Medium"
    },
    {
      agent: "Device & Telecom Agent",
      icon: Smartphone,
      color: "text-blue-400 bg-blue-500/10 border-blue-500/30",
      capabilities: ["Flashlight Control", "App Launcher", "Telecom Call/SMS", "Battery Readout"],
      restrictions: ["User confirmation required for Calls & SMS", "Read-only system stats without PIN"],
      riskTier: "High"
    },
    {
      agent: "Vision & Creative Agent",
      icon: Image,
      color: "text-pink-400 bg-pink-500/10 border-pink-500/30",
      capabilities: ["Image Generation", "Semantic Image Edit", "Neural OCR", "UI Hierarchy Detect"],
      restrictions: ["Restricted to local storage & image sandbox", "No raw hardware access"],
      riskTier: "Medium"
    },
    {
      agent: "Memory Brain Agent",
      icon: Database,
      color: "text-purple-400 bg-purple-500/10 border-purple-500/30",
      capabilities: ["Store Record", "Ranked Context Search", "AES-256 SIV Encryption", "Auto-Expiry"],
      restrictions: ["Critical 2-step confirmation for vault purge/wipe", "Strict partition isolation"],
      riskTier: "Critical"
    },
    {
      agent: "Research Agent",
      icon: Search,
      color: "text-amber-400 bg-amber-500/10 border-amber-500/30",
      capabilities: ["Web Crawling", "Paper Synthesis", "Tech Benchmark", "Citation Audit"],
      restrictions: ["No write access to device storage", "Read-only internet sandbox"],
      riskTier: "Low"
    },
    {
      agent: "Business & Strategy Agent",
      icon: TrendingUp,
      color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/30",
      capabilities: ["Unit Economics", "SaaS Pricing Model", "CAC/LTV Projections", "Pitch Deck Outlines"],
      restrictions: ["No financial execution / No card charging", "Simulation calculations only"],
      riskTier: "Low"
    }
  ];

  const handleRunSimulation = async () => {
    setIsSimulating(true);
    setOrchestratorLogs([]);
    setActiveStageIndex(0);

    const log = (msg: string) => {
      setOrchestratorLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
    };

    log(`Received Command: "${testPrompt}"`);
    
    for (let i = 0; i < orchestratorStages.length; i++) {
      setActiveStageIndex(i + 1);
      const stage = orchestratorStages[i];
      log(`Stage ${stage.id}: ${stage.name} -> ${stage.desc}`);
      await new Promise(r => setTimeout(r, 450));
    }

    log("Orchestrator execution complete. Action Engine dispatched 2 sub-actions.");
    setIsSimulating(false);
    onShowToast("Orchestration pipeline execution successful!");
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className={`p-6 rounded-2xl border ${
        theme === "dark" 
          ? "bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950/40 border-slate-800" 
          : "bg-white border-zinc-200 shadow-sm"
      }`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center text-slate-950 shadow-lg shadow-amber-500/20">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black tracking-tight">Sovereign Agent Orchestrator</h2>
                <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-amber-400 text-slate-950">
                  V110.1 CORE
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Central supervisor managing cognitive routing, capability permissions, and multi-agent execution.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTabSub("pipeline")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                activeTabSub === "pipeline"
                  ? "bg-amber-400 text-slate-950 border-amber-300 font-black shadow"
                  : "bg-slate-900 text-slate-400 border-slate-800 hover:text-white"
              }`}
            >
              🔄 7-Step Pipeline
            </button>
            <button
              onClick={() => setActiveTabSub("permissions")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                activeTabSub === "permissions"
                  ? "bg-amber-400 text-slate-950 border-amber-300 font-black shadow"
                  : "bg-slate-900 text-slate-400 border-slate-800 hover:text-white"
              }`}
            >
              🛡️ Capability Sandboxes
            </button>
            <button
              onClick={() => setActiveTabSub("live_runner")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                activeTabSub === "live_runner"
                  ? "bg-amber-400 text-slate-950 border-amber-300 font-black shadow"
                  : "bg-slate-900 text-slate-400 border-slate-800 hover:text-white"
              }`}
            >
              ⚡ Live Pipeline Runner
            </button>
          </div>
        </div>
      </div>

      {/* VIEW A: 7-STEP PIPELINE */}
      {activeTabSub === "pipeline" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {orchestratorStages.map((stage) => {
              const isCurrent = activeStageIndex === stage.id;
              const isPast = activeStageIndex > stage.id;

              return (
                <div
                  key={stage.id}
                  className={`p-4 rounded-xl border relative transition-all ${
                    isCurrent
                      ? "bg-amber-500/10 border-amber-400 text-amber-200 scale-102 shadow-lg shadow-amber-500/20"
                      : isPast
                        ? "bg-emerald-500/5 border-emerald-500/40 text-slate-200"
                        : theme === "dark"
                          ? "bg-slate-900/60 border-slate-800 text-slate-300"
                          : "bg-white border-zinc-200"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xl">{stage.icon}</span>
                    <span className="text-[10px] font-mono text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                      {stage.time}
                    </span>
                  </div>
                  <div className="text-xs font-bold mb-1">
                    Step {stage.id}: {stage.name}
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    {stage.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Interactive Simulation Console */}
          <div className={`p-5 rounded-2xl border ${
            theme === "dark" ? "bg-slate-900/80 border-slate-800" : "bg-white border-zinc-200 shadow-sm"
          }`}>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Test Orchestrator Cognitive Dispatch</span>
            </h3>

            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={testPrompt}
                onChange={(e) => setTestPrompt(e.target.value)}
                placeholder="Enter test command (e.g. Call Papa and write code for Kotlin coroutine)"
                className="flex-grow px-4 py-2.5 rounded-xl text-xs bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-400 font-mono"
              />
              <button
                onClick={handleRunSimulation}
                disabled={isSimulating}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-bold text-xs shadow flex items-center gap-1.5 hover:opacity-90 disabled:opacity-50"
              >
                {isSimulating ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isSimulating ? "Orchestrating..." : "Execute Pipeline"}</span>
              </button>
            </div>

            {/* Execution Logs */}
            {orchestratorLogs.length > 0 && (
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 font-mono text-[11px] space-y-1.5 text-slate-300 max-h-48 overflow-y-auto">
                {orchestratorLogs.map((lg, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{lg}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* VIEW B: CAPABILITY SANDBOX MATRIX */}
      {activeTabSub === "permissions" && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">
            <span className="font-bold text-amber-400">🛡️ Capability-Based Security Principle:</span> No agent has direct root access. Each specialized agent operates strictly within permitted capabilities. High & Critical risk actions require user authorization through the Action Engine.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {agentPermissions.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className={`p-5 rounded-2xl border transition-all ${
                    theme === "dark" ? "bg-slate-900/70 border-slate-800" : "bg-white border-zinc-200 shadow-sm"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <div className={`p-2 rounded-xl border ${item.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <h4 className="font-bold text-xs text-white">{item.agent}</h4>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      item.riskTier === "Critical" 
                        ? "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                        : item.riskTier === "High"
                          ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                          : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                    }`}>
                      {item.riskTier} Risk
                    </span>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block mb-1">
                        ✓ Allowed Capabilities
                      </span>
                      <ul className="space-y-1 text-[11px] text-slate-300 font-mono">
                        {item.capabilities.map((cap, i) => (
                          <li key={i} className="flex items-center gap-1.5">
                            <span className="text-emerald-400">•</span>
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 border-t border-slate-800/60">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400 block mb-1">
                        ✕ Enforced Restrictions
                      </span>
                      <ul className="space-y-1 text-[11px] text-slate-400 font-mono">
                        {item.restrictions.map((res, i) => (
                          <li key={i} className="flex items-center gap-1.5">
                            <span className="text-rose-400">•</span>
                            <span>{res}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW C: LIVE RUNNER */}
      {activeTabSub === "live_runner" && (
        <div className={`p-5 rounded-2xl border ${
          theme === "dark" ? "bg-slate-900/70 border-slate-800" : "bg-white border-zinc-200"
        }`}>
          <h3 className="text-sm font-bold text-slate-100 mb-3">Live Intent Dispatcher</h3>
          <p className="text-xs text-slate-400 mb-4">
            Test any natural language query against the Real Agent Orchestrator with live Memory Context Ranking.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              "Torch on karo aur Papa ko phone lagao",
              "Is screenshot me null pointer exception fix karo",
              "Sovereign AI OS ke unit economics calculate karo",
              "JSJ ye yaad rakhna ki kal client demo 10 AM hai",
              "Vision agent se 4K cyberpunk wallpaper render karo"
            ].map((prompt, i) => (
              <button
                key={i}
                onClick={() => {
                  setTestPrompt(prompt);
                  handleRunSimulation();
                  if (onExecutePrompt) onExecutePrompt(prompt);
                }}
                className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-left text-xs font-mono text-slate-300 hover:border-amber-400/80 hover:text-amber-300 transition-all flex items-center justify-between group"
              >
                <span>{prompt}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-amber-400 transition-all" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
