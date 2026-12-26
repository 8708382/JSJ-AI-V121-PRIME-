import React, { useState, useEffect } from "react";
import { 
  Share2, Database, GitCommit, Plus, RefreshCw, Sparkles, 
  ArrowRight, ShieldCheck, AlertCircle, History, Check, User, 
  FolderGit2, Cpu, Settings2, Heart
} from "lucide-react";
import { GraphEntity, GraphRelationship, KnowledgeFactVersion } from "../../shared/types/v110_3";
import { V110_3_Service } from "../../services/v110_3_Service";

interface Props {
  theme: "dark" | "light";
}

export default function KnowledgeGraphPanel({ theme }: Props) {
  const [entities, setEntities] = useState<GraphEntity[]>([]);
  const [relationships, setRelationships] = useState<GraphRelationship[]>([]);
  const [factVersions, setFactVersions] = useState<KnowledgeFactVersion[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedEntityId, setSelectedEntityId] = useState<string>("ENT-SOHIL");

  const [newEntityName, setNewEntityName] = useState("");
  const [newEntityType, setNewEntityType] = useState<GraphEntity["type"]>("project");
  const [showAddEntity, setShowAddEntity] = useState(false);

  const [newFactKey, setNewFactKey] = useState("target_goal");
  const [newFactValue, setNewFactValue] = useState("World's #1 Sovereign Multi-Device AI OS");
  const [factNotice, setFactNotice] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await V110_3_Service.getKnowledgeGraph();
      setEntities(data.entities);
      setRelationships(data.relationships);
      setFactVersions(data.factVersions);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAddEntity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEntityName.trim()) return;
    try {
      const ent = await V110_3_Service.addGraphEntity(newEntityName, newEntityType);
      setEntities([...entities, ent]);
      setShowAddEntity(false);
      setNewEntityName("");
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateFact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEntityId || !newFactKey.trim() || !newFactValue.trim()) return;
    try {
      const res = await V110_3_Service.updateFactVersion(selectedEntityId, newFactKey, newFactValue, "Graph Inspector");
      setFactNotice(res.conflictDetected 
        ? `Conflict Detected! Archived prior version and stamped Version ${res.newVersion.version} as Latest Verified.`
        : `Stored Fact Version ${res.newVersion.version} successfully.`
      );
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const getEntityIcon = (type: GraphEntity["type"]) => {
    switch (type) {
      case "person": return User;
      case "project": return FolderGit2;
      case "agent": return Cpu;
      case "technology": return Database;
      case "preference": return Heart;
      default: return Share2;
    }
  };

  const selectedEntity = entities.find(e => e.id === selectedEntityId) || entities[0];
  const relatedRels = relationships.filter(r => r.fromEntityId === selectedEntityId || r.toEntityId === selectedEntityId);
  const currentFacts = factVersions.filter(f => f.entityId === selectedEntityId);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`p-6 rounded-2xl border transition-all ${
        theme === "dark"
          ? "bg-gradient-to-r from-slate-900 via-emerald-950/30 to-slate-900 border-emerald-800/40 shadow-xl"
          : "bg-gradient-to-r from-white via-emerald-50 to-white border-emerald-200 shadow-sm"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-slate-950 shadow-lg shadow-emerald-500/20">
              <Share2 className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  KNOWLEDGE GRAPH MEMORY
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-400 text-slate-950">
                  FACT VERSIONING & CONFLICT RESOLVER
                </span>
              </div>
              <h2 className="text-xl font-black tracking-tight mt-1 text-white">
                Relational Semantic Knowledge Graph
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                Replaces flat text logs with structured Entity-Relationship networks. Automatically tracks fact versions and resolves contradictory historical claims.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAddEntity(true)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 font-bold text-xs shadow flex items-center gap-1.5 hover:opacity-90 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add Entity</span>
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

      {/* Graph Visual Structure Display */}
      <div className={`p-5 rounded-2xl border ${
        theme === "dark" ? "bg-slate-900/90 border-slate-800" : "bg-white border-zinc-200 shadow-sm"
      }`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2">
            <Database className="w-4 h-4" />
            <span>Interactive Entity Nodes & Relationship Mesh</span>
          </h3>
          <span className="text-[10px] font-mono text-slate-400">
            {entities.length} Nodes • {relationships.length} Edges
          </span>
        </div>

        {/* Entity Node Pills */}
        <div className="flex items-center gap-2.5 flex-wrap mb-6">
          {entities.map((ent) => {
            const Icon = getEntityIcon(ent.type);
            const isSelected = selectedEntityId === ent.id;
            return (
              <button
                key={ent.id}
                onClick={() => setSelectedEntityId(ent.id)}
                className={`px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-2 transition-all ${
                  isSelected
                    ? "bg-emerald-500 text-slate-950 border-emerald-400 shadow-lg shadow-emerald-500/20 font-black"
                    : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? "text-slate-950" : "text-emerald-400"}`} />
                <span>{ent.name}</span>
                <span className={`text-[9px] font-mono px-1 rounded uppercase ${
                  isSelected ? "bg-slate-950/20 text-slate-950" : "bg-slate-900 text-slate-500"
                }`}>
                  {ent.type}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Entity Visual Card & Connected Edges */}
        {selectedEntity && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Connected Graph Traversal */}
            <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/30 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-emerald-400 uppercase">
                  Connected Edge Relationships
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  Target: #{selectedEntity.id}
                </span>
              </div>

              <div className="space-y-2">
                {relatedRels.map((rel) => {
                  const fromEnt = entities.find(e => e.id === rel.fromEntityId);
                  const toEnt = entities.find(e => e.id === rel.toEntityId);
                  return (
                    <div key={rel.id} className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white">{fromEnt?.name || rel.fromEntityId}</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold">
                          — {rel.relation} →
                        </span>
                        <span className="font-bold text-slate-300">{toEnt?.name || rel.toEntityId}</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-500">Weight: {rel.weight}</span>
                    </div>
                  );
                })}
              </div>

              {/* Entity Attributes Preview */}
              <div className="pt-2 border-t border-slate-800/80">
                <span className="text-[10px] font-mono text-slate-500 uppercase block mb-1">Entity Attributes</span>
                <pre className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono text-emerald-300 overflow-x-auto">
                  {JSON.stringify(selectedEntity.attributes, null, 2)}
                </pre>
              </div>
            </div>

            {/* Fact Versioning & Conflict Resolver */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-amber-400 uppercase">
                  Fact Version History & Conflict Resolution
                </span>
                <History className="w-4 h-4 text-amber-400" />
              </div>

              {factNotice && (
                <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{factNotice}</span>
                </div>
              )}

              {/* Version History List */}
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {currentFacts.map((fact) => (
                  <div
                    key={`${fact.factId}-${fact.version}`}
                    className={`p-3 rounded-lg border text-xs ${
                      fact.isLatestVerified
                        ? "bg-emerald-500/10 border-emerald-500/40"
                        : "bg-slate-900/60 border-slate-800/80 opacity-60"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-white">{fact.key}</span>
                        <span className="px-1.5 py-0.2 rounded bg-slate-800 font-mono text-[9px] text-slate-300">
                          v{fact.version}
                        </span>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold ${
                        fact.isLatestVerified ? "bg-emerald-500 text-slate-950" : "bg-slate-800 text-slate-400"
                      }`}>
                        {fact.isLatestVerified ? "VERIFIED LATEST" : "HISTORICAL"}
                      </span>
                    </div>

                    <div className="text-slate-200 font-semibold">{String(fact.value)}</div>
                    {fact.supersededReason && (
                      <div className="text-[10px] text-amber-400/80 italic mt-0.5">
                        ↳ {fact.supersededReason}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Update / Mutate Fact Form */}
              <form onSubmit={handleUpdateFact} className="pt-2 border-t border-slate-800/80 space-y-2">
                <span className="text-[10px] font-mono text-slate-400 uppercase block">
                  Publish / Update Fact on #{selectedEntity.name}:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={newFactKey}
                    onChange={(e) => setNewFactKey(e.target.value)}
                    placeholder="Key (e.g. target_goal)"
                    className="px-2.5 py-1.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-slate-200 font-mono"
                    required
                  />
                  <input
                    type="text"
                    value={newFactValue}
                    onChange={(e) => setNewFactValue(e.target.value)}
                    placeholder="New Value to assert"
                    className="px-2.5 py-1.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-slate-200 font-mono"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all"
                >
                  Verify & Store Fact Version
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* Add Entity Modal */}
      {showAddEntity && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-emerald-400" />
              <span>Add Knowledge Graph Entity</span>
            </h3>

            <form onSubmit={handleAddEntity} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-400 block mb-1">Entity Name</label>
                <input
                  type="text"
                  value={newEntityName}
                  onChange={(e) => setNewEntityName(e.target.value)}
                  placeholder="e.g. Kotlin Android Bridge, Docker Container..."
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-950 border border-slate-800 text-slate-200"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-400 block mb-1">Entity Type</label>
                <select
                  value={newEntityType}
                  onChange={(e) => setNewEntityType(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-950 border border-slate-800 text-slate-200"
                >
                  <option value="project">Project</option>
                  <option value="technology">Technology</option>
                  <option value="agent">Agent</option>
                  <option value="preference">Preference</option>
                  <option value="person">Person</option>
                  <option value="concept">Concept</option>
                </select>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddEntity(false)}
                  className="flex-1 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 font-bold text-xs"
                >
                  Create Node
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
