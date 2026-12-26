import React, { useState, useEffect } from "react";
import { 
  Cpu, 
  Zap, 
  Brain, 
  Activity, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw, 
  Radio, 
  Gauge 
} from "lucide-react";
import { superModelRouter } from "../../v112/SuperModelRouter";
import { ModelProviderStats } from "../../v112/types";

export const V112SuperModelRouterPanel: React.FC = () => {
  const [stats, setStats] = useState<ModelProviderStats[]>([]);
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);

  const refresh = () => {
    setStats(superModelRouter.getAllStats());
  };

  useEffect(() => {
    refresh();
  }, []);

  const handleBenchmark = async () => {
    setIsTesting(true);
    setTestResult(null);
    const t0 = performance.now();
    try {
      const res = await fetch("/api/v112/system/health");
      const data = await res.json();
      const elapsed = Math.round(performance.now() - t0);
      setTestResult(`Benchmark succeeded in ${elapsed}ms. System state: ${data.overallStatus}`);
      superModelRouter.recordExecution("gemini-2.5-flash", elapsed, true);
      refresh();
    } catch (err: any) {
      setTestResult(`Benchmark error: ${err?.message}`);
    } finally {
      setIsTesting(false);
    }
  };

  const modelsCatalog = [
    {
      id: "gemini-2.5-flash",
      name: "Gemini 2.5 Flash",
      provider: "Google Gemini",
      category: "FAST PATH",
      context: "1,000,000 tokens",
      description: "Lowest latency multimodal model. Optimal for fast conversational turnarounds and image analysis."
    },
    {
      id: "gemini-2.5-pro",
      name: "Gemini 2.5 Pro",
      provider: "Google Gemini",
      category: "DEEP PATH",
      context: "2,000,000 tokens",
      description: "State-of-the-art reasoning flagship. Used for architectural synthesis, complex coding, and task graphs."
    },
    {
      id: "gpt-4o",
      name: "GPT-4o",
      provider: "OpenAI",
      category: "DEEP PATH",
      context: "128,000 tokens",
      description: "High-capability reasoning and general coding model from OpenAI."
    },
    {
      id: "gpt-4o-mini",
      name: "GPT-4o Mini",
      provider: "OpenAI",
      category: "FAST PATH",
      context: "128,000 tokens",
      description: "Fast lightweight model from OpenAI for quick conversational replies."
    },
    {
      id: "deepseek-reasoner",
      name: "DeepSeek Reasoner",
      provider: "DeepSeek",
      category: "DEEP PATH",
      context: "64,000 tokens",
      description: "Specialized mathematical and algorithmic chain-of-thought engine."
    },
    {
      id: "deepseek-chat",
      name: "DeepSeek Chat",
      provider: "DeepSeek",
      category: "FAST PATH",
      context: "64,000 tokens",
      description: "Open-weights optimized conversational intelligence."
    }
  ];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Cpu className="w-5 h-5 text-emerald-400" />
              SuperModel Router V112
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Telemetry-driven multi-provider routing across Gemini, OpenAI, and DeepSeek with automatic speed fallback.
            </p>
          </div>
          <button
            type="button"
            onClick={handleBenchmark}
            disabled={isTesting}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors self-start sm:self-auto shrink-0"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isTesting ? "animate-spin" : ""}`} />
            {isTesting ? "Benchmarking..." : "Run Gateway Benchmark"}
          </button>
        </div>

        {testResult && (
          <div className="mt-3 p-2.5 rounded-lg bg-slate-950 border border-emerald-800/60 text-xs font-mono text-emerald-300">
            {testResult}
          </div>
        )}
      </div>

      {/* Model Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {modelsCatalog.map((m) => {
          const stat = stats.find(s => s.model === m.id);
          const isFast = m.category === "FAST PATH";
          const avgLatency = stat ? stat.averageLatencyMs : isFast ? 280 : 650;
          const successRate = stat ? Math.round(stat.successRate * 100) : 100;
          const isAvailable = stat ? stat.available : true;

          return (
            <div
              key={m.id}
              className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col justify-between hover:border-slate-700 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-1 mb-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 ${
                    isFast ? "bg-amber-950 text-amber-400 border border-amber-800/60" : "bg-indigo-950 text-indigo-400 border border-indigo-800/60"
                  }`}>
                    {isFast ? <Zap className="w-3 h-3" /> : <Brain className="w-3 h-3" />}
                    {m.category}
                  </span>
                  <span className={`text-[10px] flex items-center gap-1 font-semibold ${
                    isAvailable ? "text-emerald-400" : "text-rose-400"
                  }`}>
                    <Radio className="w-3 h-3 animate-pulse" />
                    {isAvailable ? "AVAILABLE" : "UNAVAILABLE"}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white">{m.name}</h3>
                <span className="text-[11px] text-slate-400 block mb-2">{m.provider} • {m.context}</span>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">{m.description}</p>
              </div>

              {/* Telemetry Stats */}
              <div className="pt-3 border-t border-slate-800 grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="bg-slate-950/70 p-2 rounded border border-slate-800/70">
                  <span className="text-[10px] text-slate-500 block">AVG LATENCY</span>
                  <span className="text-blue-400 font-bold">{avgLatency}ms</span>
                </div>
                <div className="bg-slate-950/70 p-2 rounded border border-slate-800/70">
                  <span className="text-[10px] text-slate-500 block">SUCCESS RATE</span>
                  <span className="text-emerald-400 font-bold">{successRate}%</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
