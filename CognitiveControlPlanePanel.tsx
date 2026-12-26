import React, { useState, useEffect } from "react";
import {
  Cpu, Shield, CheckCircle, AlertOctagon, ArrowRight, DollarSign,
  Zap, Send, RefreshCw, Layers, Sliders, PlayCircle
} from "lucide-react";
import { CognitiveControlPlaneState, CognitiveRoutingDecision, PriorityTier } from "../../shared/types/v110_5";
import { V110_5_Service } from "../../services/v110_5_Service";

interface Props {
  theme?: "dark" | "light";
}

export default function CognitiveControlPlanePanel({ theme = "dark" }: Props) {
  const [state, setState] = useState<CognitiveControlPlaneState | null>(null);
  const [decisions, setDecisions] = useState<CognitiveRoutingDecision[]>([]);
  const [loading, setLoading] = useState(false);
  const [testInput, setTestInput] = useState("Execute multi-agent vulnerability scan and patch unsafe eval");
  const [source, setSource] = useState<"user_chat" | "voice_stream" | "workflow_engine" | "proactive_agent">("user_chat");
  const [priority, setPriority] = useState<PriorityTier>("CRITICAL");

  const fetchData = async () => {
    try {
      const data = await V110_5_Service.getControlPlane();
      setState(data.state);
      setDecisions(data.decisions || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleEvaluate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testInput.trim()) return;
    setLoading(true);
    try {
      await V110_5_Service.evaluateRequest(testInput.trim(), source, priority);
      await fetchData();
    } finally {
      setLoading(false);
    }
  };

  const isDark = theme === "dark";

  return (
    <div className="space-y-6">
      {/* Top Telemetry Header */}
      <div className={`p-6 rounded-2xl border transition-all ${
        isDark ? "bg-slate-900/80 border-cyan-500/30" : "bg-white border-cyan-300 shadow-sm"
      }`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black tracking-tight">COGNITIVE CONTROL PLANE</h2>
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  MASTER SUPERVISOR
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Single unified top-level controller arbitrating priority, resource limits, agent conflicts, budget gates, and kill-switch state.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={fetchData}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center gap-1.5 transition-all self-start md:self-auto"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh Telemetry
          </button>
        </div>

        {/* Real-time KPI Chips */}
        {state && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400">Tokens Today</span>
              <div className="text-lg font-black text-cyan-400 font-mono mt-0.5">
                {(state.tokensConsumedToday).toLocaleString()}
                <span className="text-xs text-slate-500 font-normal"> / 500k</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400">API Budget Spend</span>
              <div className="text-lg font-black text-emerald-400 font-mono mt-0.5">
                ${state.apiBudgetUsedUsd.toFixed(2)}
                <span className="text-xs text-slate-500 font-normal"> / ${state.apiBudgetLimitUsd}</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400">Active Agents</span>
              <div className="text-lg font-black text-amber-400 font-mono mt-0.5">
                {state.activeAgentsCount}
                <span className="text-xs text-slate-500 font-normal"> / {state.maxConcurrentAgents} max</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400">Kill-Switch State</span>
              <div className="text-lg font-black font-mono mt-0.5 flex items-center gap-1.5">
                {state.killSwitchEngaged ? (
                  <span className="text-rose-500 flex items-center gap-1"><AlertOctagon className="w-4 h-4" /> ENGAGED</span>
                ) : (
                  <span className="text-emerald-400 flex items-center gap-1"><CheckCircle className="w-4 h-4" /> ARMED & CLEAR</span>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Live Cognitive Intake Simulator */}
      <div className={`p-5 rounded-2xl border ${
        isDark ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 shadow-sm"
      }`}>
        <div className="flex items-center gap-2 mb-3">
          <Zap className="w-4 h-4 text-amber-400" />
          <h3 className="font-bold text-sm">Live Request Evaluation & Intake Routing</h3>
        </div>

        <form onSubmit={handleEvaluate} className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={testInput}
              onChange={(e) => setTestInput(e.target.value)}
              placeholder="Simulate an incoming intent to test Cognitive Control Plane routing..."
              className={`flex-1 px-4 py-2.5 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-cyan-500/50 ${
                isDark ? "bg-slate-950 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-slate-900"
              }`}
            />

            <select
              value={source}
              onChange={(e: any) => setSource(e.target.value)}
              className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-slate-300"
            >
              <option value="user_chat">User Live Chat</option>
              <option value="voice_stream">Voice Stream</option>
              <option value="workflow_engine">Workflow Engine</option>
              <option value="proactive_agent">Proactive Daemon</option>
            </select>

            <select
              value={priority}
              onChange={(e: any) => setPriority(e.target.value)}
              className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-slate-300 font-bold"
            >
              <option value="CRITICAL">CRITICAL Tier</option>
              <option value="HIGH">HIGH Tier</option>
              <option value="MEDIUM">MEDIUM Tier</option>
              <option value="LOW">LOW Tier</option>
            </select>

            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-bold text-xs shadow-md hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-1.5"
            >
              <PlayCircle className="w-4 h-4" />
              Route Request
            </button>
          </div>
        </form>
      </div>

      {/* Decision Routing History Stream */}
      <div className={`p-5 rounded-2xl border ${
        isDark ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 shadow-sm"
      }`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            <h3 className="font-bold text-sm">Cognitive Control Plane Routing Ledger ({decisions.length})</h3>
          </div>
          <span className="text-xs text-slate-400 font-mono">Real-time Policy & Dispatch History</span>
        </div>

        <div className="space-y-3">
          {decisions.map((dec) => (
            <div
              key={dec.requestId}
              className={`p-4 rounded-xl border transition-all ${
                dec.status === "rejected"
                  ? "bg-rose-950/20 border-rose-500/30"
                  : isDark ? "bg-slate-950/40 border-slate-800" : "bg-slate-50 border-slate-200"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase font-mono ${
                    dec.priority === "CRITICAL"
                      ? "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                      : dec.priority === "HIGH"
                      ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                      : "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                  }`}>
                    {dec.priority}
                  </span>
                  <span className="text-xs font-mono text-slate-400">[{dec.source}]</span>
                  <span className="text-xs font-bold text-slate-200">"{dec.input}"</span>
                </div>

                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="text-slate-400">Model:</span>
                  <span className="text-cyan-400 font-semibold">{dec.selectedModel}</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-emerald-400 font-semibold">${dec.estimatedCostUsd.toFixed(3)}</span>
                </div>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-400 font-mono">
                <span>Assigned Agents:</span>
                {dec.assignedAgents.map((ag) => (
                  <span key={ag} className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-sans text-[10px]">
                    {ag}
                  </span>
                ))}
                <span className="text-slate-600">|</span>
                <span>Approval Gate: <strong className={dec.requiresHumanApproval ? "text-amber-400" : "text-slate-400"}>
                  {dec.requiresHumanApproval ? "REQUIRED" : "AUTOMATED"}
                </strong></span>
                <span className="text-slate-600">|</span>
                <span>Status: <strong className={dec.status === "completed" ? "text-emerald-400" : dec.status === "rejected" ? "text-rose-400" : "text-cyan-400"}>
                  {dec.status.toUpperCase()}
                </strong></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
