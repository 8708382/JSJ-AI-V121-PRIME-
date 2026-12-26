import React, { useState, useEffect } from "react";
import {
  Copy, ShieldCheck, AlertOctagon, CheckCircle, RefreshCw,
  GitCompare, ArrowRight, Play, Terminal, Database
} from "lucide-react";
import { DigitalTwinState, DigitalTwinSimulationResult } from "../../shared/types/v110_5";
import { V110_5_Service } from "../../services/v110_5_Service";

interface Props {
  theme?: "dark" | "light";
}

export default function DigitalTwinSandboxPanel({ theme = "dark" }: Props) {
  const [twinState, setTwinState] = useState<DigitalTwinState | null>(null);
  const [history, setHistory] = useState<DigitalTwinSimulationResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [actionTitle, setActionTitle] = useState("Execute Mass Encryption Key Re-sharding");
  const [sourceModule, setSourceModule] = useState("VaultManager");

  const fetchData = async () => {
    try {
      const data = await V110_5_Service.getDigitalTwin();
      setTwinState(data.state);
      setHistory(data.history || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSimulate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const sampleDiffs = [
        { key: "vault.masterShardEpoch", before: 1, after: 2, impactLevel: "stateful" },
        { key: "vault.activeCiphersCount", before: 8, after: 8, impactLevel: "cosmetic" },
      ];
      await V110_5_Service.simulateTwin(actionTitle, sourceModule, sampleDiffs);
      await fetchData();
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
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/25">
              <Copy className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black tracking-tight">DIGITAL TWIN / SYSTEM SANDBOX</h2>
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30">
                  SHADOW MIRROR
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Full-fidelity isolated state mirror: Reads real state → Executes in Digital Twin → Verifies diffs & unintended side effects before touching live system.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={fetchData}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center gap-1.5 transition-all self-start md:self-auto"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Sync Twin Checksum
          </button>
        </div>

        {/* Sync Telemetry Chips */}
        {twinState && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6 font-mono text-xs">
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] uppercase text-slate-400">Live System Checksum</span>
              <div className="font-bold text-cyan-400 mt-1">{twinState.realSystemChecksum}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] uppercase text-slate-400">Digital Twin Checksum</span>
              <div className="font-bold text-emerald-400 mt-1">{twinState.twinSystemChecksum} (SYNCED)</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] uppercase text-slate-400">Sandbox Isolation</span>
              <div className="font-bold text-purple-400 mt-1">In-Memory Mock DB Active</div>
            </div>
          </div>
        )}
      </div>

      {/* Simulator Trigger */}
      <div className={`p-5 rounded-2xl border ${
        isDark ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 shadow-sm"
      }`}>
        <div className="flex items-center gap-2 mb-3">
          <Play className="w-4 h-4 text-blue-400" />
          <h3 className="font-bold text-sm">Simulate Action on Digital Twin First</h3>
        </div>

        <form onSubmit={handleSimulate} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <input
            type="text"
            value={actionTitle}
            onChange={(e) => setActionTitle(e.target.value)}
            placeholder="Simulate action"
            className={`sm:col-span-6 px-4 py-2.5 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/50 ${
              isDark ? "bg-slate-950 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-slate-900"
            }`}
          />
          <input
            type="text"
            value={sourceModule}
            onChange={(e) => setSourceModule(e.target.value)}
            placeholder="Module"
            className={`sm:col-span-3 px-4 py-2.5 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/50 ${
              isDark ? "bg-slate-950 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-slate-900"
            }`}
          />
          <button
            type="submit"
            disabled={loading}
            className="sm:col-span-3 py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold text-xs shadow-md hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-1.5"
          >
            <GitCompare className="w-3.5 h-3.5" />
            Simulate on Shadow Twin
          </button>
        </form>
      </div>

      {/* Simulation Results Stream */}
      <div className="space-y-4">
        {history.map((sim) => (
          <div
            key={sim.id}
            className={`p-5 rounded-2xl border transition-all ${
              sim.isSafe
                ? "bg-slate-900/60 border-slate-800"
                : "bg-rose-950/20 border-rose-500/30"
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-slate-100">{sim.actionTitle}</span>
                <span className="text-xs text-slate-400 font-mono">[{sim.sourceModule}]</span>
              </div>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono uppercase ${
                sim.decision === "APPROVED_FOR_EXECUTION"
                  ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                  : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
              }`}>
                {sim.decision.replace(/_/g, " ")}
              </span>
            </div>

            {/* Diffs Table */}
            <div className="space-y-2 mb-3">
              <span className="text-[11px] font-mono font-bold text-slate-400">STATE MUTATION DIFFS:</span>
              <div className="space-y-1.5 font-mono text-xs">
                {sim.diffItems.map((item, idx) => (
                  <div key={idx} className="p-2 rounded-lg bg-slate-950/60 border border-slate-850 flex items-center justify-between">
                    <span className="text-cyan-400">{item.key}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-rose-400 line-through">{String(item.before)}</span>
                      <ArrowRight className="w-3 h-3 text-slate-600" />
                      <span className="text-emerald-400">{String(item.after)}</span>
                      <span className="px-1.5 py-0.2 rounded text-[9px] uppercase bg-slate-800 text-slate-400">
                        {item.impactLevel}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-slate-850 font-mono text-[11px] text-slate-400">
              <span>Rollback Hash: <strong className="text-slate-300">{sim.rollbackPlanHash}</strong></span>
              <span>Side Effects: <strong className={sim.unintendedSideEffects.length > 0 ? "text-amber-400" : "text-emerald-400"}>
                {sim.unintendedSideEffects.length > 0 ? sim.unintendedSideEffects[0] : "Zero detected"}
              </strong></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
