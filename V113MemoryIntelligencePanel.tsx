/**
 * JSJ AI V113 — V113MemoryIntelligencePanel
 * 5-tier intelligent memory viewer (Profile, Project, Conversation, Task, Knowledge).
 * Utilizes safeStorage / IndexedDB with automatic secret redaction and storage quota safety.
 */

import React, { useState, useEffect } from "react";
import {
  Brain,
  Search,
  Plus,
  Trash2,
  Pin,
  ShieldCheck,
  Tag,
  Star,
  Layers,
  Database
} from "lucide-react";
import { memoryIntelligenceEngine } from "../../v113/MemoryIntelligenceEngine";
import { MemoryRecordV113, MemoryTypeV113 } from "../../v113/types";
import { v113EventBus } from "../../v113/V113EventBus";

export const V113MemoryIntelligencePanel: React.FC = () => {
  const [memories, setMemories] = useState<MemoryRecordV113[]>([]);
  const [activeCategory, setActiveCategory] = useState<MemoryTypeV113 | "ALL">("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  // New memory form state
  const [newType, setNewType] = useState<MemoryTypeV113>("PROFILE");
  const [newContent, setNewContent] = useState("");
  const [newImportance, setNewImportance] = useState(8);
  const [newTags, setNewTags] = useState("");

  const refreshMemories = () => {
    setMemories(memoryIntelligenceEngine.getAll());
  };

  useEffect(() => {
    refreshMemories();
    const unsub = v113EventBus.on("MEMORY_WRITE", () => {
      refreshMemories();
    });
    return unsub;
  }, []);

  const handleAddMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContent.trim()) return;

    const tags = newTags.split(",").map(t => t.trim()).filter(Boolean);
    const added = memoryIntelligenceEngine.remember({
      type: newType,
      content: newContent.trim(),
      importance: newImportance,
      tags: tags.length > 0 ? tags : ["manual_entry"]
    });

    if (added) {
      setNewContent("");
      setNewTags("");
      setShowAddForm(false);
      refreshMemories();
    } else {
      alert("Notice: Sensitive credentials (passwords, tokens) are strictly prevented from memory persistence.");
    }
  };

  const handleForget = (id: string) => {
    memoryIntelligenceEngine.forget(id);
    refreshMemories();
  };

  const handleClearUnpinned = () => {
    if (confirm("Clear all non-pinned memories to optimize safeStorage quota?")) {
      memoryIntelligenceEngine.clearNonPinned();
      refreshMemories();
    }
  };

  const filteredMemories = memories.filter(m => {
    const matchesCategory = activeCategory === "ALL" || m.type === activeCategory;
    const matchesQuery = searchQuery === "" ||
      m.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesQuery;
  });

  const categories: (MemoryTypeV113 | "ALL")[] = ["ALL", "PROFILE", "PROJECT", "CONVERSATION", "TASK", "KNOWLEDGE"];

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 rounded-xl border border-slate-800/80 shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
            <Brain className="w-5 h-5 text-indigo-400" />
            Intelligent Memory Core V113
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            5-tier persistent memory • Proactive secret filtering • Protected storage architecture
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-md"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Memory
          </button>
          <button
            type="button"
            onClick={handleClearUnpinned}
            className="px-3 py-1.5 bg-slate-800 hover:bg-rose-950 text-slate-300 hover:text-rose-400 border border-slate-700 rounded-lg text-xs font-medium transition-colors"
          >
            Clear Unpinned
          </button>
        </div>
      </div>

      {/* Category Tabs & Search Bar */}
      <div className="px-6 py-3 bg-slate-900/50 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 overflow-x-auto">
          {categories.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                activeCategory === cat
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-800/60 text-slate-400 hover:text-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search memories..."
            className="w-full pl-8 pr-3 py-1.5 bg-slate-950 rounded-lg text-xs border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Add Memory Modal / Accordion */}
      {showAddForm && (
        <form onSubmit={handleAddMemory} className="p-4 bg-slate-900 border-b border-slate-800 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={newType}
              onChange={(e) => setNewType(e.target.value as MemoryTypeV113)}
              className="bg-slate-950 text-xs text-slate-200 rounded-lg px-3 py-1.5 border border-slate-700 focus:outline-none"
            >
              <option value="PROFILE">PROFILE (Preferences)</option>
              <option value="PROJECT">PROJECT (Architecture)</option>
              <option value="CONVERSATION">CONVERSATION (Dialogue)</option>
              <option value="TASK">TASK (Workflow)</option>
              <option value="KNOWLEDGE">KNOWLEDGE (Fact)</option>
            </select>

            <div className="flex items-center gap-1 text-xs text-slate-400">
              <span>Importance:</span>
              <input
                type="number"
                min="1"
                max="10"
                value={newImportance}
                onChange={(e) => setNewImportance(Number(e.target.value))}
                className="w-14 bg-slate-950 text-center rounded px-1 py-1 border border-slate-700 text-slate-100"
              />
            </div>

            <input
              type="text"
              value={newTags}
              onChange={(e) => setNewTags(e.target.value)}
              placeholder="Tags (comma separated, e.g. ui, core)"
              className="flex-1 bg-slate-950 text-xs rounded-lg px-3 py-1.5 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none"
            />
          </div>

          <textarea
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            placeholder="Enter knowledge or preference snippet to retain across sessions..."
            rows={2}
            className="w-full bg-slate-950 text-xs rounded-lg p-3 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-3 py-1 text-xs text-slate-400 hover:text-slate-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold shadow-md"
            >
              Save Memory
            </button>
          </div>
        </form>
      )}

      {/* Memory Cards Grid */}
      <div className="flex-1 overflow-y-auto p-6">
        {filteredMemories.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-slate-500 text-xs">
            <Database className="w-8 h-8 mb-2 text-slate-600" />
            <span>No memories found matching filter.</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMemories.map(mem => (
              <div
                key={mem.id}
                className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-indigo-950 text-indigo-300 border border-indigo-800">
                      {mem.type}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {mem.pinned && <Pin className="w-3.5 h-3.5 text-amber-400 fill-current" />}
                      <span className="text-[11px] font-mono text-amber-400 flex items-center">
                        ★ {mem.importance}/10
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed whitespace-pre-wrap">
                    {mem.content}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-500">
                  <div className="flex flex-wrap gap-1">
                    {mem.tags.slice(0, 3).map((tag, idx) => (
                      <span key={idx} className="px-1.5 py-0.5 rounded bg-slate-950 text-slate-400">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleForget(mem.id)}
                    className="p-1 text-slate-500 hover:text-rose-400 transition-colors"
                    title="Forget Memory"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
