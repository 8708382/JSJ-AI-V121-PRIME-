import React, { useState, useEffect } from "react";
import { 
  Play, 
  Pause, 
  RotateCcw, 
  XCircle, 
  CheckCircle2, 
  Clock, 
  GitCommit, 
  Plus, 
  Activity, 
  AlertCircle, 
  ChevronRight, 
  Layers 
} from "lucide-react";
import { taskGraphEngine } from "../../v112/TaskGraphEngine";
import { TaskGraph } from "../../v112/types";

export const V112TaskGraphPanel: React.FC = () => {
  const [tasks, setTasks] = useState<TaskGraph[]>([]);
  const [selectedTask, setSelectedTask] = useState<TaskGraph | null>(null);
  const [newGoalInput, setNewGoalInput] = useState("");
  const [isExecuting, setIsExecuting] = useState(false);

  const refresh = () => {
    const list = taskGraphEngine.getAllTasks();
    setTasks(list);
    if (list.length > 0 && !selectedTask) {
      setSelectedTask(list[0]);
    } else if (selectedTask) {
      const updated = taskGraphEngine.getTask(selectedTask.taskId);
      if (updated) setSelectedTask(updated);
    }
  };

  useEffect(() => {
    refresh();
    const interval = setInterval(refresh, 2000);
    return () => clearInterval(interval);
  }, [selectedTask?.taskId]);

  const handleCreateTask = () => {
    if (!newGoalInput.trim()) return;
    const task = taskGraphEngine.planTask(newGoalInput.trim());
    setNewGoalInput("");
    refresh();
    setSelectedTask(task);
  };

  const handleRun = async (taskId: string) => {
    setIsExecuting(true);
    try {
      await taskGraphEngine.runTask(taskId, (updated) => {
        setSelectedTask({ ...updated });
      });
    } finally {
      setIsExecuting(false);
      refresh();
    }
  };

  const handlePause = (taskId: string) => {
    taskGraphEngine.pauseTask(taskId);
    refresh();
  };

  const handleCancel = (taskId: string) => {
    taskGraphEngine.cancelTask(taskId);
    refresh();
  };

  const handleRetry = async (taskId: string) => {
    setIsExecuting(true);
    try {
      await taskGraphEngine.retryTask(taskId, (updated) => {
        setSelectedTask({ ...updated });
      });
    } finally {
      setIsExecuting(false);
      refresh();
    }
  };

  return (
    <div className="space-y-4">
      {/* Header & Goal Creator */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-indigo-400" />
              Autonomous TaskGraph Engine (DAG)
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Multi-step dependency orchestration with checkpoints, error retries, and pause/resume controls.
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800/60 text-xs font-semibold self-start sm:self-auto">
            {tasks.length} Total Task Graphs
          </span>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={newGoalInput}
            onChange={(e) => setNewGoalInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleCreateTask()}
            placeholder="Enter complex autonomous goal (e.g., 'Compare top AI reasoning models in structured table')..."
            className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
          <button
            type="button"
            onClick={handleCreateTask}
            disabled={!newGoalInput.trim()}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-lg font-semibold text-xs flex items-center gap-1.5 transition-colors shrink-0"
          >
            <Plus className="w-4 h-4" /> Plan Task
          </button>
        </div>
      </div>

      {/* Main Split: Task List & Detail Graph */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Task List */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 space-y-2 lg:col-span-1 max-h-[600px] overflow-y-auto">
          <span className="text-xs font-semibold text-slate-400 block px-1 mb-2">SAVED TASK GRAPHS</span>
          {tasks.length === 0 ? (
            <div className="text-center py-8 text-slate-500 text-xs">No task graphs yet. Plan one above.</div>
          ) : (
            tasks.map((t) => {
              const isSelected = selectedTask?.taskId === t.taskId;
              return (
                <div
                  key={t.taskId}
                  onClick={() => setSelectedTask(t)}
                  className={`p-3 rounded-lg border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-slate-800/90 border-indigo-500/60 shadow-md"
                      : "bg-slate-950/60 border-slate-800/70 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                      t.state === "COMPLETED" ? "bg-emerald-950 text-emerald-400 border border-emerald-800/60" :
                      t.state === "RUNNING" ? "bg-blue-950 text-blue-400 border border-blue-800/60 animate-pulse" :
                      t.state === "PAUSED" ? "bg-amber-950 text-amber-400 border border-amber-800/60" :
                      t.state === "FAILED" ? "bg-rose-950 text-rose-400 border border-rose-800/60" :
                      "bg-slate-800 text-slate-300"
                    }`}>
                      {t.state}
                    </span>
                    <span className="text-[10px] text-slate-400">{t.progressPercent}%</span>
                  </div>
                  <h4 className="text-xs font-semibold text-slate-200 line-clamp-2">{t.goal}</h4>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 mt-2">
                    <span>{t.steps.length} Steps</span>
                    <span>{new Date(t.createdAt).toLocaleTimeString()}</span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Selected Task Details & DAG Visualizer */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 lg:col-span-2">
          {selectedTask ? (
            <div className="space-y-4">
              {/* Top Banner */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
                <div>
                  <h3 className="text-base font-bold text-white">{selectedTask.goal}</h3>
                  <span className="text-xs text-slate-400">ID: {selectedTask.taskId} • Created: {new Date(selectedTask.createdAt).toLocaleString()}</span>
                </div>
                {/* Control Actions */}
                <div className="flex items-center gap-1.5 self-start sm:self-auto">
                  {selectedTask.state !== "RUNNING" && selectedTask.state !== "COMPLETED" && (
                    <button
                      type="button"
                      onClick={() => handleRun(selectedTask.taskId)}
                      disabled={isExecuting}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
                    >
                      <Play className="w-3.5 h-3.5" /> Execute
                    </button>
                  )}
                  {selectedTask.state === "RUNNING" && (
                    <button
                      type="button"
                      onClick={() => handlePause(selectedTask.taskId)}
                      className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
                    >
                      <Pause className="w-3.5 h-3.5" /> Pause
                    </button>
                  )}
                  {selectedTask.state === "FAILED" && (
                    <button
                      type="button"
                      onClick={() => handleRetry(selectedTask.taskId)}
                      disabled={isExecuting}
                      className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Retry
                    </button>
                  )}
                  {selectedTask.state !== "COMPLETED" && selectedTask.state !== "CANCELLED" && (
                    <button
                      type="button"
                      onClick={() => handleCancel(selectedTask.taskId)}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
                    >
                      <XCircle className="w-3.5 h-3.5 text-rose-400" /> Cancel
                    </button>
                  )}
                </div>
              </div>

              {/* Progress Bar */}
              <div>
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Overall Workflow Progress</span>
                  <span className="font-semibold text-slate-200">{selectedTask.progressPercent}%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-300"
                    style={{ width: `${selectedTask.progressPercent}%` }}
                  />
                </div>
              </div>

              {/* DAG Steps Flow */}
              <div className="space-y-2.5 pt-2">
                <span className="text-xs font-semibold text-slate-400 block">DAG DEPENDENCY NODES</span>
                {selectedTask.steps.map((step, idx) => (
                  <div
                    key={step.id}
                    className={`p-3 rounded-lg border transition-all ${
                      step.status === "completed"
                        ? "bg-slate-950/70 border-emerald-800/40"
                        : step.status === "running"
                        ? "bg-slate-950/90 border-blue-500/70 shadow-lg"
                        : step.status === "failed"
                        ? "bg-slate-950/80 border-rose-800/60"
                        : "bg-slate-950/40 border-slate-800/60"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5">
                        <div className="mt-0.5">
                          {step.status === "completed" ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          ) : step.status === "running" ? (
                            <Activity className="w-4 h-4 text-blue-400 animate-spin" />
                          ) : step.status === "failed" ? (
                            <AlertCircle className="w-4 h-4 text-rose-400" />
                          ) : (
                            <Clock className="w-4 h-4 text-slate-500" />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-white">
                              Step {idx + 1}: {step.title}
                            </span>
                            {step.toolGroup && (
                              <span className="px-1.5 py-0.2 bg-blue-950 text-blue-300 border border-blue-800/60 rounded text-[9px] font-mono">
                                ⚙️ {step.toolGroup}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-400 mt-0.5">{step.description}</p>
                          {step.output && (
                            <div className="mt-2 p-2 bg-slate-900 rounded border border-slate-800 text-xs font-mono text-emerald-300">
                              {step.output}
                            </div>
                          )}
                          {step.error && (
                            <div className="mt-2 p-2 bg-rose-950/50 rounded border border-rose-800/50 text-xs text-rose-300">
                              ⚠️ {step.error}
                            </div>
                          )}
                        </div>
                      </div>
                      {step.latencyMs !== undefined && (
                        <span className="text-[10px] font-mono text-slate-500 shrink-0">{step.latencyMs}ms</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Final Result Container */}
              {selectedTask.result && (
                <div className="p-3 bg-indigo-950/30 border border-indigo-800/50 rounded-lg mt-3">
                  <span className="text-xs font-semibold text-indigo-300 block mb-1">FINAL DELIVERABLE</span>
                  <p className="text-xs text-slate-200">{selectedTask.result}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-16 text-slate-500 text-sm">
              Select or create a task graph to inspect its DAG flow.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
