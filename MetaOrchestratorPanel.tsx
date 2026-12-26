import React, { useState, useEffect } from "react";
import { 
  Cpu, Zap, Layers, Activity, CheckCircle2, AlertTriangle, 
  Sparkles, ArrowRight, ShieldAlert, DollarSign, Clock, RefreshCw, 
  Flame, Check, X, ThumbsUp, ThumbsDown, Sliders
} from "lucide-react";
import { 
  ModelProfile, 
  MetaRoutingDecision, 
  TaskPerformanceAnalysis, 
  StrategyMemory 
} from "../../shared/types/v110_3";
import { V110_3_Service } from "../../services/v110_3_Service";

interface Props {
  theme: "dark" | "light";
}

export default function MetaOrchestratorPanel({ theme }: Props) {
  const [models, setModels] = useState<ModelProfile[]>([]);
  const [testGoal, setTestGoal] = useState("Torch on karo aur high priority memory me save karo");
  const [evaluating, setEvaluating] = useState(false);
  const [decision, setDecision] = useState<MetaRoutingDecision | null>(null);

  const [perfLogs, setPerfLogs] = useState<TaskPerformanceAnalysis[]>([]);
  const [strategies, setStrategies] = useState<StrategyMemory[]>([]);
  const [activeSubTab, setActiveSubTab] = useState<"orchestrator" | "router" | "improving">("orchestrator");

  const loadData = async () => {
    try {
      const [modelsList, improvingData] = await Promise.all([
        V110_3_Service.getModels(),
        V110_3_Service.getImprovingLogs()
      ]);
      setModels(modelsList);
      setPerfLogs(improvingData.logs);
      setStrategies(improvingData.strategies);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadData();
    // Run an initial evaluation for demonstration
    handleRunEvaluation("Torch on karo aur high priority memory me save karo");
  }, []);

  const handleRunEvaluation = async (goalText: string) => {
    if (!goalText.trim()) return;
    setEvaluating(true);
    try {
      const dec = await V110_3_Service.evaluateGoal(goalText);
      setDecision(dec);
    } catch (err) {
      console.error(err);
    } finally {
      setEvaluating(false);
    }
  };

  const handleApproveRec = async (recId: string) => {
    await V110_3_Service.approveRecommendation(recId);
    setPerfLogs(perfLogs.map(p => p.recommendation.id === recId ? { ...p, recommendation: { ...p.recommendation, status: "approved" } } : p));
  };

  const handleRejectRec = async (recId: string) => {
    await V110_3_Service.rejectRecommendation(recId);
    setPerfLogs(perfLogs.map(p => p.recommendation.id === recId ? { ...p, recommendation: { ...p.recommendation, status: "rejected" } } : p));
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className={`p-6 rounded-2xl border transition-all ${
        theme === "dark"
          ? "bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border-indigo-800/40 shadow-xl"
          : "bg-gradient-to-r from-white via-indigo-50 to-white border-indigo-200 shadow-sm"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
              <Cpu className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  META-ORCHESTRATOR & DYNAMIC ROUTER 2.0
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-400 text-slate-950">
                  SELF-IMPROVING CORE
                </span>
              </div>
              <h2 className="text-xl font-black tracking-tight mt-1 text-white">
                Autonomous Meta-Optimization Engine
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                Dynamically routes goals across Complexity, Risk, and Cost. Evaluates Quality × Speed × Cost × Availability for optimal model and agent DAG assignment.
              </p>
            </div>
          </div>

          {/* Subtabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-950 border border-slate-800">
            <button
              onClick={() => setActiveSubTab("orchestrator")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeSubTab === "orchestrator" ? "bg-indigo-600 text-white shadow" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Meta-Pipeline
            </button>
            <button
              onClick={() => setActiveSubTab("router")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeSubTab === "router" ? "bg-indigo-600 text-white shadow" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Model Matrix (2.0)
            </button>
            <button
              onClick={() => setActiveSubTab("improving")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeSubTab === "improving" ? "bg-indigo-600 text-white shadow" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Self-Improving ({perfLogs.filter(p => p.recommendation.status === "pending_approval").length})
            </button>
          </div>
        </div>
      </div>

      {activeSubTab === "orchestrator" && (
        <div className="space-y-6">
          {/* Live Meta-Orchestrator Goal Simulator */}
          <div className={`p-5 rounded-2xl border ${
            theme === "dark" ? "bg-slate-900/90 border-slate-800" : "bg-white border-zinc-200 shadow-sm"
          }`}>
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>Goal Dispatch Simulator (Complexity + Risk + Cost Router)</span>
            </h3>

            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={testGoal}
                onChange={(e) => setTestGoal(e.target.value)}
                placeholder="Enter any user goal (e.g. Build multi-device sync, Torch on karo, Fix memory leak...)"
                className="flex-grow px-4 py-2.5 rounded-xl text-xs bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-400 font-mono"
              />
              <button
                onClick={() => handleRunEvaluation(testGoal)}
                disabled={evaluating}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 hover:opacity-90 text-white font-bold text-xs shadow flex items-center gap-2 transition-all disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${evaluating ? "animate-spin" : ""}`} />
                <span>Evaluate Plan</span>
              </button>
            </div>

            {/* Presets */}
            <div className="flex items-center gap-2 flex-wrap text-[11px] text-slate-400">
              <span className="font-bold text-slate-300">Quick Test Goals:</span>
              {[
                "Torch on karo aur battery batao",
                "Fix TypeScript null check error on AndroidBridge.kt",
                "JSJ AI ko world's best personal AI banana hai",
                "Synthesize futuristic neon cyborg avatar with Imagen 3.0"
              ].map((preset, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setTestGoal(preset);
                    handleRunEvaluation(preset);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-indigo-300 hover:text-white transition-all"
                >
                  {preset}
                </button>
              ))}
            </div>

            {/* Evaluation Decision Visual Flow */}
            {decision && (
              <div className="mt-5 pt-4 border-t border-slate-800/80 space-y-4">
                {/* 3 Metric Dimension Badges */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">1. Task Complexity</span>
                      <span className={`text-sm font-black uppercase ${
                        decision.taskComplexity === "extreme" ? "text-purple-400" :
                        decision.taskComplexity === "complex" ? "text-amber-400" : "text-emerald-400"
                      }`}>
                        {decision.taskComplexity}
                      </span>
                    </div>
                    <Sliders className="w-5 h-5 text-indigo-400 opacity-60" />
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">2. Risk Level</span>
                      <span className={`text-sm font-black uppercase ${
                        decision.estimatedRisk === "critical" ? "text-rose-400" :
                        decision.estimatedRisk === "high" ? "text-orange-400" :
                        decision.estimatedRisk === "medium" ? "text-amber-400" : "text-emerald-400"
                      }`}>
                        {decision.estimatedRisk}
                      </span>
                    </div>
                    <ShieldAlert className="w-5 h-5 text-amber-400 opacity-60" />
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">3. Estimated Cost & DAG</span>
                      <span className="text-sm font-black text-cyan-400">
                        ${decision.estimatedCostCents} ¢ • {decision.subTasksCount} Sub-tasks
                      </span>
                    </div>
                    <DollarSign className="w-5 h-5 text-cyan-400 opacity-60" />
                  </div>
                </div>

                {/* 3-Way Router Grid: Model Router | Agents Router | Tools Router */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {/* Model Router 2.0 Output */}
                  <div className="p-4 rounded-xl bg-slate-950 border border-indigo-500/40 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase">⚡ Model Router</span>
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-indigo-500/20 text-indigo-300">
                        {decision.selectedModel.tier.toUpperCase()}
                      </span>
                    </div>
                    <div className="font-bold text-sm text-white">{decision.selectedModel.name}</div>
                    <div className="text-[11px] text-slate-400 space-y-0.5 font-mono">
                      <div>Speed: {decision.selectedModel.speedMs}ms</div>
                      <div>Quality: {decision.selectedModel.qualityScore}/100</div>
                      <div className="text-amber-400">Fallback: {decision.fallbackModel.name}</div>
                    </div>
                  </div>

                  {/* Agents Router Output */}
                  <div className="p-4 rounded-xl bg-slate-950 border border-purple-500/40 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold text-purple-400 uppercase">🤖 Agents Router</span>
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-purple-500/20 text-purple-300">
                        Primary Leader
                      </span>
                    </div>
                    <div className="font-bold text-sm text-white capitalize">{decision.primaryAgent} Agent</div>
                    <div className="text-[11px] text-slate-400 font-mono">
                      Support: {decision.supportAgents.join(", ") || "None required"}
                    </div>
                  </div>

                  {/* Tools Router Output */}
                  <div className="p-4 rounded-xl bg-slate-950 border border-cyan-500/40 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase">🛠️ Tools & Mode</span>
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-cyan-500/20 text-cyan-300">
                        {decision.executionMode.toUpperCase()}
                      </span>
                    </div>
                    <div className="font-bold text-sm text-white">DAG Pipelining</div>
                    <div className="text-[11px] text-slate-400 font-mono">
                      {decision.subTasksCount} step parallel execution with auto-retry
                    </div>
                  </div>
                </div>

                {/* Meta-Rationale Box */}
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-[11px] text-slate-300 flex items-start gap-2">
                  <span className="text-amber-400 font-bold">RATIONALE:</span>
                  <span>{decision.rationale}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Model Matrix 2.0 Subtab */}
      {activeSubTab === "router" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Dynamic Model Catalog & Real-time Scoring Matrix</span>
            </h3>
            <span className="text-xs font-mono text-slate-400">
              Formula: Quality × Speed × Cost × Availability
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {models.map((m) => (
              <div
                key={m.id}
                className={`p-4 rounded-xl border transition-all ${
                  theme === "dark" ? "bg-slate-900/80 border-slate-800 hover:border-indigo-500/50" : "bg-white border-zinc-200 shadow-sm"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    {m.tier}
                  </span>
                  <span className="text-xs font-mono font-bold text-emerald-400">
                    Avail: {Math.round(m.availability * 100)}%
                  </span>
                </div>

                <h4 className="font-bold text-sm text-white">{m.name}</h4>
                <div className="text-[11px] text-slate-400 font-mono mt-1">ID: {m.id}</div>

                <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-slate-800/80 text-[11px] font-mono">
                  <div>
                    <span className="text-slate-500 block">Avg Latency</span>
                    <span className="text-slate-200 font-bold">{m.speedMs} ms</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Cost / 1k Tokens</span>
                    <span className="text-slate-200 font-bold">${m.costPer1kTokens}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Quality Score</span>
                    <span className="text-slate-200 font-bold">{m.qualityScore}/100</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Context Window</span>
                    <span className="text-slate-200 font-bold">{(m.contextWindow / 1000).toFixed(0)}k tokens</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Self-Improving System Subtab */}
      {activeSubTab === "improving" && (
        <div className="space-y-5">
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-200">
              <span className="font-bold">Human-in-the-Loop Safe Self-Improvement:</span> Production code is never blindly self-mutated. Latency and error analysis generates verified strategy recommendations requiring operator approval.
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Recommendations requiring approval */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Flame className="w-4 h-4 text-orange-400" />
                <span>Performance Optimization Recommendations</span>
              </h3>

              {perfLogs.map((p) => (
                <div key={p.taskId} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-indigo-400">#{p.taskId}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                      p.recommendation.status === "approved" ? "bg-emerald-500/20 text-emerald-300" :
                      p.recommendation.status === "rejected" ? "bg-rose-500/20 text-rose-300" : "bg-amber-500/20 text-amber-300"
                    }`}>
                      {p.recommendation.status.toUpperCase()}
                    </span>
                  </div>

                  <h5 className="font-bold text-xs text-white">{p.recommendation.title}</h5>
                  <p className="text-xs text-slate-300 leading-relaxed">{p.recommendation.description}</p>

                  <div className="p-2 rounded-lg bg-slate-950 font-mono text-[11px] text-slate-400">
                    Bottleneck: <span className="text-rose-400">{p.latencyBottleneck || "None"}</span> • Time: {p.executionTimeMs}ms
                  </div>

                  {p.recommendation.status === "pending_approval" && (
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => handleApproveRec(p.recommendation.id)}
                        className="flex-1 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5"
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>Approve Optimization</span>
                      </button>
                      <button
                        onClick={() => handleRejectRec(p.recommendation.id)}
                        className="py-1.5 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs"
                      >
                        <ThumbsDown className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Learned Strategy Memory */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-400" />
                <span>Learned Strategy Memory Vault</span>
              </h3>

              {strategies.map((strat) => (
                <div key={strat.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-amber-400">#{strat.id}</span>
                    <span className="text-[10px] font-mono text-emerald-400 font-bold">
                      {Math.round(strat.successRate * 100)}% Success Rate
                    </span>
                  </div>

                  <div className="font-bold text-xs text-white capitalize">{strat.taskType.replace(/_/g, " ")}</div>
                  <div className="text-xs text-slate-400 font-mono">
                    Best Model: <span className="text-indigo-400">{strat.bestModelId}</span> • Applied: {strat.appliedCount}x
                  </div>

                  <div className="text-[11px] text-slate-300 flex items-center gap-1 font-mono">
                    Sequence: {strat.bestAgentSequence.join(" → ")}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
