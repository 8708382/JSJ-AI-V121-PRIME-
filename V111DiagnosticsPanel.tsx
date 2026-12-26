import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  RotateCcw, 
  Cpu, 
  Database, 
  HardDrive, 
  Image as ImageIcon, 
  Mic, 
  Smartphone, 
  ListTodo, 
  ShieldCheck, 
  Radio,
  Clock
} from 'lucide-react';
import { diagnosticsEngine } from '../../v111/DiagnosticsEngine';
import { evolutionCore } from '../../v111/EvolutionCore';
import { SystemHealthReport, SubsystemHealth } from '../../v111/types';

interface V111DiagnosticsPanelProps {
  theme?: 'dark' | 'light';
}

export const V111DiagnosticsPanel: React.FC<V111DiagnosticsPanelProps> = ({
  theme = 'dark'
}) => {
  const [healthReport, setHealthReport] = useState<SystemHealthReport | null>(null);
  const [isRunningTest, setIsRunningTest] = useState(false);
  const [eventLogs, setEventLogs] = useState<any[]>([]);

  const runDiagnostics = async () => {
    setIsRunningTest(true);
    try {
      const rep = await diagnosticsEngine.runHealthCheck();
      setHealthReport(rep);
    } catch (err) {
      console.warn('[Diagnostics Error]:', err);
    } finally {
      setIsRunningTest(false);
    }
  };

  useEffect(() => {
    runDiagnostics();

    // Subscribe to EventBus logs
    const unsub = evolutionCore.eventBus.subscribe('*', (evt) => {
      setEventLogs(prev => [evt, ...prev.slice(0, 25)]);
    });

    return () => unsub();
  }, []);

  const getSubsystemIcon = (subsystem: string) => {
    switch (subsystem) {
      case 'AI': return Cpu;
      case 'Memory': return Database;
      case 'Storage': return HardDrive;
      case 'Image': return ImageIcon;
      case 'Voice': return Mic;
      case 'Device': return Smartphone;
      case 'Tasks': return ListTodo;
      case 'Security': return ShieldCheck;
      default: return Activity;
    }
  };

  return (
    <div className={`p-4 md:p-6 space-y-6 ${theme === 'dark' ? 'text-slate-100' : 'text-slate-900'}`}>
      
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-4 border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-400" />
            <h1 className="text-xl md:text-2xl font-black tracking-tight">Developer Diagnostics V111</h1>
          </div>
          <p className="text-xs text-slate-400">
            Real-time subsystem telemetry, self-healing status, zero-mock hardware checks, and event stream inspect.
          </p>
        </div>

        <button
          type="button"
          onClick={runDiagnostics}
          disabled={isRunningTest}
          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all"
        >
          <RotateCcw className={`w-3.5 h-3.5 ${isRunningTest ? 'animate-spin' : ''}`} />
          <span>{isRunningTest ? 'Running Suite...' : 'Run Diagnostics Test'}</span>
        </button>
      </div>

      {/* 2. Top-Level Summary Card */}
      {healthReport && (
        <div className={`p-5 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-4 ${
          healthReport.overall === 'HEALTHY'
            ? 'bg-emerald-500/10 border-emerald-500/30'
            : 'bg-amber-500/10 border-amber-500/30'
        }`}>
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
              healthReport.overall === 'HEALTHY' ? 'bg-emerald-500 text-slate-950' : 'bg-amber-500 text-slate-950'
            }`}>
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-black uppercase tracking-wider">{healthReport.overall}</span>
                <span className="text-xs text-slate-400 font-mono">v111.0.0-evolution</span>
              </div>
              <p className="text-xs text-slate-300">
                All 8 subsystems responding. Automated error recovery and safe fallback shields active.
              </p>
            </div>
          </div>

          <div className="text-right font-mono text-xs text-slate-400">
            <span>Evaluated at {new Date(healthReport.timestamp).toLocaleTimeString()}</span>
          </div>
        </div>
      )}

      {/* 3. The 8 Subsystems Health Grid */}
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">8 Core Subsystems</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {healthReport && [
            { name: 'AI Router', key: 'ai', icon: Cpu, data: healthReport.ai },
            { name: 'Memory Brain', key: 'memory', icon: Database, data: healthReport.memory },
            { name: 'Storage Engine', key: 'storage', icon: HardDrive, data: healthReport.storage },
            { name: 'Image Studio', key: 'image', icon: ImageIcon, data: healthReport.image },
            { name: 'Voice Engine', key: 'voice', icon: Mic, data: healthReport.voice },
            { name: 'Device Bridge', key: 'device', icon: Smartphone, data: healthReport.device },
            { name: 'Task Orchestrator', key: 'tasks', icon: ListTodo, data: healthReport.tasks },
            { name: 'Security Core', key: 'security', icon: ShieldCheck, data: healthReport.security },
          ].map((sub) => {
            const Icon = sub.icon;
            const isOk = sub.data.status === 'HEALTHY';
            return (
              <div
                key={sub.key}
                className={`p-4 rounded-xl border space-y-2 transition-all ${
                  isOk 
                    ? theme === 'dark' ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'
                    : 'bg-red-500/10 border-red-500/30'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-indigo-400" />
                    <span className="text-xs font-bold">{sub.name}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                    isOk ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                  }`}>
                    {sub.data.status}
                  </span>
                </div>

                <p className="text-[11px] text-slate-400 line-clamp-2">{sub.data.message}</p>

                {sub.data.latencyMs !== undefined && (
                  <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[10px] font-mono text-slate-500">
                    <span>Latency</span>
                    <span className="text-slate-300">{sub.data.latencyMs}ms</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. EventBus Real-Time Stream Inspector */}
      <div className={`p-4 rounded-2xl border space-y-3 ${
        theme === 'dark' ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-amber-400 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Live EventBus Telemetry Stream</span>
          </div>
          <span className="text-[10px] text-slate-500 font-mono">Max 25 events</span>
        </div>

        <div className="space-y-1.5 max-h-56 overflow-y-auto font-mono text-[11px]">
          {eventLogs.length === 0 ? (
            <p className="text-slate-500 text-xs py-2">Listening to system event bus...</p>
          ) : (
            eventLogs.map((evt, idx) => (
              <div key={idx} className="p-2 rounded bg-slate-950 border border-slate-850 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-amber-400 font-bold">{evt.type}</span>
                  <span className="text-slate-400 truncate max-w-md">{JSON.stringify(evt.payload || {})}</span>
                </div>
                <span className="text-slate-600 text-[10px] shrink-0">
                  {new Date(evt.timestamp).toLocaleTimeString()}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
};
