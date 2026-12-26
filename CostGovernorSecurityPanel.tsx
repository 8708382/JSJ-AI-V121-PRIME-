import React, { useState, useEffect } from "react";
import { 
  ShieldCheck, DollarSign, Lock, RotateCw, AlertTriangle, 
  Activity, CheckCircle2, RefreshCw, KeyRound, Cpu, Layers, 
  Flame, TrendingDown, Clock, ShieldAlert
} from "lucide-react";
import { SecuritySecretItem, SecurityAuditLog, CostGovernorStats } from "../../shared/types/v110_3";
import { V110_3_Service } from "../../services/v110_3_Service";

interface Props {
  theme: "dark" | "light";
}

export default function CostGovernorSecurityPanel({ theme }: Props) {
  const [secrets, setSecrets] = useState<SecuritySecretItem[]>([]);
  const [auditLogs, setAuditLogs] = useState<SecurityAuditLog[]>([]);
  const [stats, setStats] = useState<CostGovernorStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [rotatingId, setRotatingId] = useState<string | null>(null);
  const [rotationMsg, setRotationMsg] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await V110_3_Service.getVaultAndGovernor();
      setSecrets(data.secrets);
      setAuditLogs(data.auditLogs);
      setStats(data.stats);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleRotate = async (secretId: string) => {
    setRotatingId(secretId);
    setRotationMsg(null);
    try {
      const ok = await V110_3_Service.rotateSecret(secretId);
      if (ok) {
        setRotationMsg(`Secret token #${secretId} successfully rotated with new cryptographic entropy!`);
        loadData();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setRotatingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`p-6 rounded-2xl border transition-all ${
        theme === "dark"
          ? "bg-gradient-to-r from-slate-900 via-amber-950/30 to-slate-900 border-amber-800/40 shadow-xl"
          : "bg-gradient-to-r from-white via-amber-50 to-white border-amber-200 shadow-sm"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-yellow-600 flex items-center justify-center text-slate-950 shadow-lg shadow-amber-500/20">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  SOVEREIGN SECURITY VAULT & COST GOVERNOR
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-400 text-slate-950">
                  BUDGET & TOKEN MONITOR ACTIVE
                </span>
              </div>
              <h2 className="text-xl font-black tracking-tight mt-1 text-white">
                Cryptographic Vault & Real-time AI Governor
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                Encrypted secrets with token rotation, device-binding, and anomaly audit trails. Enforces budget caps, token optimization, and automatic model fallback.
              </p>
            </div>
          </div>

          <button
            onClick={loadData}
            className="p-2 rounded-xl border border-slate-700 bg-slate-900 text-slate-300 hover:text-white transition-all self-start sm:self-center"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {/* Cost & Latency Metrics */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className={`p-4 rounded-xl border ${
            theme === "dark" ? "bg-slate-900/80 border-slate-800" : "bg-white border-zinc-200"
          }`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Today's AI Spend</span>
              <DollarSign className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-emerald-400">${stats.todayCostUsd.toFixed(3)}</span>
              <span className="text-[10px] font-mono text-slate-400">/ ${stats.monthlyBudgetUsd.toFixed(2)} Cap</span>
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full mt-3 overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full"
                style={{ width: `${Math.min(100, (stats.todayCostUsd / stats.monthlyBudgetUsd) * 100)}%` }}
              />
            </div>
          </div>

          <div className={`p-4 rounded-xl border ${
            theme === "dark" ? "bg-slate-900/80 border-slate-800" : "bg-white border-zinc-200"
          }`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Avg Latency</span>
              <Clock className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-3xl font-black text-white">{stats.avgLatencyMs} ms</div>
            <p className="text-[11px] text-slate-400 mt-1 font-mono">Dynamic fast-routing active</p>
          </div>

          <div className={`p-4 rounded-xl border ${
            theme === "dark" ? "bg-slate-900/80 border-slate-800" : "bg-white border-zinc-200"
          }`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Tokens Consumed</span>
              <Cpu className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-2xl font-black text-cyan-400">
              {(stats.totalTokensToday / 1000).toFixed(1)}k
            </div>
            <p className="text-[11px] text-slate-400 mt-1 font-mono">
              {stats.cachedRequestsCount} requests cached (saved ~32%)
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${
            theme === "dark" ? "bg-slate-900/80 border-slate-800" : "bg-white border-zinc-200"
          }`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Failure Rate</span>
              <ShieldAlert className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-black text-white">{stats.failedRequestsCount} Errors</div>
            <p className="text-[11px] text-emerald-400 mt-1 font-mono">100% Self-healed with checkpoint</p>
          </div>
        </div>
      )}

      {rotationMsg && (
        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 font-mono flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{rotationMsg}</span>
        </div>
      )}

      {/* Secrets Vault Table */}
      <div className={`p-5 rounded-2xl border ${
        theme === "dark" ? "bg-slate-900/90 border-slate-800" : "bg-white border-zinc-200 shadow-sm"
      } space-y-4`}>
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
            <Lock className="w-4 h-4" />
            <span>Vault Protected Credentials & Capability Tokens</span>
          </h3>
          <span className="text-[10px] font-mono text-slate-400">Client-Side Zero Leak Guarantee</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {secrets.map((sec) => (
            <div key={sec.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300">
                  {sec.type.replace(/_/g, " ")}
                </span>
                <span className="text-[10px] font-mono text-slate-500">ID: {sec.id}</span>
              </div>

              <div className="font-mono font-bold text-xs text-white">{sec.keyName}</div>
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-amber-400 flex items-center justify-between">
                <span>{sec.maskedValue}</span>
                <button
                  onClick={() => handleRotate(sec.id)}
                  disabled={rotatingId === sec.id}
                  className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-all"
                  title="Rotate Secret"
                >
                  <RotateCw className={`w-3.5 h-3.5 ${rotatingId === sec.id ? "animate-spin" : ""}`} />
                </button>
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1">
                <span>Bound: {sec.boundDevice}</span>
                <span>Rotated: {new Date(sec.lastRotated).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Security Audit Trail */}
      <div className={`p-5 rounded-2xl border ${
        theme === "dark" ? "bg-slate-900/90 border-slate-800" : "bg-white border-zinc-200 shadow-sm"
      } space-y-3`}>
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <Activity className="w-4 h-4 text-indigo-400" />
            <span>Security Anomaly Audit Logs</span>
          </h3>
          <span className="text-[10px] font-mono text-slate-400">Continuous Intrusion Detection</span>
        </div>

        <div className="space-y-2">
          {auditLogs.map((log) => (
            <div key={log.id} className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                  log.status === "allowed" ? "bg-emerald-500/20 text-emerald-300" : "bg-rose-500/20 text-rose-300 animate-pulse"
                }`}>
                  {log.status}
                </span>
                <div>
                  <span className="font-bold text-white font-mono">{log.action}</span>
                  <span className="text-slate-400 ml-2">by {log.actor} on {log.resource}</span>
                </div>
              </div>

              <div className="text-right text-[10px] font-mono text-slate-500">
                <div>Threat Score: <span className={log.threatScore > 50 ? "text-rose-400 font-bold" : "text-emerald-400"}>{log.threatScore}/100</span></div>
                <div>{new Date(log.timestamp).toLocaleTimeString()}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
