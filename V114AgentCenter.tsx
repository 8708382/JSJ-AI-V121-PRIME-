import React, { useState, useEffect } from "react";
import {
  Users,
  Shield,
  Activity,
  Cpu,
  RefreshCw,
  Play,
  Pause,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Bot
} from "lucide-react";
import { agentRegistry } from "../../v114/AgentRegistry";
import { AgentDescriptor, AgentRole } from "../../v114/types";
import { v114EventBus } from "../../v114/V114EventBus";

export const V114AgentCenter: React.FC = () => {
  const [agents, setAgents] = useState<AgentDescriptor[]>([]);
  const [selectedAgent, setSelectedAgent] = useState<AgentDescriptor | null>(null);
  const [recentLogs, setRecentLogs] = useState<any[]>([]);
  const [filterRole, setFilterRole] = useState<string>("ALL");

  const refreshAgents = () => {
    const list = agentRegistry.getAllAgents();
    setAgents(list);
    if (!selectedAgent && list.length > 0) {
      setSelectedAgent(list[0]);
    }
  };

  useEffect(() => {
    refreshAgents();
    setRecentLogs(v114EventBus.getRecentEvents(25));

    const unsubscribe = v114EventBus.subscribe("*", () => {
      refreshAgents();
      setRecentLogs(v114EventBus.getRecentEvents(25));
    });

    return () => unsubscribe();
  }, []);

  const filteredAgents = filterRole === "ALL"
    ? agents
    : agents.filter(a => a.role === filterRole);

  const getStatusBadge = (status: AgentDescriptor["status"]) => {
    switch (status) {
      case "WORKING":
        return <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> WORKING</span>;
      case "WAITING_APPROVAL":
        return <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center gap-1"><Clock className="w-3 h-3" /> APPROVAL REQ</span>;
      case "FAILED":
        return <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-red-500/20 text-red-400 border border-red-500/30 flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> FAILED</span>;
      default:
        return <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-slate-800 text-slate-400 border border-slate-700">IDLE</span>;
    }
  };

  return (
    <div id="v114-agent-center" className="h-full flex flex-col bg-slate-950 text-slate-100 overflow-hidden">
      {/* Top Header */}
      <div className="p-4 border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-tr from-cyan-600 to-indigo-600 shadow-md shadow-cyan-900/20">
            <Users className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-base font-bold tracking-tight text-white flex items-center gap-2">
              Autonomous Agent Council
              <span className="px-2 py-0.5 text-xs font-mono rounded bg-cyan-950 text-cyan-400 border border-cyan-800/50">
                12 Specialists
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Role-bounded autonomous agents with explicit permissions & capability guardrails
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={refreshAgents}
            className="px-3 py-1.5 text-xs rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 transition flex items-center gap-1.5 text-slate-300"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh Fleet
          </button>
        </div>
      </div>

      {/* Main Grid: Left fleet list, Right agent details & event stream */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 overflow-hidden">
        {/* Left Agent Fleet List */}
        <div className="md:col-span-5 border-r border-slate-800/80 overflow-y-auto p-3 space-y-2">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800/50">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Fleet Roster ({agents.length})
            </span>
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="bg-slate-900 border border-slate-700 text-xs rounded px-2 py-1 text-slate-300 focus:outline-none"
            >
              <option value="ALL">All Roles</option>
              {agents.map(a => (
                <option key={a.role} value={a.role}>{a.role}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            {filteredAgents.map(agent => {
              const isSelected = selectedAgent?.role === agent.role;
              return (
                <div
                  key={agent.id}
                  onClick={() => setSelectedAgent(agent)}
                  className={`p-3 rounded-xl border transition cursor-pointer text-left ${
                    isSelected
                      ? "bg-slate-900 border-cyan-500/50 shadow-md shadow-cyan-950/20"
                      : "bg-slate-900/40 border-slate-800/80 hover:bg-slate-900/80 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="font-semibold text-sm text-slate-200 flex items-center gap-1.5">
                      <Bot className="w-4 h-4 text-cyan-400 shrink-0" />
                      {agent.name}
                    </div>
                    {getStatusBadge(agent.status)}
                  </div>
                  <div className="text-xs text-slate-400 line-clamp-1 mb-2">
                    {agent.description}
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                    <span>Tasks: {agent.metrics.tasksCompleted}</span>
                    <span>Avg: {agent.metrics.avgLatencyMs}ms</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Details Panel */}
        <div className="md:col-span-7 overflow-y-auto p-4 space-y-4 bg-slate-950/60">
          {selectedAgent ? (
            <div className="space-y-4">
              {/* Selected Agent Header */}
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="px-2 py-0.5 text-xs font-mono rounded bg-slate-800 text-cyan-400 border border-slate-700">
                      {selectedAgent.role}
                    </span>
                    <h3 className="text-base font-bold text-white mt-1">
                      {selectedAgent.name}
                    </h3>
                    <p className="text-xs text-slate-300 mt-1">
                      {selectedAgent.description}
                    </p>
                  </div>
                  {getStatusBadge(selectedAgent.status)}
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800 text-xs">
                  <div className="p-2 rounded-lg bg-slate-950 border border-slate-800/80 text-center">
                    <div className="text-slate-400">Completed</div>
                    <div className="text-sm font-bold text-emerald-400">{selectedAgent.metrics.tasksCompleted}</div>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-950 border border-slate-800/80 text-center">
                    <div className="text-slate-400">Failures</div>
                    <div className="text-sm font-bold text-red-400">{selectedAgent.metrics.tasksFailed}</div>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-950 border border-slate-800/80 text-center">
                    <div className="text-slate-400">Avg Latency</div>
                    <div className="text-sm font-bold text-cyan-400">{selectedAgent.metrics.avgLatencyMs}ms</div>
                  </div>
                </div>
              </div>

              {/* Capabilities & Permissions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Permitted Tools */}
                <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <h4 className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5 uppercase tracking-wider">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Permitted Capabilities & Tools
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedAgent.capabilities.map(cap => (
                      <span key={cap} className="px-2 py-0.5 text-xs rounded bg-emerald-950/40 text-emerald-300 border border-emerald-800/40">
                        {cap}
                      </span>
                    ))}
                    {selectedAgent.allowedTools.map(tool => (
                      <span key={tool} className="px-2 py-0.5 text-xs font-mono rounded bg-slate-800 text-slate-300 border border-slate-700">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Explicitly Denied Tools */}
                <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <h4 className="text-xs font-semibold text-red-400 flex items-center gap-1.5 uppercase tracking-wider">
                    <Shield className="w-3.5 h-3.5" />
                    Explicitly Denied (Zero-Trust)
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedAgent.deniedTools.length > 0 ? (
                      selectedAgent.deniedTools.map(tool => (
                        <span key={tool} className="px-2 py-0.5 text-xs font-mono rounded bg-red-950/40 text-red-300 border border-red-800/40">
                          {tool}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-slate-400 italic">No explicit tool prohibitions</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Live Event Stream */}
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 uppercase tracking-wider">
                    <Activity className="w-3.5 h-3.5 text-cyan-400" />
                    Live Agent Activity Bus
                  </h4>
                  <span className="text-xs font-mono text-slate-400">Recent {recentLogs.length} events</span>
                </div>
                <div className="max-h-48 overflow-y-auto space-y-1.5 font-mono text-xs pr-1">
                  {recentLogs.map((log) => (
                    <div
                      key={log.id}
                      className="p-2 rounded bg-slate-950 border border-slate-800/60 flex items-start justify-between gap-2"
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            log.status === "SUCCESS" ? "bg-emerald-400" :
                            log.status === "WARNING" ? "bg-amber-400" :
                            log.status === "ERROR" ? "bg-red-400" : "bg-cyan-400"
                          }`} />
                          <span className="text-cyan-400 font-semibold">{log.type}</span>
                          {log.agentRole && (
                            <span className="text-slate-400 text-xs">[{log.agentRole}]</span>
                          )}
                        </div>
                        <div className="text-slate-300 text-xs">{log.action}</div>
                      </div>
                      <span className="text-slate-400 text-[10px] whitespace-nowrap">
                        {new Date(log.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-slate-400 text-sm">
              Select an agent to inspect capabilities and activity
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
