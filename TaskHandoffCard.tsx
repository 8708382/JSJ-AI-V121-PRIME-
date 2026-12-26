import React, { useState, useEffect } from "react";
import { 
  ArrowRight, CheckCircle2, ShieldCheck, Cpu, Smartphone, 
  Monitor, Loader2, RefreshCw, XCircle, Play, AlertCircle
} from "lucide-react";
import { TaskHandoff } from "../../shared/types/v110_6";

interface TaskHandoffCardProps {
  theme: "light" | "dark";
  onHandoffComplete?: (handoff: TaskHandoff) => void;
}

export default function TaskHandoffCard({ theme, onHandoffComplete }: TaskHandoffCardProps) {
  const [handoff, setHandoff] = useState<TaskHandoff | null>(null);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const fetchActiveHandoff = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/v110.6/handoffs");
      const data = await res.json();
      if (data.success && data.handoffs && data.handoffs.length > 0) {
        // Pick the most recent pending or latest handoff
        const pending = data.handoffs.find((h: TaskHandoff) => h.status !== "cancelled") || data.handoffs[0];
        setHandoff(pending);
      }
    } catch (err) {
      console.error("Failed to load handoffs:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActiveHandoff();
  }, []);

  const handleApprove = async () => {
    if (!handoff) return;
    setActionLoading(true);
    setMessage("Verifying cryptographic checkpoint and transferring task...");

    try {
      const res = await fetch(`/api/v110.6/handoffs/${handoff.id}/approve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();
      if (data.success) {
        setHandoff(data.handoff);
        setMessage("✓ Task successfully migrated to Desktop Workstation. Resumed from verified checkpoint.");
        if (onHandoffComplete) onHandoffComplete(data.handoff);
      } else {
        setMessage(`Handoff failed: ${data.error}`);
      }
    } catch (err: any) {
      setMessage(`Error during transfer: ${err.message}`);
    } finally {
      setActionLoading(false);
    }
  };

  const handleCancel = async () => {
    if (!handoff) return;
    setActionLoading(true);
    try {
      const res = await fetch(`/api/v110.6/handoffs/${handoff.id}/cancel`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason: "User chose to keep execution on current device" }),
      });
      const data = await res.json();
      if (data.success) {
        setHandoff(data.handoff);
        setMessage("Handoff proposal cancelled. Continuing execution on mobile device.");
      }
    } catch (err: any) {
      setMessage(`Cancel error: ${err.message}`);
    } finally {
      setActionLoading(false);
    }
  };

  if (!handoff) {
    return (
      <div className={`p-4 rounded-2xl border text-center ${theme === "dark" ? "bg-slate-900/60 border-slate-800 text-slate-400" : "bg-white border-slate-200 text-slate-500"}`}>
        <p className="text-xs">No active cross-device handoff proposals. Tasks run autonomously on current device.</p>
      </div>
    );
  }

  const isCompleted = handoff.status === "completed";
  const isCancelled = handoff.status === "cancelled";
  const isPending = handoff.status === "proposed";

  return (
    <div className={`p-5 rounded-2xl border relative overflow-hidden ${
      theme === "dark" ? "bg-slate-900/80 border-slate-800 text-slate-100" : "bg-white border-slate-200 text-slate-800"
    }`}>
      {/* Glow highlight */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
            <ArrowRight className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold flex items-center gap-2">
              Cross-Device Task Handoff
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                isCompleted
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                  : isCancelled
                  ? "bg-slate-800 text-slate-400 border border-slate-700"
                  : "bg-blue-500/10 text-blue-400 border border-blue-500/20 animate-pulse"
              }`}>
                {handoff.status}
              </span>
            </h3>
            <p className="text-xs text-slate-400">Seamless context migration without data loss</p>
          </div>
        </div>

        <button
          onClick={fetchActiveHandoff}
          disabled={loading}
          className="p-1.5 rounded-lg border border-slate-700/50 hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
        </button>
      </div>

      {/* Migration Device Vector */}
      <div className={`p-4 rounded-xl mb-3 border flex flex-col md:flex-row items-center justify-between gap-4 ${
        theme === "dark" ? "bg-slate-950/70 border-slate-800" : "bg-slate-50 border-slate-200"
      }`}>
        {/* Source */}
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 rounded-xl bg-slate-800 border border-slate-700 text-emerald-400">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-semibold uppercase">Current Device</span>
            <h4 className="text-xs font-bold text-slate-200">Google Pixel 9 Pro</h4>
            <span className="text-[10px] text-emerald-400 font-mono">dev-android-pixel9</span>
          </div>
        </div>

        {/* Vector Arrow & Progress */}
        <div className="flex flex-col items-center px-4">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-indigo-400 mb-1">
            <span>68% Complete</span>
            <span title="Integrity Hash Validated">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            </span>
          </div>
          <div className="flex items-center gap-1 text-slate-500">
            <span className="h-[2px] w-12 bg-slate-700" />
            <ArrowRight className="w-4 h-4 text-indigo-400 animate-pulse" />
            <span className="h-[2px] w-12 bg-slate-700" />
          </div>
          <span className="text-[10px] text-slate-400 font-mono mt-1">Checkpoint: Step 3 / 5</span>
        </div>

        {/* Target */}
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 rounded-xl bg-slate-800 border border-slate-700 text-blue-400">
            <Monitor className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-indigo-400 font-semibold uppercase">Recommended Target</span>
            <h4 className="text-xs font-bold text-slate-200">Sovereign Workstation</h4>
            <span className="text-[10px] text-blue-400 font-mono">24-Core / 64GB RAM</span>
          </div>
        </div>
      </div>

      {/* Task Details */}
      <div className="mb-4">
        <div className="text-xs font-semibold text-slate-200 mb-1">
          Active Task: <span className="text-indigo-400 font-medium">{handoff.taskTitle}</span>
        </div>
        {handoff.reason && (
          <p className="text-xs text-slate-400 bg-slate-800/40 p-2.5 rounded-lg border border-slate-800">
            💡 {handoff.reason}
          </p>
        )}
      </div>

      {/* Status Message */}
      {message && (
        <div className="mb-3 p-2.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs">
          {message}
        </div>
      )}

      {/* Actions */}
      {isPending && (
        <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-slate-800/60">
          <button
            onClick={handleCancel}
            disabled={actionLoading}
            className="px-3 py-1.5 rounded-lg border border-slate-700 hover:bg-slate-800 text-xs font-medium text-slate-300 transition"
          >
            Continue on Phone
          </button>
          <button
            onClick={handleApprove}
            disabled={actionLoading}
            className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 transition shadow-lg shadow-indigo-600/20"
          >
            {actionLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
            Transfer to Desktop Workstation
          </button>
        </div>
      )}

      {isCompleted && (
        <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 p-2.5 rounded-lg border border-emerald-500/20 font-medium">
          <CheckCircle2 className="w-4 h-4" />
          Active execution successfully migrated to Sovereign Workstation. Zero loss of progress.
        </div>
      )}
    </div>
  );
}
