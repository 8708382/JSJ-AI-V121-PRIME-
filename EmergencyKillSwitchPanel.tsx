import React, { useState, useEffect } from "react";
import {
  ShieldAlert,
  Octagon,
  Play,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  FileCheck,
  Lock,
  Cpu,
  RefreshCw,
  Terminal,
} from "lucide-react";
import { KillSwitchStatus, SystemSnapshot } from "../../shared/types/v110_4";
import { V110_4_Service } from "../../services/v110_4_Service";

interface Props {
  theme: "dark" | "light";
  onStatusChange?: (isKilled: boolean) => void;
}

export default function EmergencyKillSwitchPanel({ theme, onStatusChange }: Props) {
  const [status, setStatus] = useState<KillSwitchStatus | null>(null);
  const [snapshots, setSnapshots] = useState<SystemSnapshot[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionReason, setActionReason] = useState("Manual operator safety override");
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await V110_4_Service.getKillSwitch();
      setStatus(res.status);
      setSnapshots(res.snapshots);
      if (onStatusChange) onStatusChange(res.status.isKilled);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleStopAll = async () => {
    try {
      const res = await V110_4_Service.triggerEmergencyStop(actionReason, "Sovereign Operator");
      if (res.success) {
        setStatus(res.status);
        setSnapshots([res.snapshot, ...snapshots]);
        setFeedback(`🛑 EMERGENCY HALT ACTIVE: ${res.status.stoppedTasksCount} tasks stopped, ${res.status.revokedTokensCount} tokens revoked. Checkpoint: ${res.snapshot.id}`);
        if (onStatusChange) onStatusChange(true);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleResume = async () => {
    try {
      const res = await V110_4_Service.resumeSystem();
      if (res.success) {
        setStatus(res.status);
        setFeedback("✓ System restored to OPERATIONAL state. Capability tokens re-issued.");
        if (onStatusChange) onStatusChange(false);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleRestoreSnapshot = async (id: string) => {
    try {
      const res = await V110_4_Service.restoreSnapshot(id);
      if (res.success) {
        setFeedback(res.message);
        loadData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const isKilled = status?.isKilled || false;

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div
        className={`p-6 rounded-2xl border transition-all ${
          isKilled
            ? "bg-rose-950/50 border-rose-600 shadow-2xl shadow-rose-900/40 animate-pulse"
            : theme === "dark"
            ? "bg-gradient-to-r from-slate-900 via-rose-950/20 to-slate-900 border-rose-800/40 shadow-xl"
            : "bg-gradient-to-r from-white via-rose-50 to-white border-rose-200 shadow-sm"
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-xl ${
                isKilled ? "bg-rose-600 animate-bounce" : "bg-gradient-to-br from-rose-500 to-red-700"
              }`}
            >
              <Octagon className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-500/30">
                  SAFETY LEVEL 0 • ZERO-COMPROMISE SHUTDOWN
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                    isKilled ? "bg-rose-600 text-white" : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                  }`}
                >
                  {isKilled ? "HALTED" : "SYSTEM OPERATIONAL"}
                </span>
              </div>
              <h2 className="text-xl font-black tracking-tight mt-1 text-white">
                Autonomous Emergency Kill Switch
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                One-click absolute fail-safe. Instantly freezes all active agents, revokes scoped capability tokens, blocks device hardware I/O, and seals an immutable state snapshot.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-center">
            {isKilled ? (
              <button
                id="btn-resume-system"
                onClick={handleResume}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs tracking-wider uppercase transition-all shadow-lg shadow-emerald-500/20"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Resume System</span>
              </button>
            ) : (
              <button
                id="btn-emergency-stop"
                onClick={handleStopAll}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs tracking-wider uppercase transition-all shadow-lg shadow-rose-600/30 active:scale-95"
              >
                <Octagon className="w-4 h-4 fill-current" />
                <span>🛑 STOP ALL AGENTS</span>
              </button>
            )}
            <button
              onClick={loadData}
              className="p-2.5 rounded-xl border border-slate-700 bg-slate-900 text-slate-300 hover:text-white"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>

        {feedback && (
          <div className="mt-4 p-3 rounded-xl bg-slate-950/80 border border-slate-700 text-xs font-mono text-slate-200 flex items-center justify-between">
            <span>{feedback}</span>
            <button onClick={() => setFeedback(null)} className="text-slate-400 hover:text-white text-[10px]">
              Dismiss
            </button>
          </div>
        )}
      </div>

      {/* Grid: Status Cards & Reason Override */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl border bg-slate-900/80 border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Tasks Stopped</span>
            <AlertTriangle className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-white">{status?.stoppedTasksCount || 0}</div>
          <div className="text-[10px] text-slate-500">Autonomous threads immediately halted</div>
        </div>

        <div className="p-4 rounded-xl border bg-slate-900/80 border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Capability Tokens Revoked</span>
            <Lock className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-2xl font-black text-white">{status?.revokedTokensCount || 0}</div>
          <div className="text-[10px] text-slate-500">Hardware & network credentials wiped</div>
        </div>

        <div className="p-4 rounded-xl border bg-slate-900/80 border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>State Checkpoints</span>
            <FileCheck className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-black text-white">{snapshots.length}</div>
          <div className="text-[10px] text-slate-500">Restorable rollbacks in vault</div>
        </div>
      </div>

      {/* Snapshot History Table */}
      <div className="p-5 rounded-2xl border bg-slate-900/80 border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <RotateCcw className="w-4 h-4 text-rose-400" />
            <span>Emergency Rollback Snapshots ({snapshots.length})</span>
          </h3>
          <span className="text-[10px] font-mono text-slate-400">Cryptographically Sealed</span>
        </div>

        <div className="space-y-3">
          {snapshots.map((snap) => (
            <div
              key={snap.id}
              className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3 hover:border-slate-700 transition-all"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-800 text-cyan-300">
                    {snap.id}
                  </span>
                  <span className="text-xs text-slate-400">
                    {new Date(snap.timestamp).toLocaleTimeString()} • {snap.stoppedTasks.length} Frozen Tasks
                  </span>
                </div>
                <div className="text-xs text-slate-300">
                  Frozen Agents: <span className="text-violet-300">{snap.activeAgentsFrozen.join(", ")}</span>
                </div>
                <div className="text-[10px] font-mono text-slate-500">
                  Revoked: {snap.revokedTokenIds.join(", ")}
                </div>
              </div>

              <button
                onClick={() => handleRestoreSnapshot(snap.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-xs font-bold text-slate-200 transition-all self-start md:self-center"
              >
                <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />
                <span>Restore Snapshot</span>
              </button>
            </div>
          ))}

          {snapshots.length === 0 && (
            <div className="p-6 text-center text-xs text-slate-500 border border-dashed border-slate-800 rounded-xl">
              No emergency stop events recorded. System running safely.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
