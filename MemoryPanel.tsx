import React, { useState } from 'react';
import { Database, Plus, Trash2, Brain, Save, CheckCircle } from 'lucide-react';
import { UserMemory } from '../types';

interface MemoryPanelProps {
  memories: UserMemory[];
  onAddMemory: (fact: string, category: string) => void;
  onDeleteMemory: (id: string) => void;
  onClearAll: () => void;
}

export default function MemoryPanel({ memories, onAddMemory, onDeleteMemory, onClearAll }: MemoryPanelProps) {
  const [factText, setFactText] = useState('');
  const [category, setCategory] = useState('Personal');
  const [isSaved, setIsSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!factText.trim()) return;

    onAddMemory(factText.trim(), category);
    setFactText('');
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
    }, 2000);
  };

  const categories = ['Personal', 'Workspace', 'Preference', 'General'];

  return (
    <div id="memory-panel" className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-4 space-y-4 shadow-xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Brain className="w-4 h-4 text-pink-400 animate-pulse" />
          <h4 className="font-extrabold text-slate-200 text-xs uppercase tracking-wider">
            JSJ AI Core Memory Cell
          </h4>
        </div>
        {memories.length > 0 && (
          <button
            onClick={onClearAll}
            className="text-[10px] text-red-400 hover:text-red-300 transition-colors font-medium border border-red-500/25 px-2 py-0.5 rounded-md hover:bg-red-500/5"
          >
            Clear Core Memory
          </button>
        )}
      </div>

      <p className="text-[11px] text-slate-400 leading-relaxed">
        Key details specified here are permanently injected into JSJ AI's neural cognitive directives, enabling personalized greetings and persistent context.
      </p>

      {/* Manual Memory Input */}
      <form onSubmit={handleSubmit} className="space-y-2">
        <div className="flex gap-1.5">
          <input
            type="text"
            value={factText}
            onChange={(e) => setFactText(e.target.value)}
            placeholder="e.g., My favourite coding stack is React..."
            className="flex-grow bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition-all font-medium"
          />
          <button
            type="submit"
            className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl flex items-center justify-center transition shadow-lg shadow-indigo-500/10"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <div className="flex justify-between items-center">
          <div className="flex gap-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-2.5 py-1 rounded-full text-[9px] font-bold tracking-tight border transition ${
                  category === cat
                    ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300'
                    : 'bg-slate-950 border-slate-850 text-slate-500 hover:text-slate-300 hover:border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {isSaved && (
            <span className="text-[10px] text-emerald-400 flex items-center gap-1 font-mono">
              <CheckCircle className="w-3 h-3" /> Core Synced
            </span>
          )}
        </div>
      </form>

      {/* List of active Memories */}
      <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-1">
        {memories.length === 0 ? (
          <div className="p-4 border border-zinc-850 border-dashed rounded-xl flex flex-col items-center justify-center text-center gap-1">
            <span className="text-lg">🧠</span>
            <span className="text-[10px] text-slate-500 italic">No facts in AI memory. Add some above to customize greetings.</span>
          </div>
        ) : (
          memories.map((mem) => (
            <div
              key={mem.id}
              className="group p-2.5 rounded-xl bg-slate-950 border border-slate-850 flex items-start justify-between gap-2 hover:border-slate-800 transition"
            >
              <div className="space-y-1 flex-grow">
                <div className="flex items-center gap-1.5">
                  <span className="text-[8px] tracking-widest leading-none font-black text-slate-500 uppercase px-1.5 py-0.5 rounded bg-slate-900 border border-slate-850">
                    {mem.category}
                  </span>
                  <span className="text-[9px] font-mono text-slate-600">
                    {new Date(mem.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 leading-normal font-sans font-medium">
                  {mem.fact}
                </p>
              </div>
              <button
                onClick={() => onDeleteMemory(mem.id)}
                className="opacity-0 group-hover:opacity-100 hover:text-rose-400 text-slate-500 transition-all p-1"
                title="Erase fact"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
