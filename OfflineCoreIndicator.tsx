import React, { useState, useEffect } from "react";
import { 
  Wifi, WifiOff, CloudUpload, RefreshCw, CheckCircle2, 
  Clock, AlertTriangle, ShieldCheck, Terminal, Send
} from "lucide-react";
import { OfflineTask, OfflineSyncSummary } from "../../shared/types/v110_6";

interface OfflineCoreIndicatorProps {
  theme: "light" | "dark";
}

export default function OfflineCoreIndicator({ theme }: OfflineCoreIndicatorProps) {
  const [isOnline, setIsOnline] = useState(true);
  const [queuedTasks, setQueuedTasks] = useState<OfflineTask[]>([]);
  const [loading, setLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [localCommand, setLocalCommand] = useState("");
  const [localResult, setLocalResult] = useState<string | null>(null);
  const [syncSummary, setSyncSummary] = useState<OfflineSyncSummary | null>(null);

  const fetchQueue = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/v110.6/offline/queue");
      const data = await res.json();
      if (data.success) {
        setIsOnline(data.isOnline);
        setQueuedTasks(data.tasks || []);
      }
    } catch (err) {
      console.error("Failed to fetch offline queue:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQueue();
  }, []);

  const handleToggleOnline = async () => {
    try {
      const res = await fetch("/api/v110.6/offline/toggle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isOnline: !isOnline }),
      });
      const data = await res.json();
      if (data.success) {
        setIsOnline(data.isOnline);
        fetchQueue();
      }
    } catch (err) {
      console.error("Failed to toggle online status:", err);
    }
  };

  const handleSync = async () => {
    setSyncing(true);
    setSyncSummary(null);
    try {
      const res = await fetch("/api/v110.6/offline/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ deviceId: "dev-android-pixel9" }),
      });
      const data = await res.json();
      if (data.success) {
        setSyncSummary(data.summary);
        setIsOnline(true);
        fetchQueue();
      }
    } catch (err: any) {
      alert(`Sync failed: ${err.message}`);
    } finally {
      setSyncing(false);
    }
  };

  const handleRunLocalCommand = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!localCommand.trim()) return;

    try {
      // If offline, enqueue or test local handler
      const res = await fetch("/api/v110.6/offline/enqueue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "user_intent",
          payload: { command: localCommand, timestamp: Date.now() },
          requiresCloud: !isOnline,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setLocalResult(
          isOnline
            ? `✓ Executed command online and logged to sovereign audit.`
            : `✓ Queued locally in sovereign offline store (${data.task.id}). Replays on reconnect.`
        );
        setLocalCommand("");
        fetchQueue();
      }
    } catch (err: any) {
      setLocalResult(`Error: ${err.message}`);
    }
  };

  return (
    <div className={`p-5 rounded-2xl border ${
      theme === "dark" ? "bg-slate-900/80 border-slate-800 text-slate-100" : "bg-white border-slate-200 text-slate-800"
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
            isOnline ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"
          }`}>
            {isOnline ? <Wifi className="w-4 h-4" /> : <WifiOff className="w-4 h-4" />}
          </div>
          <div>
            <h3 className="text-sm font-bold flex items-center gap-2">
              Offline Intelligence Core
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                isOnline
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                  : "bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse"
              }`}>
                {isOnline ? "Uplink Online" : "Disconnected Mode"}
              </span>
            </h3>
            <p className="text-xs text-slate-400">Zero data loss with local task queue and controlled reconnect replay</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleToggleOnline}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
              isOnline
                ? "border-amber-500/30 text-amber-400 hover:bg-amber-500/10"
                : "border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10"
            }`}
          >
            {isOnline ? "Simulate Offline" : "Restore Online"}
          </button>
          <button
            onClick={handleSync}
            disabled={syncing || queuedTasks.filter((t) => t.status === "queued").length === 0}
            className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1.5 transition"
          >
            <CloudUpload className={`w-3.5 h-3.5 ${syncing ? "animate-bounce" : ""}`} />
            Sync Queue
          </button>
        </div>
      </div>

      {/* Mode Details Banner */}
      {!isOnline && (
        <div className="mb-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <WifiOff className="w-4 h-4 text-amber-400" />
            <span>
              <strong>Offline Mode Active.</strong> Prompts & commands are cached in local sovereign memory and will synchronize automatically when connection is re-established.
            </span>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 font-bold">
            {queuedTasks.filter((t) => t.status === "queued").length} Queued
          </span>
        </div>
      )}

      {/* Quick Local Command Bar */}
      <form onSubmit={handleRunLocalCommand} className="mb-4">
        <div className="relative flex items-center">
          <input
            type="text"
            placeholder={isOnline ? "Send command (e.g., /save draft or query)..." : "Execute offline command or draft note..."}
            value={localCommand}
            onChange={(e) => setLocalCommand(e.target.value)}
            className="w-full pl-9 pr-20 py-2 rounded-xl text-xs bg-slate-950/80 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
          />
          <Terminal className="w-4 h-4 text-slate-400 absolute left-3" />
          <button
            type="submit"
            className="absolute right-1.5 px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium rounded-lg flex items-center gap-1 transition"
          >
            <Send className="w-3 h-3" />
            Execute
          </button>
        </div>
        {localResult && (
          <p className="mt-1.5 text-xs text-indigo-300 px-1">{localResult}</p>
        )}
      </form>

      {/* Sync Summary Result */}
      {syncSummary && (
        <div className="mb-3 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs">
          <h5 className="font-bold flex items-center gap-1.5 mb-1">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            Reconnect Resynchronization Complete
          </h5>
          <p className="text-[11px] text-slate-300">
            Processed: <strong>{syncSummary.processed}</strong> | Synced to Cloud: <strong>{syncSummary.synced}</strong> | Sensitive/Conflicts Held: <strong>{syncSummary.conflictsResolved}</strong>
          </p>
        </div>
      )}

      {/* Queued Tasks List */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-300">Offline Task Journal ({queuedTasks.length})</span>
          <button onClick={fetchQueue} className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1">
            <RefreshCw className={`w-3 h-3 ${loading ? "animate-spin" : ""}`} /> Refresh
          </button>
        </div>

        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
          {queuedTasks.length === 0 ? (
            <p className="text-xs text-slate-500 py-3 text-center">Queue is empty. All local state synchronized.</p>
          ) : (
            queuedTasks.map((task) => {
              const isCompleted = task.status === "completed";
              const isFailed = task.status === "failed";
              const isQueued = task.status === "queued";

              return (
                <div
                  key={task.id}
                  className={`p-2.5 rounded-lg border text-xs flex items-center justify-between ${
                    theme === "dark" ? "bg-slate-950/50 border-slate-800" : "bg-slate-50 border-slate-200"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-slate-400">{task.id}</span>
                    <span className="font-semibold text-slate-200 capitalize">{task.type.replace(/_/g, " ")}</span>
                    <span className="text-[10px] text-slate-500 line-clamp-1 max-w-[200px]">
                      {JSON.stringify(task.payload)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${
                        isCompleted
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          : isFailed
                          ? "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                          : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                      }`}
                    >
                      {task.status}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
