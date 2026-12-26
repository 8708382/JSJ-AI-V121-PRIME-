import React, { useState, useEffect } from "react";
import { 
  Target, Rocket, CheckCircle2, Circle, Clock, ChevronRight,
  TrendingUp, Award, Layers, Sparkles, Plus, AlertCircle, 
  FileText, Code, CheckSquare, RefreshCw, ArrowRight
} from "lucide-react";
import { Mission, MissionMilestoneV2 } from "../../shared/types/v110_3";
import { V110_3_Service } from "../../services/v110_3_Service";

interface Props {
  theme: "dark" | "light";
}

export default function MissionControlPanel({ theme }: Props) {
  const [missions, setMissions] = useState<Mission[]>([]);
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null);
  const [loading, setLoading] = useState(true);
  const [showNewMissionModal, setShowNewMissionModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newObjective, setNewObjective] = useState("");
  const [advancingMilestoneId, setAdvancingMilestoneId] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await V110_3_Service.getMissions();
      setMissions(data);
      if (data.length > 0 && !selectedMission) {
        setSelectedMission(data[0]);
      } else if (selectedMission) {
        const fresh = data.find(m => m.id === selectedMission.id);
        if (fresh) setSelectedMission(fresh);
      }
    } catch (err) {
      console.error("Failed to load missions", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateMission = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newObjective.trim()) return;
    try {
      const mission = await V110_3_Service.createMission(newTitle, newObjective);
      setMissions([mission, ...missions]);
      setSelectedMission(mission);
      setShowNewMissionModal(false);
      setNewTitle("");
      setNewObjective("");
    } catch (err) {
      console.error(err);
    }
  };

  const handleAdvanceMilestone = async (milestoneId: string) => {
    if (!selectedMission) return;
    setAdvancingMilestoneId(milestoneId);
    try {
      const updated = await V110_3_Service.advanceMilestone(selectedMission.id, milestoneId);
      setSelectedMission(updated);
      setMissions(missions.map(m => m.id === updated.id ? updated : m));
    } catch (err) {
      console.error(err);
    } finally {
      setAdvancingMilestoneId(null);
    }
  };

  const currentMission = selectedMission || missions[0];

  return (
    <div className="space-y-6">
      {/* Top Mission Header Banner */}
      <div className={`p-6 rounded-2xl border transition-all ${
        theme === "dark"
          ? "bg-gradient-to-r from-slate-900 via-purple-950/40 to-slate-900 border-purple-800/40 shadow-xl"
          : "bg-gradient-to-r from-white via-purple-50 to-white border-purple-200 shadow-sm"
      }`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-purple-500/20 shrink-0">
              <Rocket className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  GOAL MODE 2.0 • MISSION CONTROL
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-400 text-slate-950">
                  DAG REVIEW LOOP ACTIVE
                </span>
              </div>
              <h2 className="text-xl font-black tracking-tight mt-1 text-white">
                {currentMission ? currentMission.title : "Mission Control Central"}
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
                {currentMission ? currentMission.objective : "Decomposes long-term strategic objectives into Milestone DAGs, Projects, and Autonomous Tasks."}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowNewMissionModal(true)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-purple-500/20 flex items-center gap-2 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Launch New Mission</span>
            </button>
            <button
              onClick={loadData}
              className="p-2 rounded-xl border border-slate-700 bg-slate-900 text-slate-300 hover:text-white transition-all"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>
      </div>

      {currentMission && (
        <>
          {/* Mission Stats & Overall Progress Meter */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className={`p-4 rounded-xl border ${
              theme === "dark" ? "bg-slate-900/80 border-slate-800" : "bg-white border-zinc-200"
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Overall Mission Progress</span>
                <TrendingUp className="w-4 h-4 text-purple-400" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-purple-400">{currentMission.overallProgress}%</span>
                <span className="text-[10px] font-mono text-slate-400">Autonomous completion</span>
              </div>
              {/* Progress Bar with Visual Fill */}
              <div className="w-full h-2.5 bg-slate-800 rounded-full mt-3 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-emerald-400 rounded-full transition-all duration-500"
                  style={{ width: `${currentMission.overallProgress}%` }}
                />
              </div>
            </div>

            <div className={`p-4 rounded-xl border ${
              theme === "dark" ? "bg-slate-900/80 border-slate-800" : "bg-white border-zinc-200"
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Milestone Breakdown</span>
                <Target className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-2xl font-black text-white">
                {currentMission.milestones.filter(m => m.status === "completed").length} / {currentMission.milestones.length}
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                {currentMission.milestones.filter(m => m.status === "in_progress").length} in active execution pipeline
              </p>
            </div>

            <div className={`p-4 rounded-xl border ${
              theme === "dark" ? "bg-slate-900/80 border-slate-800" : "bg-white border-zinc-200"
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Tasks & DAG</span>
                <CheckSquare className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-black text-emerald-400">
                {currentMission.completedTasks} / {currentMission.totalTasks} Done
              </div>
              <p className="text-[11px] text-slate-400 mt-1 font-mono">
                {currentMission.totalTasks - currentMission.completedTasks} pending agent steps
              </p>
            </div>

            <div className={`p-4 rounded-xl border ${
              theme === "dark" ? "bg-slate-900/80 border-slate-800" : "bg-white border-zinc-200"
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Generated Artifacts</span>
                <Award className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="text-2xl font-black text-cyan-400">{currentMission.artifactsCount} Artifacts</div>
              <p className="text-[11px] text-slate-400 mt-1 font-mono">Code, datasets & architectural schemas</p>
            </div>
          </div>

          {/* Strategic Checklist Dashboard */}
          <div className={`p-5 rounded-2xl border ${
            theme === "dark" ? "bg-slate-900/90 border-slate-800" : "bg-white border-zinc-200 shadow-sm"
          }`}>
            <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>JSJ AI Strategic Readiness Checklist</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                { label: "AI Core", status: "completed", icon: CheckCircle2, color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30" },
                { label: "Memory Brain", status: "completed", icon: CheckCircle2, color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30" },
                { label: "Agent System", status: "completed", icon: CheckCircle2, color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30" },
                { label: "Android Intelligence", status: "in_progress", icon: Sparkles, color: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
                { label: "Multi-device Sync", status: "in_progress", icon: RefreshCw, color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/30" },
                { label: "Advanced Voice", status: "in_progress", icon: Circle, color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/30" },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className={`p-3 rounded-xl border flex items-center gap-2.5 ${item.color}`}>
                    <Icon className="w-4 h-4 shrink-0" />
                    <div>
                      <div className="font-bold text-xs text-white leading-none">{item.label}</div>
                      <span className="text-[9px] uppercase tracking-wider font-mono opacity-80 mt-1 block">
                        {item.status.replace("_", " ")}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Milestones Hierarchy Tree */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-purple-400" />
                <span>Mission Milestones & Project Architecture ({currentMission.milestones.length})</span>
              </h3>
              <span className="text-xs text-slate-400 font-mono">Sequential DAG Alignment</span>
            </div>

            <div className="space-y-3">
              {currentMission.milestones.map((m, idx) => (
                <div
                  key={m.id}
                  className={`p-5 rounded-xl border transition-all ${
                    m.status === "completed"
                      ? "bg-slate-950/60 border-emerald-500/30"
                      : m.status === "in_progress"
                      ? "bg-slate-900 border-purple-500/50 shadow-lg shadow-purple-500/5"
                      : "bg-slate-950/40 border-slate-800/80 opacity-70"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                    <div className="flex items-start sm:items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono font-bold text-xs shrink-0 ${
                        m.status === "completed"
                          ? "bg-emerald-500 text-slate-950"
                          : m.status === "in_progress"
                          ? "bg-purple-500 text-white animate-pulse"
                          : "bg-slate-800 text-slate-400"
                      }`}>
                        #{m.order}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-sm text-white">{m.title}</h4>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                            m.status === "completed"
                              ? "bg-emerald-500/20 text-emerald-300"
                              : m.status === "in_progress"
                              ? "bg-purple-500/20 text-purple-300"
                              : "bg-slate-800 text-slate-400"
                          }`}>
                            {m.status.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">{m.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <span className="text-xs font-mono font-bold text-purple-300">{m.progress}%</span>
                        <div className="w-24 h-1.5 bg-slate-800 rounded-full mt-1">
                          <div
                            className="h-full bg-purple-500 rounded-full transition-all"
                            style={{ width: `${m.progress}%` }}
                          />
                        </div>
                      </div>

                      {m.status !== "completed" && (
                        <button
                          onClick={() => handleAdvanceMilestone(m.id)}
                          disabled={advancingMilestoneId === m.id}
                          className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center gap-1.5 transition-all disabled:opacity-50"
                        >
                          {advancingMilestoneId === m.id ? (
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <ArrowRight className="w-3.5 h-3.5" />
                          )}
                          <span>Advance</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Sub-projects list if any */}
                  {m.projects && m.projects.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-slate-800/80 space-y-2">
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                        Assigned Projects & Agent Roles:
                      </span>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {m.projects.map((p) => (
                          <div key={p.id} className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between">
                            <div>
                              <div className="text-xs font-bold text-slate-200">{p.title}</div>
                              <div className="text-[10px] text-slate-400 flex items-center gap-2 mt-0.5">
                                <span className="font-mono text-purple-400">Agent: {p.assignedAgent}</span>
                                <span>•</span>
                                <span>{p.taskIds.length} Tasks linked</span>
                              </div>
                            </div>
                            <span className="text-xs font-mono font-bold text-emerald-400">{p.progress}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* New Mission Modal */}
      {showNewMissionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Rocket className="w-5 h-5 text-purple-400" />
              <span>Launch Long-Term Strategic Mission</span>
            </h3>
            <p className="text-xs text-slate-400">
              Enter your visionary objective. Mission Control will analyze feasibility, decompose milestones, and formulate the project DAG.
            </p>

            <form onSubmit={handleCreateMission} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Mission Title</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Expand Multi-Device Android Ecosystem"
                  className="w-full px-3 py-2.5 rounded-xl text-xs bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-purple-400"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Strategic Objective (Detailed Vision)</label>
                <textarea
                  value={newObjective}
                  onChange={(e) => setNewObjective(e.target.value)}
                  placeholder="e.g. Connect JSJ AI across phone, web, and desktop with real-time audio interruption and zero context loss."
                  rows={4}
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-purple-400"
                  required
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewMissionModal(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold text-xs shadow-lg"
                >
                  Decompose & Launch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
