import React, { useState } from "react";
import { 
  CheckCircle2, Loader2, Sparkles, Brain, Cpu, Code, 
  Search, Image, Smartphone, ShieldCheck, ChevronDown, ChevronRight, Terminal
} from "lucide-react";
import { ToolActivityStep, MemoryContextMatch, UniversalAction } from "../../types/v110";

interface ToolActivityStreamProps {
  activities?: ToolActivityStep[];
  memoryContext?: MemoryContextMatch[];
  actionTriggered?: UniversalAction;
  theme: "light" | "dark";
}

export default function ToolActivityStream({
  activities = [],
  memoryContext = [],
  actionTriggered,
  theme
}: ToolActivityStreamProps) {
  const [showDevLogs, setShowDevLogs] = useState(false);

  if (activities.length === 0 && memoryContext.length === 0 && !actionTriggered) {
    return null;
  }

  const getIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case "brain": return <Brain className="w-3.5 h-3.5 text-purple-400" />;
      case "cpu": return <Cpu className="w-3.5 h-3.5 text-cyan-400" />;
      case "code": return <Code className="w-3.5 h-3.5 text-emerald-400" />;
      case "search": return <Search className="w-3.5 h-3.5 text-amber-400" />;
      case "image": return <Image className="w-3.5 h-3.5 text-pink-400" />;
      case "smartphone": return <Smartphone className="w-3.5 h-3.5 text-blue-400" />;
      case "shieldcheck": return <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />;
      default: return <Sparkles className="w-3.5 h-3.5 text-amber-400" />;
    }
  };

  return (
    <div className="mb-3 space-y-1.5 font-sans">
      {/* Memory Context Injection Pill */}
      {memoryContext.length > 0 && (
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-[11px] font-medium mb-1">
          <Brain className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
          <span>🧠 Injected Context: {memoryContext.length} memories (Score: {memoryContext[0]?.relevanceScore}%)</span>
        </div>
      )}

      {/* ChatGPT-Style Step Badges */}
      <div className="flex flex-col gap-1.5">
        {activities.map((step) => {
          const isDone = step.status === "completed";
          const isRunning = step.status === "running";

          return (
            <div
              key={step.id}
              className={`flex items-center justify-between px-3 py-1.5 rounded-xl text-xs border backdrop-blur-sm transition-all ${
                theme === "dark"
                  ? "bg-slate-900/80 border-slate-800 text-slate-300"
                  : "bg-zinc-100/90 border-zinc-300 text-zinc-800"
              }`}
            >
              <div className="flex items-center gap-2">
                <div className="p-1 rounded-lg bg-slate-950 border border-slate-800">
                  {getIcon(step.icon)}
                </div>
                <div>
                  <span className="font-semibold text-[11px]">{step.title}</span>
                  {step.detail && (
                    <span className="text-[10px] text-slate-400 ml-2 hidden sm:inline">
                      • {step.detail}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 font-mono text-[10px]">
                {isRunning ? (
                  <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                    <Loader2 className="w-3 h-3 animate-spin" />
                    <span>Working...</span>
                  </div>
                ) : isDone ? (
                  <div className="flex items-center gap-1 text-emerald-400 font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Done</span>
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      {/* Developer Telemetry & Action Schema Toggle */}
      <div className="pt-1">
        <button
          onClick={() => setShowDevLogs(!showDevLogs)}
          className="text-[10px] font-mono text-slate-500 hover:text-amber-400 flex items-center gap-1 transition-colors"
        >
          {showDevLogs ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
          <Terminal className="w-3 h-3" />
          <span>{showDevLogs ? "Hide Technical Logs" : "View Developer Activity Logs"}</span>
        </button>

        {showDevLogs && (
          <div className="mt-2 p-3 rounded-xl bg-slate-950 border border-slate-800 text-[10px] font-mono text-slate-400 space-y-2">
            {actionTriggered && (
              <div>
                <span className="text-amber-400 font-bold block mb-1">⚡ Dispatched Action Schema:</span>
                <pre className="p-2 bg-slate-900 rounded border border-slate-800 text-slate-300 overflow-x-auto">
                  {JSON.stringify(actionTriggered, null, 2)}
                </pre>
              </div>
            )}

            {memoryContext.length > 0 && (
              <div>
                <span className="text-purple-400 font-bold block mb-1">🧠 Ranked Memory Blocks:</span>
                <pre className="p-2 bg-slate-900 rounded border border-slate-800 text-slate-300 overflow-x-auto">
                  {JSON.stringify(memoryContext, null, 2)}
                </pre>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
