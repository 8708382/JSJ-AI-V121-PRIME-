import React, { useState, useEffect } from "react";
import { 
  Eye, Scan, AlertTriangle, CheckCircle2, ShieldCheck, 
  Terminal, Sparkles, RefreshCw, Check, ArrowRight, Layers, 
  MousePointer, FileCode2, Bug
} from "lucide-react";
import { ScreenAnalysisResult } from "../../shared/types/v110_3";
import { V110_3_Service } from "../../services/v110_3_Service";

interface Props {
  theme: "dark" | "light";
}

export default function ScreenAppIntelligencePanel({ theme }: Props) {
  const [analysis, setAnalysis] = useState<ScreenAnalysisResult | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [executionMsg, setExecutionMsg] = useState<string | null>(null);

  const loadAnalysis = async () => {
    try {
      const data = await V110_3_Service.getScreenAnalysis();
      setAnalysis(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadAnalysis();
  }, []);

  const handleTriggerAnalysis = async () => {
    setAnalyzing(true);
    setExecutionMsg(null);
    try {
      const res = await V110_3_Service.analyzeScreenCapture("captured_frame");
      setAnalysis(res);
    } catch (err) {
      console.error(err);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleConfirmFix = async () => {
    try {
      const res = await V110_3_Service.confirmScreenFix();
      setExecutionMsg(res.message);
      loadAnalysis();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`p-6 rounded-2xl border transition-all ${
        theme === "dark"
          ? "bg-gradient-to-r from-slate-900 via-teal-950/30 to-slate-900 border-teal-800/40 shadow-xl"
          : "bg-gradient-to-r from-white via-teal-50 to-white border-teal-200 shadow-sm"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center text-slate-950 shadow-lg shadow-teal-500/20">
              <Eye className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-teal-500/20 text-teal-300 border border-teal-500/30">
                  SCREEN & APP INTELLIGENCE
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-400 text-slate-950">
                  ACCESSIBILITY & OCR DETECTOR
                </span>
              </div>
              <h2 className="text-xl font-black tracking-tight mt-1 text-white">
                Vision & UI Automator Co-Pilot
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                Real-time viewport inspection. "Bhai screen dekho kya issue hai?" Identifies broken elements, forms, and stacktraces, and executes verified fixes under user confirmation.
              </p>
            </div>
          </div>

          <button
            onClick={handleTriggerAnalysis}
            disabled={analyzing}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-400 to-emerald-500 text-slate-950 font-bold text-xs shadow flex items-center gap-2 hover:opacity-90 transition-all disabled:opacity-50"
          >
            <Scan className={`w-4 h-4 ${analyzing ? "animate-spin" : ""}`} />
            <span>Scan Current Viewport</span>
          </button>
        </div>
      </div>

      {analysis && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Viewport Simulation & Detected Element Overlays (7 cols) */}
          <div className={`lg:col-span-7 p-5 rounded-2xl border ${
            theme === "dark" ? "bg-slate-900/90 border-slate-800" : "bg-white border-zinc-200 shadow-sm"
          } space-y-4`}>
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-teal-400 flex items-center gap-2">
                <MousePointer className="w-4 h-4" />
                <span>Simulated Viewport & Bounding Box Overlays</span>
              </h3>
              <span className="text-[10px] font-mono text-slate-400">
                {analysis.elements.length} Interactive Elements Mapped
              </span>
            </div>

            {/* Viewport Box */}
            <div className="relative aspect-video w-full rounded-xl bg-slate-950 border border-slate-800 overflow-hidden flex flex-col justify-between p-4">
              {/* Top status bar mock */}
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pb-2 border-b border-slate-800">
                <span>JSJ AI Android Bridge • Viewport Stream</span>
                <span>Active Activity: {analysis.appName}</span>
              </div>

              {/* Center issue mockup */}
              <div className="p-4 rounded-lg bg-rose-950/40 border border-rose-500/50 max-w-md mx-auto my-auto space-y-2 text-center">
                <div className="flex items-center justify-center gap-2 text-rose-400 font-bold text-xs">
                  <Bug className="w-4 h-4" />
                  <span>{analysis.proposedFix.title}</span>
                </div>
                <p className="text-[11px] text-slate-300 font-mono">
                  {analysis.proposedFix.description}
                </p>
                <div className="inline-block px-2.5 py-0.5 rounded bg-rose-500/20 text-rose-300 font-mono text-[10px]">
                  Risk: {analysis.proposedFix.risk.toUpperCase()}
                </div>
              </div>

              {/* Bottom element map bar */}
              <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400 pt-2 border-t border-slate-800 overflow-x-auto">
                {analysis.elements.map((el) => (
                  <span key={el.id} className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-teal-300 whitespace-nowrap">
                    [{el.type}] {el.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Extracted Text Details */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                OCR Extracted Text Buffer:
              </span>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300">
                {analysis.ocrDetectedText.join(" • ")}
              </div>
            </div>
          </div>

          {/* Issue Breakdown & Confirmation Gate (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            {/* Identified Issue Card */}
            <div className="p-5 rounded-2xl bg-slate-900 border border-amber-500/40 space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  ISSUE DETECTED ({analysis.proposedFix.risk.toUpperCase()})
                </span>
                <span className="text-xs font-mono font-bold text-slate-400">
                  Screen ID: #{analysis.screenId}
                </span>
              </div>

              <h4 className="font-bold text-sm text-white">
                {analysis.identifiedIntent}
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                {analysis.proposedFix.description}
              </p>
            </div>

            {/* Suggested Remediation Action */}
            <div className="p-5 rounded-2xl bg-slate-900 border border-teal-500/40 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-teal-400 uppercase">
                  Automated Fix Proposal
                </span>
                <Sparkles className="w-4 h-4 text-teal-400" />
              </div>

              <div className="p-3 rounded-xl bg-slate-950 font-mono text-xs text-teal-300">
                Action: <span className="font-bold text-white">{analysis.proposedFix.title}</span>
                <div className="text-[11px] text-slate-400 mt-1">
                  Script: {analysis.proposedFix.actionScript}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  Sovereign Human Confirmation Rule: This fix modifies Android Bridge code and requires operator consent before execution.
                </span>
              </div>

              {executionMsg ? (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 font-mono flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{executionMsg}</span>
                </div>
              ) : (
                <button
                  onClick={handleConfirmFix}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-teal-400 to-emerald-500 hover:opacity-90 text-slate-950 font-bold text-xs shadow flex items-center justify-center gap-2 transition-all"
                >
                  <Check className="w-4 h-4" />
                  <span>Confirm & Execute Fix</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
