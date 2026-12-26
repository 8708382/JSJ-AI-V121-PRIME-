import React from "react";
import { ShieldAlert, AlertTriangle, CheckCircle, X, Shield, Lock, Smartphone, Phone, Trash2, Zap } from "lucide-react";
import { UniversalAction } from "../../types/v110";

interface ActionEngineModalProps {
  action: UniversalAction | null;
  onApprove: (action: UniversalAction) => void;
  onReject: (action: UniversalAction) => void;
  theme: "light" | "dark";
}

export default function ActionEngineModal({
  action,
  onApprove,
  onReject,
  theme
}: ActionEngineModalProps) {
  if (!action) return null;

  const isCritical = action.risk === "critical";
  const isHigh = action.risk === "high";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className={`w-full max-w-lg rounded-2xl border p-6 shadow-2xl relative transition-all ${
        isCritical
          ? "bg-slate-950 border-rose-500/80 text-rose-100 shadow-rose-950/50"
          : "bg-slate-950 border-amber-500/80 text-amber-100 shadow-amber-950/50"
      }`}>
        {/* Close Button */}
        <button
          onClick={() => onReject(action)}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Risk Badge Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black ${
            isCritical 
              ? "bg-rose-500/20 text-rose-400 border border-rose-500/40" 
              : "bg-amber-500/20 text-amber-400 border border-amber-500/40"
          }`}>
            {isCritical ? <ShieldAlert className="w-7 h-7" /> : <AlertTriangle className="w-7 h-7" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${
                isCritical ? "bg-rose-500 text-white" : "bg-amber-400 text-slate-950"
              }`}>
                {action.risk.toUpperCase()} RISK ACTION
              </span>
              <span className="text-xs text-slate-400 font-mono">JSJ Action Engine Guard</span>
            </div>
            <h3 className="text-base font-bold text-white mt-0.5">
              {isCritical ? "Critical Permission Required" : "User Confirmation Required"}
            </h3>
          </div>
        </div>

        {/* Action Details Card */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 mb-4 space-y-2.5 text-xs">
          <div className="flex justify-between items-center pb-2 border-b border-slate-800">
            <span className="text-slate-400 font-medium">Intent Domain:</span>
            <span className="font-mono text-amber-400 font-bold uppercase">{action.intent}</span>
          </div>

          <div className="flex justify-between items-center pb-2 border-b border-slate-800">
            <span className="text-slate-400 font-medium">Action Target:</span>
            <span className="font-mono text-cyan-400 font-bold">{action.action}</span>
          </div>

          <div>
            <span className="text-slate-400 font-medium block mb-1">Payload Parameters:</span>
            <div className="bg-slate-950 p-2.5 rounded-lg font-mono text-[11px] text-slate-300 border border-slate-800/80 overflow-x-auto">
              <pre className="whitespace-pre-wrap">{JSON.stringify(action.parameters, null, 2)}</pre>
            </div>
          </div>

          {action.description && (
            <p className="text-[11px] text-slate-400 italic pt-1">
              ℹ️ {action.description}
            </p>
          )}

          {action.requiresPermission && action.requiresPermission.length > 0 && (
            <div className="pt-2 border-t border-slate-800 flex items-center gap-2">
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-[11px] text-slate-400">Required Android Permissions:</span>
              <span className="text-[11px] font-mono text-amber-300 font-bold">
                {action.requiresPermission.join(", ")}
              </span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={() => onReject(action)}
            className="flex-1 py-2.5 px-4 rounded-xl border border-slate-700 bg-slate-900 text-slate-300 font-bold text-xs hover:bg-slate-800 transition-all flex items-center justify-center gap-1.5"
          >
            <X className="w-4 h-4" />
            <span>Reject / Deny</span>
          </button>

          <button
            onClick={() => onApprove(action)}
            className={`flex-1 py-2.5 px-4 rounded-xl font-bold text-xs text-slate-950 shadow-lg transition-all flex items-center justify-center gap-1.5 ${
              isCritical
                ? "bg-rose-500 hover:bg-rose-400 text-white shadow-rose-500/30"
                : "bg-gradient-to-r from-amber-400 to-yellow-500 hover:opacity-90 shadow-amber-500/30"
            }`}
          >
            <CheckCircle className="w-4 h-4" />
            <span>Approve & Execute</span>
          </button>
        </div>
      </div>
    </div>
  );
}
