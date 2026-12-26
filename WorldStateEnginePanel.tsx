import React, { useState, useEffect } from "react";
import {
  Globe, BatteryCharging, Wifi, Cpu, HardDrive, CheckSquare,
  Key, ShieldAlert, ArrowRight, Sparkles, RefreshCw, Layers
} from "lucide-react";
import { WorldState, WorldStateResolution } from "../../shared/types/v110_5";
import { V110_5_Service } from "../../services/v110_5_Service";

interface Props {
  theme?: "dark" | "light";
}

export default function WorldStateEnginePanel({ theme = "dark" }: Props) {
  const [worldState, setWorldState] = useState<WorldState | null>(null);
  const [queryInput, setQueryInput] = useState("Wahi pending task continue karo");
  const [resolution, setResolution] = useState<WorldStateResolution | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchWorldState = async () => {
    try {
      const data = await V110_5_Service.getWorldState();
      setWorldState(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchWorldState();
    handleResolve("Wahi pending task continue karo");
  }, []);

  const handleResolve = async (q: string) => {
    setLoading(true);
    try {
      const res = await V110_5_Service.resolveWorldQuery(q);
      setResolution(res);
    } finally {
      setLoading(false);
    }
  };

  const isDark = theme === "dark";

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className={`p-6 rounded-2xl border transition-all ${
        isDark ? "bg-slate-900/80 border-cyan-500/30" : "bg-white border-cyan-300 shadow-sm"
      }`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-lg shadow-emerald-500/25">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black tracking-tight">WORLD STATE ENGINE</h2>
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  SYSTEM AWARENESS
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Holistic awareness of user context, active tasks, hardware metrics, permissions, and pending approvals without needing explicit IDs.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={fetchWorldState}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center gap-1.5 transition-all self-start md:self-auto"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Sync State
          </button>
        </div>
      </div>

      {/* Natural Query Resolver Test Box */}
      <div className={`p-5 rounded-2xl border ${
        isDark ? "bg-slate-900/60 border-cyan-500/20" : "bg-white border-slate-200 shadow-sm"
      }`}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <h3 className="font-bold text-sm">Natural Language Entity & Task Resolver</h3>
          </div>
          <span className="text-[11px] text-slate-400 font-mono">Zero ID Reference Required</span>
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          {[
            "Wahi pending task continue karo",
            "Are there any pending approvals?",
            "Device battery aur CPU state kya hai?",
            "Current active project permissions check karo"
          ].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => {
                setQueryInput(preset);
                handleResolve(preset);
              }}
              className="text-xs px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 font-mono"
            >
              {preset}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
            className={`flex-1 px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 ${
              isDark ? "bg-slate-950 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-slate-900"
            }`}
          />
          <button
            type="button"
            disabled={loading}
            onClick={() => handleResolve(queryInput)}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-bold text-xs shadow-md hover:brightness-110 active:scale-95 transition-all"
          >
            Resolve Entity
          </button>
        </div>

        {/* Resolution Outcome */}
        {resolution && (
          <div className="mt-4 p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase font-mono font-bold text-emerald-400">Target Match:</span>
                <span className="text-sm font-bold text-slate-100">{resolution.identifiedEntity}</span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/20 text-emerald-300">
                  ID: {resolution.targetId}
                </span>
              </div>
              <span className="text-xs font-mono text-cyan-400 font-bold">
                {(resolution.confidence * 100).toFixed(0)}% Confidence
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-2 font-mono">{resolution.explanation}</p>
            <div className="mt-2 text-xs font-bold text-emerald-400">
              👉 Action: {resolution.recommendedAction}
            </div>
          </div>
        )}
      </div>

      {/* World State 4-Grid Dashboard */}
      {worldState && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Active Tasks In Progress */}
          <div className={`p-5 rounded-2xl border ${
            isDark ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 shadow-sm"
          }`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-cyan-400" />
                <h3 className="font-bold text-sm">Active & Pending Tasks ({worldState.activeTasks.length})</h3>
              </div>
            </div>

            <div className="space-y-2.5">
              {worldState.activeTasks.map((t) => (
                <div key={t.id} className="p-3 rounded-xl bg-slate-950/40 border border-slate-800 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200">{t.title}</span>
                    <span className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                      t.status === "running" ? "bg-cyan-500/20 text-cyan-400" : "bg-amber-500/20 text-amber-400"
                    }`}>
                      {t.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-2 text-[11px] text-slate-400 font-mono">
                    <span>Agent: {t.agent}</span>
                    <span>Progress: {t.progress}%</span>
                    <span>Priority: {t.priority}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Device & Hardware State */}
          <div className={`p-5 rounded-2xl border ${
            isDark ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 shadow-sm"
          }`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-emerald-400" />
                <h3 className="font-bold text-sm">Device & Hardware Telemetry</h3>
              </div>
              <span className="text-[10px] font-mono text-emerald-400">Status: Nominal</span>
            </div>

            <div className="grid grid-cols-2 gap-3 font-mono text-xs">
              <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-400 flex items-center gap-1.5"><BatteryCharging className="w-4 h-4 text-amber-400" /> Battery:</span>
                <span className="font-bold text-slate-200">{worldState.deviceState.batteryLevel}% (Charging)</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-400 flex items-center gap-1.5"><Wifi className="w-4 h-4 text-cyan-400" /> Network:</span>
                <span className="font-bold text-slate-200">{worldState.deviceState.networkType}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-400 flex items-center gap-1.5"><Cpu className="w-4 h-4 text-purple-400" /> CPU Load:</span>
                <span className="font-bold text-slate-200">{worldState.deviceState.cpuUsage}%</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-400 flex items-center gap-1.5"><HardDrive className="w-4 h-4 text-blue-400" /> RAM / Storage:</span>
                <span className="font-bold text-slate-200">{worldState.deviceState.memoryUsageMb}MB / {worldState.deviceState.storageRemainingGb}GB</span>
              </div>
            </div>
          </div>

          {/* Pending Approvals & Permissions */}
          <div className={`p-5 rounded-2xl border ${
            isDark ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 shadow-sm"
          }`}>
            <div className="flex items-center gap-2 mb-3">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <h3 className="font-bold text-sm">Pending Human Approvals ({worldState.pendingApprovals.length})</h3>
            </div>

            <div className="space-y-2">
              {worldState.pendingApprovals.map((appr) => (
                <div key={appr.id} className="p-3 rounded-xl bg-slate-950/40 border border-amber-500/20 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-slate-200">{appr.title}</div>
                    <div className="text-[11px] text-slate-400 font-mono mt-0.5">Initiator: {appr.initiator}</div>
                  </div>
                  <span className="px-2 py-0.5 rounded font-mono font-bold text-[10px] bg-amber-500/20 text-amber-400">
                    {appr.risk} RISK
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Installed Sovereign Skills */}
          <div className={`p-5 rounded-2xl border ${
            isDark ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 shadow-sm"
          }`}>
            <div className="flex items-center gap-2 mb-3">
              <Key className="w-4 h-4 text-purple-400" />
              <h3 className="font-bold text-sm">Active Skills & Granted Scopes</h3>
            </div>

            <div className="space-y-2">
              {worldState.installedSkills.map((sk) => (
                <div key={sk.id} className="p-2.5 rounded-xl bg-slate-950/40 border border-slate-800 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-200">{sk.name}</span>
                  <div className="flex gap-1">
                    {sk.permissions.map((p) => (
                      <span key={p} className="px-1.5 py-0.5 rounded bg-slate-800 text-[9px] font-mono text-slate-300">
                        {p}
                      </span>
                    ))}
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
