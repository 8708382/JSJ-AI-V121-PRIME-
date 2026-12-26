import React, { useState } from "react";
import { 
  Sparkles, CheckCircle2, Play, RotateCcw, AlertTriangle, 
  ArrowRight, ShieldCheck, Layers, FileCode, Check 
} from "lucide-react";
import { V110_5_Service } from "../../services/v110_5_Service";

interface PlanItem {
  id: string;
  title: string;
  category: string;
  expectedImpact: string;
  complexity: string;
  risk: string;
  diffSummary: string;
}

interface CopilotPlanData {
  goal: string;
  contextUnderstood: string;
  detectedBottlenecks?: string[];
  plans: PlanItem[];
  selectedPlanId?: string;
  activeDiff?: string;
  stage?: string;
}

interface Props {
  plan: CopilotPlanData;
  theme?: "dark" | "light";
}

export default function CopilotPlanView({ plan, theme = "dark" }: Props) {
  const [currentPlan, setCurrentPlan] = useState<CopilotPlanData>(plan);
  const [selectedPlanId, setSelectedPlanId] = useState<string>(
    plan.selectedPlanId || (plan.plans?.[0]?.id ?? "")
  );
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionResult, setExecutionResult] = useState<string | null>(null);

  const isDark = theme === "dark";

  const handleSelect = async (planId: string) => {
    setSelectedPlanId(planId);
    try {
      const updated = await V110_5_Service.selectCopilotPlan(planId);
      if (updated) {
        setCurrentPlan(prev => ({
          ...prev,
          selectedPlanId: planId,
          activeDiff: updated.activeDiff,
          stage: updated.stage
        }));
      }
    } catch (err) {
      console.error("Failed to select plan on server:", err);
    }
  };

  const handleExecute = async () => {
    setIsExecuting(true);
    try {
      const updated = await V110_5_Service.executeCopilotPlan();
      setExecutionResult("Plan executed successfully via Digital Twin Sandbox & Autonomous Testing Lab.");
      if (updated) {
        setCurrentPlan(prev => ({ ...prev, stage: "completed" }));
      }
    } catch (err: any) {
      setExecutionResult(`Execution error: ${err.message || "Failed"}`);
    } finally {
      setIsExecuting(false);
    }
  };

  const handleRollback = async () => {
    setIsExecuting(true);
    try {
      await V110_5_Service.rollbackCopilot();
      setExecutionResult("Rollback successful. System restored to prior safe checkpoint.");
      setCurrentPlan(prev => ({ ...prev, stage: "rolled_back" }));
    } catch (err: any) {
      setExecutionResult(`Rollback error: ${err.message || "Failed"}`);
    } finally {
      setIsExecuting(false);
    }
  };

  const activePlanObj = currentPlan.plans?.find(p => p.id === selectedPlanId) || currentPlan.plans?.[0];

  return (
    <div className={`mt-4 rounded-xl border p-4 text-xs space-y-3 transition-all ${
      isDark 
        ? "bg-[#0c111d] border-cyan-500/30 text-slate-200" 
        : "bg-cyan-50/50 border-cyan-300 text-slate-800"
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between pb-2 border-b border-cyan-500/20">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <div>
            <span className="font-extrabold text-cyan-400 tracking-wide uppercase text-[11px]">
              Sovereign Copilot Strategy
            </span>
            <p className="text-[10px] text-slate-400">
              Goal: <span className="font-semibold text-slate-300">{currentPlan.goal}</span>
            </p>
          </div>
        </div>

        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 uppercase">
          {currentPlan.stage || "Proposal Ready"}
        </span>
      </div>

      {/* Context & Bottlenecks */}
      {currentPlan.detectedBottlenecks && currentPlan.detectedBottlenecks.length > 0 && (
        <div className="space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Detected Optimization Points:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {currentPlan.detectedBottlenecks.map((b, idx) => (
              <span 
                key={idx} 
                className="px-2 py-0.5 rounded bg-slate-800/80 border border-slate-700 text-amber-300 text-[10px]"
              >
                ⚠ {b}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Strategy Selector */}
      <div className="space-y-1.5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Generated Action Plans ({currentPlan.plans?.length || 0}):
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {currentPlan.plans?.map((p) => {
            const isSelected = p.id === selectedPlanId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelect(p.id)}
                className={`p-2.5 rounded-lg border text-left transition-all relative ${
                  isSelected
                    ? "bg-cyan-500/15 border-cyan-400 text-white shadow-sm shadow-cyan-500/20"
                    : isDark
                      ? "bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-300"
                      : "bg-white border-slate-200 hover:border-slate-300 text-slate-700"
                }`}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2 text-cyan-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                )}
                <div className="font-bold text-[11px] text-cyan-300 pr-5">{p.title}</div>
                <div className="text-[10px] text-slate-400 mt-1 line-clamp-2">{p.diffSummary}</div>
                <div className="flex items-center gap-2 mt-2 pt-1 border-t border-slate-800/50 text-[9px]">
                  <span className="text-emerald-400 font-semibold">{p.expectedImpact}</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-amber-400">{p.risk}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Plan Details & Diff Summary */}
      {activePlanObj && (
        <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-bold text-slate-300 flex items-center gap-1.5">
              <FileCode className="w-3.5 h-3.5 text-cyan-400" />
              Proposed Changes Summary
            </span>
            <span className="text-[10px] text-slate-400 font-mono">
              Complexity: {activePlanObj.complexity}
            </span>
          </div>
          <pre className="p-2 rounded bg-black/50 border border-slate-800 text-[10px] text-cyan-300 font-mono overflow-x-auto whitespace-pre-wrap">
            {currentPlan.activeDiff || activePlanObj.diffSummary}
          </pre>
        </div>
      )}

      {/* Execution Feedback */}
      {executionResult && (
        <div className="p-2 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[10px] flex items-center gap-2">
          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>{executionResult}</span>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-2 pt-1">
        <button
          type="button"
          onClick={handleRollback}
          disabled={isExecuting}
          className="px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] flex items-center gap-1 transition-colors disabled:opacity-50"
        >
          <RotateCcw className="w-3 h-3 text-slate-400" />
          Rollback
        </button>

        <button
          type="button"
          onClick={handleExecute}
          disabled={isExecuting}
          className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-[11px] shadow-sm flex items-center gap-1.5 transition-all disabled:opacity-50"
        >
          <Play className="w-3 h-3 fill-current" />
          {isExecuting ? "Executing..." : "Approve & Apply Plan"}
        </button>
      </div>
    </div>
  );
}
