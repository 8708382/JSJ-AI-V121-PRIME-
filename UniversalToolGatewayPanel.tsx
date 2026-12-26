import React, { useState, useEffect } from "react";
import {
  Network,
  Calendar,
  FolderTree,
  Search,
  Smartphone,
  Terminal,
  ShieldCheck,
  Clock,
  Play,
  CheckCircle2,
  RefreshCw,
  AlertTriangle,
  Code,
} from "lucide-react";
import { UniversalTool, ToolExecutionResult } from "../../shared/types/v110_4";
import { V110_4_Service } from "../../services/v110_4_Service";

interface Props {
  theme: "dark" | "light";
}

export default function UniversalToolGatewayPanel({ theme }: Props) {
  const [tools, setTools] = useState<UniversalTool[]>([]);
  const [logs, setLogs] = useState<ToolExecutionResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTool, setSelectedTool] = useState<UniversalTool | null>(null);
  const [executing, setExecuting] = useState(false);
  const [executionOutput, setExecutionOutput] = useState<any>(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await V110_4_Service.getTools();
      setTools(res.tools);
      setLogs(res.logs);
      if (res.tools.length > 0 && !selectedTool) {
        setSelectedTool(res.tools[0]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleTestExecute = async () => {
    if (!selectedTool) return;
    setExecuting(true);
    try {
      let params: Record<string, any> = {};
      if (selectedTool.id === "tool_web_search_grounding") {
        params = { query: "Latest AI OS Autonomous Frameworks 2026", maxResults: 5 };
      } else if (selectedTool.id === "tool_android_hardware") {
        params = { subsystem: "torch", command: "pulse" };
      } else if (selectedTool.id === "tool_calendar_sync") {
        params = { action: "create", title: "Autonomous Milestone Sync" };
      } else if (selectedTool.id === "tool_fs_secure") {
        params = { filePath: "/src/kernel.ts", mode: "read" };
      } else {
        params = { command: "tsc --noEmit" };
      }

      const res = await V110_4_Service.executeTool(selectedTool.id, params, "Operator Gateway Tester");
      setExecutionOutput(res);
      setLogs([res, ...logs]);
    } catch (err: any) {
      setExecutionOutput({ error: err.message });
    } finally {
      setExecuting(false);
    }
  };

  const getToolIcon = (category: string) => {
    switch (category) {
      case "workspace":
        return <Calendar className="w-5 h-5 text-cyan-400" />;
      case "system":
        return <FolderTree className="w-5 h-5 text-emerald-400" />;
      case "internet":
        return <Search className="w-5 h-5 text-blue-400" />;
      case "device":
        return <Smartphone className="w-5 h-5 text-amber-400" />;
      default:
        return <Terminal className="w-5 h-5 text-purple-400" />;
    }
  };

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case "LOW":
        return "bg-emerald-500/20 text-emerald-300 border-emerald-500/30";
      case "MEDIUM":
        return "bg-amber-500/20 text-amber-300 border-amber-500/30";
      case "HIGH":
      case "CRITICAL":
        return "bg-rose-500/20 text-rose-300 border-rose-500/30";
      default:
        return "bg-slate-800 text-slate-300";
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div
        className={`p-6 rounded-2xl border transition-all ${
          theme === "dark"
            ? "bg-gradient-to-r from-slate-900 via-cyan-950/20 to-slate-900 border-cyan-800/40 shadow-xl"
            : "bg-gradient-to-r from-white via-cyan-50 to-white border-cyan-200 shadow-sm"
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-teal-600 flex items-center justify-center text-white shadow-xl shadow-cyan-500/20">
              <Network className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  UNIVERSAL TOOL GATEWAY
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-400 text-slate-950">
                  TYPE-SAFE I/O SCHEMAS
                </span>
              </div>
              <h2 className="text-xl font-black tracking-tight mt-1 text-white">
                Unified Hardware & Service Bus
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                Single unified interface connecting AI Core to Calendar, Sandboxed Files, Live Search, Device Hardware, and Shell with timeouts, retry policies, and granular risk tiering.
              </p>
            </div>
          </div>

          <button
            onClick={loadData}
            className="p-2.5 rounded-xl border border-slate-700 bg-slate-900 text-slate-300 hover:text-white self-start sm:self-center"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {/* Grid: Tool List (7 cols) + Tool Inspector & Runner (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Tool Cards */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>Registered Tools ({tools.length})</span>
            </h3>
            <span className="text-xs font-mono text-slate-400">Strict Permission Guards</span>
          </div>

          <div className="space-y-3">
            {tools.map((tool) => (
              <div
                key={tool.id}
                onClick={() => {
                  setSelectedTool(tool);
                  setExecutionOutput(null);
                }}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedTool?.id === tool.id
                    ? "bg-slate-900 border-cyan-500/60 shadow-lg shadow-cyan-500/10"
                    : "bg-slate-950 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-800">
                      {getToolIcon(tool.category)}
                    </div>
                    <div>
                      <span className="font-bold text-sm text-white">{tool.name}</span>
                      <span className="text-[10px] font-mono text-slate-500 ml-2">[{tool.category}]</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${getRiskBadge(tool.riskLevel)}`}>
                      {tool.riskLevel} RISK
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      {tool.invocationCount} calls
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-400 mb-3">{tool.description}</p>

                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-2 border-t border-slate-800/80">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <span>Timeout: {tool.timeoutMs}ms</span>
                    <span>• Retries: {tool.retryPolicy.maxRetries}x</span>
                  </div>
                  <div className="flex gap-1">
                    {tool.permissions.map((p, i) => (
                      <span key={i} className="px-1.5 py-0.5 rounded bg-slate-900 text-cyan-300">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tool Inspector & Test Runner */}
        <div className="lg:col-span-5 space-y-4">
          {selectedTool && (
            <div className="p-5 rounded-2xl border bg-slate-900/90 border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-cyan-400">
                    Tool Gateway Schema
                  </span>
                  <h4 className="text-sm font-bold text-white">{selectedTool.name}</h4>
                </div>

                <button
                  id="btn-test-tool"
                  onClick={handleTestExecute}
                  disabled={executing}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-md shadow-cyan-500/20 disabled:opacity-50"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{executing ? "Invoking..." : "Test Execute"}</span>
                </button>
              </div>

              {/* Input Schema Preview */}
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-slate-400">inputSchema.json:</span>
                <pre className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-cyan-300 overflow-x-auto max-h-48">
                  {JSON.stringify(selectedTool.inputSchema, null, 2)}
                </pre>
              </div>

              {/* Execution Output */}
              {executionOutput && (
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-emerald-400">Gateway Response:</span>
                  <pre className="p-3 rounded-xl bg-slate-950 border border-emerald-500/30 text-[11px] font-mono text-emerald-300 overflow-x-auto max-h-48">
                    {JSON.stringify(executionOutput, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          )}

          {/* Gateway Live Log */}
          <div className="p-4 rounded-xl border bg-slate-950 border-slate-800 space-y-2">
            <span className="text-xs font-mono font-bold text-slate-300">Gateway Invocations Log:</span>
            <div className="space-y-1.5 max-h-44 overflow-y-auto">
              {logs.slice(0, 5).map((log) => (
                <div key={log.executionId} className="p-2 rounded bg-slate-900 text-[10px] font-mono flex items-center justify-between text-slate-300">
                  <span className="text-cyan-400">{log.toolId}</span>
                  <span className="text-slate-500">{log.executionTimeMs}ms</span>
                  <span className="text-emerald-400 font-bold">✓ PASS</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
