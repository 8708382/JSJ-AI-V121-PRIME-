import React, { useState, useEffect } from "react";
import {
  HelpCircle, CheckCircle, XCircle, Edit3, ShieldAlert,
  RotateCcw, RefreshCw, AlertTriangle, ArrowRight, Eye
} from "lucide-react";
import { ExplainableAction } from "../../shared/types/v110_5";
import { V110_5_Service } from "../../services/v110_5_Service";

interface Props {
  theme?: "dark" | "light";
  actions?: ExplainableAction[] | any[];
  compact?: boolean;
}

export default function ExplainableActionsPanel({ theme = "dark", actions: propActions, compact }: Props) {
  const [actions, setActions] = useState<ExplainableAction[]>(propActions || []);
  const [loading, setLoading] = useState(false);
  const [actionFeedback, setActionFeedback] = useState<Record<string, string>>({});

  useEffect(() => {
    if (propActions) {
      setActions(propActions);
    }
  }, [propActions]);

  const fetchActions = async () => {
    try {
      const data = await V110_5_Service.getExplainableActions();
      setActions(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (!propActions) {
      fetchActions();
    }
  }, [propActions]);

  const handleUpdateStatus = async (
    actionId: string, 
    status: "pending_approval" | "approved" | "modified" | "cancelled" | "executed"
  ) => {
    setLoading(true);
    try {
      if (status === "approved") {
        await fetch(`/api/actions/${actionId}/confirm`, { method: "POST" }).catch(() => {});
      } else if (status === "cancelled") {
        await fetch(`/api/actions/${actionId}/cancel`, { method: "POST" }).catch(() => {});
      }
      await V110_5_Service.updateActionStatus(actionId, status);
      
      setActions(prev => prev.map(a => a.id === actionId ? { ...a, status } : a));
      setActionFeedback(prev => ({
        ...prev,
        [actionId]: status === "approved" ? "Action Approved & Executed" : status === "cancelled" ? "Action Cancelled" : "Parameters Modified"
      }));

      if (!propActions) {
        await fetchActions();
      }
    } finally {
      setLoading(false);
    }
  };

  const isDark = theme === "dark";
  const isInline = !!propActions || compact;

  if (isInline) {
    if (!actions || actions.length === 0) return null;
    return (
      <div className="mt-3 space-y-3">
        {actions.map((act) => (
          <div
            key={act.id}
            className={`p-3.5 rounded-xl border text-xs transition-all ${
              act.status === "pending_approval"
                ? "bg-amber-950/30 border-amber-500/40 shadow-md shadow-amber-950/20"
                : isDark ? "bg-[#0b101b] border-slate-800" : "bg-white border-slate-200"
            }`}
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-1.5 pb-2 border-b border-slate-800/80">
              <div className="flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-amber-400" />
                <span className="font-bold text-slate-200">{act.goal || (act as any).action || "Autonomous Action"}</span>
                {act.initiatingAgent && (
                  <span className="text-[10px] font-mono text-cyan-400">({act.initiatingAgent})</span>
                )}
              </div>
              <div className="flex items-center gap-1.5">
                <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold font-mono uppercase ${
                  act.risk === "LOW" ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"
                }`}>
                  {act.risk || "MEDIUM"} RISK
                </span>
                <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold font-mono uppercase ${
                  act.isReversible !== false ? "bg-cyan-500/20 text-cyan-400" : "bg-rose-500/20 text-rose-400"
                }`}>
                  {act.isReversible !== false ? "REVERSIBLE" : "IRREVERSIBLE"}
                </span>
                <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold font-mono uppercase ${
                  act.status === "approved" || act.status === "executed"
                    ? "bg-emerald-500/20 text-emerald-400"
                    : act.status === "cancelled"
                    ? "bg-rose-500/20 text-rose-400"
                    : "bg-amber-500/20 text-amber-400 animate-pulse"
                }`}>
                  {(act.status || "pending").replace(/_/g, " ")}
                </span>
              </div>
            </div>

            {/* Why & Expected Result */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 my-2.5">
              <div className="p-2 rounded-lg bg-slate-950/70 border border-slate-850">
                <span className="text-[9px] font-bold uppercase text-amber-400 block">💡 Why AI is doing this:</span>
                <p className="text-slate-300 text-[11px] mt-0.5">{act.reason || act.goal}</p>
              </div>
              <div className="p-2 rounded-lg bg-slate-950/70 border border-slate-850">
                <span className="text-[9px] font-bold uppercase text-emerald-400 block">🎯 Expected Outcome:</span>
                <p className="text-slate-300 text-[11px] mt-0.5">{act.expectedResult || "Safe execution with automated rollback checkpoint"}</p>
              </div>
            </div>

            {/* Status Feedback */}
            {actionFeedback[act.id] && (
              <div className="py-1 px-2 rounded bg-slate-900 border border-slate-800 text-[10px] text-cyan-300">
                ✓ {actionFeedback[act.id]}
              </div>
            )}

            {/* Controls */}
            {act.status === "pending_approval" && (
              <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => handleUpdateStatus(act.id, "approved")}
                  className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-[11px] transition-all flex items-center gap-1 shadow-sm"
                >
                  <CheckCircle className="w-3.5 h-3.5" />
                  Approve
                </button>
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => handleUpdateStatus(act.id, "modified")}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] transition-all flex items-center gap-1"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Modify
                </button>
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => handleUpdateStatus(act.id, "cancelled")}
                  className="px-2.5 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-[11px] transition-all flex items-center gap-1"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  Cancel
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className={`p-6 rounded-2xl border transition-all ${
        isDark ? "bg-slate-900/80 border-cyan-500/30" : "bg-white border-cyan-300 shadow-sm"
      }`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-600 flex items-center justify-center text-white shadow-lg shadow-amber-500/25">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black tracking-tight">EXPLAINABLE AI ACTIONS (XAI)</h2>
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  TRANSPARENCY CORE
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Full transparency for every autonomous action: What is doing it, Why, Expected Outcome, Risk Level, Reversibility, with Approve / Modify / Cancel controls.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={fetchActions}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center gap-1.5 transition-all self-start md:self-auto"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh Actions
          </button>
        </div>
      </div>

      {/* Actions Cards */}
      <div className="space-y-4">
        {actions.map((act) => (
          <div
            key={act.id}
            className={`p-5 rounded-2xl border transition-all ${
              act.status === "pending_approval"
                ? "bg-amber-950/20 border-amber-500/40 shadow-lg shadow-amber-950/20"
                : isDark ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 shadow-sm"
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-slate-100">{act.goal}</span>
                <span className="text-xs font-mono text-cyan-400">({act.initiatingAgent})</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono uppercase ${
                  act.risk === "LOW" ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"
                }`}>
                  {act.risk} Risk
                </span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono uppercase ${
                  act.isReversible ? "bg-cyan-500/20 text-cyan-400" : "bg-rose-500/20 text-rose-400"
                }`}>
                  {act.isReversible ? "Reversible" : "Irreversible"}
                </span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono uppercase ${
                  act.status === "approved"
                    ? "bg-emerald-500/20 text-emerald-400"
                    : act.status === "cancelled"
                    ? "bg-rose-500/20 text-rose-400"
                    : "bg-amber-500/20 text-amber-400 animate-pulse"
                }`}>
                  {act.status.replace(/_/g, " ")}
                </span>
              </div>
            </div>

            {/* Why & Expected Result Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4 font-mono text-xs">
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-850">
                <span className="text-[10px] font-bold uppercase text-amber-400">💡 WHY:</span>
                <p className="text-slate-200 mt-1 font-sans">{act.reason}</p>
                <div className="text-[10px] text-slate-500 mt-2">Goal: {act.goal}</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-850">
                <span className="text-[10px] font-bold uppercase text-emerald-400">🎯 EXPECTED RESULT:</span>
                <p className="text-slate-200 mt-1 font-sans">{act.expectedResult}</p>
                <div className="text-[10px] text-slate-500 mt-2">Parameters: {JSON.stringify(act.parameters)}</div>
              </div>
            </div>

            {/* Operator Decision Bar */}
            {act.status === "pending_approval" && (
              <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => handleUpdateStatus(act.id, "approved")}
                  className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:brightness-110 active:scale-95 transition-all flex items-center gap-1.5"
                >
                  <CheckCircle className="w-3.5 h-3.5" />
                  Approve Action
                </button>
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => handleUpdateStatus(act.id, "modified")}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs active:scale-95 transition-all flex items-center gap-1.5"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Modify Parameters
                </button>
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => handleUpdateStatus(act.id, "cancelled")}
                  className="px-4 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 font-bold text-xs active:scale-95 transition-all flex items-center gap-1.5"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  Cancel & Reject
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
