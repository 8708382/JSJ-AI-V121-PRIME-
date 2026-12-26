import React, { useState, useEffect } from "react";
import {
  Gauge, DollarSign, Cpu, Users, Clock, AlertTriangle,
  RefreshCw, Play, ShieldAlert, CheckCircle2
} from "lucide-react";
import { GovernorTelemetry, ResourceGovernorConfig, PriorityTier } from "../../shared/types/v110_5";
import { V110_5_Service } from "../../services/v110_5_Service";

interface Props {
  theme?: "dark" | "light";
}

export default function IntelligentResourceGovernorPanel({ theme = "dark" }: Props) {
  const [telemetry, setTelemetry] = useState<GovernorTelemetry | null>(null);
  const [config, setConfig] = useState<ResourceGovernorConfig | null>(null);
  const [loading, setLoading] = useState(false);
  const [testPriority, setTestPriority] = useState<PriorityTier>("CRITICAL");
  const [admissionResult, setAdmissionResult] = useState<any | null>(null);

  const fetchData = async () => {
    try {
      const data = await V110_5_Service.getResourceGovernor();
      setTelemetry(data.telemetry);
      setConfig(data.config);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleTestAdmission = async () => {
    setLoading(true);
    try {
      const res = await V110_5_Service.requestAdmission(testPriority, 3500, 0.02);
      setAdmissionResult(res);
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
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center text-white shadow-lg shadow-teal-500/25">
              <Gauge className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black tracking-tight">INTELLIGENT RESOURCE GOVERNOR</h2>
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-teal-500/20 text-teal-400 border border-teal-500/30">
                  RATE & BUDGET GOVERNOR
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Dynamic throttling preventing cost spikes, rate-limit bans, and concurrency deadlocks via a 4-tier strict priority queue.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={fetchData}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center gap-1.5 transition-all self-start md:self-auto"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh Telemetry
          </button>
        </div>

        {/* Telemetry Numbers */}
        {telemetry && config && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 font-mono text-xs">
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] uppercase text-slate-400">Tokens Daily Budget</span>
              <div className="text-lg font-black text-cyan-400 mt-0.5">
                {(telemetry.tokensUsedToday).toLocaleString()}
                <span className="text-xs text-slate-500 font-normal"> / {(config.dailyTokenBudget).toLocaleString()}</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] uppercase text-slate-400">API Budget Cap</span>
              <div className="text-lg font-black text-emerald-400 mt-0.5">
                ${telemetry.apiSpendUsdToday.toFixed(2)}
                <span className="text-xs text-slate-500 font-normal"> / ${config.dailyApiBudgetUsd.toFixed(2)}</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] uppercase text-slate-400">Concurrency Load</span>
              <div className="text-lg font-black text-amber-400 mt-0.5">
                {telemetry.activeAgents}
                <span className="text-xs text-slate-500 font-normal"> / {config.maxConcurrentAgents} agents</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] uppercase text-slate-400">Average IPC Latency</span>
              <div className="text-lg font-black text-purple-400 mt-0.5">
                {telemetry.averageLatencyMs}ms
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 4-Tier Priority Queues Matrix */}
      {telemetry && (
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-rose-500/30">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-black uppercase text-rose-400">CRITICAL TIER</span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-500/20 text-rose-300">0ms DELAY</span>
            </div>
            <p className="text-[11px] text-slate-400 mb-2">User Live Commands & Voice</p>
            <div className="font-mono text-xl font-black text-slate-200">{telemetry.queueDepths.critical} queued</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-amber-500/30">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-black uppercase text-amber-400">HIGH TIER</span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300">15ms DELAY</span>
            </div>
            <p className="text-[11px] text-slate-400 mb-2">Active Task & Goal Progress</p>
            <div className="font-mono text-xl font-black text-slate-200">{telemetry.queueDepths.high} queued</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-cyan-500/30">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-black uppercase text-cyan-400">MEDIUM TIER</span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-cyan-500/20 text-cyan-300">75ms DELAY</span>
            </div>
            <p className="text-[11px] text-slate-400 mb-2">Background Tasks & Sync</p>
            <div className="font-mono text-xl font-black text-slate-200">{telemetry.queueDepths.medium} queued</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-700">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-black uppercase text-slate-400">LOW TIER</span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400">250ms DELAY</span>
            </div>
            <p className="text-[11px] text-slate-400 mb-2">Proactive & Predictive Analysis</p>
            <div className="font-mono text-xl font-black text-slate-200">{telemetry.queueDepths.low} queued</div>
          </div>
        </div>
      )}

      {/* Admission Ticket Simulator */}
      <div className={`p-5 rounded-2xl border ${
        isDark ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 shadow-sm"
      }`}>
        <div className="flex items-center gap-2 mb-3">
          <Play className="w-4 h-4 text-teal-400" />
          <h3 className="font-bold text-sm">Simulate Resource Governor Admission Check</h3>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <select
            value={testPriority}
            onChange={(e: any) => setTestPriority(e.target.value)}
            className="px-4 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-slate-200 font-bold"
          >
            <option value="CRITICAL">CRITICAL Tier (User Live Command)</option>
            <option value="HIGH">HIGH Tier (Active Task)</option>
            <option value="MEDIUM">MEDIUM Tier (Background Task)</option>
            <option value="LOW">LOW Tier (Proactive Analysis)</option>
          </select>

          <button
            type="button"
            disabled={loading}
            onClick={handleTestAdmission}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 text-slate-950 font-bold text-xs shadow-md hover:brightness-110 active:scale-95 transition-all"
          >
            Request Admission Ticket
          </button>
        </div>

        {admissionResult && (
          <div className="mt-4 p-3 rounded-xl bg-slate-950/60 border border-slate-800 font-mono text-xs flex items-center justify-between">
            <span className="text-slate-300">
              Admission: <strong className={admissionResult.admitted ? "text-emerald-400" : "text-rose-400"}>
                {admissionResult.admitted ? "GRANTED" : "THROTTLED"}
              </strong> — {admissionResult.reason}
            </span>
            <span className="text-cyan-400 font-bold">Wait: {admissionResult.waitDelayMs}ms</span>
          </div>
        )}
      </div>
    </div>
  );
}
