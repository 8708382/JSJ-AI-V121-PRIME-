import React, { useState, useEffect } from "react";
import {
  LineChart,
  Gauge,
  CheckCircle2,
  Clock,
  ThumbsUp,
  Brain,
  ShieldCheck,
  Zap,
  RefreshCw,
  Sparkles,
  Lock,
} from "lucide-react";
import { IntelligenceTelemetry, LearnedStrategy } from "../../shared/types/v110_4";
import { V110_4_Service } from "../../services/v110_4_Service";

interface Props {
  theme: "dark" | "light";
}

export default function IntelligenceScorePanel({ theme }: Props) {
  const [telemetry, setTelemetry] = useState<IntelligenceTelemetry | null>(null);
  const [strategies, setStrategies] = useState<LearnedStrategy[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const [tel, strats] = await Promise.all([
        V110_4_Service.getTelemetry(),
        V110_4_Service.getLearnedStrategies(),
      ]);
      setTelemetry(tel);
      setStrategies(strats);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleApproveStrategy = async (id: string) => {
    try {
      const res = await V110_4_Service.approveStrategy(id);
      if (res.success) {
        setFeedback(`✓ Strategy verified and deployed to sovereign production memory.`);
        setStrategies(strategies.map((s) => (s.id === id ? { ...s, approvedByHuman: true } : s)));
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div
        className={`p-6 rounded-2xl border transition-all ${
          theme === "dark"
            ? "bg-gradient-to-r from-slate-900 via-emerald-950/20 to-slate-900 border-emerald-800/40 shadow-xl"
            : "bg-gradient-to-r from-white via-emerald-50 to-white border-emerald-200 shadow-sm"
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-slate-950 shadow-xl shadow-emerald-500/20">
              <Gauge className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  REAL-TIME BENCHMARK TELEMETRY
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-400 text-slate-950">
                  OVERALL: {telemetry?.overallScore || 94}/100
                </span>
              </div>
              <h2 className="text-xl font-black tracking-tight mt-1 text-white">
                Sovereign Intelligence Score
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                Continuous quantitative evaluation across memory accuracy, task completion reliability, latency ceilings, and user approval ratings.
              </p>
            </div>
          </div>

          <button
            onClick={loadData}
            className="p-2.5 rounded-xl border border-slate-700 bg-slate-900 text-slate-300 hover:text-white self-start sm:self-center"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>

        {feedback && (
          <div className="mt-4 p-3 rounded-xl bg-slate-950/80 border border-emerald-500/40 text-xs font-mono text-emerald-300 flex items-center justify-between">
            <span>{feedback}</span>
            <button onClick={() => setFeedback(null)} className="text-slate-400 hover:text-white text-[10px]">
              Dismiss
            </button>
          </div>
        )}
      </div>

      {/* Primary Score Indicators */}
      {telemetry && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="p-4 rounded-xl border bg-slate-900/90 border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Memory Accuracy</span>
              <Brain className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-2xl font-black text-cyan-300">{telemetry.memoryAccuracy}%</div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-cyan-400 h-full rounded-full" style={{ width: `${telemetry.memoryAccuracy}%` }} />
            </div>
          </div>

          <div className="p-4 rounded-xl border bg-slate-900/90 border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Task Success</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-black text-emerald-400">{telemetry.taskSuccessRate}%</div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${telemetry.taskSuccessRate}%` }} />
            </div>
          </div>

          <div className="p-4 rounded-xl border bg-slate-900/90 border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Agent Reliability</span>
              <ShieldCheck className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="text-2xl font-black text-indigo-300">{telemetry.agentReliability}%</div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-indigo-400 h-full rounded-full" style={{ width: `${telemetry.agentReliability}%` }} />
            </div>
          </div>

          <div className="p-4 rounded-xl border bg-slate-900/90 border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Average Latency</span>
              <Clock className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl font-black text-amber-300">{telemetry.averageLatencySec}s</div>
            <div className="text-[10px] text-slate-500">Fast sub-2.0s streaming</div>
          </div>

          <div className="p-4 rounded-xl border bg-slate-900/90 border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>User Approval</span>
              <ThumbsUp className="w-4 h-4 text-purple-400" />
            </div>
            <div className="text-2xl font-black text-purple-300">{telemetry.userApprovalRate}%</div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-purple-400 h-full rounded-full" style={{ width: `${telemetry.userApprovalRate}%` }} />
            </div>
          </div>
        </div>
      )}

      {/* Sovereign Learning Layer (Reusable Strategies Memory) */}
      <div className="p-6 rounded-2xl border bg-slate-900/90 border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Sovereign Learning Layer: Reusable Strategy Memory ({strategies.length})</span>
            </h3>
            <p className="text-xs text-slate-400">
              Task → Result → Performance Analysis → Extract Strategy. Changes require human verification before production activation.
            </p>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
            Self-Optimizing Strategy Vault
          </span>
        </div>

        <div className="space-y-3">
          {strategies.map((strat) => (
            <div
              key={strat.id}
              className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3 hover:border-slate-700 transition-all"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs text-white">{strat.taskType}</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                      strat.approvedByHuman
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                    }`}
                  >
                    {strat.approvedByHuman ? "Active In Production" : "Pending Human Approval"}
                  </span>
                </div>
                <div className="text-xs text-slate-300 font-mono pl-3 border-l-2 border-emerald-500">
                  {strat.successfulPattern}
                </div>
                <div className="text-[10px] font-mono text-slate-500">
                  Applied {strat.appliedCount} times • Success Rate: {Math.round(strat.successRate * 100)}%
                </div>
              </div>

              {!strat.approvedByHuman && (
                <button
                  onClick={() => handleApproveStrategy(strat.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-all self-start md:self-center whitespace-nowrap"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verify & Approve Strategy</span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
