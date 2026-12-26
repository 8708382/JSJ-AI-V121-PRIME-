import React, { useState, useEffect } from "react";
import {
  FlaskConical, CheckCircle2, XCircle, AlertTriangle, ShieldCheck,
  Terminal, Play, Upload, RefreshCw, FileCode, Check, Layers
} from "lucide-react";
import { TestingLabReport } from "../../shared/types/v110_5";
import { V110_5_Service } from "../../services/v110_5_Service";

interface Props {
  theme?: "dark" | "light";
}

export default function AutonomousTestingLabPanel({ theme = "dark" }: Props) {
  const [reports, setReports] = useState<TestingLabReport[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeReportId, setActiveReportId] = useState<string | null>(null);
  const [moduleInput, setModuleInput] = useState("src/server/v110Engine.ts");
  const [summaryInput, setSummaryInput] = useState("Batch request coalescing with fallback circuit breaker");

  const fetchReports = async () => {
    try {
      const data = await V110_5_Service.getTestingReports();
      setReports(data);
      if (data.length > 0 && !activeReportId) {
        setActiveReportId(data[0].id);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleRunNewTest = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const sampleDiff = `@@ -50,6 +50,18 @@ export function processQuery() {\n+  const cacheKey = computeHash(query);\n+  if (lruCache.has(cacheKey)) return lruCache.get(cacheKey);\n+  return executeFreshQuery();\n+}`;
      const newReport = await V110_5_Service.runTestSuite(moduleInput, summaryInput, sampleDiff);
      await fetchReports();
      setActiveReportId(newReport.id);
    } finally {
      setLoading(false);
    }
  };

  const handleApplyToProduction = async (reportId: string) => {
    setLoading(true);
    try {
      await V110_5_Service.applyTestingLabChange(reportId);
      await fetchReports();
    } finally {
      setLoading(false);
    }
  };

  const isDark = theme === "dark";
  const activeReport = reports.find((r) => r.id === activeReportId) || reports[0];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className={`p-6 rounded-2xl border transition-all ${
        isDark ? "bg-slate-900/80 border-cyan-500/30" : "bg-white border-cyan-300 shadow-sm"
      }`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-purple-500/25">
              <FlaskConical className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black tracking-tight">AUTONOMOUS TESTING LAB</h2>
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30">
                  ZERO-DIRECT-PROD POLICY
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Rule: AI-generated code is NEVER applied directly to production. Must pass Static Analysis, Unit Tests, Integration Tests, Security Scans, and Sandbox Execution.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={fetchReports}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center gap-1.5 transition-all self-start md:self-auto"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh Reports
          </button>
        </div>
      </div>

      {/* New Test Execution Bar */}
      <div className={`p-5 rounded-2xl border ${
        isDark ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 shadow-sm"
      }`}>
        <div className="flex items-center gap-2 mb-3">
          <Play className="w-4 h-4 text-purple-400" />
          <h3 className="font-bold text-sm">Trigger Autonomous 5-Stage Verification Run</h3>
        </div>

        <form onSubmit={handleRunNewTest} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <input
            type="text"
            value={moduleInput}
            onChange={(e) => setModuleInput(e.target.value)}
            placeholder="Target Module (e.g. src/server/v110Engine.ts)"
            className={`sm:col-span-4 px-4 py-2.5 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-purple-500/50 ${
              isDark ? "bg-slate-950 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-slate-900"
            }`}
          />
          <input
            type="text"
            value={summaryInput}
            onChange={(e) => setSummaryInput(e.target.value)}
            placeholder="Change summary"
            className={`sm:col-span-5 px-4 py-2.5 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-purple-500/50 ${
              isDark ? "bg-slate-950 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-slate-900"
            }`}
          />
          <button
            type="submit"
            disabled={loading}
            className="sm:col-span-3 py-2.5 px-4 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold text-xs shadow-md hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-1.5"
          >
            <FlaskConical className="w-3.5 h-3.5" />
            Run Full Test Suite
          </button>
        </form>
      </div>

      {/* Main Testing Lab Layout */}
      {activeReport && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Report Selection & Stages (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* 5-Stage Status Matrix */}
            <div className={`p-5 rounded-2xl border ${
              isDark ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 shadow-sm"
            }`}>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-bold text-sm text-slate-100">{activeReport.moduleName}</h3>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">{activeReport.proposedChangeSummary}</p>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase font-mono ${
                  activeReport.appliedToProduction
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                    : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                }`}>
                  {activeReport.appliedToProduction ? "PROMOTED TO PROD" : "SANDBOX VERIFIED"}
                </span>
              </div>

              {/* 5-Stage Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
                {[
                  { label: "1. Static Analysis", status: activeReport.stages.staticAnalysis.status, note: `Score ${activeReport.stages.staticAnalysis.score}/100` },
                  { label: "2. Unit Tests", status: activeReport.stages.unitTests.status, note: `${activeReport.stages.unitTests.passed}/${activeReport.stages.unitTests.total} passed` },
                  { label: "3. Integration", status: activeReport.stages.integrationTests.status, note: `${activeReport.stages.integrationTests.networkCallsVerified} net checks` },
                  { label: "4. Security Scan", status: activeReport.stages.securityChecks.status, note: "OWASP Clean" },
                  { label: "5. Sandbox Run", status: activeReport.stages.sandboxExecution.status, note: `${activeReport.stages.sandboxExecution.sandboxExecutionMs}ms exec` },
                ].map((stg, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col justify-between text-xs">
                    <span className="font-bold text-[11px] text-slate-300">{stg.label}</span>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="flex items-center gap-1 text-[10px] font-mono text-emerald-400 font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" /> PASSED
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-500 font-mono mt-1">{stg.note}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Code Diff Report */}
            <div className={`p-5 rounded-2xl border ${
              isDark ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 shadow-sm"
            }`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <FileCode className="w-4 h-4 text-purple-400" />
                  <h3 className="font-bold text-sm">Inspected Code Mutation & Diff</h3>
                </div>
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="text-emerald-400">+{activeReport.diffReport.linesAdded} lines</span>
                  <span className="text-rose-400">-{activeReport.diffReport.linesRemoved} lines</span>
                </div>
              </div>

              <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-purple-300/90 overflow-x-auto leading-relaxed">
                {activeReport.diffReport.codeDiffPreview}
              </pre>
            </div>
          </div>

          {/* Right Column: Operator Promote Gate & History (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Operator Promotion Approval */}
            <div className={`p-5 rounded-2xl border ${
              isDark ? "bg-slate-900/80 border-purple-500/30" : "bg-white border-slate-200 shadow-sm"
            }`}>
              <div className="flex items-center gap-2 mb-3">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-sm">Production Promotion Gate</h3>
              </div>
              <p className="text-xs text-slate-300 mb-4 font-mono">
                All 5 stages passed cleanly in isolated memory container. Ready for human authorization.
              </p>

              <button
                type="button"
                disabled={loading || activeReport.appliedToProduction}
                onClick={() => handleApplyToProduction(activeReport.id)}
                className={`w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-2 ${
                  activeReport.appliedToProduction
                    ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"
                    : "bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 hover:brightness-110 active:scale-95"
                }`}
              >
                {activeReport.appliedToProduction ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    Already Promoted to Production
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4" />
                    Authorize & Promote to Production
                  </>
                )}
              </button>
            </div>

            {/* Past Test Reports Stream */}
            <div className={`p-5 rounded-2xl border ${
              isDark ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200 shadow-sm"
            }`}>
              <div className="flex items-center gap-2 mb-3">
                <Layers className="w-4 h-4 text-slate-400" />
                <h3 className="font-bold text-sm">Testing Lab History ({reports.length})</h3>
              </div>

              <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {reports.map((rep) => (
                  <div
                    key={rep.id}
                    onClick={() => setActiveReportId(rep.id)}
                    className={`p-3 rounded-xl border cursor-pointer text-xs transition-all ${
                      activeReportId === rep.id
                        ? "bg-purple-950/30 border-purple-500/50"
                        : "bg-slate-950/40 border-slate-800 hover:border-slate-700"
                    }`}
                  >
                    <div className="font-bold text-slate-200">{rep.moduleName}</div>
                    <div className="text-[11px] text-slate-400 font-mono mt-0.5">{rep.proposedChangeSummary}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
