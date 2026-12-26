import React, { useState, useEffect } from "react";
import { 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  RefreshCw, 
  Cpu, 
  Brain, 
  Database, 
  HardDrive, 
  Image as ImageIcon, 
  Eye, 
  Mic, 
  Smartphone, 
  Layers, 
  ShieldCheck, 
  Radio 
} from "lucide-react";
import { diagnosticsEngineV112 } from "../../v112/DiagnosticsEngineV112";
import { System11HealthReport, Subsystem11Id } from "../../v112/types";

export const V112HealthMatrixPanel: React.FC = () => {
  const [report, setReport] = useState<System11HealthReport | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchHealth = async () => {
    setLoading(true);
    try {
      const data = await diagnosticsEngineV112.getHealthReport();
      setReport(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHealth();
    const interval = setInterval(fetchHealth, 8000);
    return () => clearInterval(interval);
  }, []);

  const getSubsystemIcon = (id: Subsystem11Id) => {
    switch (id) {
      case "ai_router": return <Cpu className="w-4 h-4 text-emerald-400" />;
      case "cognitive_core": return <Brain className="w-4 h-4 text-indigo-400" />;
      case "memory": return <Database className="w-4 h-4 text-cyan-400" />;
      case "storage": return <HardDrive className="w-4 h-4 text-purple-400" />;
      case "image": return <ImageIcon className="w-4 h-4 text-pink-400" />;
      case "vision": return <Eye className="w-4 h-4 text-amber-400" />;
      case "voice": return <Mic className="w-4 h-4 text-blue-400" />;
      case "device": return <Smartphone className="w-4 h-4 text-teal-400" />;
      case "tasks": return <Layers className="w-4 h-4 text-violet-400" />;
      case "security": return <ShieldCheck className="w-4 h-4 text-rose-400" />;
      case "event_bus": return <Radio className="w-4 h-4 text-yellow-400" />;
    }
  };

  if (!report) {
    return (
      <div className="p-8 text-center text-slate-400 text-sm">
        Gathering telemetry from 11 core subsystems...
      </div>
    );
  }

  const items = Object.values(report.subsystems);
  const healthyCount = items.filter(i => i.status === "HEALTHY").length;

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-cyan-400" />
              Subsystems Health Matrix V112
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Live operational matrix auditing all 11 core architectural modules simultaneously.
            </p>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="px-3 py-1 bg-emerald-950 text-emerald-300 border border-emerald-800/60 rounded-full text-xs font-bold">
              {healthyCount} / {items.length} Subsystems Healthy
            </span>
            <button
              type="button"
              onClick={fetchHealth}
              disabled={loading}
              className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors"
              title="Refresh telemetry"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>
      </div>

      {/* 11 Subsystem Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {items.map((sub) => {
          const isHealthy = sub.status === "HEALTHY";
          const isDegraded = sub.status === "DEGRADED";

          return (
            <div
              key={sub.id}
              className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 flex flex-col justify-between hover:border-slate-700 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-1 mb-2">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-slate-950 rounded-lg border border-slate-800">
                      {getSubsystemIcon(sub.id)}
                    </div>
                    <span className="text-xs font-bold text-white">{sub.name}</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 ${
                    isHealthy ? "bg-emerald-950 text-emerald-400 border border-emerald-800/60" :
                    isDegraded ? "bg-amber-950 text-amber-400 border border-amber-800/60" :
                    "bg-rose-950 text-rose-400 border border-rose-800/60"
                  }`}>
                    {isHealthy ? <CheckCircle2 className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                    {sub.status}
                  </span>
                </div>
                <p className="text-xs text-slate-300 mb-2 leading-relaxed">{sub.message}</p>
              </div>

              <div className="pt-2 border-t border-slate-800/70 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>Latency: <strong className="text-cyan-400">{sub.latencyMs}ms</strong></span>
                <span className="text-slate-500 text-[10px]">{new Date(sub.lastChecked).toLocaleTimeString()}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
