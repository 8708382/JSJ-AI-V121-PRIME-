import React, { useState, useEffect } from "react";
import { 
  Zap, CheckCircle2, Clock, AlertTriangle, Play, Pause, 
  RotateCcw, ShieldCheck, Terminal, Layers, ArrowRight, 
  Sparkles, Check, Download, FileText, Send, ChevronRight, Plus, Trash2, RefreshCw
} from "lucide-react";
import { PersistentTask, TaskCheckpoint, TaskStatus } from "../../types/v110";
import { TaskPersistenceService } from "../../services/TaskPersistenceService";

interface TaskModePanelProps {
  theme: "light" | "dark";
  onShowToast: (msg: string) => void;
}

export default function TaskModePanel({ theme, onShowToast }: TaskModePanelProps) {
  const [tasks, setTasks] = useState<PersistentTask[]>([]);
  const [selectedTask, setSelectedTask] = useState<PersistentTask | null>(null);
  const [newTaskPrompt, setNewTaskPrompt] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    const loaded = TaskPersistenceService.loadTasks();
    setTasks(loaded);
    if (loaded.length > 0) {
      setSelectedTask(loaded[0]);
    }
  }, []);

  const handleCreateTask = () => {
    if (!newTaskPrompt.trim()) return;
    const task = TaskPersistenceService.createTask(
      newTaskPrompt.slice(0, 45),
      newTaskPrompt,
      newTaskPrompt,
      ["coding", "research"]
    );
    const updated = TaskPersistenceService.loadTasks();
    setTasks(updated);
    setSelectedTask(task);
    setNewTaskPrompt("");
    setIsCreating(false);
    onShowToast(`Created persistent task: ${task.id}`);
  };

  const handleAdvanceStep = () => {
    if (!selectedTask) return;
    const updated = TaskPersistenceService.advanceCheckpoint(selectedTask.id);
    if (updated) {
      setTasks([...TaskPersistenceService.loadTasks()]);
      setSelectedTask({ ...updated });
      onShowToast(`Advanced ${selectedTask.id} to next checkpoint!`);
    }
  };

  const handleTogglePause = () => {
    if (!selectedTask) return;
    if (selectedTask.status === "RUNNING") {
      const updated = TaskPersistenceService.pauseTask(selectedTask.id);
      if (updated) {
        setTasks([...TaskPersistenceService.loadTasks()]);
        setSelectedTask({ ...updated });
        onShowToast(`Paused task ${selectedTask.id}`);
      }
    } else {
      const updated = TaskPersistenceService.resumeTask(selectedTask.id);
      if (updated) {
        setTasks([...TaskPersistenceService.loadTasks()]);
        setSelectedTask({ ...updated });
        onShowToast(`Resumed task ${selectedTask.id}`);
      }
    }
  };

  const handleRetry = (cpId: string) => {
    if (!selectedTask) return;
    const updated = TaskPersistenceService.retryCheckpoint(selectedTask.id, cpId);
    if (updated) {
      setTasks([...TaskPersistenceService.loadTasks()]);
      setSelectedTask({ ...updated });
      onShowToast(`Retrying checkpoint in ${selectedTask.id}`);
    }
  };

  const handleDeleteTask = (id: string) => {
    TaskPersistenceService.deleteTask(id);
    const updated = TaskPersistenceService.loadTasks();
    setTasks(updated);
    setSelectedTask(updated[0] || null);
    onShowToast("Task removed from persistence store.");
  };

  const handleDownloadReport = () => {
    if (!selectedTask) return;
    const blob = new Blob([JSON.stringify(selectedTask, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${selectedTask.id}_Audit_Report.json`;
    a.click();
    onShowToast("Audit report downloaded.");
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className={`p-6 rounded-2xl border ${
        theme === "dark" 
          ? "bg-gradient-to-r from-slate-900 via-slate-900 to-amber-950/30 border-slate-800" 
          : "bg-white border-zinc-200 shadow-sm"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center text-slate-950 shadow-lg shadow-amber-500/20">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black tracking-tight">Autonomous Task Engine & Persistence</h2>
                <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-amber-400 text-slate-950">
                  V110.1 PERSISTENT
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Tasks survive browser refresh & app closure. Auto-checkpoints, error recovery, and resumption.
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsCreating(true)}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-bold text-xs shadow flex items-center gap-1.5 hover:opacity-90 transition-all self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>New Persistent Task</span>
          </button>
        </div>
      </div>

      {/* New Task Creation Modal / Bar */}
      {isCreating && (
        <div className={`p-5 rounded-2xl border ${
          theme === "dark" ? "bg-slate-900 border-amber-400/50" : "bg-white border-amber-400 shadow-md"
        }`}>
          <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
            Create New Autonomous Task
          </h3>
          <div className="flex gap-2">
            <input
              type="text"
              value={newTaskPrompt}
              onChange={(e) => setNewTaskPrompt(e.target.value)}
              placeholder="E.g. Refactor Android memory leaks and build automated Kotlin test suite"
              className="flex-grow px-4 py-2.5 rounded-xl text-xs bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-400"
            />
            <button
              onClick={handleCreateTask}
              className="px-5 py-2.5 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs hover:bg-amber-300 transition-all flex items-center gap-1.5"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Launch</span>
            </button>
            <button
              onClick={() => setIsCreating(false)}
              className="px-3 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-bold text-xs hover:bg-slate-700"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Persistent Task Selector */}
        <div className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block px-1">
            Active Tasks ({tasks.length})
          </span>

          <div className="space-y-2">
            {tasks.map((t) => {
              const isSelected = selectedTask?.id === t.id;
              const isRunning = t.status === "RUNNING";
              const isCompleted = t.status === "COMPLETED";

              return (
                <div
                  key={t.id}
                  onClick={() => setSelectedTask(t)}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                    isSelected
                      ? "bg-amber-500/10 border-amber-400 shadow-lg shadow-amber-500/10"
                      : "bg-slate-900/60 hover:bg-slate-900 border-slate-800"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono font-black text-xs text-amber-400">{t.id}</span>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase ${
                      isCompleted
                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                        : isRunning
                          ? "bg-amber-400 text-slate-950 animate-pulse"
                          : "bg-slate-800 text-slate-400"
                    }`}>
                      {t.status}
                    </span>
                  </div>

                  <h4 className="font-bold text-xs text-white line-clamp-1 mb-2">{t.title}</h4>

                  {/* Mini Progress Bar */}
                  <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden mb-2">
                    <div
                      className={`h-full transition-all duration-500 ${isCompleted ? "bg-emerald-400" : "bg-gradient-to-r from-amber-400 to-yellow-500"}`}
                      style={{ width: `${t.progress}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                    <span>Progress: {t.progress}%</span>
                    <span>{t.checkpoints.filter(c => c.status === "completed").length}/{t.checkpoints.length} steps</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 2 Columns: Active Task Inspector & Checkpoints */}
        <div className="lg:col-span-2 space-y-4">
          {selectedTask ? (
            <div className={`p-6 rounded-2xl border space-y-5 ${
              theme === "dark" ? "bg-slate-900/70 border-slate-800" : "bg-white border-zinc-200"
            }`}>
              {/* Task Header & Controls */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono font-black text-sm text-amber-400">{selectedTask.id}</span>
                    <span className="text-xs text-slate-400">• Created: {selectedTask.createdAt}</span>
                  </div>
                  <h3 className="text-base font-bold text-white">{selectedTask.title}</h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleTogglePause}
                    className="px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-800 text-slate-300 hover:text-white text-xs font-bold flex items-center gap-1.5"
                  >
                    {selectedTask.status === "RUNNING" ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{selectedTask.status === "RUNNING" ? "Pause" : "Resume"}</span>
                  </button>

                  <button
                    onClick={handleAdvanceStep}
                    disabled={selectedTask.status === "COMPLETED"}
                    className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-bold text-xs shadow flex items-center gap-1.5 hover:opacity-90 disabled:opacity-40"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Advance Next Step</span>
                  </button>

                  <button
                    onClick={handleDownloadReport}
                    className="p-1.5 rounded-lg border border-slate-700 bg-slate-800 text-slate-400 hover:text-amber-400"
                    title="Export JSON Report"
                  >
                    <Download className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleDeleteTask(selectedTask.id)}
                    className="p-1.5 rounded-lg border border-slate-700 bg-slate-800 text-slate-400 hover:text-rose-400"
                    title="Delete Task"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Checkpoints Timeline (Analyze -> Plan -> Coding -> Validation -> Report) */}
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                  Checkpoints Timeline ({selectedTask.progress}% Completed)
                </span>

                <div className="space-y-2.5">
                  {selectedTask.checkpoints.map((cp, idx) => {
                    const isCompleted = cp.status === "completed";
                    const isRunning = cp.status === "running";
                    const isFailed = cp.status === "failed";

                    return (
                      <div
                        key={cp.id}
                        className={`p-4 rounded-xl border transition-all ${
                          isRunning
                            ? "bg-amber-500/10 border-amber-400 text-white"
                            : isCompleted
                              ? "bg-slate-950 border-slate-800 text-slate-300"
                              : isFailed
                                ? "bg-rose-950/20 border-rose-800 text-rose-200"
                                : "bg-slate-950/50 border-slate-800/60 text-slate-500"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-2">
                            {isCompleted ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            ) : isRunning ? (
                              <RefreshCw className="w-4 h-4 text-amber-400 animate-spin shrink-0" />
                            ) : isFailed ? (
                              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                            ) : (
                              <Clock className="w-4 h-4 text-slate-600 shrink-0" />
                            )}
                            <span className="font-bold text-xs">{idx + 1}. {cp.title}</span>
                          </div>

                          <div className="flex items-center gap-2 font-mono text-[10px]">
                            <span className="text-slate-400">[{cp.agent.toUpperCase()}]</span>
                            {isFailed && (
                              <button
                                onClick={() => handleRetry(cp.id)}
                                className="px-2 py-0.5 rounded bg-rose-500 text-white font-bold hover:bg-rose-400 flex items-center gap-1"
                              >
                                <RotateCcw className="w-3 h-3" />
                                <span>Retry</span>
                              </button>
                            )}
                            {cp.timestamp && <span className="text-slate-500">{cp.timestamp}</span>}
                          </div>
                        </div>

                        {/* Checkpoint Details */}
                        {cp.details && cp.details.length > 0 && (
                          <div className="pl-6 pt-1 space-y-0.5 text-[11px] text-slate-400 font-mono">
                            {cp.details.map((d, di) => (
                              <div key={di} className="flex items-center gap-1.5">
                                <span className="text-slate-600">↳</span>
                                <span>{d}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        {cp.outputSummary && (
                          <div className="pl-6 pt-1 text-[11px] text-emerald-400 font-mono">
                            ✓ {cp.outputSummary}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Task Result Report (if finished) */}
              {selectedTask.resultReport && (
                <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/40 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Autonomous Deliverable Ready</span>
                  </div>
                  <p className="text-xs text-slate-300">{selectedTask.resultReport.summary}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {selectedTask.resultReport.artifacts.map((art, ai) => (
                      <span key={ai} className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[10px] font-mono text-cyan-300">
                        📦 {art}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="p-12 rounded-2xl border border-dashed border-slate-800 text-center text-slate-500 text-xs">
              No task selected. Select a task or launch a new one.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
