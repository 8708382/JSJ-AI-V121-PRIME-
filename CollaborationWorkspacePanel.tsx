import React, { useState, useEffect } from "react";
import {
  Users2,
  Code2,
  CheckCircle2,
  Search,
  ShieldCheck,
  Play,
  Plus,
  RefreshCw,
  GitPullRequest,
  FileCode,
  Layers,
} from "lucide-react";
import { CollaborationProject } from "../../shared/types/v110_4";
import { V110_4_Service } from "../../services/v110_4_Service";

interface Props {
  theme: "dark" | "light";
}

export default function CollaborationWorkspacePanel({ theme }: Props) {
  const [project, setProject] = useState<CollaborationProject | null>(null);
  const [loading, setLoading] = useState(true);
  const [newKey, setNewKey] = useState("");
  const [newValue, setNewValue] = useState("");
  const [author, setAuthor] = useState("Research Agent");

  const loadData = async () => {
    setLoading(true);
    try {
      const p = await V110_4_Service.getCollaborationProject();
      setProject(p);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAdvance = async () => {
    try {
      const p = await V110_4_Service.advanceCollaborationStage();
      setProject(p);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddContext = async () => {
    if (!newKey.trim() || !newValue.trim()) return;
    try {
      const p = await V110_4_Service.addCollaborationContext(newKey, newValue, author);
      setProject(p);
      setNewKey("");
      setNewValue("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div
        className={`p-6 rounded-2xl border transition-all ${
          theme === "dark"
            ? "bg-gradient-to-r from-slate-900 via-blue-950/20 to-slate-900 border-blue-800/40 shadow-xl"
            : "bg-gradient-to-r from-white via-blue-50 to-white border-blue-200 shadow-sm"
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-xl shadow-blue-500/20">
              <Users2 className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-500/30">
                  MULTI-AGENT COLLABORATION MESH
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-blue-400 text-slate-950">
                  MINIMUM SUFFICIENT CONTEXT
                </span>
              </div>
              <h2 className="text-xl font-black tracking-tight mt-1 text-white">
                Synchronized Agent Workspace
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                Planner, Researcher, Coder, and Reviewer collaborate in an orchestrated DAG. Each agent receives strictly filtered, necessary context to eliminate hallucination and token waste.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-center">
            {project?.status !== "completed" && (
              <button
                id="btn-advance-collaboration"
                onClick={handleAdvance}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all shadow-md shadow-blue-600/20"
              >
                <GitPullRequest className="w-4 h-4" />
                <span>Advance Stage</span>
              </button>
            )}
            <button
              onClick={loadData}
              className="p-2.5 rounded-xl border border-slate-700 bg-slate-900 text-slate-300 hover:text-white"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>
      </div>

      {project && (
        <>
          {/* Agent Pipeline Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {project.agents.map((ag) => (
              <div
                key={ag.id}
                className={`p-4 rounded-xl border transition-all ${
                  ag.status === "working"
                    ? "bg-slate-900 border-blue-500/60 shadow-lg shadow-blue-500/10"
                    : ag.status === "done"
                    ? "bg-slate-950 border-emerald-500/30"
                    : "bg-slate-950/60 border-slate-800"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{ag.avatar}</span>
                    <div>
                      <div className="font-bold text-xs text-white">{ag.name}</div>
                      <div className="text-[10px] font-mono text-blue-400">{ag.role}</div>
                    </div>
                  </div>

                  <span
                    className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                      ag.status === "working"
                        ? "bg-blue-500/20 text-blue-300 border border-blue-500/30 animate-pulse"
                        : ag.status === "done"
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    {ag.status}
                  </span>
                </div>

                <div className="text-[11px] text-slate-400 mt-2 line-clamp-2">
                  {ag.currentFocus}
                </div>
              </div>
            ))}
          </div>

          {/* 2-Column: Shared Context & Artifact Code */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Shared Context Board */}
            <div className="lg:col-span-6 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Layers className="w-4 h-4 text-blue-400" />
                  <span>Shared Context Bus ({project.sharedContext.length})</span>
                </h3>
                <span className="text-[10px] font-mono text-slate-500">Atomic State Cache</span>
              </div>

              <div className="space-y-2">
                {project.sharedContext.map((item) => (
                  <div key={item.id} className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="font-bold text-blue-300">{item.key}</span>
                      <span className="text-slate-500">By {item.updatedBy}</span>
                    </div>
                    <p className="text-xs text-slate-300">{item.value}</p>
                  </div>
                ))}
              </div>

              {/* Add Context Input */}
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <span className="text-[10px] font-mono text-slate-400 uppercase">Publish Shared Context:</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Key (e.g. CPU_TARGET)"
                    value={newKey}
                    onChange={(e) => setNewKey(e.target.value)}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white"
                  />
                  <input
                    type="text"
                    placeholder="Value spec..."
                    value={newValue}
                    onChange={(e) => setNewValue(e.target.value)}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white"
                  />
                </div>
                <button
                  onClick={handleAddContext}
                  className="w-full py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs"
                >
                  Broadcast to Agents
                </button>
              </div>
            </div>

            {/* Artifact Code Output */}
            <div className="lg:col-span-6 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <FileCode className="w-4 h-4 text-emerald-400" />
                  <span>Synthesized Artifact ({project.outputArtifact?.filename})</span>
                </h3>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                    project.outputArtifact?.approved
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "bg-amber-500/20 text-amber-300"
                  }`}
                >
                  {project.outputArtifact?.approved ? "✓ APPROVED" : "IN REVIEW"}
                </span>
              </div>

              <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-300 overflow-x-auto max-h-80">
                {project.outputArtifact?.content}
              </pre>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
