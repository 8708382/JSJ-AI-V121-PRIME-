import React, { useState, useEffect } from "react";
import {
  Store,
  CheckCircle2,
  Download,
  Power,
  ShieldCheck,
  Star,
  RefreshCw,
  Search,
  Lock,
  Layers,
} from "lucide-react";
import { MarketplaceSkill } from "../../shared/types/v110_4";
import { V110_4_Service } from "../../services/v110_4_Service";

interface Props {
  theme: "dark" | "light";
}

export default function SkillMarketplacePanel({ theme }: Props) {
  const [skills, setSkills] = useState<MarketplaceSkill[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const loadData = async () => {
    setLoading(true);
    try {
      const list = await V110_4_Service.getMarketplaceSkills();
      setSkills(list);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleToggleInstall = async (id: string) => {
    try {
      const updated = await V110_4_Service.toggleMarketplaceInstall(id);
      if (updated) {
        setSkills(skills.map((s) => (s.id === id ? updated : s)));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleEnable = async (id: string) => {
    try {
      const updated = await V110_4_Service.toggleMarketplaceEnable(id);
      if (updated) {
        setSkills(skills.map((s) => (s.id === id ? updated : s)));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const categories = ["All", "Coding", "Communication", "Design", "Analytics", "Android"];

  const filteredSkills = skills.filter((s) => {
    const matchesCat = activeCategory === "All" || s.category === activeCategory;
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div
        className={`p-6 rounded-2xl border transition-all ${
          theme === "dark"
            ? "bg-gradient-to-r from-slate-900 via-teal-950/20 to-slate-900 border-teal-800/40 shadow-xl"
            : "bg-gradient-to-r from-white via-teal-50 to-white border-teal-200 shadow-sm"
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center text-slate-950 shadow-xl shadow-teal-500/20">
              <Store className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-teal-500/20 text-teal-300 border border-teal-500/30">
                  SANDBOXED SKILL STORE & ECOSYSTEM
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-teal-400 text-slate-950">
                  PERMISSION MANIFESTS
                </span>
              </div>
              <h2 className="text-xl font-black tracking-tight mt-1 text-white">
                JSJ Agent Skill Marketplace
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                Extend JSJ AI with vetted autonomous capabilities. Every skill runs in an isolated sandbox with clear permission boundaries and instant kill switches.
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

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                activeCategory === cat
                  ? "bg-teal-500 text-slate-950 shadow-md shadow-teal-500/20"
                  : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="w-full sm:w-64 relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search skills or permissions..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
          />
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSkills.map((skill) => (
          <div
            key={skill.id}
            className="p-5 rounded-2xl border bg-slate-900/90 border-slate-800 flex flex-col justify-between hover:border-slate-700 transition-all space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl p-2 rounded-xl bg-slate-950 border border-slate-800">
                    {skill.icon}
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-white">{skill.name}</h4>
                    <span className="text-[10px] font-mono text-teal-400">
                      v{skill.version} • {skill.author}
                    </span>
                  </div>
                </div>

                <span className="flex items-center gap-1 text-xs font-bold text-amber-400">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>{skill.rating}</span>
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">{skill.description}</p>

              {/* Permissions Manifest */}
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-slate-500 uppercase flex items-center gap-1">
                  <Lock className="w-3 h-3" />
                  <span>Sandbox Permissions:</span>
                </span>
                <div className="flex flex-wrap gap-1">
                  {skill.permissions.map((perm, i) => (
                    <span key={i} className="px-1.5 py-0.5 rounded bg-slate-950 text-slate-400 font-mono text-[9px] border border-slate-800">
                      {perm}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-800/80">
              <span className="text-[10px] font-mono text-slate-500">
                {skill.downloads.toLocaleString()} installs
              </span>

              <div className="flex items-center gap-2">
                {skill.installed && (
                  <button
                    onClick={() => handleToggleEnable(skill.id)}
                    className={`p-2 rounded-xl border transition-all ${
                      skill.enabled
                        ? "bg-emerald-500/20 border-emerald-500/30 text-emerald-300"
                        : "bg-slate-800 border-slate-700 text-slate-500"
                    }`}
                    title={skill.enabled ? "Disable Skill" : "Enable Skill"}
                  >
                    <Power className="w-3.5 h-3.5" />
                  </button>
                )}

                <button
                  onClick={() => handleToggleInstall(skill.id)}
                  className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 ${
                    skill.installed
                      ? "bg-slate-800 hover:bg-slate-700 text-slate-300"
                      : "bg-teal-500 hover:bg-teal-400 text-slate-950 shadow-md shadow-teal-500/20"
                  }`}
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{skill.installed ? "Uninstall" : "Install Skill"}</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
