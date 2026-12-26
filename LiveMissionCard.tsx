/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V121 — Live Mission Card
 * Compact Home card showing real persistent mission continuity.
 */

import React, { useState } from "react";
import { Brain, ArrowRight, Play, Eye, HelpCircle, ShieldAlert, CheckCircle2 } from "lucide-react";
import { LiveMissionCheckpoint } from "../types/LiveMissionMemory";

interface LiveMissionCardProps {
  checkpoint: LiveMissionCheckpoint | null;
  overallProgress?: number;
  onContinue: (checkpoint: LiveMissionCheckpoint) => void;
  onView?: () => void;
  onWhy?: () => void;
}

export const LiveMissionCard: React.FC<LiveMissionCardProps> = ({
  checkpoint,
  overallProgress = 0,
  onContinue,
  onView,
  onWhy
}) => {
  const [showWhy, setShowWhy] = useState(false);

  if (!checkpoint) {
    return null;
  }

  const goal = checkpoint.goal || "V121 Production Ready";
  const currentMilestone = checkpoint.pendingSteps[0] || checkpoint.lastVerifiedAction || "Milestone In Progress";
  const status = checkpoint.state;
  const nextAction = checkpoint.nextRecommendedAction || `Continue ${currentMilestone}`;

  const statusColor =
    status === "WAITING_APPROVAL"
      ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
      : status === "RUNNING"
      ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/40 animate-pulse"
      : status === "VERIFIED" || status === "COMPLETED"
      ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
      : status === "FAILED" || status === "BLOCKED"
      ? "bg-rose-500/20 text-rose-300 border-rose-500/40"
      : "bg-slate-700/40 text-slate-300 border-slate-600/40";

  return (
    <div
      id="live-mission-card"
      className="mb-4 p-4 rounded-2xl bg-[#071330] border border-cyan-400/40 shadow-[0_0_25px_rgba(0,229,255,0.14)] text-left space-y-3 transition-all hover:border-cyan-400/60"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-cyan-500/20 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-xl bg-cyan-950/90 border border-cyan-400/50 flex items-center justify-center text-cyan-300 shadow-sm">
            <Brain className="w-4 h-4 text-cyan-300 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-black text-white uppercase tracking-wider">
                Live Mission
              </span>
              <span className="px-1.5 py-0.2 text-[8.5px] font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 rounded">
                CONTINUITY
              </span>
            </div>
          </div>
        </div>

        <span className={`px-2 py-0.5 text-[9px] font-mono font-bold rounded-full border uppercase tracking-wider ${statusColor}`}>
          {status}
        </span>
      </div>

      {/* Goal & Progress */}
      <div className="space-y-1.5 text-xs">
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-bold text-white text-sm truncate">{goal}</span>
          <span className="font-mono text-cyan-300 text-xs font-semibold">{overallProgress}%</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-[#050C22] h-1.5 rounded-full overflow-hidden border border-cyan-500/20">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500"
            style={{ width: `${Math.max(overallProgress, 5)}%` }}
          />
        </div>

        {/* Current & Next Milestone Box */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 font-mono text-[10.5px]">
          <div className="p-2 rounded-xl bg-[#050C22] border border-blue-500/20">
            <span className="text-slate-400 block text-[9px] uppercase">Current Milestone:</span>
            <span className="text-zinc-200 font-medium truncate block mt-0.5">{currentMilestone}</span>
          </div>

          <div className="p-2 rounded-xl bg-[#050C22] border border-blue-500/20">
            <span className="text-cyan-400 block text-[9px] uppercase">Recommended Next:</span>
            <span className="text-cyan-200 font-medium truncate block mt-0.5 flex items-center gap-1">
              <ArrowRight className="w-3 h-3 text-cyan-400 shrink-0" />
              <span className="truncate">{nextAction}</span>
            </span>
          </div>
        </div>

        {/* Inline Why Explanation if toggled */}
        {showWhy && (
          <div className="p-2.5 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-[11px] text-cyan-200 font-sans leading-relaxed">
            <span className="font-bold text-cyan-300 block mb-0.5">Why this milestone?</span>
            Milestone dependencies aur truth verification evidence validate ho chuki hain. Safe continuity ke mutabiq next pending action execute karna recommended hai.
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2 pt-1">
        <button
          type="button"
          onClick={() => onContinue(checkpoint)}
          className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-xs shadow-md shadow-cyan-950/40 transition active:scale-95 cursor-pointer"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Continue</span>
        </button>

        {onView && (
          <button
            type="button"
            onClick={onView}
            className="py-1.5 px-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 font-medium text-xs border border-slate-700/60 transition flex items-center gap-1 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>View</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => {
            setShowWhy(!showWhy);
            onWhy?.();
          }}
          className="py-1.5 px-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 font-medium text-xs border border-slate-700/60 transition flex items-center gap-1 cursor-pointer"
        >
          <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
          <span>Why?</span>
        </button>
      </div>
    </div>
  );
};
