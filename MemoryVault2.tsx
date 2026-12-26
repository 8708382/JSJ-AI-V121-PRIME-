import React, { useState, useEffect } from "react";
import { 
  Database, Lock, Key, Plus, Trash2, Search, Download, Upload, 
  CheckCircle2, Sparkles, Filter, ShieldCheck, Tag, RefreshCw, Eye,
  User, Briefcase, MessageSquare, Bookmark, Terminal, Check, Play,
  Zap, Star, Clock, AlertCircle, ArrowRight, ShieldAlert, Split
} from "lucide-react";
import { Memory2Block, MemoryContextMatch } from "../../types/v110";
import { MemoryIntelligenceEngine } from "../../services/MemoryIntelligence";
import { memoryConsolidationService } from "../../services/v110_2_Service";
import { MemoryConflict, MemoryConsolidationReport } from "../../shared/types/jsj";

interface MemoryVault2Props {
  theme: "light" | "dark";
  memories: Memory2Block[];
  onAddMemory: (mem: Omit<Memory2Block, "id" | "encryptedHash" | "timestamp" | "accessCount">) => void;
  onDeleteMemory: (id: string) => void;
  onClearAll: () => void;
  onShowToast: (msg: string) => void;
}

export default function MemoryVault2({
  theme,
  memories,
  onAddMemory,
  onDeleteMemory,
  onClearAll,
  onShowToast
}: MemoryVault2Props) {
  const [selectedPartition, setSelectedPartition] = useState<"all" | "profile" | "project" | "conversation" | "custom">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [newKey, setNewKey] = useState("");
  const [newValue, setNewValue] = useState("");
  const [newCategory, setNewCategory] = useState<"profile" | "project" | "conversation" | "custom">("profile");
  const [newImportance, setNewImportance] = useState(8);
  const [newConfidence, setNewConfidence] = useState(95);
  const [newExpiryType, setNewExpiryType] = useState<"temporary" | "permanent">("permanent");
  const [showAddModal, setShowAddModal] = useState(false);

  // Consolidation & Conflict States
  const [isConsolidating, setIsConsolidating] = useState(false);
  const [consolidationReport, setConsolidationReport] = useState<MemoryConsolidationReport | null>(null);
  const [pendingConflicts, setPendingConflicts] = useState<MemoryConflict[]>([]);

  const fetchConflicts = async () => {
    try {
      const res = await memoryConsolidationService.getConflicts();
      if (res.success) {
        setPendingConflicts(res.conflicts || []);
      }
    } catch (e) {
      console.error("Conflict fetch error", e);
    }
  };

  useEffect(() => {
    fetchConflicts();
  }, []);

  const handleRunConsolidation = async () => {
    setIsConsolidating(true);
    try {
      const res = await memoryConsolidationService.consolidate();
      if (res.success) {
        setConsolidationReport(res.report);
        onShowToast(`Consolidation Score: ${res.report.consolidationScore}% | Cleaned ${res.report.duplicatesMerged} duplicates`);
        fetchConflicts();
      }
    } catch (e: any) {
      onShowToast(`Consolidation error: ${e.message}`);
    } finally {
      setIsConsolidating(false);
    }
  };

  const handleResolveConflict = async (conflictId: string, resolution: "overwrite" | "keep_both" | "merge" | "rejected") => {
    try {
      const res = await memoryConsolidationService.resolveConflict(conflictId, resolution);
      if (res.success) {
        onShowToast(`Conflict resolved via '${resolution}'`);
        fetchConflicts();
      }
    } catch (e: any) {
      onShowToast(`Error resolving conflict: ${e.message}`);
    }
  };

  // Context Retrieval Ranking Simulator
  const [contextTestQuery, setContextTestQuery] = useState("Mere JSJ AI project ke architecture aur deadline ke baare me batao");
  const [rankingResult, setRankingResult] = useState<{
    rankedMatches: MemoryContextMatch[];
    contextString: string;
    hasRelevantContext: boolean;
  } | null>(null);

  // 4 Memory Brain partitions
  const partitions = [
    { id: "all", label: "All Vaults", icon: Database, count: memories.length },
    { id: "profile", label: "1. Profile Memory", desc: "Identity, dialect, preferences", icon: User, count: memories.filter(m => m.category === "user_pref").length },
    { id: "project", label: "2. Project Memory", desc: "Architecture, stack, versions", icon: Briefcase, count: memories.filter(m => m.category === "system_setting").length },
    { id: "conversation", label: "3. Conversation Memory", desc: "Past summaries & decisions", icon: MessageSquare, count: memories.filter(m => m.category === "conversation_summary").length },
    { id: "custom", label: "4. Custom Memory", desc: "User manual triggers & notes", icon: Bookmark, count: memories.filter(m => m.category === "custom_trigger").length }
  ];

  const filteredMemories = memories.filter((m) => {
    let matchesPartition = true;
    if (selectedPartition === "profile") matchesPartition = m.category === "user_pref";
    else if (selectedPartition === "project") matchesPartition = m.category === "system_setting";
    else if (selectedPartition === "conversation") matchesPartition = m.category === "conversation_summary";
    else if (selectedPartition === "custom") matchesPartition = m.category === "custom_trigger";

    const matchesSearch = 
      m.key.toLowerCase().includes(searchQuery.toLowerCase()) || 
      m.value.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesPartition && matchesSearch;
  });

  const handleRunContextSearch = () => {
    const res = MemoryIntelligenceEngine.searchAndRankContext(contextTestQuery, memories, 3);
    setRankingResult(res);
    onShowToast(`Ranked ${res.rankedMatches.length} context blocks!`);
  };

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(memories, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "jsj_memory_v110_vault_export.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    onShowToast("Memory Vault export file downloaded!");
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKey.trim() || !newValue.trim()) return;

    let cat: Memory2Block["category"] = "user_pref";
    if (newCategory === "project") cat = "system_setting";
    if (newCategory === "conversation") cat = "conversation_summary";
    if (newCategory === "custom") cat = "custom_trigger";

    onAddMemory({
      key: newKey.trim(),
      value: newValue.trim(),
      category: cat,
      importance: newImportance,
      confidence: newConfidence,
      expiryType: newExpiryType
    });

    setNewKey("");
    setNewValue("");
    setShowAddModal(false);
    onShowToast(`New Memory added (Importance: ${newImportance}/10, ${newExpiryType})!`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`p-6 rounded-2xl border ${
        theme === "dark" 
          ? "bg-gradient-to-r from-slate-900 via-slate-900 to-purple-950/40 border-slate-800" 
          : "bg-white border-zinc-200 shadow-sm"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center text-slate-950 shadow-lg shadow-amber-500/20">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black tracking-tight">Memory Brain 2.0 & Consolidation Core</h2>
                <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-amber-400 text-slate-950">
                  V110.2 CONSOLIDATION
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                4-tier memory partitions, relevance*importance*confidence*recency scoring, and automated consolidation.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleRunConsolidation}
              disabled={isConsolidating}
              className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-slate-950 text-xs font-black flex items-center gap-1.5 shadow-md shadow-amber-500/20 disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isConsolidating ? "animate-spin" : ""}`} />
              <span>Consolidate Memory</span>
            </button>

            <button
              onClick={handleExportJSON}
              className="px-3 py-1.5 rounded-xl border border-slate-700 bg-slate-900 text-slate-300 hover:text-white text-xs font-bold flex items-center gap-1.5 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export</span>
            </button>

            <button
              onClick={() => setShowAddModal(true)}
              className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black flex items-center gap-1.5 transition-all shadow-md shadow-amber-400/20"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Memory</span>
            </button>
          </div>
        </div>
      </div>

      {/* Memory Consolidation Report Banner (If generated) */}
      {consolidationReport && (
        <div className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>
              <strong>Consolidation Complete:</strong> Cleaned {consolidationReport.duplicatesMerged} duplicates, pruned {consolidationReport.expiredPruned} expired records across {consolidationReport.scannedCount} items.
            </span>
          </div>
          <div className="font-mono font-bold text-emerald-400">
            Health Score: {consolidationReport.consolidationScore}%
          </div>
        </div>
      )}

      {/* Pending Memory Conflicts Resolver */}
      {pendingConflicts.length > 0 && (
        <div className="p-5 rounded-2xl border border-amber-500/30 bg-amber-500/10 space-y-3">
          <div className="flex items-center gap-2 text-amber-300 text-xs font-black">
            <ShieldAlert className="w-4 h-4" />
            <span>Contradictory Memory Conflicts Detected ({pendingConflicts.length})</span>
          </div>

          <div className="space-y-2">
            {pendingConflicts.map((cnf) => (
              <div key={cnf.id} className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>Topic: <strong className="text-amber-300">{cnf.key}</strong></span>
                  <span>{new Date(cnf.detectedAt).toLocaleTimeString()}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-500 uppercase block font-bold">Existing Memory Fact:</span>
                    <span className="text-slate-300">{cnf.existingMemory.content}</span>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-cyan-400 uppercase block font-bold">Incoming Contradiction:</span>
                    <span className="text-cyan-200">{cnf.incomingFact}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    onClick={() => handleResolveConflict(cnf.id, "overwrite")}
                    className="px-2.5 py-1 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-[10px] font-bold border border-amber-500/30"
                  >
                    Overwrite with New Fact
                  </button>
                  <button
                    onClick={() => handleResolveConflict(cnf.id, "keep_both")}
                    className="px-2.5 py-1 rounded bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 text-[10px] font-bold border border-cyan-500/30"
                  >
                    Keep Both as Variants
                  </button>
                  <button
                    onClick={() => handleResolveConflict(cnf.id, "merge")}
                    className="px-2.5 py-1 rounded bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 text-[10px] font-bold border border-purple-500/30"
                  >
                    Merge Notes
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Partitions Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
        {partitions.map((part) => {
          const Icon = part.icon;
          const isSelected = selectedPartition === part.id;
          return (
            <button
              key={part.id}
              onClick={() => setSelectedPartition(part.id as any)}
              className={`p-3 rounded-xl border text-left transition-all ${
                isSelected
                  ? "bg-amber-500/10 border-amber-500/50 text-amber-300 font-bold shadow-md shadow-amber-500/10"
                  : theme === "dark" 
                  ? "bg-slate-900/60 border-slate-800/80 text-slate-400 hover:text-slate-200" 
                  : "bg-white border-zinc-200 text-zinc-600 hover:text-zinc-900"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <Icon className={`w-4 h-4 ${isSelected ? "text-amber-400" : "text-slate-500"}`} />
                <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-slate-300">
                  {part.count}
                </span>
              </div>
              <div className="text-xs font-bold truncate">{part.label}</div>
            </button>
          );
        })}
      </div>

      {/* Context Simulator Tool */}
      <div className={`p-4 rounded-xl border space-y-3 ${
        theme === "dark" ? "bg-slate-900/80 border-slate-800" : "bg-white border-zinc-200"
      }`}>
        <div className="flex items-center gap-2 text-xs font-black text-amber-400">
          <Zap className="w-4 h-4" />
          <span>Context Ranking Formula Simulator: Relevance × Importance × Confidence × Recency</span>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={contextTestQuery}
            onChange={(e) => setContextTestQuery(e.target.value)}
            placeholder="Simulate user prompt to test retrieval score..."
            className="flex-1 px-3 py-2 rounded-xl text-xs bg-slate-950 border border-slate-800 text-slate-200"
          />
          <button
            onClick={handleRunContextSearch}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-bold flex items-center gap-1.5"
          >
            <Play className="w-3.5 h-3.5 fill-amber-300" />
            <span>Simulate Rank</span>
          </button>
        </div>

        {rankingResult && (
          <div className="space-y-2 pt-2 border-t border-slate-800 text-xs">
            <div className="font-mono text-[11px] text-slate-400">
              Matched {rankingResult.rankedMatches.length} blocks with threshold &gt; 0.2:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {rankingResult.rankedMatches.map((match) => (
                <div key={match.memory.id} className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="text-amber-400 font-bold">{match.memory.key}</span>
                    <span className="text-emerald-400">Score: {Math.round(match.relevanceScore)}%</span>
                  </div>
                  <div className="text-[11px] text-slate-300 line-clamp-2">{match.memory.value}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Memories Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-xs font-bold text-slate-400">
            Showing {filteredMemories.length} Encrypted Records
          </div>

          <div className="relative w-64">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search keys, values or hashes..."
              className="w-full pl-8 pr-3 py-1.5 rounded-xl text-xs bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-400"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredMemories.map((mem) => (
            <div
              key={mem.id}
              className={`p-4 rounded-xl border relative transition-all ${
                theme === "dark" ? "bg-slate-900/70 border-slate-800 hover:border-slate-700" : "bg-white border-zinc-200"
              }`}
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-800/80 mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-xs text-amber-400">#{mem.id}</span>
                  <span className="font-bold text-xs text-white">{mem.key}</span>
                </div>

                <div className="flex items-center gap-2">
                  {/* Importance Pill */}
                  <span className="px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-[10px] font-bold flex items-center gap-1">
                    <Star className="w-2.5 h-2.5 fill-amber-400" />
                    <span>{mem.importance || 5}/10</span>
                  </span>

                  {/* Expiry Pill */}
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                    mem.expiryType === "temporary" 
                      ? "bg-yellow-500/20 text-yellow-300" 
                      : "bg-emerald-500/20 text-emerald-300"
                  }`}>
                    {mem.expiryType || "permanent"}
                  </span>

                  <button
                    onClick={() => onDeleteMemory(mem.id)}
                    className="p-1 rounded text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed mb-3">{mem.value}</p>

              <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-2 border-t border-slate-800/40">
                <span className="flex items-center gap-1">
                  <Lock className="w-2.5 h-2.5 text-emerald-400" />
                  <span>{mem.encryptedHash}</span>
                </span>
                <span>Confidence: {mem.confidence || 95}%</span>
                <span>Accessed {mem.accessCount}x</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Memory Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Database className="w-4 h-4 text-amber-400" />
              <span>Store Memory in Sovereign Brain</span>
            </h3>

            <form onSubmit={handleAddSubmit} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-400 block mb-1">Partition Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-950 border border-slate-800 text-slate-200"
                >
                  <option value="profile">1. Profile Memory (Identity, Preference)</option>
                  <option value="project">2. Project Memory (Code, Architecture)</option>
                  <option value="conversation">3. Conversation Memory (Past Summary)</option>
                  <option value="custom">4. Custom Memory (Manual Notes)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-400 block mb-1">Memory Key</label>
                <input
                  type="text"
                  value={newKey}
                  onChange={(e) => setNewKey(e.target.value)}
                  placeholder="e.g. Lead Architect, Primary Framework"
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-950 border border-slate-800 text-slate-200"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-400 block mb-1">Memory Value</label>
                <textarea
                  value={newValue}
                  onChange={(e) => setNewValue(e.target.value)}
                  placeholder="e.g. Sohil, built with 6 autonomous agents"
                  rows={3}
                  className="w-full px-3 py-2 rounded-xl text-xs bg-slate-950 border border-slate-800 text-slate-200"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-bold text-slate-400 block mb-1">
                    Importance (1-10): {newImportance}
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={newImportance}
                    onChange={(e) => setNewImportance(parseInt(e.target.value))}
                    className="w-full accent-amber-400"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-400 block mb-1">Expiry Tier</label>
                  <select
                    value={newExpiryType}
                    onChange={(e) => setNewExpiryType(e.target.value as any)}
                    className="w-full px-2 py-1.5 rounded-lg text-xs bg-slate-950 border border-slate-800 text-slate-200"
                  >
                    <option value="permanent">Permanent (Indefinite)</option>
                    <option value="temporary">Temporary (Auto-Expire)</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-bold text-xs"
                >
                  Encrypt & Store
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

