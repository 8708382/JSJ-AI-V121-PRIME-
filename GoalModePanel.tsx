import React, { useState, useEffect } from "react";
import { 
  Target, Sparkles, Plus, Play, CheckCircle2, Clock, 
  ArrowRight, RefreshCw, Cpu, Layers, Award, BarChart3
} from "lucide-react";
import { Goal, GoalMilestone } from "../../shared/types/jsj";
import { goalService } from "../../services/v110_2_Service";

interface GoalModePanelProps {
  theme: "light" | "dark";
}

export default function GoalModePanel({ theme }: GoalModePanelProps) {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(false);
  const [newGoalObjective, setNewGoalObjective] = useState("");
  const [newGoalCategory, setNewGoalCategory] = useState<Goal["category"]>("product");
  const [isExecuting, setIsExecuting] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const fetchGoals = async () => {
    setLoading(true);
    try {
      const res = await goalService.getGoals();
      if (res.success) {
        setGoals(res.goals || []);
      }
    } catch (err: any) {
      console.error("Fetch goals failed:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
    const interval = setInterval(fetchGoals, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleCreateGoal = async () => {
    if (!newGoalObjective.trim()) return;
    setLoading(true);
    try {
      const res = await goalService.createGoal(newGoalObjective.trim(), newGoalCategory);
      if (res.success) {
        setStatusMsg(`🎯 Goal "${res.goal.title}" initialized with ${res.goal.milestones.length} structured milestones! Milestone 1 started.`);
        setNewGoalObjective("");
        fetchGoals();
        setTimeout(() => setStatusMsg(null), 5000);
      }
    } catch (err: any) {
      setStatusMsg(`Goal creation failed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleExecuteMilestone = async (goalId: string) => {
    setIsExecuting(true);
    try {
      const res = await goalService.executeNextMilestone(goalId);
      if (res.success) {
        setStatusMsg(`Milestone executed successfully! Goal progress updated to ${res.goal?.overallProgress}%.`);
        fetchGoals();
        setTimeout(() => setStatusMsg(null), 4000);
      }
    } catch (err: any) {
      setStatusMsg(`Milestone execution error: ${err.message}`);
    } finally {
      setIsExecuting(false);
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
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-black tracking-tight">Goal Mode — Autonomous Milestones</h2>
                <span className="px-2 py-0.5 text-[10px] font-black uppercase rounded bg-amber-400/20 text-amber-400 border border-amber-400/30">
                  V110.2 Milestone DAG
                </span>
              </div>
              <p className="text-xs text-slate-400">
                High-level objectives automatically decomposed into structured milestones, sequenced across specialist agents with continuous autonomous tracking.
              </p>
            </div>
          </div>

          <button
            onClick={fetchGoals}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
              isDark ? "bg-slate-800 hover:bg-slate-700 text-slate-300" : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700"
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
        </div>

        {statusMsg && (
          <div className="mt-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-medium flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>{statusMsg}</span>
          </div>
        )}
      </div>

      {/* Goal Creator */}
      <div className={`p-5 rounded-2xl border space-y-4 ${
        isDark ? "bg-slate-900/80 border-slate-800" : "bg-white border-zinc-200"
      }`}>
        <div className="flex items-center gap-2 text-sm font-black text-amber-400">
          <Plus className="w-4 h-4" />
          <span>Launch New Autonomous Goal</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={newGoalObjective}
            onChange={(e) => setNewGoalObjective(e.target.value)}
            placeholder="e.g. JSJ AI ko Android ka best personal AI assistant banana hai..."
            className={`flex-1 p-3 rounded-xl border text-xs font-medium ${
              isDark ? "bg-slate-950 border-slate-800 text-slate-200 placeholder-slate-500" : "bg-zinc-50 border-zinc-200 text-zinc-800"
            }`}
            onKeyDown={(e) => e.key === "Enter" && handleCreateGoal()}
          />

          <select
            value={newGoalCategory}
            onChange={(e) => setNewGoalCategory(e.target.value as any)}
            className={`p-3 rounded-xl border text-xs font-bold ${
              isDark ? "bg-slate-950 border-slate-800 text-slate-200" : "bg-zinc-50 border-zinc-200 text-zinc-800"
            }`}
          >
            <option value="product">Product Architecture</option>
            <option value="infrastructure">Infrastructure & Bridge</option>
            <option value="learning">Learning & Memory</option>
            <option value="personal">Personal Productivity</option>
          </select>

          <button
            onClick={handleCreateGoal}
            disabled={!newGoalObjective.trim() || loading}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs shadow-lg shadow-amber-500/20 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Deconstruct & Launch</span>
          </button>
        </div>
      </div>

      {/* Goals Display */}
      <div className="space-y-6">
        {goals.map((goal) => (
          <div
            key={goal.id}
            className={`p-6 rounded-2xl border space-y-5 ${
              isDark ? "bg-slate-900/80 border-slate-800" : "bg-white border-zinc-200"
            }`}
          >
            {/* Goal Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2.5 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {goal.category}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                    goal.status === "completed" ? "bg-emerald-500/20 text-emerald-300" : "bg-cyan-500/20 text-cyan-300"
                  }`}>
                    {goal.status.toUpperCase()}
                  </span>
                </div>
                <h3 className="text-base font-black text-slate-100">{goal.title}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{goal.objective}</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-xs text-slate-400 font-bold">Goal Progress</div>
                  <div className="text-xl font-black font-mono text-amber-400">{goal.overallProgress}%</div>
                </div>

                {goal.status !== "completed" && (
                  <button
                    onClick={() => handleExecuteMilestone(goal.id)}
                    disabled={isExecuting}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs shadow-lg shadow-emerald-500/20 flex items-center gap-1.5 disabled:opacity-50"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Next Milestone</span>
                  </button>
                )}
              </div>
            </div>

            {/* Overall Progress Bar */}
            <div className="w-full h-2 rounded-full bg-slate-950 border border-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-500 via-yellow-400 to-emerald-400 transition-all duration-500"
                style={{ width: `${goal.overallProgress}%` }}
              />
            </div>

            {/* Milestones Timeline */}
            <div className="space-y-3">
              <div className="text-xs font-black text-slate-400 uppercase tracking-wider">
                Milestone Graph ({goal.milestones.length} Stages)
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {goal.milestones.map((ms) => {
                  const isDone = ms.status === "completed";
                  const isInProgress = ms.status === "in_progress";

                  return (
                    <div
                      key={ms.id}
                      className={`p-4 rounded-xl border transition ${
                        isDone
                          ? isDark ? "bg-slate-950/60 border-emerald-500/30" : "bg-emerald-50/50 border-emerald-200"
                          : isInProgress
                          ? isDark ? "bg-slate-950/90 border-amber-500/50 shadow-lg shadow-amber-500/5" : "bg-amber-50/50 border-amber-300"
                          : isDark ? "bg-slate-950/30 border-slate-800/80 text-slate-500" : "bg-zinc-50 border-zinc-200 text-zinc-500"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[11px] font-mono font-bold text-slate-400">Step {ms.order}</span>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-black ${
                          isDone 
                            ? "bg-emerald-500/20 text-emerald-300" 
                            : isInProgress 
                            ? "bg-amber-500/20 text-amber-300 animate-pulse" 
                            : "bg-slate-800 text-slate-400"
                        }`}>
                          {ms.status.toUpperCase()}
                        </span>
                      </div>

                      <div className="text-xs font-bold text-slate-200 mb-1">{ms.title}</div>
                      <p className="text-[11px] text-slate-400 line-clamp-2 mb-2">{ms.description}</p>

                      <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-2 border-t border-slate-800/60">
                        <span>Agent: <strong className="text-purple-300 font-bold">{ms.targetAgent}</strong></span>
                        <span>{ms.progress}% Done</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
