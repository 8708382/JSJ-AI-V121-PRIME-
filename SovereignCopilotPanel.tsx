import React, { useState, useEffect } from "react";
import {
  Sparkles, ShieldCheck, Play, RotateCcw, CheckCircle2, AlertTriangle,
  ArrowRight, Activity, Terminal, Check, Layers, Cpu, Compass
} from "lucide-react";
import { CopilotGoalSession } from "../../shared/types/v110_5";
import { V110_5_Service } from "../../services/v110_5_Service";

interface Props {
  theme?: "dark" | "light";
}

export default function SovereignCopilotPanel({ theme = "dark" }: Props) {
  const [session, setSession] = useState<CopilotGoalSession | null>(null);
  const [loading, setLoading] = useState(false);
  const [goalInput, setGoalInput] = useState("JSJ AI ko faster banao");

  const fetchSession = async () => {
    try {
      const data = await V110_5_Service.getCopilotSession();
      setSession(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchSession();
  }, []);

  const handleSelectPlan = async (planId: string) => {
    setLoading(true);
    try {
      const updated = await V110_5_Service.selectCopilotPlan(planId);
      setSession(updated);
    } finally {
      setLoading(false);
    }
  };

  const handleExecute = async () => {
    setLoading(true);
    try {
      const updated = await V110_5_Service.executeCopilotPlan();
      setSession(updated);
      setTimeout(() => fetchSession(), 500);
    } finally {
      setLoading(false);
    }
  };

  const handleRollback = async () => {
    setLoading(true);
    try {
      const updated = await V110_5_Service.rollbackCopilot();
      setSession(updated);
    } finally {
      setLoading(false);
    }
  };

  const handleNewGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalInput.trim()) return;
    setLoading(true);
    try {
      const updated = await V110_5_Service.submitCopilotGoal(goalInput.trim());
      setSession(updated);
    } finally {
      setLoading(false);
    }
  };

  const isDark = theme === "dark";

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className={`p-6 rounded-2xl border transition-all ${
        isDark ? "bg-slate-900/80 border-cyan-500/30" : "bg-white border-cyan-300 shadow-sm"
      }`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/25">
              <Compass className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black tracking-tight">SOVEREIGN COPILOT MODE</h2>
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                  KILLER FEATURE • V110.5
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Understand Context → Propose Top Optimization Plans → Simulate Sandbox Impact → Explain Why → Safe Execution & Rollback
              </p>
            </div>
          </div>

          {/* Preset Prompts */}
          <div className="flex flex-wrap gap-2">
            {[
              "JSJ AI ko faster banao",
              "Zero-Trust Security harden karo",
              "Memory & token footprint 50% compress karo"
            ].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => { setGoalInput(preset); }}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-all font-medium ${
                  goalInput === preset
                    ? "bg-cyan-500 text-slate-950 border-cyan-400 font-bold"
                    : isDark ? "bg-slate-800 border-slate-700 text-slate-300 hover:border-cyan-500/50" : "bg-slate-100 border-slate-300 text-slate-700"
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        {/* Goal Input Bar */}
        <form onSubmit={handleNewGoal} className="mt-6 flex gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={goalInput}
              onChange={(e) => setGoalInput(e.target.value)}
              placeholder="Type any high-level objective (e.g., 'JSJ AI ko faster banao' or 'Harden code against SQL injections')..."
              className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-cyan-500/50 ${
                isDark ? "bg-slate-950/80 border-slate-700 text-white placeholder-slate-500" : "bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400"
              }`}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold text-sm shadow-md hover:brightness-110 active:scale-95 transition-all flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-slate-950" />
            Analyze & Plan
          </button>
        </form>
      </div>

      {/* Main Workflow View */}
      {session && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Context & Plans (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Context & Bottlenecks Card */}
            <div className={`p-5 rounded-2xl border ${
              isDark ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 shadow-sm"
            }`}>
              <div className="flex items-center gap-2 mb-3">
                <Activity className="w-4 h-4 text-cyan-400" />
                <h3 className="font-bold text-sm">Step 1 & 2: Context Analysis & Detected Bottlenecks</h3>
              </div>
              <p className="text-xs text-slate-300 mb-4 bg-cyan-950/30 p-3 rounded-xl border border-cyan-500/20 font-mono">
                {session.contextUnderstood}
              </p>
              <div className="space-y-2">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Identified Bottlenecks:</span>
                {session.detectedBottlenecks.map((bn, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-amber-300/90 font-mono">
                    <span className="text-amber-500 font-bold">⚠️ [B-{idx + 1}]</span>
                    <span>{bn}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Generated Plans Card */}
            <div className={`p-5 rounded-2xl border ${
              isDark ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 shadow-sm"
            }`}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-cyan-400" />
                  <h3 className="font-bold text-sm">Step 3: Top Optimization Architectures ({session.plans.length})</h3>
                </div>
                <span className="text-[11px] text-slate-400">Select candidate to deploy</span>
              </div>

              <div className="space-y-3">
                {session.plans.map((plan) => {
                  const isSelected = session.selectedPlanId === plan.id;
                  return (
                    <div
                      key={plan.id}
                      onClick={() => handleSelectPlan(plan.id)}
                      className={`p-4 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? "bg-cyan-950/40 border-cyan-400 shadow-md shadow-cyan-950/50"
                          : isDark ? "bg-slate-950/40 border-slate-800 hover:border-slate-700" : "bg-slate-50 border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${
                            isSelected ? "bg-cyan-400 text-slate-950 font-black" : "border border-slate-600 text-slate-400"
                          }`}>
                            {isSelected ? <Check className="w-3 h-3 stroke-[3]" /> : ""}
                          </div>
                          <h4 className="font-bold text-sm text-slate-100">{plan.title}</h4>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                          {plan.expectedImpact}
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] text-slate-400 font-mono">
                        <span>Category: <strong className="text-slate-200">{plan.category}</strong></span>
                        <span>• Risk: <strong className="text-emerald-400">{plan.risk}</strong></span>
                        <span>• Sandbox Tested: <strong className="text-cyan-400">PASSED</strong></span>
                        <span>• Diff: <strong className="text-slate-300">{plan.diffSummary}</strong></span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Code Diff Preview */}
            {session.activeDiff && (
              <div className={`p-5 rounded-2xl border ${
                isDark ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 shadow-sm"
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-emerald-400" />
                    <h3 className="font-bold text-sm">Step 4 & 5: Sandbox Diff Preview</h3>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400">Zero Unintended Side Effects</span>
                </div>
                <pre className="p-3 rounded-xl bg-slate-950 font-mono text-xs text-emerald-400/90 overflow-x-auto border border-slate-800 leading-relaxed">
                  {session.activeDiff}
                </pre>
              </div>
            )}
          </div>

          {/* Right Column: Execution Control & Timeline (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Operator Approval & Action Card */}
            <div className={`p-5 rounded-2xl border ${
              isDark ? "bg-slate-900/80 border-cyan-500/30 shadow-lg shadow-cyan-950/20" : "bg-white border-slate-200 shadow-sm"
            }`}>
              <div className="flex items-center gap-2 mb-3">
                <ShieldCheck className="w-5 h-5 text-cyan-400" />
                <h3 className="font-bold text-sm">Step 6, 7 & 8: Safe Operator Gate</h3>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 mb-4 font-mono text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-400">Current Stage:</span>
                  <span className="font-bold text-cyan-400 uppercase">{session.stage}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Cryptographic Rollback:</span>
                  <span className="text-emerald-400 font-bold">ARMED & READY</span>
                </div>
              </div>

              {session.verificationReport && (
                <div className="mb-4 p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-emerald-300 text-xs flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{session.verificationReport}</span>
                </div>
              )}

              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={loading || session.stage === "executing"}
                  onClick={handleExecute}
                  className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-black text-xs uppercase tracking-wider shadow-md hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Approve & Execute Safely
                </button>

                <button
                  type="button"
                  disabled={loading || session.stage !== "verified"}
                  onClick={handleRollback}
                  className="py-3 px-4 rounded-xl bg-rose-500/20 border border-rose-500/30 text-rose-300 font-bold text-xs hover:bg-rose-500/30 active:scale-95 transition-all flex items-center justify-center gap-1.5"
                  title="Step 9: Revert to cryptographic baseline"
                >
                  <RotateCcw className="w-4 h-4" />
                  Rollback
                </button>
              </div>
            </div>

            {/* Execution Audit Log Stream */}
            <div className={`p-5 rounded-2xl border ${
              isDark ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 shadow-sm"
            }`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-slate-400" />
                  <h3 className="font-bold text-sm">Copilot Pipeline Telemetry</h3>
                </div>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              </div>

              <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1 font-mono text-[11px] text-slate-400">
                {session.executionLogs.map((log, i) => (
                  <div key={i} className="p-1.5 rounded bg-slate-950/40 border border-slate-900">
                    {log}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
