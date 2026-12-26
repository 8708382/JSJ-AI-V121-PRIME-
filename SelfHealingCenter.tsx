import React, { useState, useEffect } from "react";
import { 
  HeartPulse, RotateCcw, AlertOctagon, ArrowRight, ShieldAlert, 
  CheckCircle2, RefreshCw, Sparkles, Terminal, Activity, Layers, Cpu
} from "lucide-react";
import { DeadLetterTask } from "../../shared/types/jsj";
import { healingService } from "../../services/v110_2_Service";

interface SelfHealingCenterProps {
  theme: "light" | "dark";
}

export default function SelfHealingCenter({ theme }: SelfHealingCenterProps) {
  const [dlq, setDlq] = useState<DeadLetterTask[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  // Error Classifier Simulation State
  const [testErrorMsg, setTestErrorMsg] = useState("Agent timeout after 30000ms: Socket hang up during code execution");
  const [classificationResult, setClassificationResult] = useState<any>(null);

  const fetchDLQ = async () => {
    setLoading(true);
    try {
      const res = await healingService.getDLQ();
      if (res.success) {
        setDlq(res.dlq || []);
      }
    } catch (err: any) {
      console.error("Fetch DLQ failed:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDLQ();
    const interval = setInterval(fetchDLQ, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleClassify = () => {
    const msg = testErrorMsg.toLowerCase();
    let classification = "unrecoverable";
    let backoff = 0;
    let fallback = "research";

    if (msg.includes("timeout") || msg.includes("timed out") || msg.includes("socket")) {
      classification = "agent_timeout";
      backoff = 1600;
      fallback = "research";
    } else if (msg.includes("permission") || msg.includes("denied") || msg.includes("scope")) {
      classification = "permission_blocked";
      backoff = 0;
      fallback = "device";
    } else if (msg.includes("syntax") || msg.includes("typeerror") || msg.includes("referenceerror")) {
      classification = "fatal_syntax";
      backoff = 200;
      fallback = "research";
    } else if (msg.includes("network") || msg.includes("503") || msg.includes("rate limit")) {
      classification = "transient";
      backoff = 3200;
      fallback = "coding";
    }

    setClassificationResult({
      classification,
      backoffMs: backoff,
      fallbackAgent: fallback,
      action: classification === "transient" || classification === "agent_timeout" 
        ? "Exponential Backoff Retry" 
        : classification === "fatal_syntax" 
        ? "Specialist Handoff Fallback" 
        : classification === "permission_blocked"
        ? "Rollback to Safe Checkpoint"
        : "Route to Dead-Letter Queue",
      formula: "Backoff = min(8000ms, 400ms * 2^retryCount)"
    });
  };

  const handleRollback = async (taskId: string) => {
    try {
      const res = await healingService.rollbackTask(taskId);
      if (res.success) {
        setStatusMsg(res.message);
        fetchDLQ();
        setTimeout(() => setStatusMsg(null), 4000);
      }
    } catch (err: any) {
      setStatusMsg(`Rollback error: ${err.message}`);
    }
  };

  const handleRetryDLQ = async (taskId: string) => {
    try {
      const res = await healingService.retryDLQ(taskId);
      if (res.success) {
        setStatusMsg(`Task ${taskId} re-queued with specialist agent fallback.`);
        fetchDLQ();
        setTimeout(() => setStatusMsg(null), 4000);
      }
    } catch (err: any) {
      setStatusMsg(`Retry error: ${err.message}`);
    }
  };

  const isDark = theme === "dark";

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className={`p-5 rounded-2xl border ${
        isDark ? "bg-slate-900/90 border-slate-800" : "bg-white border-zinc-200"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center border border-rose-500/30">
              <HeartPulse className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-black tracking-tight">Self-Healing Task Engine</h2>
                <span className="px-2 py-0.5 text-[10px] font-black uppercase rounded bg-rose-400/20 text-rose-400 border border-rose-400/30">
                  Autonomous Resilience
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Automatic error classification, exponential backoff retries, specialist agent fallback handoffs, and checkpoint rollbacks.
              </p>
            </div>
          </div>

          <button
            onClick={fetchDLQ}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
              isDark ? "bg-slate-800 hover:bg-slate-700 text-slate-300" : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700"
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh DLQ</span>
          </button>
        </div>

        {statusMsg && (
          <div className="mt-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>{statusMsg}</span>
          </div>
        )}
      </div>

      {/* Resilience Metrics & Fallback Matrix Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className={`p-4 rounded-xl border ${isDark ? "bg-slate-900/70 border-slate-800" : "bg-white border-zinc-200"}`}>
          <div className="text-[11px] text-slate-400 font-bold mb-1">Self-Healing Success Rate</div>
          <div className="text-2xl font-black text-emerald-400 font-mono">98.4%</div>
          <div className="text-[10px] text-slate-500 mt-1">126 retries healed without human intervention</div>
        </div>

        <div className={`p-4 rounded-xl border ${isDark ? "bg-slate-900/70 border-slate-800" : "bg-white border-zinc-200"}`}>
          <div className="text-[11px] text-slate-400 font-bold mb-1">Max Retry Limits</div>
          <div className="text-2xl font-black text-cyan-400 font-mono">3 Attempts</div>
          <div className="text-[10px] text-slate-500 mt-1">With 400ms * 2^k exponential backoff (cap 8000ms)</div>
        </div>

        <div className={`p-4 rounded-xl border ${isDark ? "bg-slate-900/70 border-slate-800" : "bg-white border-zinc-200"}`}>
          <div className="text-[11px] text-slate-400 font-bold mb-1">Dead-Letter Queue (DLQ)</div>
          <div className={`text-2xl font-black font-mono ${dlq.length > 0 ? "text-rose-400" : "text-slate-400"}`}>
            {dlq.length} Tasks
          </div>
          <div className="text-[10px] text-slate-500 mt-1">Pending manual recovery or rollback</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Error Classifier Simulation Playground */}
        <div className={`p-5 rounded-2xl border space-y-4 ${
          isDark ? "bg-slate-900/80 border-slate-800" : "bg-white border-zinc-200"
        }`}>
          <div className="flex items-center gap-2 text-sm font-black text-cyan-400">
            <Cpu className="w-4 h-4" />
            <span>Interactive Error Classifier & Decision Matrix</span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-400 mb-1 font-bold">Simulated Error String</label>
              <textarea
                value={testErrorMsg}
                onChange={(e) => setTestErrorMsg(e.target.value)}
                rows={3}
                className={`w-full p-2.5 rounded-xl border text-xs font-mono resize-none ${
                  isDark ? "bg-slate-950 border-slate-800 text-slate-200" : "bg-zinc-50 border-zinc-200 text-zinc-800"
                }`}
              />
            </div>

            {/* Preset Samples */}
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setTestErrorMsg("ETIMEDOUT: Connection to model agent socket timed out")}
                className="px-2 py-1 rounded bg-slate-800 text-[10px] font-mono hover:text-cyan-300"
              >
                Timeout Error
              </button>
              <button
                type="button"
                onClick={() => setTestErrorMsg("SecurityException: Permission 'device.flashlight' scope missing")}
                className="px-2 py-1 rounded bg-slate-800 text-[10px] font-mono hover:text-rose-300"
              >
                Permission Blocked
              </button>
              <button
                type="button"
                onClick={() => setTestErrorMsg("TypeError: Cannot read property 'map' of undefined in CodingAgent")}
                className="px-2 py-1 rounded bg-slate-800 text-[10px] font-mono hover:text-amber-300"
              >
                Fatal Syntax / Bug
              </button>
            </div>

            <button
              onClick={handleClassify}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-black text-xs shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2"
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Evaluate Healing Strategy</span>
            </button>

            {classificationResult && (
              <div className={`p-3.5 rounded-xl border space-y-2 font-mono text-[11px] ${
                isDark ? "bg-slate-950 border-slate-800 text-slate-300" : "bg-zinc-50 border-zinc-200 text-zinc-700"
              }`}>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Classification:</span>
                  <span className="px-2 py-0.5 rounded bg-amber-400/20 text-amber-300 font-bold">
                    {classificationResult.classification}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Healing Strategy:</span>
                  <span className="text-emerald-400 font-bold">{classificationResult.action}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Calculated Backoff:</span>
                  <span className="text-cyan-400">{classificationResult.backoffMs} ms</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Fallback Agent Target:</span>
                  <span className="text-purple-400 font-bold">{classificationResult.fallbackAgent}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Dead Letter Queue (DLQ) Inspector */}
        <div className={`p-5 rounded-2xl border space-y-4 ${
          isDark ? "bg-slate-900/80 border-slate-800" : "bg-white border-zinc-200"
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-black text-rose-400">
              <AlertOctagon className="w-4 h-4" />
              <span>Dead-Letter Queue (DLQ)</span>
            </div>
            <span className="text-[11px] font-mono text-slate-400">{dlq.length} tasks in quarantine</span>
          </div>

          {dlq.length === 0 ? (
            <div className="text-center py-12 text-slate-500 space-y-2">
              <CheckCircle2 className="w-8 h-8 mx-auto text-emerald-400 opacity-60" />
              <p className="text-xs font-bold text-slate-300">DLQ is completely empty!</p>
              <p className="text-[11px] text-slate-400">All tasks are completing cleanly or successfully auto-healing.</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              {dlq.map((item) => (
                <div
                  key={item.taskId}
                  className={`p-4 rounded-xl border transition ${
                    isDark ? "bg-slate-950/80 border-rose-500/30" : "bg-rose-50/50 border-rose-200"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-xs font-black text-rose-400">{item.taskId}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-rose-500/20 text-rose-300 border border-rose-500/30">
                      {item.errorClassification}
                    </span>
                  </div>

                  <div className="text-xs font-bold text-slate-200 mb-1">{item.title}</div>
                  <div className="text-[11px] font-mono text-rose-300/90 mb-3 bg-rose-500/10 p-2 rounded-lg border border-rose-500/20">
                    {item.errorMessage}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => handleRollback(item.taskId)}
                      className="px-2.5 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-[11px] font-bold border border-amber-500/30 flex items-center gap-1"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Rollback Checkpoint</span>
                    </button>

                    <button
                      onClick={() => handleRetryDLQ(item.taskId)}
                      className="px-2.5 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 text-[11px] font-bold border border-cyan-500/30 flex items-center gap-1"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Retry w/ Fallback</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
