import React, { useState, useEffect } from "react";
import {
  Swords, ShieldCheck, AlertTriangle, CheckCircle, Scale,
  UserCheck, RefreshCw, Layers, ArrowRight
} from "lucide-react";
import { AgentConflict } from "../../shared/types/v110_5";
import { V110_5_Service } from "../../services/v110_5_Service";

interface Props {
  theme?: "dark" | "light";
}

export default function ConflictResolutionPanel({ theme = "dark" }: Props) {
  const [conflicts, setConflicts] = useState<AgentConflict[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchConflicts = async () => {
    try {
      const data = await V110_5_Service.getConflicts();
      setConflicts(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchConflicts();
  }, []);

  const handleResolve = async (conflictId: string, winner?: string) => {
    setLoading(true);
    try {
      await V110_5_Service.resolveConflict(conflictId, winner);
      await fetchConflicts();
    } finally {
      setLoading(false);
    }
  };

  const isDark = theme === "dark";

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className={`p-6 rounded-2xl border transition-all ${
        isDark ? "bg-slate-900/80 border-cyan-500/30" : "bg-white border-cyan-300 shadow-sm"
      }`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-rose-600 flex items-center justify-center text-white shadow-lg shadow-amber-500/25">
              <Swords className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black tracking-tight">CONFLICT RESOLUTION ENGINE</h2>
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  ARBITRATION CORE
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Automated multi-agent arbitration: Detects divergent recommendations, ranks evidence factors, enforces security invariants, and mediates consensus.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={fetchConflicts}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center gap-1.5 transition-all self-start md:self-auto"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh Conflicts
          </button>
        </div>
      </div>

      {/* Conflicts List */}
      <div className="space-y-4">
        {conflicts.map((conf) => (
          <div
            key={conf.id}
            className={`p-5 rounded-2xl border transition-all ${
              conf.status === "escalated_to_user"
                ? "bg-amber-950/20 border-amber-500/40 shadow-lg shadow-amber-950/20"
                : isDark ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 shadow-sm"
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Scale className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-sm text-slate-100">{conf.topic}</h3>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="text-slate-400">ID: {conf.id}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                  conf.status === "resolved"
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                    : "bg-amber-500/20 text-amber-400 border border-amber-500/30 animate-pulse"
                }`}>
                  {conf.status.replace(/_/g, " ")}
                </span>
              </div>
            </div>

            {/* Dueling Agent Proposals */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              {conf.proposals.map((prop, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border ${
                    conf.resolution?.winningAgent === prop.agentName
                      ? "bg-emerald-950/20 border-emerald-500/40"
                      : "bg-slate-950/50 border-slate-800"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-xs text-cyan-300 font-mono">[{prop.agentName}]</span>
                    <span className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                      prop.estimatedRisk === "HIGH" ? "bg-rose-500/20 text-rose-400" : "bg-emerald-500/20 text-emerald-400"
                    }`}>
                      {prop.estimatedRisk} Risk
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-200 mb-2">"{prop.recommendation}"</p>
                  <p className="text-[11px] text-slate-400 italic mb-3">{prop.rationale}</p>

                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-t border-slate-850 pt-2">
                    <span>Evidence Score: <strong className="text-amber-400">{prop.evidenceScore}</strong></span>
                    <span>Confidence: <strong className="text-cyan-400">{(prop.confidence * 100).toFixed(0)}%</strong></span>
                  </div>

                  {conf.status !== "resolved" && (
                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => handleResolve(conf.id, prop.agentName)}
                      className="mt-3 w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                    >
                      <UserCheck className="w-3.5 h-3.5" />
                      Approve This Agent's Stance
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Arbitration Resolution Box */}
            {conf.resolution && (
              <div className="p-4 rounded-xl bg-slate-950/60 border border-emerald-500/30 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span className="font-bold text-emerald-400 uppercase font-mono">Arbitrated Consensus Verdict:</span>
                  </div>
                  <span className="font-mono text-cyan-400 font-bold">Winning: {conf.resolution.winningAgent}</span>
                </div>
                <p className="text-slate-200 font-medium">"{conf.resolution.consensusRecommendation}"</p>
                <p className="text-[11px] text-slate-400 font-mono">Justification: {conf.resolution.justification}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
