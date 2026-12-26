/**
 * JSJ AI V115 — TaskGraph V4 DAG Panel
 * Visual orchestration interface for complex multi-node workflows,
 * parallel branches, checkpoints, and execution controls.
 */

import React, { useState, useEffect } from "react";
import { taskGraphV4Engine } from "../../v115/Tasks/TaskGraphV4";
import { TaskGraphV4, TaskGraphV4Node } from "../../v115/types";
import {
  GitCommit,
  Play,
  Pause,
  RotateCcw,
  XCircle,
  CheckCircle2,
  Clock,
  Layers,
  ArrowRight
} from "lucide-react";

export const V115TaskGraphV4Panel: React.FC = () => {
  const [graphs, setGraphs] = useState<TaskGraphV4[]>([]);
  const [selectedGraphId, setSelectedGraphId] = useState<string | null>(null);

  useEffect(() => {
    const list = taskGraphV4Engine.getAllGraphs();
    setGraphs(list);
    if (list.length > 0 && !selectedGraphId) {
      setSelectedGraphId(list[0].id);
    }

    const interval = setInterval(() => {
      setGraphs(taskGraphV4Engine.getAllGraphs());
    }, 2000);
    return () => clearInterval(interval);
  }, [selectedGraphId]);

  const activeGraph = graphs.find(g => g.id === selectedGraphId) || graphs[0];

  const handlePause = () => {
    if (activeGraph) {
      taskGraphV4Engine.pauseGraph(activeGraph.id);
      setGraphs(taskGraphV4Engine.getAllGraphs());
    }
  };

  const handleResume = () => {
    if (activeGraph) {
      taskGraphV4Engine.resumeGraph(activeGraph.id);
      setGraphs(taskGraphV4Engine.getAllGraphs());
    }
  };

  const handleRetry = () => {
    if (activeGraph) {
      taskGraphV4Engine.retryFailedNodes(activeGraph.id);
      setGraphs(taskGraphV4Engine.getAllGraphs());
    }
  };

  const handleCancel = () => {
    if (activeGraph) {
      taskGraphV4Engine.cancelGraph(activeGraph.id);
      setGraphs(taskGraphV4Engine.getAllGraphs());
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <GitCommit className="w-6 h-6 text-purple-400" />
            TaskGraph V4 DAG Engine
          </h2>
          <p className="text-sm text-slate-400">
            Parallel branches, state checkpoints, and non-destructive pause & recovery.
          </p>
        </div>

        {activeGraph && (
          <div className="flex items-center gap-2">
            {activeGraph.overallState === "RUNNING" ? (
              <button
                onClick={handlePause}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-semibold hover:bg-amber-500/30"
              >
                <Pause className="w-3.5 h-3.5" /> Pause
              </button>
            ) : activeGraph.overallState === "PAUSED" ? (
              <button
                onClick={handleResume}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold hover:bg-emerald-500/30"
              >
                <Play className="w-3.5 h-3.5" /> Resume
              </button>
            ) : null}

            <button
              onClick={handleRetry}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 border border-slate-700 text-xs font-semibold hover:bg-slate-700"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Retry Failed
            </button>

            <button
              onClick={handleCancel}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-semibold hover:bg-rose-500/30"
            >
              <XCircle className="w-3.5 h-3.5" /> Cancel
            </button>
          </div>
        )}
      </div>

      {graphs.length === 0 ? (
        <div className="p-8 text-center bg-slate-900/60 border border-slate-800 rounded-2xl text-slate-400">
          <Layers className="w-8 h-8 text-slate-600 mx-auto mb-2" />
          <p className="text-sm">No TaskGraphs active yet. Start a multi-step task in Chat to initiate a DAG workflow.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Graph Selector Sidebar */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase text-slate-400 font-bold">Workflows ({graphs.length})</h4>
            {graphs.map(g => (
              <div
                key={g.id}
                onClick={() => setSelectedGraphId(g.id)}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                  selectedGraphId === g.id
                    ? "bg-slate-800/90 border-purple-500/50"
                    : "bg-slate-900/60 border-slate-800 hover:bg-slate-800/50"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-cyan-400 border border-slate-800">
                    {g.complexity}
                  </span>
                  <span className="text-[10px] font-mono text-purple-400 font-bold">
                    {g.overallState}
                  </span>
                </div>
                <h5 className="font-bold text-sm text-white line-clamp-1 mb-2">{g.goal}</h5>
                <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-purple-500 h-1.5 rounded-full transition-all"
                    style={{ width: `${g.progressPercentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Active Graph DAG Node Viewer */}
          {activeGraph && (
            <div className="lg:col-span-2 bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <span className="text-xs font-mono text-purple-400 font-bold">DAG ID: {activeGraph.id}</span>
                  <h3 className="text-base font-bold text-white">{activeGraph.goal}</h3>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-400">Progress</span>
                  <div className="text-base font-mono font-bold text-cyan-400">{activeGraph.progressPercentage}%</div>
                </div>
              </div>

              {/* Node Sequence / DAG */}
              <div className="space-y-3">
                {activeGraph.nodes.map((node, index) => {
                  return (
                    <div
                      key={node.id}
                      className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-start gap-3"
                    >
                      <div className="pt-0.5">
                        {node.state === "COMPLETED" ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                        ) : node.state === "RUNNING" ? (
                          <Clock className="w-5 h-5 text-cyan-400 animate-spin" />
                        ) : node.state === "FAILED" ? (
                          <XCircle className="w-5 h-5 text-rose-400" />
                        ) : (
                          <div className="w-5 h-5 rounded-full border-2 border-slate-700 flex items-center justify-center text-[10px] font-mono text-slate-400">
                            {index + 1}
                          </div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h5 className="font-bold text-sm text-white">{node.title}</h5>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800">
                            {node.state}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mb-2">{node.description}</p>

                        <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-slate-400">
                          <span>Agent: <strong className="text-indigo-400">{node.agentRole}</strong></span>
                          {node.canRunInParallel && (
                            <span className="text-emerald-400">Parallel Capable</span>
                          )}
                          {node.durationMs && (
                            <span>Latency: {node.durationMs}ms</span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
