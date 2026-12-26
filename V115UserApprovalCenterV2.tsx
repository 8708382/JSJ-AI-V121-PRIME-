/**
 * JSJ AI V115 — User Approval Center V2
 * Zero-Trust Human-in-the-Loop confirmation center for sensitive hardware,
 * storage, or autonomous actions.
 */

import React, { useState, useEffect } from "react";
import { SecurityV2 } from "../../v115/Security/SecurityV2";
import { UserApprovalRequestV2 } from "../../v115/types";
import {
  ShieldAlert,
  Check,
  X,
  AlertTriangle,
  Lock,
  ArrowRight
} from "lucide-react";

export const V115UserApprovalCenterV2: React.FC = () => {
  const [approvals, setApprovals] = useState<UserApprovalRequestV2[]>([]);

  useEffect(() => {
    setApprovals(SecurityV2.getPendingApprovals());
    const interval = setInterval(() => {
      setApprovals(SecurityV2.getPendingApprovals());
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleResolve = (id: string, approved: boolean) => {
    SecurityV2.resolveApproval(id, approved);
    setApprovals(SecurityV2.getPendingApprovals());
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-amber-400" />
            Zero-Trust Human Approval Center
          </h2>
          <p className="text-sm text-slate-400">
            Explicit confirmation gate for high-risk operations. No privileged action executes silently.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-xs font-mono text-slate-300">
          Pending: <strong className="text-amber-400">{approvals.length}</strong>
        </div>
      </div>

      {approvals.length === 0 ? (
        <div className="p-8 text-center bg-slate-900/60 border border-slate-800 rounded-2xl text-slate-400 space-y-2">
          <Lock className="w-8 h-8 text-slate-600 mx-auto" />
          <p className="text-sm">All operations are running within safe boundaries. No approvals pending.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {approvals.map(req => (
            <div
              key={req.id}
              className="p-5 rounded-2xl bg-slate-900/90 border border-amber-500/40 space-y-4 shadow-xl"
            >
              <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase ${
                      req.risk === "CRITICAL"
                        ? "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                        : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                    }`}
                  >
                    {req.risk} RISK
                  </span>
                  <span className="text-xs font-mono text-slate-400">Agent: {req.agentRole}</span>
                </div>
                <span className="text-xs font-mono text-slate-500">ID: {req.id}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-400 block font-mono text-[10px] uppercase tracking-wider mb-1">
                    Requested Action
                  </span>
                  <p className="text-sm font-bold text-white">{req.action}</p>
                </div>

                <div>
                  <span className="text-slate-400 block font-mono text-[10px] uppercase tracking-wider mb-1">
                    Why It Is Needed
                  </span>
                  <p className="text-slate-300">{req.why}</p>
                </div>

                <div>
                  <span className="text-slate-400 block font-mono text-[10px] uppercase tracking-wider mb-1">
                    What Will Happen
                  </span>
                  <p className="text-slate-300">{req.whatWillHappen}</p>
                </div>

                <div>
                  <span className="text-slate-400 block font-mono text-[10px] uppercase tracking-wider mb-1">
                    Required Permission
                  </span>
                  <span className="text-cyan-400 font-mono font-semibold">{req.requiredPermission}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-3">
                <button
                  onClick={() => handleResolve(req.id, false)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-all"
                >
                  <X className="w-4 h-4 text-rose-400" /> Deny Action
                </button>
                <button
                  onClick={() => handleResolve(req.id, true)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 transition-all"
                >
                  <Check className="w-4 h-4 text-white" /> Approve &amp; Execute
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
