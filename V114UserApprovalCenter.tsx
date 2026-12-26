import React, { useState, useEffect } from "react";
import {
  ShieldAlert,
  Check,
  X,
  AlertTriangle,
  Clock,
  ExternalLink,
  ShieldCheck,
  RefreshCw
} from "lucide-react";
import { AgentCoordinator } from "../../v114/AgentCoordinator";
import { UserApprovalRequest } from "../../v114/types";
import { v114EventBus } from "../../v114/V114EventBus";

export const V114UserApprovalCenter: React.FC = () => {
  const [approvals, setApprovals] = useState<UserApprovalRequest[]>([]);

  const refresh = () => {
    setApprovals(AgentCoordinator.getPendingApprovals());
  };

  useEffect(() => {
    refresh();
    const unsub = v114EventBus.subscribe("PERMISSION_REQUESTED", () => refresh());
    const unsub2 = v114EventBus.subscribe("PERMISSION_RESOLVED", () => refresh());
    return () => {
      unsub();
      unsub2();
    };
  }, []);

  const handleDecision = (id: string, approved: boolean) => {
    AgentCoordinator.resolveApproval(id, approved);
    refresh();
  };

  return (
    <div id="v114-user-approval-center" className="h-full flex flex-col bg-slate-950 text-slate-100 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-tr from-amber-600 to-red-600 shadow-md shadow-amber-900/20">
            <ShieldAlert className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-base font-bold tracking-tight text-white flex items-center gap-2">
              User Approval & Permission Gate
              <span className={`px-2 py-0.5 text-xs font-mono rounded ${
                approvals.length > 0 ? "bg-amber-950 text-amber-400 border border-amber-800/50" : "bg-slate-800 text-slate-400"
              }`}>
                {approvals.length} Pending
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Zero-Trust human-in-the-loop authorization for sensitive hardware, files, or destructive actions
            </p>
          </div>
        </div>

        <button
          onClick={refresh}
          className="px-3 py-1.5 text-xs rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 transition flex items-center gap-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Check Approvals
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 max-w-4xl mx-auto w-full">
        {approvals.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-slate-900/40 border border-slate-800/80 space-y-3 mt-8">
            <div className="w-12 h-12 rounded-full bg-emerald-950/60 border border-emerald-800/50 text-emerald-400 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-semibold text-white">
              No Pending Action Approvals
            </h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              All active agents are operating within established low-risk boundaries. If an agent attempts sensitive hardware manipulation or privileged operations, it will pause and prompt here.
            </p>
          </div>
        ) : (
          approvals.map(req => (
            <div
              key={req.id}
              className="p-5 rounded-2xl bg-slate-900 border border-amber-800/50 shadow-lg shadow-amber-950/20 space-y-4"
            >
              {/* Top Banner */}
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-800">
                <div>
                  <span className="px-2 py-0.5 text-xs font-mono rounded bg-slate-800 text-cyan-400 border border-slate-700">
                    Agent: {req.agentRole}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-1">
                    {req.action}
                  </h3>
                </div>

                <span className={`px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wider flex items-center gap-1.5 ${
                  req.risk === "CRITICAL" ? "bg-red-950 text-red-400 border border-red-800" :
                  req.risk === "HIGH" ? "bg-amber-950 text-amber-400 border border-amber-800" :
                  "bg-yellow-950 text-yellow-400 border border-yellow-800"
                }`}>
                  <AlertTriangle className="w-3.5 h-3.5" />
                  {req.risk} Risk Action
                </span>
              </div>

              {/* Action Breakdown Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
                    Why Is This Needed?
                  </span>
                  <p className="text-slate-300">
                    {req.why}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
                    What Will Happen?
                  </span>
                  <p className="text-slate-300">
                    {req.whatWillHappen}
                  </p>
                </div>
              </div>

              {/* Decision Buttons */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  onClick={() => handleDecision(req.id, false)}
                  className="px-4 py-2 text-xs font-semibold rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition flex items-center gap-1.5"
                >
                  <X className="w-4 h-4 text-red-400" />
                  Deny Action
                </button>

                <button
                  onClick={() => handleDecision(req.id, true)}
                  className="px-5 py-2 text-xs font-bold rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-md shadow-emerald-950/40 transition flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  Allow & Execute
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
