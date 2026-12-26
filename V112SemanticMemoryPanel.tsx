import React, { useState, useEffect } from "react";
import { 
  Brain, 
  Search, 
  Plus, 
  Trash2, 
  ShieldCheck, 
  Sparkles, 
  Tag, 
  BookmarkCheck, 
  Filter 
} from "lucide-react";
import { semanticMemoryIndex } from "../../v112/SemanticMemoryIndex";
import { SemanticMemoryRecord, MemoryCategory } from "../../v112/types";

export const V112SemanticMemoryPanel: React.FC = () => {
  const [memories, setMemories] = useState<SemanticMemoryRecord[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newCategory, setNewCategory] = useState<MemoryCategory>("PROJECT");
  const [newImportance, setNewImportance] = useState<number>(7);
  const [newTags, setNewTags] = useState("");

  const refresh = () => {
    if (searchQuery.trim()) {
      const cat = selectedCategory === "ALL" ? undefined : (selectedCategory as MemoryCategory);
      const results = semanticMemoryIndex.retrieveRelevant(searchQuery, cat, 20);
      setMemories(results);
    } else {
      const all = semanticMemoryIndex.getAll();
      if (selectedCategory === "ALL") {
        setMemories(all);
      } else {
        setMemories(all.filter(m => m.category === selectedCategory));
      }
    }
  };

  useEffect(() => {
    refresh();
  }, [searchQuery, selectedCategory]);

  const handleAddMemory = () => {
    if (!newContent.trim()) return;
    const tagList = newTags.split(",").map(t => t.trim()).filter(Boolean);
    semanticMemoryIndex.remember({
      category: newCategory,
      content: newContent.trim(),
      importance: newImportance,
      tags: tagList
    });
    setNewContent("");
    setNewTags("");
    refresh();
  };

  const handleDelete = (id: string) => {
    semanticMemoryIndex.forget(id);
    refresh();
  };

  const categories: ("ALL" | MemoryCategory)[] = [
    "ALL",
    "PROFILE",
    "PROJECT",
    "CONVERSATION",
    "TASK",
    "TEMPORARY"
  ];

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Brain className="w-5 h-5 text-indigo-400" />
              Semantic Memory Index V112
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Partitioned knowledge graphs with semantic relevance search, importance weighting, and secret shielding.
            </p>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800/60 text-xs font-semibold self-start sm:self-auto">
            <ShieldCheck className="w-4 h-4" />
            <span>Credential Shielding Active</span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search memories semantically by meaning, keywords, or topics..."
            className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              selectedCategory === cat
                ? "bg-indigo-600 text-white shadow"
                : "bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Split: Add Memory & List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Creator Form */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3 lg:col-span-1">
          <span className="text-xs font-bold text-white block">STORE NEW SEMANTIC MEMORY</span>
          
          <div>
            <label className="text-[11px] text-slate-400 block mb-1">Category</label>
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value as MemoryCategory)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
            >
              <option value="PROFILE">PROFILE (User Identity / Persona)</option>
              <option value="PROJECT">PROJECT (Architecture / Requirements)</option>
              <option value="CONVERSATION">CONVERSATION (Long-term Facts)</option>
              <option value="TASK">TASK (Workflow Deliverables)</option>
              <option value="TEMPORARY">TEMPORARY (Session Scratchpad)</option>
            </select>
          </div>

          <div>
            <label className="text-[11px] text-slate-400 block mb-1">Memory Content</label>
            <textarea
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              rows={3}
              placeholder="e.g., 'Sohil Sir prefers clean dual-speed modular code with no unrequested features.'"
              className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Importance ({newImportance}/10)</label>
              <input
                type="range"
                min="1"
                max="10"
                value={newImportance}
                onChange={(e) => setNewImportance(Number(e.target.value))}
                className="w-full accent-indigo-500"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Tags (comma-separated)</label>
              <input
                type="text"
                value={newTags}
                onChange={(e) => setNewTags(e.target.value)}
                placeholder="vip, preferences"
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddMemory}
            disabled={!newContent.trim()}
            className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            <Plus className="w-4 h-4" /> Save to Semantic Index
          </button>
        </div>

        {/* Memory Items List */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 lg:col-span-2 space-y-2.5 max-h-[600px] overflow-y-auto">
          <div className="flex items-center justify-between text-xs text-slate-400 px-1 mb-1">
            <span>INDEXED ENTRIES ({memories.length})</span>
            {searchQuery && <span className="text-cyan-400">Search matches sorted by relevance score</span>}
          </div>

          {memories.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-xs">
              No memories match the current filter.
            </div>
          ) : (
            memories.map((m) => (
              <div
                key={m.id}
                className="p-3 bg-slate-950/70 border border-slate-800 rounded-lg hover:border-slate-700 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800/60 text-[10px] font-bold">
                      {m.category}
                    </span>
                    <span className="text-[10px] text-amber-400 font-mono">
                      ★ {m.importance}/10
                    </span>
                    {m.relevanceScore !== undefined && (
                      <span className="text-[10px] text-cyan-400 font-mono">
                        Relevance: {Math.round(m.relevanceScore * 100)}%
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(m.id)}
                    className="p-1 text-slate-500 hover:text-rose-400 rounded transition-colors"
                    title="Forget Memory"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="text-xs text-slate-200 font-normal leading-relaxed">{m.content}</p>

                <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-800/60 text-[10px] text-slate-500">
                  <div className="flex flex-wrap gap-1">
                    {m.tags.map((t, idx) => (
                      <span key={idx} className="text-slate-400">#{t}</span>
                    ))}
                  </div>
                  <span>{new Date(m.timestamp).toLocaleDateString()}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
