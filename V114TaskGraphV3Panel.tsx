import React, { useState, useEffect } from "react";
import {
  GitFork,
  Play,
  Pause,
  RotateCcw,
  XCircle,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Layers
} from "lucide-react";
import { taskGraphV3Manager } from "../../v114/TaskGraphV3";
import { TaskGraphV3, TaskGraphV3Node } from "../../v114/types";
import { v114EventBus } from "../../v114/V114EventBus";

export const V114TaskGraphV3Panel: React.FC = () => {
  const [graphs, setGraphs] = useState<TaskGraphV3[]>([]);
  const [selectedGraph, setSelectedGraph] = useState<TaskGraphV3 | null>(null);

  const refresh = () => {
    const list = taskGraphV3Manager.getAllGraphs();
    setGraphs(list);
    if (list.length > 0 && (!selectedGraph || !list.find(g => g.id === selectedGraph.id))) {
      setSelectedGraph(list[0]);
    } else if (selectedGraph) {
      const updated = taskGraphV3Manager.getGraph(selectedGraph.id);
      if (updated) setSelectedGraph(updated);
    }
  };

  useEffect(() => {
    refresh();
    const unsub = v114EventBus.subscribe("*", () => {
      refresh();
    });
    return () => unsub();
  }, []);

  const getNodeStateBadge = (state: TaskGraphV3Node["state"]) => {
    switch (state) {
      case "COMPLETED":
        return <span className="px-2 py-0.5 text-xs font-semibold rounded bg-emerald-950 text-emerald-400 border border-emerald-800/60 flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> DONE</span>;
      case "RUNNING":
        return <span className="px-2 py-0.5 text-xs font-semibold rounded bg-cyan-950 text-cyan-400 border border-cyan-800/60 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" /> RUNNING</span>;
      case "WAITING_APPROVAL":
        return <span className="px-2 py-0.5 text-xs font-semibold rounded bg-amber-950 text-amber-400 border border-amber-800/60 flex items-center gap-1"><Clock className="w-3 h-3" /> APPROVAL</span>;
      case "WAITING_DEPS":
        return <span className="px-2 py-0.5 text-xs font-semibold rounded bg-slate-900 text-slate-400 border border-slate-800">WAITING DEPS</span>;
      case "FAILED":
        return <span className="px-2 py-0.5 text-xs font-semibold rounded bg-red-950 text-red-400 border border-red-800/60 flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> FAILED</span>;
      case "CANCELLED":
        return <span className="px-2 py-0.5 text-xs font-semibold rounded bg-slate-800 text-slate-400">CANCELLED</span>;
      default:
        return <span className="px-2 py-0.5 text-xs font-semibold rounded bg-slate-800 text-slate-300">READY</span>;
    }
  };

  return (
    <div id="v114-task-graph-panel" className="h-full flex flex-col bg-slate-950 text-slate-100 overflow-hidden">
      {/* Top Header */}
      <div className="p-4 border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 shadow-md shadow-indigo-900/20">
            <GitFork className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-base font-bold tracking-tight text-white flex items-center gap-2">
              TaskGraph V3 Engine
              <span className="px-2 py-0.5 text-xs font-mono rounded bg-indigo-950 text-indigo-400 border border-indigo-800/50">
                DAG Concurrency
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Directed Acyclic Graph workflow scheduler with smart parallel execution & state checkpoints
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {selectedGraph && (
            <>
              {selectedGraph.overallState === "RUNNING" ? (
                <button
                  onClick={() => taskGraphV3Manager.pauseGraph(selectedGraph.id)}
                  className="px-3 py-1.5 text-xs rounded-lg bg-amber-600 hover:bg-amber-500 font-semibold transition flex items-center gap-1.5 text-white"
                >
                  <Pause className="w-3.5 h-3.5" /> Pause
                </button>
              ) : selectedGraph.overallState === "PAUSED" ? (
                <button
                  onClick={() => taskGraphV3Manager.resumeGraph(selectedGraph.id)}
                  className="px-3 py-1.5 text-xs rounded-lg bg-emerald-600 hover:bg-emerald-500 font-semibold transition flex items-center gap-1.5 text-white"
                >
                  <Play className="w-3.5 h-3.5" /> Resume
                </button>
              ) : null}

              {selectedGraph.overallState === "FAILED" && (
                <button
                  onClick={() => taskGraphV3Manager.retryFailedNodes(selectedGraph.id)}
                  className="px-3 py-1.5 text-xs rounded-lg bg-cyan-600 hover:bg-cyan-500 font-semibold transition flex items-center gap-1.5 text-white"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Retry Failed
                </button>
              )}

              <button
                onClick={() => taskGraphV3Manager.cancelGraph(selectedGraph.id)}
                className="px-3 py-1.5 text-xs rounded-lg bg-slate-800 hover:bg-red-900/60 border border-slate-700 text-slate-300 hover:text-red-300 transition flex items-center gap-1.5"
              >
                <XCircle className="w-3.5 h-3.5" /> Cancel
              </button>
            </>
          )}

          <button
            onClick={refresh}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Content: Left Graphs list, Right DAG visualizer */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 overflow-hidden">
        {/* Left Task List */}
        <div className="md:col-span-4 border-r border-slate-800/80 overflow-y-auto p-3 space-y-2">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider pb-2 border-b border-slate-800/50 flex items-center justify-between">
            <span>Execution Graphs ({graphs.length})</span>
          </div>

          {graphs.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs">
              No Task Graphs executed yet. Send a multi-step prompt in Chat to initiate autonomous planning.
            </div>
          ) : (
            graphs.map(g => {
              const isSelected = selectedGraph?.id === g.id;
              return (
                <div
                  key={g.id}
                  onClick={() => setSelectedGraph(g)}
                  className={`p-3 rounded-xl border transition cursor-pointer text-left ${
                    isSelected
                      ? "bg-slate-900 border-indigo-500/50 shadow-md shadow-indigo-950/20"
                      : "bg-slate-900/40 border-slate-800/80 hover:bg-slate-900/80"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-mono text-indigo-400 font-semibold truncate">
                      {g.id}
                    </span>
                    <span className={`px-2 py-0.5 text-[10px] font-semibold rounded ${
                      g.overallState === "COMPLETED" ? "bg-emerald-950 text-emerald-400" :
                      g.overallState === "RUNNING" ? "bg-cyan-950 text-cyan-400" :
                      g.overallState === "FAILED" ? "bg-red-950 text-red-400" : "bg-slate-800 text-slate-400"
                    }`}>
                      {g.overallState}
                    </span>
                  </div>
                  <div className="text-xs font-medium text-slate-200 line-clamp-1 mb-2">
                    {g.goal}
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>{g.completedNodesCount} / {g.totalNodesCount} nodes done</span>
                    <span>{new Date(g.createdAt).toLocaleTimeString()}</span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Right DAG Nodes Flow */}
        <div className="md:col-span-8 overflow-y-auto p-4 space-y-4 bg-slate-950/60">
          {selectedGraph ? (
            <div className="space-y-4">
              {/* Graph Summary Card */}
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-mono text-indigo-400">Goal Objective</span>
                    <h3 className="text-sm font-bold text-white mt-0.5">
                      {selectedGraph.goal}
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-slate-400 font-mono">
                      Created: {new Date(selectedGraph.createdAt).toLocaleTimeString()}
                    </span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                  <div
                    className="bg-gradient-to-r from-indigo-500 to-emerald-400 h-full transition-all duration-300"
                    style={{
                      width: `${Math.round((selectedGraph.completedNodesCount / Math.max(1, selectedGraph.totalNodesCount)) * 100)}%`
                    }}
                  />
                </div>
              </div>

              {/* DAG Nodes Sequence */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-indigo-400" />
                  Directed Task Nodes ({selectedGraph.nodes.length})
                </h4>

                <div className="space-y-2.5">
                  {selectedGraph.nodes.map((node, idx) => (
                    <div
                      key={node.id}
                      className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800/80 hover:border-slate-700 transition space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-slate-800 text-slate-300 font-mono text-xs flex items-center justify-center font-bold">
                            {idx + 1}
                          </span>
                          <div>
                            <h5 className="text-sm font-semibold text-white flex items-center gap-2">
                              {node.title}
                              {node.canRunInParallel && (
                                <span className="px-1.5 py-0.2 text-[10px] rounded bg-purple-950 text-purple-300 border border-purple-800/40">
                                  Parallel Safe
                                </span>
                              )}
                            </h5>
                            <span className="text-xs font-mono text-cyan-400">
                              [{node.agentRole}] {node.tool ? `→ ${node.tool}` : ""}
                            </span>
                          </div>
                        </div>
                        {getNodeStateBadge(node.state)}
                      </div>

                      <p className="text-xs text-slate-300 pl-8">
                        {node.description}
                      </p>

                      {/* Dependencies & Duration footer */}
                      <div className="pl-8 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 font-mono pt-2 border-t border-slate-800/40">
                        <div className="flex items-center gap-1.5">
                          <span>Dependencies:</span>
                          {node.dependencies.length > 0 ? (
                            node.dependencies.map(d => (
                              <span key={d} className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px]">
                                {d}
                              </span>
                            ))
                          ) : (
                            <span className="text-slate-400 text-[10px]">None (Root Node)</span>
                          )}
                        </div>

                        {node.durationMs && (
                          <span className="text-slate-400">
                            Latency: {node.durationMs}ms
                          </span>
                        )}
                      </div>

                      {/* Verification Report */}
                      {node.verificationReport && (
                        <div className="ml-8 p-2 rounded-lg bg-slate-950 border border-slate-800/80 text-xs flex items-center justify-between text-slate-300">
                          <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            Verified (Confidence: {Math.round(node.verificationReport.confidence * 100)}%)
                          </span>
                          <span className="text-slate-400 text-[11px]">
                            {node.verificationReport.checks.length} assertions passed
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-slate-400 text-sm">
              Select an execution graph from the left to inspect DAG branches
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
