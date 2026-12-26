import React, { useState } from "react";
import { 
  Puzzle, Code, Smartphone, Database, Search, Image, 
  TrendingUp, Shield, Lock, Check, ChevronRight, Terminal, Zap
} from "lucide-react";
import { RegisteredSkills, SkillRegistry } from "../../skills";
import { SkillDefinition } from "../../skills/types";

interface SkillsMarketplacePanelProps {
  theme: "light" | "dark";
  onShowToast: (msg: string) => void;
}

export default function SkillsMarketplacePanel({
  theme,
  onShowToast
}: SkillsMarketplacePanelProps) {
  const [skills, setSkills] = useState<SkillDefinition[]>(RegisteredSkills);
  const [selectedSkill, setSelectedSkill] = useState<SkillDefinition>(RegisteredSkills[0]);

  const getSkillIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case "code": return <Code className="w-5 h-5 text-emerald-400" />;
      case "image": return <Image className="w-5 h-5 text-pink-400" />;
      case "search": return <Search className="w-5 h-5 text-amber-400" />;
      case "smartphone": return <Smartphone className="w-5 h-5 text-blue-400" />;
      case "database": return <Database className="w-5 h-5 text-purple-400" />;
      case "trendingup": return <TrendingUp className="w-5 h-5 text-cyan-400" />;
      default: return <Puzzle className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className={`p-6 rounded-2xl border ${
        theme === "dark" 
          ? "bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950/30 border-slate-800" 
          : "bg-white border-zinc-200 shadow-sm"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center text-slate-950 shadow-lg shadow-amber-500/20">
              <Puzzle className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black tracking-tight">Plugin & Skill Architecture Registry</h2>
                <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-amber-400 text-slate-950">
                  EXTENSIBLE ARCHITECTURE
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Modular skill contracts defining allowed actions, input schemas, output schemas, and capability barriers.
              </p>
            </div>
          </div>

          <div className="text-xs font-mono text-slate-400">
            {skills.length} Core Skills Registered
          </div>
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Col: Skill Selector List */}
        <div className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block px-1">
            Registered Skills ({skills.length})
          </span>

          <div className="space-y-2">
            {skills.map((skill) => {
              const isSelected = selectedSkill.id === skill.id;
              return (
                <button
                  key={skill.id}
                  onClick={() => setSelectedSkill(skill)}
                  className={`w-full p-4 rounded-xl border text-left transition-all flex items-center justify-between ${
                    isSelected
                      ? "bg-amber-500/10 border-amber-400 text-white shadow-lg shadow-amber-500/10"
                      : "bg-slate-900/60 hover:bg-slate-900 border-slate-800 text-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">
                      {getSkillIcon(skill.iconName)}
                    </div>
                    <div>
                      <h4 className="font-bold text-xs">{skill.name}</h4>
                      <p className="text-[10px] text-slate-400 font-mono">
                        Agent: {skill.assignedAgent} • v{skill.version}
                      </p>
                    </div>
                  </div>

                  <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? "text-amber-400 translate-x-1" : "text-slate-600"}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 2 Cols: Selected Skill Contract Inspector */}
        <div className="lg:col-span-2 space-y-4">
          <div className={`p-6 rounded-2xl border ${
            theme === "dark" ? "bg-slate-900/70 border-slate-800" : "bg-white border-zinc-200"
          }`}>
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  {getSkillIcon(selectedSkill.iconName)}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">{selectedSkill.name}</h3>
                  <p className="text-xs text-slate-400">{selectedSkill.description}</p>
                </div>
              </div>
              <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono font-bold">
                ACTIVE
              </span>
            </div>

            {/* Allowed Actions Section */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
                <Zap className="w-4 h-4" />
                <span>Allowed Actions & Contract Schemas ({selectedSkill.allowedActions.length})</span>
              </h4>

              <div className="space-y-3">
                {selectedSkill.allowedActions.map((act, i) => (
                  <div key={i} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-xs text-white">{act.name}</span>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                          act.risk === "critical"
                            ? "bg-rose-500/20 text-rose-400"
                            : act.risk === "high"
                              ? "bg-amber-500/20 text-amber-400"
                              : "bg-emerald-500/20 text-emerald-400"
                        }`}>
                          {act.risk} Risk
                        </span>
                      </div>
                      {act.confirmationRequired && (
                        <span className="text-[10px] text-amber-400 font-mono">
                          ⚠️ Requires Confirmation
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-400">{act.description}</p>

                    {/* Input Schema Parameters */}
                    <div className="pt-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                        Input Parameters:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {act.inputSchema.map((param, pidx) => (
                          <div key={pidx} className="p-2 rounded bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300">
                            <div className="flex items-center justify-between text-[10px] text-amber-300 mb-0.5">
                              <span>{param.name}</span>
                              <span className="text-slate-500">[{param.type}]</span>
                            </div>
                            <p className="text-[10px] text-slate-400 leading-tight">{param.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Output Schema */}
                    <div className="pt-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                        Output Contract:
                      </span>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800 font-mono text-[10px] text-cyan-300">
                        {act.outputSchema.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
