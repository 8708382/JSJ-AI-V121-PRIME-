/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V121 — Executive Brain Compact Card
 * Concise, non-overwhelming decision-support card for Home screen.
 */

import React, { useState } from "react";
import { Brain, ArrowRight, HelpCircle, ShieldAlert, Sparkles, CheckCircle2 } from "lucide-react";
import { ExecutiveAssessment, ExecutiveBrainRecommendation } from "../types/ExecutiveAssessment";

interface ExecutiveBrainCardProps {
  assessment: ExecutiveAssessment | null;
  recommendation: ExecutiveBrainRecommendation | null;
  onExecutePrimaryAction: (action: string) => void;
  onViewPlan?: () => void;
  onWhyClick?: () => void;
}

export const ExecutiveBrainCard: React.FC<ExecutiveBrainCardProps> = ({
  assessment,
  recommendation,
  onExecutePrimaryAction,
  onViewPlan,
  onWhyClick
}) => {
  const [showExplanation, setShowExplanation] = useState(false);

  if (!assessment && !recommendation) {
    return null; // Keep Home clean when idle
  }

  const missionTitle = assessment?.goal || "Autonomous Task Execution";
  const priority = assessment?.priority || recommendation?.priority || "NORMAL";
  const risk = assessment?.risk || recommendation?.risk || "LOW";
  const nextAction = recommendation?.primaryAction || assessment?.recommendedNextAction || "Analyze next step";
  const whyExplanation = recommendation?.whyExplanation || assessment?.whyExplanation;
  const explainBefore = recommendation?.explainBeforeDoing || assessment?.explainBeforeDoing;

  const priorityColor =
    priority === "URGENT"
      ? "bg-rose-500/20 text-rose-400 border-rose-500/40"
      : priority === "IMPORTANT"
      ? "bg-amber-500/20 text-amber-400 border-amber-500/40"
      : priority === "LOW"
      ? "bg-slate-500/20 text-slate-400 border-slate-500/40"
      : "bg-cyan-500/20 text-cyan-400 border-cyan-500/40";

  const riskColor =
    risk === "CRITICAL" || risk === "HIGH"
      ? "text-rose-400"
      : risk === "MEDIUM"
      ? "text-amber-400"
      : "text-emerald-400";

  return (
    <div
      id="executive-brain-card"
      className="mb-4 p-4 rounded-2xl bg-zinc-900/90 border border-cyan-500/30 backdrop-blur-md shadow-lg shadow-cyan-950/20 transition-all hover:border-cyan-500/50"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center text-cyan-300">
            <Brain className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-zinc-100 tracking-wide uppercase">
                JSJ Executive Brain
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-medium rounded-full bg-cyan-950 border border-cyan-500/40 text-cyan-400">
                Decision Support
              </span>
            </div>
          </div>
        </div>

        {/* Priority Badge */}
        <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full border uppercase tracking-wider ${priorityColor}`}>
          {priority}
        </span>
      </div>

      {/* Goal / Mission Details */}
      <div className="space-y-1.5 text-xs">
        <div className="flex items-baseline justify-between text-zinc-300">
          <span className="text-zinc-400">Goal:</span>
          <span className="font-medium text-zinc-200 truncate max-w-[220px]">{missionTitle}</span>
        </div>

        {assessment?.currentState && (
          <div className="flex items-center justify-between text-zinc-300">
            <span className="text-zinc-400">State:</span>
            <span className="font-mono text-[11px] text-cyan-300 uppercase">{assessment.currentState}</span>
          </div>
        )}

        {/* Next Recommendation */}
        <div className="mt-2 p-2.5 rounded-xl bg-zinc-950/60 border border-zinc-800">
          <div className="flex items-center justify-between text-[11px] text-zinc-400 mb-1">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-cyan-400" />
              <span>Recommended Next Action:</span>
            </span>
            <span className={`text-[10px] font-semibold uppercase ${riskColor}`}>
              Risk: {risk}
            </span>
          </div>
          <div className="text-xs font-medium text-white flex items-center gap-1.5">
            <ArrowRight className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span className="truncate">{nextAction}</span>
          </div>

          {/* Explain before doing hint */}
          {explainBefore && (
            <p className="mt-1.5 text-[11px] text-zinc-400 italic border-t border-zinc-800/80 pt-1 leading-snug">
              &ldquo;{explainBefore}&rdquo;
            </p>
          )}
        </div>

        {/* Inline Why Explanation if toggled */}
        {showExplanation && whyExplanation && (
          <div className="mt-2 p-2.5 rounded-xl bg-cyan-950/30 border border-cyan-500/30 text-[11px] text-cyan-200 leading-relaxed">
            <div className="font-semibold text-cyan-400 mb-0.5 flex items-center gap-1">
              <HelpCircle className="w-3 h-3" />
              <span>Why this action?</span>
            </div>
            {whyExplanation}
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="mt-3 flex items-center gap-2 pt-2 border-t border-zinc-800/60">
        <button
          id="btn-executive-continue"
          onClick={() => onExecutePrimaryAction(nextAction)}
          className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-medium text-xs shadow-md shadow-cyan-950/40 active:scale-95 transition-all"
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Execute Next Action</span>
        </button>

        {whyExplanation && (
          <button
            id="btn-executive-why"
            onClick={() => {
              setShowExplanation(!showExplanation);
              onWhyClick?.();
            }}
            className="py-1.5 px-2.5 rounded-xl bg-zinc-800/80 hover:bg-zinc-700/80 text-zinc-300 font-medium text-xs border border-zinc-700/60 transition-colors flex items-center gap-1"
            title="Why this action?"
          >
            <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
            <span>Why?</span>
          </button>
        )}

        {onViewPlan && (
          <button
            id="btn-executive-view-plan"
            onClick={onViewPlan}
            className="py-1.5 px-2.5 rounded-xl bg-zinc-800/80 hover:bg-zinc-700/80 text-zinc-300 font-medium text-xs border border-zinc-700/60 transition-colors"
          >
            Plan
          </button>
        )}
      </div>
    </div>
  );
};
