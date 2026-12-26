/**
 * JSJ AI V113 — V113MultiModelCompPanel
 * Multi-Model Competition & Consensus Panel.
 * Compares answers from Gemini 2.5, GPT-4o, and Claude, scoring semantic agreement and selecting the optimal response.
 */

import React, { useState } from "react";
import {
  GitCompare,
  Trophy,
  Sparkles,
  Zap,
  CheckCircle2,
  Clock,
  Layers,
  Scale
} from "lucide-react";
import { multiModelCompetition } from "../../v113/MultiModelCompetition";
import { ModelCompetitionResult } from "../../v113/types";

export const V113MultiModelCompPanel: React.FC = () => {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ModelCompetitionResult | null>(null);

  const handleCompete = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    try {
      const res = await multiModelCompetition.compete(prompt.trim());
      setResult(res);
    } catch (err) {
      console.error("Competition error:", err);
    } finally {
      setLoading(false);
    }
  };

  const samplePrompts = [
    "Explain quantum entanglement simply for an undergraduate",
    "Compare Monolithic vs Microfrontend architecture trade-offs",
    "Draft a production-grade rate limiter algorithm in TypeScript"
  ];

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 rounded-xl border border-slate-800/80 shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
            <Scale className="w-5 h-5 text-indigo-400" />
            Multi-Model Competition & Consensus V113
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Parallel multi-provider dispatch • Semantic consensus scoring • Automated winner selection
          </p>
        </div>
        {result && (
          <span className="px-3 py-1 rounded-full bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 font-mono font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {Math.round(result.consensusScore * 100)}% Consensus
          </span>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Input Form */}
        <form onSubmit={handleCompete} className="space-y-3">
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 focus-within:border-indigo-500">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Enter complex inquiry for multi-model verification..."
              disabled={loading}
              className="flex-1 bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !prompt.trim()}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs font-semibold rounded-lg transition-all shadow-md flex items-center gap-1.5"
            >
              {loading ? (
                <>
                  <Sparkles className="w-3.5 h-3.5 animate-spin" />
                  Dispatching Models...
                </>
              ) : (
                <>
                  <GitCompare className="w-3.5 h-3.5" />
                  Run Competition
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap gap-2 items-center text-xs">
            <span className="text-slate-500">Try:</span>
            {samplePrompts.map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setPrompt(p)}
                className="px-2.5 py-1 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-slate-200 text-[11px]"
              >
                {p}
              </button>
            ))}
          </div>
        </form>

        {/* Results Visualizer */}
        {result && (
          <div className="space-y-6 animate-fadeIn">
            {/* Winner Banner */}
            <div className="p-5 rounded-xl bg-gradient-to-r from-indigo-950/80 to-purple-950/80 border border-indigo-500/50 shadow-xl">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                  <Trophy className="w-5 h-5 fill-current" />
                  <span>WINNER: {result.winner.provider.toUpperCase()} ({result.winner.model})</span>
                </div>
                <div className="flex items-center gap-3 text-xs font-mono">
                  <span className="text-cyan-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {result.winner.latencyMs}ms
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-900/60 text-emerald-300 border border-emerald-700/60 font-bold">
                    Score: {result.winner.score}/100
                  </span>
                </div>
              </div>
              <p className="text-sm text-slate-200 whitespace-pre-wrap leading-relaxed font-sans">
                {result.winner.reply}
              </p>
              <p className="text-xs text-indigo-300/80 mt-3 pt-3 border-t border-indigo-900/60 italic">
                {result.comparisonAnalysis}
              </p>
            </div>

            {/* Candidates Side-by-Side Grid */}
            <div>
              <h3 className="text-sm font-semibold text-slate-200 mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                All Evaluated Model Candidates ({result.candidates.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {result.candidates.map((cand, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl border flex flex-col justify-between ${
                      cand.provider === result.winner.provider
                        ? "bg-slate-900 border-indigo-500/80"
                        : "bg-slate-950 border-slate-800"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold font-mono text-slate-200">
                          {cand.provider.toUpperCase()} • {cand.model}
                        </span>
                        <span className="text-xs font-mono text-cyan-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {cand.latencyMs}ms
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 whitespace-pre-wrap leading-relaxed">
                        {cand.reply}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                      <span className="text-slate-500">Confidence: {Math.round(cand.confidence * 100)}%</span>
                      <span className="font-mono text-indigo-400 font-bold">Score: {cand.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
