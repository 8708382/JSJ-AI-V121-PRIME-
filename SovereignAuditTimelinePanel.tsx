import React, { useState, useEffect } from "react";
import {
  History, ShieldCheck, CheckCircle2, Lock, RefreshCw,
  Search, Hash, AlertTriangle, Key
} from "lucide-react";
import { SovereignAuditRecord } from "../../shared/types/v110_5";
import { V110_5_Service } from "../../services/v110_5_Service";

interface Props {
  theme?: "dark" | "light";
}

export default function SovereignAuditTimelinePanel({ theme = "dark" }: Props) {
  const [records, setRecords] = useState<SovereignAuditRecord[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchRecords = async () => {
    try {
      const data = await V110_5_Service.getAuditTimeline();
      setRecords(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const isDark = theme === "dark";
  const filtered = records.filter(
    (r) =>
      r.actionSummary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.initiator.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.agent.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className={`p-6 rounded-2xl border transition-all ${
        isDark ? "bg-slate-900/80 border-cyan-500/30" : "bg-white border-cyan-300 shadow-sm"
      }`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/25">
              <History className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black tracking-tight">SOVEREIGN AUDIT TIMELINE</h2>
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                  IMMUTABLE LEDGER
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Cryptographically chained audit trail: Timestamp, Initiator, Agent involved, Permissions used, Sanitized secrets, and Rollback anchors.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={fetchRecords}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center gap-1.5 transition-all self-start md:self-auto"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Sync Ledger
          </button>
        </div>

        {/* Search Bar */}
        <div className="mt-5 relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter audit records by action, initiator, or agent involved..."
            className={`w-full pl-10 pr-4 py-2 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-cyan-500/50 ${
              isDark ? "bg-slate-950 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-slate-900"
            }`}
          />
        </div>
      </div>

      {/* Timeline Stream */}
      <div className="relative border-l-2 border-slate-800 ml-4 pl-6 space-y-6">
        {filtered.map((rec) => (
          <div key={rec.id} className="relative group">
            {/* Timeline dot */}
            <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-cyan-400 group-hover:scale-125 transition-transform" />

            <div className={`p-4 rounded-xl border ${
              isDark ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 shadow-sm"
            }`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="text-cyan-400 font-bold">{rec.isoTime || new Date(rec.timestamp).toLocaleTimeString()}</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-slate-300 font-bold">[{rec.agent}]</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-slate-400">by {rec.initiator}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                    rec.resultStatus === "SUCCESS"
                      ? "bg-emerald-500/20 text-emerald-400"
                      : rec.resultStatus === "BLOCKED"
                      ? "bg-amber-500/20 text-amber-400"
                      : "bg-rose-500/20 text-rose-400"
                  }`}>
                    {rec.resultStatus}
                  </span>
                  <span className="flex items-center gap-1 text-[10px] font-mono text-emerald-400">
                    <Lock className="w-3 h-3" /> Sanitized
                  </span>
                </div>
              </div>

              <p className="mt-2 text-xs font-semibold text-slate-200">{rec.actionSummary}</p>

              <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[11px] font-mono text-slate-400 border-t border-slate-850 pt-2">
                <span>Permission: <strong className="text-amber-400">{rec.permissionState}</strong></span>
                {rec.toolUsed && (
                  <span>Tool: <strong className="text-purple-400">{rec.toolUsed}</strong></span>
                )}
                <span>Record Hash: <strong className="text-cyan-400">{rec.recordHash}</strong></span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
