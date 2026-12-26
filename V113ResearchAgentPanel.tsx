/**
 * JSJ AI V113 — V113ResearchAgentPanel
 * Live Grounded Research Agent interface with source citations, conflict detection, and fact verification.
 */

import React, { useState } from "react";
import {
  Search,
  BookOpen,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
  CheckCircle,
  Clock,
  Sparkles,
  Layers
} from "lucide-react";
import { researchAgent } from "../../v113/ResearchAgent";
import { ResearchReport } from "../../v113/types";

export const V113ResearchAgentPanel: React.FC = () => {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<ResearchReport | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const res = await researchAgent.research(query.trim());
      setReport(res);
    } catch (err) {
      console.error("Research failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const sampleQueries = [
    "Latest developments in Quantum Computing 2026",
    "Compare React 19 vs Next.js App Router architectures",
    "Verify health benefits of Mediterranean Diet with citations"
  ];

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 rounded-xl border border-slate-800/80 shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-400" />
            Live Research Agent V113
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Grounded multi-source research • Real citations • Conflict detection • Fact verification
          </p>
        </div>
        {report && (
          <span className="px-2.5 py-1 rounded-full bg-indigo-950 border border-indigo-700 text-xs text-indigo-300 font-mono">
            {report.latencyMs}ms Latency
          </span>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Search Input Form */}
        <form onSubmit={handleSearch} className="relative">
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 shadow-inner focus-within:border-indigo-500">
            <Search className="w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter a research topic, claim, or architectural comparison..."
              disabled={loading}
              className="flex-1 bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs font-semibold rounded-lg transition-all shadow-md flex items-center gap-1.5"
            >
              {loading ? (
                <>
                  <Sparkles className="w-3.5 h-3.5 animate-spin" />
                  Researching...
                </>
              ) : (
                <>
                  <Search className="w-3.5 h-3.5" />
                  Execute Research
                </>
              )}
            </button>
          </div>

          {/* Preset Prompts */}
          <div className="flex flex-wrap gap-2 mt-3 items-center text-xs">
            <span className="text-slate-500">Suggested:</span>
            {sampleQueries.map((q, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setQuery(q)}
                className="px-2.5 py-1 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors text-[11px]"
              >
                {q}
              </button>
            ))}
          </div>
        </form>

        {/* Research Report Display */}
        {report && (
          <div className="space-y-5 animate-fadeIn">
            {/* Top Metrics Banner */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                <span className="text-xs text-slate-400">Confidence Tier</span>
                <div className="text-lg font-bold text-emerald-400 mt-1 flex items-center gap-1.5">
                  <ShieldCheck className="w-5 h-5" />
                  {report.confidence} CONFIDENCE
                </div>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                <span className="text-xs text-slate-400">Verified Sources</span>
                <div className="text-lg font-bold text-cyan-400 mt-1">
                  {report.sources.length} Authoritative Records
                </div>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                <span className="text-xs text-slate-400">Conflicting Claims</span>
                <div className="text-lg font-bold text-amber-400 mt-1">
                  {report.conflictingClaims.length === 0 ? "0 (Consensus Reached)" : `${report.conflictingClaims.length} Detected`}
                </div>
              </div>
            </div>

            {/* Structured Summary */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <h3 className="text-sm font-semibold text-slate-200 mb-2 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-indigo-400" />
                Executive Synthesis
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
                {report.summary}
              </p>
            </div>

            {/* Verified Facts & Uncertainties */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                <h4 className="text-xs font-semibold text-emerald-400 mb-2 flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4" />
                  Verified Grounded Facts
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {report.facts.map((fact, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-emerald-500 font-bold">•</span>
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                <h4 className="text-xs font-semibold text-amber-400 mb-2 flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4" />
                  Uncertainties & Bounded Limits
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {report.uncertainties.length === 0 ? (
                    <li className="text-slate-500 italic">No major uncertainties detected for this query.</li>
                  ) : (
                    report.uncertainties.map((unc, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-amber-500 font-bold">•</span>
                        <span>{unc}</span>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            </div>

            {/* Sources & Real Citations */}
            {report.sources.length > 0 && (
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <h3 className="text-sm font-semibold text-slate-200 mb-3 flex items-center gap-2">
                  <ExternalLink className="w-4 h-4 text-cyan-400" />
                  Primary Sources & Grounding Citations
                </h3>
                <div className="space-y-2">
                  {report.sources.map((source, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex items-start justify-between gap-3"
                    >
                      <div className="flex-1">
                        <span className="text-xs font-semibold text-slate-200 block">
                          [{idx + 1}] {source.title}
                        </span>
                        <p className="text-xs text-slate-400 mt-1">{source.snippet}</p>
                      </div>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noreferrer"
                        className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-400 text-xs font-mono flex items-center gap-1 transition-colors shrink-0"
                      >
                        Visit <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
