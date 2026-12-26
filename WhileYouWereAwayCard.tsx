/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V121 — While You Were Away Card
 * Clean, truthful session handoff card. Never fabricates activity.
 */

import React, { useState } from "react";
import { Clock, CheckCircle2, AlertTriangle, XCircle, ArrowRight, X } from "lucide-react";
import { WhileYouWereAwaySummary } from "../types/LiveMissionMemory";

interface WhileYouWereAwayCardProps {
  summary: WhileYouWereAwaySummary | null;
  onExecuteRecommendation?: (action: string) => void;
  onDismiss?: () => void;
}

export const WhileYouWereAwayCard: React.FC<WhileYouWereAwayCardProps> = ({
  summary,
  onExecuteRecommendation,
  onDismiss
}) => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed || !summary) {
    return null;
  }

  // If nothing changed, we display a gentle minimal banner or skip
  if (!summary.hasUpdates) {
    return (
      <div
        id="while-away-minimal"
        className="mb-4 p-3 rounded-2xl bg-zinc-900/60 border border-zinc-800 text-left flex items-center justify-between text-xs text-slate-400"
      >
        <div className="flex items-center gap-2">
          <Clock className="w-3.5 h-3.5 text-slate-500" />
          <span>Nothing changed since your last session ({summary.elapsedHours}h ago).</span>
        </div>
        <button
          type="button"
          onClick={() => {
            setDismissed(true);
            onDismiss?.();
          }}
          className="text-slate-500 hover:text-slate-300 p-1"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div
      id="while-you-were-away-card"
      className="mb-4 p-4 rounded-2xl bg-gradient-to-r from-[#071330] via-[#0A1A42] to-[#071330] border border-cyan-400/40 shadow-[0_0_25px_rgba(0,229,255,0.15)] text-left space-y-3 transition-all animate-fadeIn"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-cyan-500/20 pb-2">
        <div className="flex items-center gap-2">
          <span className="text-base">👋</span>
          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-wider">
              While You Were Away
            </h4>
            <span className="text-[9px] font-mono text-cyan-300">
              Session continuity &bull; {summary.elapsedHours}h elapsed
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setDismissed(true);
            onDismiss?.();
          }}
          className="text-slate-400 hover:text-white p-1 rounded-lg transition"
          title="Dismiss"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Changes list */}
      <div className="space-y-1.5 text-xs font-mono">
        {summary.completedMilestones.map((m, idx) => (
          <div key={`comp_${idx}`} className="flex items-center gap-2 text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{m} completed</span>
          </div>
        ))}

        {summary.testsVerifiedCount > 0 && (
          <div className="flex items-center gap-2 text-cyan-300">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>{summary.testsVerifiedCount} tests verified</span>
          </div>
        )}

        {summary.pendingApprovalsCount > 0 && (
          <div className="flex items-center gap-2 text-amber-400 font-semibold">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0 animate-pulse" />
            <span>{summary.pendingApprovalsCount} approval pending</span>
          </div>
        )}

        {summary.failedTests.map((f, idx) => (
          <div key={`fail_${idx}`} className="flex items-center gap-2 text-rose-400">
            <XCircle className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{f}</span>
          </div>
        ))}
      </div>

      {/* Recommended Action */}
      {summary.recommendedAction && (
        <div className="pt-2 border-t border-cyan-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="text-[11px] text-slate-300">
            <span className="text-slate-400 text-[9px] uppercase block font-mono">Recommended:</span>
            <span className="font-semibold text-white flex items-center gap-1 mt-0.5">
              <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
              {summary.recommendedAction}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onExecuteRecommendation?.(summary.recommendedAction)}
            className="py-1.5 px-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-xs shadow-md shadow-cyan-950/40 transition active:scale-95 cursor-pointer whitespace-nowrap"
          >
            Review &amp; Proceed
          </button>
        </div>
      )}
    </div>
  );
};
