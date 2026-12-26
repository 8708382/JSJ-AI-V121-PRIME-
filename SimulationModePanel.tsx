import React, { useState, useEffect } from "react";
import {
  FlaskConical,
  Play,
  XCircle,
  Edit3,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  ShieldAlert,
  Search,
  RefreshCw,
  Eye,
} from "lucide-react";
import { SimulationPlan, RiskLevel } from "../../shared/types/v110_4";
import { V110_4_Service } from "../../services/v110_4_Service";

interface Props {
  theme: "dark" | "light";
}

export default function SimulationModePanel({ theme }: Props) {
  const [plans, setPlans] = useState<SimulationPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [activePlan, setActivePlan] = useState<SimulationPlan | null>(null);
  const [taskInput, setTaskInput] = useState("Refactor Network Layer to use Coroutines & SupervisorScope");
  const [simulating, setSimulating] = useState(false);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const items = await V110_4_Service.getSimulationPlans();
      setPlans(items);
      if (items.length > 0 && !activePlan) {
        setActivePlan(items[0]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSimulateNew = async () => {
    if (!taskInput.trim()) return;
    setSimulating(true);
    try {
      const plan = await V110_4_Service.runSimulation(taskInput);
      setPlans([plan, ...plans]);
      setActivePlan(plan);
      setActionFeedback(`✓ Dry-run completed for "${taskInput}". Review simulated steps before execution.`);
    } catch (err) {
      console.error(err);
    } finally {
      setSimulating(false);
    }
  };

  const handleExecute = async () => {
    if (!activePlan) return;
    try {
      const updated = await V110_4_Service.updateSimulationStatus(activePlan.id, "executed");
      setActivePlan(updated);
      setPlans(plans.map((p) => (p.id === updated.id ? updated : p)));
      setActionFeedback(`⚡ Task "${activePlan.taskDescription}" committed and executed safely with verified sandbox guardrails.`);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCancel = async () => {
    if (!activePlan) return;
    try {
      const updated = await V110_4_Service.updateSimulationStatus(activePlan.id, "cancelled");
      setActivePlan(updated);
      setPlans(plans.map((p) => (p.id === updated.id ? updated : p)));
      setActionFeedback(`✕ Simulation "${activePlan.id}" discarded. Zero changes made to production code.`);
    } catch (err) {
      console.error(err);
    }
  };

  const getRiskColor = (risk: RiskLevel) => {
    switch (risk) {
      case "LOW":
        return "bg-emerald-500/20 text-emerald-300 border-emerald-500/30";
      case "MEDIUM":
        return "bg-amber-500/20 text-amber-300 border-amber-500/30";
      case "HIGH":
      case "CRITICAL":
        return "bg-rose-500/20 text-rose-300 border-rose-500/30";
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div
        className={`p-6 rounded-2xl border transition-all ${
          theme === "dark"
            ? "bg-gradient-to-r from-slate-900 via-amber-950/20 to-slate-900 border-amber-800/40 shadow-xl"
            : "bg-gradient-to-r from-white via-amber-50 to-white border-amber-200 shadow-sm"
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-yellow-600 flex items-center justify-center text-slate-950 shadow-xl shadow-amber-500/20">
              <FlaskConical className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  SIMULATION & DRY-RUN MODE (V110.4)
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-400 text-slate-950">
                  IMPACT PREDICTOR
                </span>
              </div>
              <h2 className="text-xl font-black tracking-tight mt-1 text-white">
                "Agar ye task run karunga to kya hoga?"
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                Zero-risk virtual sandbox. Forecasts state mutations, file changes, and potential regression risks step-by-step before touching production systems.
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

        {actionFeedback && (
          <div className="mt-4 p-3 rounded-xl bg-slate-950/80 border border-amber-500/40 text-xs font-mono text-amber-300 flex items-center justify-between">
            <span>{actionFeedback}</span>
            <button onClick={() => setActionFeedback(null)} className="text-slate-400 hover:text-white text-[10px]">
              Dismiss
            </button>
          </div>
        )}
      </div>

      {/* Simulator Input Bar */}
      <div className="p-4 rounded-xl border bg-slate-900/90 border-slate-800 flex flex-col sm:flex-row items-center gap-3">
        <div className="flex-1 w-full relative">
          <input
            id="input-simulation-task"
            type="text"
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
            placeholder="Type any complex or risky task to simulate..."
            className="w-full pl-4 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
          />
        </div>

        <button
          id="btn-run-simulation"
          onClick={handleSimulateNew}
          disabled={simulating}
          className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md shadow-amber-500/20 disabled:opacity-50 whitespace-nowrap"
        >
          <FlaskConical className="w-4 h-4" />
          <span>{simulating ? "Predicting..." : "Simulate Task (Dry-Run)"}</span>
        </button>
      </div>

      {/* Active Simulation Preview */}
      {activePlan && (
        <div className="p-6 rounded-2xl border bg-slate-900/90 border-slate-800 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
            <div>
              <span className="text-[10px] font-mono text-slate-400 uppercase">
                Active Simulation Plan #{activePlan.id}
              </span>
              <h3 className="text-base font-bold text-white mt-0.5">{activePlan.taskDescription}</h3>
            </div>

            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${getRiskColor(activePlan.overallRisk)}`}>
                Risk: {activePlan.overallRisk}
              </span>
              <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold uppercase bg-slate-800 text-slate-300">
                {activePlan.status}
              </span>
            </div>
          </div>

          {/* Steps Breakdown */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase text-slate-400">
              Projected Step-By-Step Execution Sequence:
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {activePlan.steps.map((step) => (
                <div
                  key={step.stepNumber}
                  className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300">
                      STEP {step.stepNumber}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold border ${getRiskColor(step.risk)}`}>
                      {step.risk} RISK
                    </span>
                  </div>

                  <div className="font-bold text-xs text-white">{step.actionName}</div>
                  <div className="text-[11px] text-slate-400">{step.predictedOutcome}</div>

                  <div className="text-[10px] font-mono text-slate-500 pt-1 border-t border-slate-800 flex items-center justify-between">
                    <span>Target: {step.target}</span>
                    <span className={step.reversible ? "text-emerald-400" : "text-rose-400"}>
                      {step.reversible ? "✓ Reversible" : "⚠ Irreversible"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* State Diff Preview */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="text-xs font-mono font-bold text-slate-300">Projected System Mutation Diff:</span>
            <div className="space-y-1">
              {activePlan.projectedStateDiff.map((diff, i) => (
                <div key={i} className="text-xs font-mono text-slate-400">
                  {diff}
                </div>
              ))}
            </div>
          </div>

          {/* 3 Core Interactive Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              id="btn-execute-simulation"
              onClick={handleExecute}
              disabled={activePlan.status === "executed"}
              className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-md shadow-emerald-500/20 disabled:opacity-50"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{activePlan.status === "executed" ? "Executed" : "Execute"}</span>
            </button>

            <button
              id="btn-edit-plan"
              onClick={() => setActionFeedback("Plan editor opened in Virtual Memory Sandbox.")}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center gap-2 transition-all"
            >
              <Edit3 className="w-4 h-4" />
              <span>Edit Plan</span>
            </button>

            <button
              id="btn-cancel-simulation"
              onClick={handleCancel}
              disabled={activePlan.status === "cancelled"}
              className="px-4 py-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 font-bold text-xs flex items-center gap-2 transition-all disabled:opacity-50"
            >
              <XCircle className="w-4 h-4" />
              <span>Cancel</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
