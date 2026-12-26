import React, { useState, useEffect } from "react";
import { 
  Database, RefreshCw, CheckCircle2, AlertTriangle, 
  Layers, ShieldCheck, Sparkles, UserCheck, ArrowRight
} from "lucide-react";
import { MemoryVersion, MemoryConflictProposal } from "../../shared/types/v110_6";

interface FederatedMemoryCardProps {
  theme: "light" | "dark";
}

export default function FederatedMemoryCard({ theme }: FederatedMemoryCardProps) {
  const [memories, setMemories] = useState<MemoryVersion[]>([]);
  const [conflicts, setConflicts] = useState<MemoryConflictProposal[]>([]);
  const [loading, setLoading] = useState(false);
  const [resolvingId, setResolvingId] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const fetchMemoryData = async () => {
    setLoading(true);
    try {
      const [memRes, confRes] = await Promise.all([
        fetch("/api/v110.6/memory"),
        fetch("/api/v110.6/memory/conflicts"),
      ]);
      const memData = await memRes.json();
      const confData = await confRes.json();

      if (memData.success && memData.memories) setMemories(memData.memories);
      if (confData.success && confData.conflicts) setConflicts(confData.conflicts);
    } catch (err) {
      console.error("Failed to load federated memory data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMemoryData();
  }, []);

  const handleResolveConflict = async (conflictId: string, chosenValue: any) => {
    setResolvingId(conflictId);
    try {
      const res = await fetch(`/api/v110.6/memory/conflicts/${conflictId}/approve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ value: chosenValue }),
      });
      const data = await res.json();
      if (data.success) {
        setMsg("✓ Conflict resolved. Value merged and synced across device mesh.");
        fetchMemoryData();
      }
    } catch (err: any) {
      setMsg(`Resolve error: ${err.message}`);
    } finally {
      setResolvingId(null);
    }
  };

  return (
    <div className={`p-5 rounded-2xl border ${
      theme === "dark" ? "bg-slate-900/80 border-slate-800 text-slate-100" : "bg-white border-slate-200 text-slate-800"
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400">
            <Database className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold flex items-center gap-2">
              Federated Sovereign Memory
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                {memories.length} Nodes
              </span>
            </h3>
            <p className="text-xs text-slate-400">Decentralized peer-to-peer sync with 3-tier conflict resolution</p>
          </div>
        </div>

        <button
          onClick={fetchMemoryData}
          disabled={loading}
          className="p-1.5 rounded-lg border border-slate-700/50 hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
        </button>
      </div>

      {msg && (
        <div className="mb-3 p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs flex items-center justify-between">
          <span>{msg}</span>
          <button onClick={() => setMsg(null)} className="text-slate-400 hover:text-white">✕</button>
        </div>
      )}

      {/* Conflicts Section */}
      {conflicts.length > 0 && (
        <div className="mb-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
          <div className="flex items-center gap-2 text-amber-300 text-xs font-bold mb-2">
            <AlertTriangle className="w-4 h-4" />
            <span>Pending Synchronization Conflict Requiring Decision</span>
          </div>

          {conflicts.map((conf) => (
            <div key={conf.conflictId} className="p-3 rounded-lg bg-slate-950/80 border border-slate-800 text-xs">
              <span className="font-mono text-slate-400 text-[10px] block mb-1">Key: {conf.key}</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block font-semibold">Device ({conf.sourceVersion.deviceId}):</span>
                  <span className="text-indigo-300 font-medium">{JSON.stringify(conf.sourceVersion.content.value)}</span>
                </div>
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block font-semibold">Device ({conf.incomingVersion.deviceId}):</span>
                  <span className="text-indigo-300 font-medium">{JSON.stringify(conf.incomingVersion.content.value)}</span>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2">
                <button
                  onClick={() => handleResolveConflict(conf.conflictId, conf.sourceVersion.content.value)}
                  disabled={resolvingId === conf.conflictId}
                  className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition"
                >
                  Keep Source Device
                </button>
                <button
                  onClick={() => handleResolveConflict(conf.conflictId, conf.incomingVersion.content.value)}
                  disabled={resolvingId === conf.conflictId}
                  className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition"
                >
                  Adopt Incoming Device
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Memory Nodes List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {memories.map((node) => (
          <div
            key={node.memoryId}
            className={`p-3 rounded-xl border flex flex-col justify-between ${
              theme === "dark" ? "bg-slate-950/60 border-slate-800" : "bg-slate-50 border-slate-200"
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-mono text-xs font-bold text-slate-200 line-clamp-1">{node.content.key}</span>
                <span className="text-[10px] font-mono text-amber-400 px-1.5 py-0.2 rounded bg-amber-500/10 border border-amber-500/20">
                  v{node.version}
                </span>
              </div>
              <p className="text-xs text-indigo-300 font-medium mb-2 break-all line-clamp-2">
                {typeof node.content.value === "object" ? JSON.stringify(node.content.value) : String(node.content.value)}
              </p>
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1.5 border-t border-slate-800/60">
              <span className="font-mono truncate max-w-[120px]">Origin: {node.deviceId}</span>
              <span className="flex items-center gap-1 text-emerald-400 font-medium">
                <CheckCircle2 className="w-3 h-3" />
                Synced
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
