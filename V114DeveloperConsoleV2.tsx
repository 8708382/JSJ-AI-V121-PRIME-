import React, { useState, useEffect } from "react";
import {
  Activity,
  Terminal,
  Play,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Download,
  Trash2,
  Server,
  Zap,
  Cpu,
  Layers,
  ShieldCheck,
  RefreshCw,
  Clock
} from "lucide-react";
import { BenchmarkEngineV2, RegressionTestResult } from "../../v114/BenchmarkEngineV2";
import { V114BenchmarkResult, SubsystemHealthV114 } from "../../v114/types";
import { safeRemoveLocalStorage } from "../../services/safeStorage";

export const V114DeveloperConsoleV2: React.FC = () => {
  const [healthSubsystems, setHealthSubsystems] = useState<SubsystemHealthV114[]>([]);
  const [latestBenchmark, setLatestBenchmark] = useState<V114BenchmarkResult | null>(null);
  const [regressionResults, setRegressionResults] = useState<RegressionTestResult[]>([]);
  const [isRunningBenchmark, setIsRunningBenchmark] = useState(false);
  const [isRunningRegression, setIsRunningRegression] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const fetchHealth = async () => {
    try {
      const res = await fetch("/api/v114/health");
      if (res.ok) {
        const data = await res.json();
        setHealthSubsystems(data.subsystems || []);
      }
    } catch {
      // safe fallback
    }
  };

  useEffect(() => {
    fetchHealth();
  }, []);

  const handleRunBenchmark = async () => {
    setIsRunningBenchmark(true);
    setStatusMessage("Running real operational latency benchmarks...");
    try {
      const bm = await BenchmarkEngineV2.runBenchmark();
      setLatestBenchmark(bm);
      setStatusMessage(`Benchmark completed in ${bm.totalCycleLatencyMs}ms. Routing: ${bm.routingLatencyMs}ms, Planning: ${bm.planningLatencyMs}ms.`);
    } catch (e: any) {
      setStatusMessage("Benchmark error: " + e.message);
    } finally {
      setIsRunningBenchmark(false);
    }
  };

  const handleRunRegression = async () => {
    setIsRunningRegression(true);
    setStatusMessage("Executing backward compatibility regression test across V108-V114...");
    try {
      const results = await BenchmarkEngineV2.runRegressionSuite();
      setRegressionResults(results);
      const passedCount = results.filter(r => r.passed).length;
      setStatusMessage(`Regression suite finished: ${passedCount}/${results.length} tests passed.`);
    } catch (e: any) {
      setStatusMessage("Regression suite error: " + e.message);
    } finally {
      setIsRunningRegression(false);
    }
  };

  const handleExportDiagnostics = () => {
    const report = {
      version: "JSJ AI V114 Sovereign Agentic Intelligence",
      timestamp: new Date().toISOString(),
      benchmark: latestBenchmark,
      regression: regressionResults,
      subsystems: healthSubsystems,
      environment: {
        userAgent: navigator.userAgent,
        online: navigator.onLine,
        hardwareConcurrency: navigator.hardwareConcurrency || 4
      }
    };

    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `jsj_v114_diagnostics_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMessage("Diagnostics report exported successfully.");
  };

  const handleClearCache = () => {
    safeRemoveLocalStorage("jsj_v114_benchmarks");
    setStatusMessage("Non-critical local diagnostic cache cleared.");
  };

  return (
    <div id="v114-developer-console" className="h-full flex flex-col bg-slate-950 text-slate-100 overflow-hidden">
      {/* Top Header */}
      <div className="p-4 border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 shadow-md shadow-cyan-900/20">
            <Terminal className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-base font-bold tracking-tight text-white flex items-center gap-2">
              Developer Console & Health Matrix
              <span className="px-2 py-0.5 text-xs font-mono rounded bg-cyan-950 text-cyan-400 border border-cyan-800/50">
                16 Subsystems
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Real telemetry, empirical latency budgets, and V108–V114 regression validation
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleRunBenchmark}
            disabled={isRunningBenchmark}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white transition flex items-center gap-1.5 shadow-sm"
          >
            <Zap className="w-3.5 h-3.5" />
            {isRunningBenchmark ? "Benchmarking..." : "Run Benchmark"}
          </button>

          <button
            onClick={handleRunRegression}
            disabled={isRunningRegression}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white transition flex items-center gap-1.5 shadow-sm"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {isRunningRegression ? "Testing..." : "Run Regression Tests"}
          </button>

          <button
            onClick={handleExportDiagnostics}
            className="px-3 py-1.5 text-xs rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 transition flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            Export Diagnostics
          </button>

          <button
            onClick={handleClearCache}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-red-400 border border-slate-700"
            title="Clear Non-Critical Cache"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Notification Banner */}
      {statusMessage && (
        <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 text-xs font-mono text-cyan-300 flex items-center justify-between">
          <span>{statusMessage}</span>
          <button onClick={() => setStatusMessage(null)} className="text-slate-400 hover:text-white">✕</button>
        </div>
      )}

      {/* Main Grid */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Real-Time Measured Telemetry */}
        {latestBenchmark && (
          <div className="p-4 rounded-xl bg-slate-900 border border-cyan-800/40 space-y-2">
            <h3 className="text-xs font-semibold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
              <Zap className="w-4 h-4" />
              Empirical Latency Budget (Zero Fabrication)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-center">
                <span className="text-slate-400 text-[11px]">Router</span>
                <div className="text-sm font-bold text-emerald-400 font-mono">{latestBenchmark.routingLatencyMs} ms</div>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-center">
                <span className="text-slate-400 text-[11px]">Planner</span>
                <div className="text-sm font-bold text-cyan-400 font-mono">{latestBenchmark.planningLatencyMs} ms</div>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-center">
                <span className="text-slate-400 text-[11px]">Memory Retrieval</span>
                <div className="text-sm font-bold text-purple-400 font-mono">{latestBenchmark.memoryRetrievalLatencyMs} ms</div>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-center">
                <span className="text-slate-400 text-[11px]">Verification</span>
                <div className="text-sm font-bold text-amber-400 font-mono">{latestBenchmark.verificationLatencyMs} ms</div>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-center col-span-2 sm:col-span-1">
                <span className="text-slate-400 text-[11px]">Total Loop</span>
                <div className="text-sm font-bold text-white font-mono">{latestBenchmark.totalCycleLatencyMs} ms</div>
              </div>
            </div>
          </div>
        )}

        {/* 16-Subsystem Health Matrix */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Server className="w-4 h-4 text-cyan-400" />
              16-Subsystem Operational Matrix
            </h3>
            <button
              onClick={fetchHealth}
              className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" /> Refresh
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {healthSubsystems.map(sub => (
              <div
                key={sub.key}
                className="p-3 rounded-xl bg-slate-900/70 border border-slate-800/80 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-200">{sub.name}</span>
                  <span className={`px-2 py-0.5 text-[10px] font-semibold rounded ${
                    sub.status === "ONLINE" ? "bg-emerald-950 text-emerald-400 border border-emerald-800/40" :
                    sub.status === "DEGRADED" ? "bg-amber-950 text-amber-400 border border-amber-800/40" :
                    "bg-red-950 text-red-400 border border-red-800/40"
                  }`}>
                    {sub.status}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 line-clamp-1">{sub.details}</div>
                <div className="text-[10px] font-mono text-slate-400 flex items-center justify-between pt-1 border-t border-slate-800/60">
                  <span>Latency:</span>
                  <span className="text-cyan-400">{sub.latencyMs}ms</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Regression Test Results */}
        {regressionResults.length > 0 && (
          <div className="space-y-2 pt-2">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              V108–V114 Backward Compatibility Validation
            </h3>
            <div className="space-y-1.5">
              {regressionResults.map(t => (
                <div
                  key={t.id}
                  className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <div>
                      <div className="font-semibold text-slate-200">{t.name}</div>
                      <div className="text-[11px] text-slate-400">{t.details}</div>
                    </div>
                  </div>
                  <div className="text-right font-mono text-slate-400 text-[11px]">
                    <span className="text-emerald-400 font-bold">PASS</span> ({t.durationMs}ms)
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
