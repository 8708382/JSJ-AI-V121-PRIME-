import React, { useState } from "react";
import { 
  Network, CheckCircle2, ShieldAlert, Cpu, 
  ArrowRight, Sparkles, Battery, Wifi, ShieldCheck, Gauge
} from "lucide-react";
import { RouteDecision } from "../../shared/types/v110_6";

interface EdgeRouterViewProps {
  theme: "light" | "dark";
}

export default function EdgeRouterView({ theme }: EdgeRouterViewProps) {
  const [taskType, setTaskType] = useState<"heavy" | "sensitive" | "voice">("heavy");
  const [decision, setDecision] = useState<RouteDecision | null>(null);
  const [loading, setLoading] = useState(false);

  const evaluateRoute = async (selected: "heavy" | "sensitive" | "voice") => {
    setLoading(true);
    setTaskType(selected);
    try {
      let body: any = {};
      if (selected === "heavy") {
        body = {
          title: "Heavy AST Code Compilation & Sandbox Test",
          requiresHeavyCompute: true,
          isSensitive: false,
        };
      } else if (selected === "sensitive") {
        body = {
          title: "Private Key & Sovereign Financial Vault Check",
          requiresHeavyCompute: false,
          isSensitive: true,
        };
      } else {
        body = {
          title: "Voice Wake Word & Local Intent Streaming",
          requiresHeavyCompute: false,
          isSensitive: false,
        };
      }

      const res = await fetch("/api/v110.6/edge/route", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (data.success && data.decision) {
        setDecision(data.decision);
      }
    } catch (err) {
      console.error("Failed to route task:", err);
    } finally {
      setLoading(false);
    }
  };

  // Run initial evaluation on load
  React.useEffect(() => {
    evaluateRoute("heavy");
  }, []);

  return (
    <div className={`p-5 rounded-2xl border ${
      theme === "dark" ? "bg-slate-900/80 border-slate-800 text-slate-100" : "bg-white border-slate-200 text-slate-800"
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
            <Network className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold flex items-center gap-2">
              Edge Task Router
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                Multi-Factor Scoring
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Capability × Privacy × Battery × Network × Latency × Availability
            </p>
          </div>
        </div>
      </div>

      {/* Archetype Selector */}
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => evaluateRoute("heavy")}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
            taskType === "heavy"
              ? "bg-indigo-600 text-white border-indigo-500 shadow-sm"
              : "bg-slate-800/40 text-slate-400 border-slate-700/50 hover:bg-slate-800"
          }`}
        >
          ⚡ Heavy AST Compilation
        </button>
        <button
          onClick={() => evaluateRoute("sensitive")}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
            taskType === "sensitive"
              ? "bg-indigo-600 text-white border-indigo-500 shadow-sm"
              : "bg-slate-800/40 text-slate-400 border-slate-700/50 hover:bg-slate-800"
          }`}
        >
          🔒 Confidential Vault Workload
        </button>
        <button
          onClick={() => evaluateRoute("voice")}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
            taskType === "voice"
              ? "bg-indigo-600 text-white border-indigo-500 shadow-sm"
              : "bg-slate-800/40 text-slate-400 border-slate-700/50 hover:bg-slate-800"
          }`}
        >
          🎙️ Voice Wake Intent
        </button>
      </div>

      {/* Decision Output */}
      {decision && (
        <div className={`p-4 rounded-xl border mb-3 ${theme === "dark" ? "bg-slate-950/70 border-slate-800" : "bg-slate-50 border-slate-200"}`}>
          <div className="flex items-start justify-between mb-3">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-mono font-semibold">Selected Target Route</span>
              <h4 className="text-base font-black text-cyan-400 flex items-center gap-2 capitalize">
                {decision.deviceName ? `${decision.deviceName} (${decision.route})` : decision.route}
                <span className="text-xs text-emerald-400 font-mono font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                  {Math.round(decision.confidence * 100)}% Confidence
                </span>
              </h4>
            </div>

            <span className="text-[11px] text-slate-400 font-mono">
              Fallback: <strong className="text-slate-200 capitalize">{decision.fallbackRoute}</strong>
            </span>
          </div>

          {/* Reasons List */}
          <div className="mb-4 space-y-1 bg-slate-900/60 p-3 rounded-lg border border-slate-800 text-xs">
            <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Explainable Routing Rationale</span>
            {decision.reasons.map((r, i) => (
              <div key={i} className="text-slate-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                <span>{r}</span>
              </div>
            ))}
          </div>

          {/* Evaluated Score Bars */}
          {decision.evaluatedRoutes && decision.evaluatedRoutes.length > 0 && (
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase block mb-2">Evaluated Node Scores</span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                {decision.evaluatedRoutes.map((ev, i) => (
                  <div key={i} className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-slate-200 capitalize">{ev.target}</span>
                      <span className="font-mono text-cyan-400 font-bold">{ev.totalScore}/100</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-850 rounded-full overflow-hidden mb-1.5">
                      <div
                        className="h-full bg-cyan-400"
                        style={{ width: `${ev.totalScore}%` }}
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-1 text-[9px] text-slate-400 font-mono">
                      <span>Cap: {ev.factors.capability}%</span>
                      <span>Priv: {ev.factors.privacy}%</span>
                      <span>Net: {ev.factors.network}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
