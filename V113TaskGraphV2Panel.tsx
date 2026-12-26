/**
 * JSJ AI V113 — V113TaskGraphV2Panel
 * Interactive Directed Acyclic Graph (DAG) workflow manager with 11 lifecycle states, checkpoints, and real-time execution.
 */

import React, { useState, useEffect } from "react";
import {
  Network,
  Play,
  Pause,
  XCircle,
  PlusCircle,
  CheckCircle2,
  Clock,
  RotateCcw,
  Sparkles,
  Layers,
  ArrowRight,
  ShieldCheck
} from "lucide-react";
import { longRunningTaskEngine } from "../../v113/LongRunningTaskEngine";
import { TaskGraphV113, TaskGraphNodeV113 } from "../../v113/types";
import { v113EventBus } from "../../v113/V113EventBus";

export const V113TaskGraphV2Panel: React.FC = () => {
  const [tasks, setTasks] = useState<TaskGraphV113[]>([]);
  const [selectedTaskId, setSelectedTaskId] = useState<string>("");
  const [newGoal, setNewGoal] = useState("");
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const list = longRunningTaskEngine.getAll();
    setTasks(list);
    if (list.length > 0 && !selectedTaskId) {
      setSelectedTaskId(list[0].id);
    }

    const unsub = v113EventBus.on("TASK_UPDATED", (payload) => {
      setTasks(longRunningTaskEngine.getAll());
    });
    return unsub;
  }, []);

  const activeTask = tasks.find(t => t.id === selectedTaskId);

  const handleCreatePlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoal.trim()) return;

    const created = longRunningTaskEngine.createPlan(newGoal.trim());
    setTasks(longRunningTaskEngine.getAll());
    setSelectedTaskId(created.id);
    setNewGoal("");
  };

  const handleRunTask = async (taskId: string) => {
    setRunning(true);
    try {
      await longRunningTaskEngine.runTask(taskId, () => {
        setTasks(longRunningTaskEngine.getAll());
      });
    } catch (err) {
      console.error("Task run error:", err);
    } finally {
      setRunning(false);
      setTasks(longRunningTaskEngine.getAll());
    }
  };

  const handlePause = (taskId: string) => {
    longRunningTaskEngine.pauseTask(taskId);
    setTasks(longRunningTaskEngine.getAll());
  };

  const handleCancel = (taskId: string) => {
    longRunningTaskEngine.cancelTask(taskId);
    setTasks(longRunningTaskEngine.getAll());
  };

  const getStatusColor = (state: string) => {
    switch (state) {
      case "COMPLETED": return "bg-emerald-500/20 text-emerald-300 border-emerald-500/40";
      case "RUNNING": return "bg-indigo-500/20 text-indigo-300 border-indigo-500/40 animate-pulse";
      case "PAUSED": return "bg-amber-500/20 text-amber-300 border-amber-500/40";
      case "CANCELLED": return "bg-rose-500/20 text-rose-300 border-rose-500/40";
      default: return "bg-slate-800 text-slate-300 border-slate-700";
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-full bg-slate-950 text-slate-100 rounded-xl border border-slate-800/80 shadow-2xl overflow-hidden">
      {/* Left Sidebar: Task List & Plan Creator */}
      <div className="w-full md:w-80 bg-slate-900 border-r border-slate-800 flex flex-col">
        <div className="p-4 border-b border-slate-800">
          <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
            <Network className="w-4 h-4 text-indigo-400" />
            TaskGraph V2 DAG Engine
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">
            Autonomous multi-step dependency orchestration
          </p>

          {/* Create Plan Form */}
          <form onSubmit={handleCreatePlan} className="mt-3">
            <input
              type="text"
              value={newGoal}
              onChange={(e) => setNewGoal(e.target.value)}
              placeholder="E.g. Analyze repository & generate patch"
              className="w-full px-3 py-2 text-xs bg-slate-950 rounded-lg border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 mb-2"
            />
            <button
              type="submit"
              disabled={!newGoal.trim()}
              className="w-full py-1.5 px-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-1.5"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              Create Task Plan
            </button>
          </form>
        </div>

        {/* Task Items */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
          {tasks.map(task => (
            <button
              key={task.id}
              type="button"
              onClick={() => setSelectedTaskId(task.id)}
              className={`w-full text-left p-3 rounded-lg border transition-all ${
                selectedTaskId === task.id
                  ? "bg-slate-800/90 border-indigo-500/80 shadow-md"
                  : "bg-slate-950/60 border-slate-800/60 hover:bg-slate-800/40"
              }`}
            >
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono border ${getStatusColor(task.state)}`}>
                  {task.state}
                </span>
                <span className="text-[10px] text-slate-500 font-mono">
                  {task.nodes.length} Steps
                </span>
              </div>
              <p className="text-xs font-medium text-slate-200 line-clamp-2">{task.goal}</p>
              <div className="mt-2 w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-500 h-full transition-all duration-300"
                  style={{ width: `${task.progressPercent}%` }}
                />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area: Selected Task Details & DAG Execution */}
      <div className="flex-1 flex flex-col bg-slate-950 overflow-y-auto">
        {activeTask ? (
          <div className="p-6 space-y-6">
            {/* Header & Controls */}
            <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-800">
              <div className="max-w-xl">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-bold border ${getStatusColor(activeTask.state)}`}>
                    ● {activeTask.state}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    ID: {activeTask.id}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-slate-100">{activeTask.goal}</h2>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                {activeTask.state !== "COMPLETED" && activeTask.state !== "RUNNING" && (
                  <button
                    type="button"
                    onClick={() => handleRunTask(activeTask.id)}
                    disabled={running}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-lg shadow-emerald-950"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    {activeTask.state === "PAUSED" ? "Resume Task" : "Run DAG"}
                  </button>
                )}

                {activeTask.state === "RUNNING" && (
                  <button
                    type="button"
                    onClick={() => handlePause(activeTask.id)}
                    className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-lg shadow-amber-950"
                  >
                    <Pause className="w-3.5 h-3.5 fill-current" />
                    Pause
                  </button>
                )}

                {activeTask.state !== "CANCELLED" && activeTask.state !== "COMPLETED" && (
                  <button
                    type="button"
                    onClick={() => handleCancel(activeTask.id)}
                    className="px-3 py-2 bg-slate-800 hover:bg-rose-950 text-slate-300 hover:text-rose-400 border border-slate-700 rounded-lg text-xs font-semibold transition-colors"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>

            {/* Progress Bar Banner */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <div className="flex justify-between text-xs text-slate-300 mb-1.5 font-medium">
                <span>Execution Progress</span>
                <span className="font-mono text-indigo-400">{activeTask.progressPercent}%</span>
              </div>
              <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800">
                <div
                  className="bg-gradient-to-r from-indigo-500 to-cyan-400 h-full transition-all duration-300"
                  style={{ width: `${activeTask.progressPercent}%` }}
                />
              </div>
            </div>

            {/* DAG Nodes Visual Flow */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                Directed Dependency Steps ({activeTask.nodes.length})
              </h3>

              <div className="space-y-3">
                {activeTask.nodes.map((node, idx) => (
                  <div
                    key={node.id}
                    className={`p-4 rounded-xl border transition-all ${
                      node.status === "completed"
                        ? "bg-slate-900/90 border-emerald-500/40 shadow-sm"
                        : node.status === "running"
                        ? "bg-slate-900 border-indigo-500 shadow-lg shadow-indigo-950/50"
                        : "bg-slate-950 border-slate-800"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5">
                          {node.status === "completed" ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                          ) : node.status === "running" ? (
                            <Sparkles className="w-5 h-5 text-indigo-400 animate-spin" />
                          ) : (
                            <div className="w-5 h-5 rounded-full border border-slate-600 flex items-center justify-center text-[10px] text-slate-400">
                              {idx + 1}
                            </div>
                          )}
                        </div>

                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-semibold text-slate-100">{node.title}</h4>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                              {node.status.toUpperCase()}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 mt-1">{node.description}</p>
                        </div>
                      </div>

                      {node.latencyMs !== undefined && (
                        <span className="text-[11px] font-mono text-cyan-400 flex items-center gap-1 shrink-0">
                          <Clock className="w-3 h-3" />
                          {node.latencyMs}ms
                        </span>
                      )}
                    </div>

                    {/* Dependency Tag */}
                    {node.dependencies.length > 0 && (
                      <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center gap-2 text-[10px] text-slate-500">
                        <ArrowRight className="w-3 h-3 text-slate-600" />
                        <span>Depends on: {node.dependencies.join(", ")}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Checkpoints Snapshot Inspection */}
            {activeTask.checkpoints.length > 0 && (
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <h3 className="text-sm font-semibold text-slate-200 mb-3 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Checkpoint History & State Snapshots
                </h3>
                <div className="space-y-2">
                  {activeTask.checkpoints.map((cp, idx) => (
                    <div
                      key={idx}
                      className="text-xs p-2.5 rounded bg-slate-950 border border-slate-800 flex items-center justify-between text-slate-300"
                    >
                      <span className="font-mono text-indigo-300">{cp.note}</span>
                      <span className="text-slate-500 text-[10px] font-mono">
                        {new Date(cp.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-slate-500 text-sm">
            Select a task graph or create a new plan
          </div>
        )}
      </div>
    </div>
  );
};
