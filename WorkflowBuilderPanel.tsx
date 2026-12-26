import React, { useState, useEffect } from "react";
import {
  Workflow as WorkflowIcon,
  Play,
  CheckCircle2,
  Sliders,
  Sparkles,
  ArrowDown,
  RefreshCw,
  Power,
  Zap,
  Cpu,
  CornerDownRight,
} from "lucide-react";
import { Workflow, WorkflowBlock } from "../../shared/types/v110_4";
import { V110_4_Service } from "../../services/v110_4_Service";

interface Props {
  theme: "dark" | "light";
}

export default function WorkflowBuilderPanel({ theme }: Props) {
  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedWorkflow, setSelectedWorkflow] = useState<Workflow | null>(null);
  const [runningId, setRunningId] = useState<string | null>(null);
  const [executionLog, setExecutionLog] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const list = await V110_4_Service.getWorkflows();
      setWorkflows(list);
      if (list.length > 0 && !selectedWorkflow) {
        setSelectedWorkflow(list[0]);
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

  const handleToggle = async (id: string) => {
    try {
      const active = await V110_4_Service.toggleWorkflow(id);
      setWorkflows(workflows.map((w) => (w.id === id ? { ...w, active } : w)));
      if (selectedWorkflow?.id === id) {
        setSelectedWorkflow({ ...selectedWorkflow, active });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleRunWorkflow = async (id: string) => {
    setRunningId(id);
    try {
      const res = await V110_4_Service.executeWorkflow(id);
      setExecutionLog(res.message);
      loadData();
    } catch (err: any) {
      setExecutionLog(`Error: ${err.message}`);
    } finally {
      setRunningId(null);
    }
  };

  const getBlockBadgeColor = (type: string) => {
    switch (type) {
      case "TRIGGER":
        return "bg-amber-500/20 text-amber-300 border-amber-500/30";
      case "AI":
        return "bg-indigo-500/20 text-indigo-300 border-indigo-500/30";
      case "CONDITION":
        return "bg-purple-500/20 text-purple-300 border-purple-500/30";
      case "ACTION":
        return "bg-cyan-500/20 text-cyan-300 border-cyan-500/30";
      case "RESULT":
        return "bg-emerald-500/20 text-emerald-300 border-emerald-500/30";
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
            ? "bg-gradient-to-r from-slate-900 via-purple-950/20 to-slate-900 border-purple-800/40 shadow-xl"
            : "bg-gradient-to-r from-white via-purple-50 to-white border-purple-200 shadow-sm"
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow-xl shadow-purple-500/20">
              <WorkflowIcon className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  NO-CODE AUTOMATION ENGINE
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-400 text-slate-950">
                  TRIGGER → AI → ACTION
                </span>
              </div>
              <h2 className="text-xl font-black tracking-tight mt-1 text-white">
                Autonomous AI Workflow Builder
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                Build intelligent conditional chains visually without code. Chain voice triggers, multi-model evaluation, hardware actions, and briefings together into autonomous pipelines.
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

        {executionLog && (
          <div className="mt-4 p-3 rounded-xl bg-slate-950/80 border border-purple-500/40 text-xs font-mono text-purple-300 flex items-center justify-between">
            <span>{executionLog}</span>
            <button onClick={() => setExecutionLog(null)} className="text-slate-400 hover:text-white text-[10px]">
              Dismiss
            </button>
          </div>
        )}
      </div>

      {/* Grid: Workflow selector (4 cols) + Visual Block Canvas (8 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Workflows List */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-purple-400" />
              <span>Configured Workflows ({workflows.length})</span>
            </h3>
          </div>

          <div className="space-y-3">
            {workflows.map((wf) => (
              <div
                key={wf.id}
                onClick={() => setSelectedWorkflow(wf)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedWorkflow?.id === wf.id
                    ? "bg-slate-900 border-purple-500/60 shadow-lg shadow-purple-500/10"
                    : "bg-slate-950 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm text-white">{wf.name}</span>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                        wf.active
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                          : "bg-slate-800 text-slate-400"
                      }`}
                    >
                      {wf.active ? "ACTIVE" : "PAUSED"}
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggle(wf.id);
                      }}
                      className={`p-1 rounded-lg ${
                        wf.active ? "text-emerald-400 hover:text-emerald-300" : "text-slate-500 hover:text-slate-300"
                      }`}
                      title="Toggle workflow"
                    >
                      <Power className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-400 mb-3">{wf.description}</p>

                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-2 border-t border-slate-800/80">
                  <span>{wf.blocks.length} Visual Blocks</span>
                  <span>Executed: {wf.executionCount} times</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Visual Blocks Canvas */}
        <div className="lg:col-span-7 space-y-4">
          {selectedWorkflow && (
            <div className="p-5 rounded-2xl border bg-slate-900/90 border-slate-800 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div>
                  <span className="text-[10px] font-mono text-purple-400 uppercase font-bold">
                    Pipeline Architecture
                  </span>
                  <h3 className="text-base font-bold text-white mt-0.5">{selectedWorkflow.name}</h3>
                </div>

                <button
                  id="btn-run-workflow"
                  onClick={() => handleRunWorkflow(selectedWorkflow.id)}
                  disabled={runningId === selectedWorkflow.id}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition-all shadow-md shadow-purple-600/20 disabled:opacity-50"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{runningId === selectedWorkflow.id ? "Executing Pipeline..." : "Test Run"}</span>
                </button>
              </div>

              {/* Vertical Stack of Blocks */}
              <div className="space-y-3">
                {selectedWorkflow.blocks.map((block, index) => (
                  <React.Fragment key={block.id}>
                    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-1.5 hover:border-slate-700 transition-all">
                      <div className="flex items-center justify-between">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${getBlockBadgeColor(block.type)}`}>
                          {block.type}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500">Block #{index + 1}</span>
                      </div>

                      <div className="font-bold text-xs text-white pt-1">{block.title}</div>
                      <div className="text-[11px] text-slate-400">{block.description}</div>
                    </div>

                    {index < selectedWorkflow.blocks.length - 1 && (
                      <div className="flex justify-center -my-1">
                        <ArrowDown className="w-4 h-4 text-purple-400 animate-bounce" />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
