import React, { useState, useEffect } from "react";
import { 
  Terminal, 
  Zap, 
  Brain, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Cpu, 
  ShieldCheck, 
  Activity, 
  X 
} from "lucide-react";
import { eventBusV112 } from "../../v112/EventBusV112";
import { V112Event } from "../../v112/types";

interface V112CognitiveDebuggerProps {
  currentIntent?: string;
  executionPath?: "FAST" | "DEEP";
  selectedModel?: string;
  selectedProvider?: string;
  toolsUsed?: string[];
  verificationStatus?: string;
  latencyMs?: number;
  onClose?: () => void;
}

export const V112CognitiveDebugger: React.FC<V112CognitiveDebuggerProps> = ({
  currentIntent = "CHAT",
  executionPath = "FAST",
  selectedModel = "gemini-2.5-flash",
  selectedProvider = "gemini",
  toolsUsed = [],
  verificationStatus = "VERIFIED",
  latencyMs = 280,
  onClose
}) => {
  const [events, setEvents] = useState<V112Event[]>([]);

  useEffect(() => {
    setEvents(eventBusV112.getHistory().slice(-12).reverse());
    const unsub = eventBusV112.subscribe("*", (evt) => {
      setEvents(prev => [evt, ...prev.slice(0, 15)]);
    });
    return () => unsub();
  }, []);

  return (
    <div className="bg-slate-900/95 border border-cyan-500/30 rounded-xl p-4 text-xs font-mono text-slate-200 shadow-2xl backdrop-blur-md">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-cyan-400" />
          <span className="font-bold text-cyan-300 text-sm tracking-wide">
            🧠 COGNITIVE DEBUGGER V112
          </span>
          <span className="px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800/60 text-[10px]">
            REAL TELEMETRY
          </span>
        </div>
        {onClose && (
          <button 
            type="button"
            onClick={onClose} 
            className="p-1 text-slate-400 hover:text-white rounded hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Primary Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-3">
        <div className="bg-slate-950/70 p-2.5 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 block mb-1">EXECUTION PATH</span>
          <div className="flex items-center gap-1.5 font-bold">
            {executionPath === "FAST" ? (
              <>
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-amber-400">⚡ FAST PATH</span>
              </>
            ) : (
              <>
                <Brain className="w-3.5 h-3.5 text-indigo-400" />
                <span className="text-indigo-400">🧠 DEEP PATH</span>
              </>
            )}
          </div>
        </div>

        <div className="bg-slate-950/70 p-2.5 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 block mb-1">DETECTED INTENT</span>
          <div className="flex items-center gap-1.5 text-cyan-300 font-bold">
            <Activity className="w-3.5 h-3.5 text-cyan-400" />
            <span>{currentIntent}</span>
          </div>
        </div>

        <div className="bg-slate-950/70 p-2.5 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 block mb-1">ROUTED MODEL</span>
          <div className="flex items-center gap-1.5 text-emerald-300 font-bold truncate">
            <Cpu className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="truncate">{selectedModel}</span>
          </div>
        </div>

        <div className="bg-slate-950/70 p-2.5 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 block mb-1">LATENCY & VERIFY</span>
          <div className="flex items-center gap-1.5 font-bold">
            <Clock className="w-3.5 h-3.5 text-blue-400" />
            <span className="text-blue-300">{latencyMs}ms</span>
            <span className={`ml-auto text-[10px] px-1.5 py-0.2 rounded ${
              verificationStatus === "VERIFIED" ? "bg-emerald-950 text-emerald-400 border border-emerald-800/60" : "bg-amber-950 text-amber-400 border border-amber-800/60"
            }`}>
              {verificationStatus}
            </span>
          </div>
        </div>
      </div>

      {/* Tools in use */}
      {toolsUsed.length > 0 && (
        <div className="bg-slate-950/50 p-2 rounded-lg border border-slate-800 mb-3">
          <span className="text-[10px] text-slate-400 block mb-1">TOOLS INVOKED IN CYCLE</span>
          <div className="flex flex-wrap gap-1.5">
            {toolsUsed.map((tool, i) => (
              <span key={i} className="px-2 py-0.5 bg-blue-950/80 text-blue-300 border border-blue-800/60 rounded text-[10px]">
                ⚙️ {tool}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Live Event Stream */}
      <div className="mt-2">
        <span className="text-[10px] text-slate-400 block mb-1.5 font-semibold flex items-center gap-1">
          <Activity className="w-3 h-3 text-cyan-400" /> RECENT COGNITIVE EVENT DISPATCHES
        </span>
        <div className="space-y-1 max-h-36 overflow-y-auto pr-1">
          {events.length === 0 ? (
            <div className="text-slate-500 italic py-2 text-center text-[11px]">No events dispatched yet. Ready.</div>
          ) : (
            events.map((evt) => (
              <div key={evt.id} className="flex items-center justify-between text-[11px] p-1.5 rounded bg-slate-950/50 border border-slate-800/70">
                <span className="text-cyan-400 font-semibold">{evt.type}</span>
                <span className="text-slate-500 text-[10px]">{new Date(evt.timestamp).toLocaleTimeString()}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
