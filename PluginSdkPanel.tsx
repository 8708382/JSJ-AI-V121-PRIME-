import React, { useState, useEffect } from "react";
import { 
  Boxes, Package, Puzzle, CheckCircle2, ShieldCheck, 
  Code, RefreshCw, Power, Plus, Sparkles, Terminal
} from "lucide-react";
import { PluginSkillManifest } from "../../shared/types/v110_3";
import { V110_3_Service } from "../../services/v110_3_Service";

interface Props {
  theme: "dark" | "light";
}

export default function PluginSdkPanel({ theme }: Props) {
  const [plugins, setPlugins] = useState<PluginSkillManifest[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlugin, setSelectedPlugin] = useState<PluginSkillManifest | null>(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const list = await V110_3_Service.getPlugins();
      setPlugins(list);
      if (list.length > 0 && !selectedPlugin) {
        setSelectedPlugin(list[0]);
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

  const handleToggle = async (pluginId: string) => {
    try {
      const ok = await V110_3_Service.togglePlugin(pluginId);
      if (ok) {
        setPlugins(plugins.map(p => p.id === pluginId 
          ? { ...p, status: p.status === "active" ? "disabled" : "active" } 
          : p
        ));
        if (selectedPlugin && selectedPlugin.id === pluginId) {
          setSelectedPlugin({
            ...selectedPlugin,
            status: selectedPlugin.status === "active" ? "disabled" : "active"
          });
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`p-6 rounded-2xl border transition-all ${
        theme === "dark"
          ? "bg-gradient-to-r from-slate-900 via-violet-950/30 to-slate-900 border-violet-800/40 shadow-xl"
          : "bg-gradient-to-r from-white via-violet-50 to-white border-violet-200 shadow-sm"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-violet-500/20">
              <Boxes className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-violet-500/20 text-violet-300 border border-violet-500/30">
                  PLUGIN & SKILL SDK (PHASE L)
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-400 text-slate-950">
                  V111 READY SPEC
                </span>
              </div>
              <h2 className="text-xl font-black tracking-tight mt-1 text-white">
                Extensible Autonomous Skill Registry
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                Hot-pluggable skills without restarting the AI kernel. Strict manifest validation, capability sandboxing, and type-safe I/O schemas.
              </p>
            </div>
          </div>

          <button
            onClick={loadData}
            className="p-2 rounded-xl border border-slate-700 bg-slate-900 text-slate-300 hover:text-white transition-all self-start sm:self-center"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {/* Plugins Grid & Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Plugin list (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Puzzle className="w-4 h-4 text-violet-400" />
              <span>Installed Skills & Extensions ({plugins.length})</span>
            </h3>
            <span className="text-xs font-mono text-slate-400">Sandboxed Environment</span>
          </div>

          <div className="space-y-3">
            {plugins.map((plugin) => (
              <div
                key={plugin.id}
                onClick={() => setSelectedPlugin(plugin)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedPlugin?.id === plugin.id
                    ? "bg-slate-900 border-violet-500/60 shadow-lg shadow-violet-500/10"
                    : "bg-slate-950 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-white">{plugin.name}</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                      v{plugin.version}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                      plugin.status === "active" 
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" 
                        : "bg-slate-800 text-slate-400"
                    }`}>
                      {plugin.status}
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggle(plugin.id);
                      }}
                      className={`p-1 rounded-lg transition-all ${
                        plugin.status === "active" ? "text-emerald-400 hover:text-emerald-300" : "text-slate-500 hover:text-slate-300"
                      }`}
                      title="Toggle plugin"
                    >
                      <Power className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-400 mb-3">{plugin.description}</p>

                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-2 border-t border-slate-800/80">
                  <span>Author: {plugin.author}</span>
                  <div className="flex gap-1.5">
                    {plugin.capabilities.map((cap, i) => (
                      <span key={i} className="px-1.5 py-0.5 rounded bg-slate-900 text-violet-300">
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Plugin Manifest Inspector (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          {selectedPlugin ? (
            <div className={`p-5 rounded-2xl border ${
              theme === "dark" ? "bg-slate-900/90 border-slate-800" : "bg-white border-zinc-200 shadow-sm"
            } space-y-3`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-violet-400 uppercase">
                  Skill Manifest Inspector
                </span>
                <span className="text-[10px] font-mono text-slate-500">manifest.json</span>
              </div>

              <pre className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-violet-300 overflow-x-auto max-h-96">
                {JSON.stringify(selectedPlugin, null, 2)}
              </pre>

              <div className="p-3 rounded-xl bg-violet-500/10 border border-violet-500/30 text-xs text-violet-300">
                <span className="font-bold">Next-Gen Sovereign SDK:</span> Developers can write custom plugins implementing this schema to inject autonomous tools directly into the Meta-Orchestrator without modifying core kernel files.
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-xs text-slate-500 border border-dashed border-slate-800 rounded-xl">
              Select a plugin to inspect its manifest schema.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
