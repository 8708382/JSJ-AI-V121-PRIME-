/**
 * JSJ AI V115 — Agent Swarm Center
 * Visual control matrix for all 16 Specialized Autonomous Agents.
 */

import React, { useState, useEffect } from "react";
import { agentSwarmV2 } from "../../v115/Agents/AgentSwarmV2";
import { V115AgentDescriptor, V115AgentRole } from "../../v115/types";
import {
  Users,
  Shield,
  Clock,
  CheckCircle2,
  Activity,
  AlertTriangle,
  Zap
} from "lucide-react";

export const V115AgentSwarmCenter: React.FC = () => {
  const [agents, setAgents] = useState<V115AgentDescriptor[]>([]);
  const [selectedAgent, setSelectedAgent] = useState<V115AgentDescriptor | null>(null);

  useEffect(() => {
    setAgents(agentSwarmV2.getAllAgents());
    const interval = setInterval(() => {
      setAgents(agentSwarmV2.getAllAgents());
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-indigo-400" />
            Sovereign Agent Swarm V2 (16 Specialists)
          </h2>
          <p className="text-sm text-slate-400">
            Bounded autonomous agents with zero unverified execution and explicit privilege boundaries.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-xs flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-slate-300 font-mono">16/16 AGENTS ACTIVE</span>
          </div>
        </div>
      </div>

      {/* Grid of 16 Agents */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {agents.map(ag => {
          const isSelected = selectedAgent?.id === ag.id;
          return (
            <div
              key={ag.id}
              onClick={() => setSelectedAgent(ag)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                isSelected
                  ? "bg-indigo-950/40 border-indigo-500/60 shadow-lg shadow-indigo-500/10"
                  : "bg-slate-900/70 border-slate-800 hover:border-slate-700 hover:bg-slate-900"
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-cyan-400 border border-slate-700">
                  {ag.role.replace("_AGENT", "")}
                </span>
                <span
                  className={`text-[9px] px-2 py-0.5 rounded-full font-mono font-bold uppercase ${
                    ag.riskLevel === "CRITICAL"
                      ? "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                      : ag.riskLevel === "HIGH"
                      ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                      : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                  }`}
                >
                  {ag.riskLevel}
                </span>
              </div>

              <h4 className="font-bold text-sm text-white mb-1 line-clamp-1">{ag.name}</h4>
              <p className="text-xs text-slate-400 line-clamp-2 mb-3 leading-relaxed">{ag.description}</p>

              <div className="pt-2 border-t border-slate-800/80 grid grid-cols-2 gap-2 text-[11px] font-mono text-slate-400">
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  <span>{ag.metrics.tasksCompleted} done</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-cyan-400" />
                  <span>{ag.metrics.avgLatencyMs}ms</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Agent Details Modal/Drawer */}
      {selectedAgent && (
        <div className="bg-slate-900/90 border border-indigo-500/30 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-bold">
                {selectedAgent.role}
              </span>
              <h3 className="text-lg font-bold text-white">{selectedAgent.name}</h3>
            </div>
            <button
              onClick={() => setSelectedAgent(null)}
              className="text-xs text-slate-400 hover:text-white px-2 py-1 bg-slate-800 rounded-lg"
            >
              Close
            </button>
          </div>

          <p className="text-sm text-slate-300">{selectedAgent.description}</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-xs text-slate-400 block mb-1">Capabilities</span>
              <div className="flex flex-wrap gap-1">
                {selectedAgent.capabilities.map(c => (
                  <span key={c} className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-indigo-300 font-mono">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-xs text-slate-400 block mb-1">Allowed Tools</span>
              <div className="flex flex-wrap gap-1">
                {selectedAgent.allowedTools.map(t => (
                  <span key={t} className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-950/40 text-emerald-400 font-mono border border-emerald-900">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-xs text-slate-400 block mb-1">Execution Telemetry</span>
              <div className="text-xs font-mono space-y-1 text-slate-300">
                <div>Timeout: {selectedAgent.timeoutMs}ms</div>
                <div>Max Retries: {selectedAgent.maxRetries}</div>
                <div>Avg Latency: {selectedAgent.metrics.avgLatencyMs}ms</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
