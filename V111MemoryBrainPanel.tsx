import React, { useState, useEffect } from 'react';
import { 
  Database, 
  Search, 
  Plus, 
  Pin, 
  Trash2, 
  User, 
  FolderKanban, 
  MessageSquare, 
  ListTodo, 
  Clock, 
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { memoryBrain } from '../../v111/MemoryBrain';
import { MemoryPartition, MemoryRecord } from '../../v111/types';
import { getJSJStorageHealth } from '../../services/safeStorage';

interface V111MemoryBrainPanelProps {
  theme?: 'dark' | 'light';
}

export const V111MemoryBrainPanel: React.FC<V111MemoryBrainPanelProps> = ({
  theme = 'dark'
}) => {
  const [activePartition, setActivePartition] = useState<MemoryPartition>('profile');
  const [memories, setMemories] = useState<MemoryRecord[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newTags, setNewTags] = useState('');
  const [storageHealth, setStorageHealth] = useState(getJSJStorageHealth());

  const partitions: { id: MemoryPartition; name: string; icon: any; desc: string }[] = [
    { id: 'profile', name: 'Profile Memory', icon: User, desc: 'Identity, preferences, tone' },
    { id: 'project', name: 'Project Memory', icon: FolderKanban, desc: 'Current app, codebase context' },
    { id: 'conversation', name: 'Conversation Memory', icon: MessageSquare, desc: 'Important takeaways & decisions' },
    { id: 'task', name: 'Task Memory', icon: ListTodo, desc: 'Active & historical execution plans' },
    { id: 'temporary', name: 'Temporary Context', icon: Clock, desc: 'Ephemeral scratchpad' }
  ];

  const refreshMemories = () => {
    setMemories(memoryBrain.getPartition(activePartition));
    setStorageHealth(getJSJStorageHealth());
  };

  useEffect(() => {
    refreshMemories();
  }, [activePartition]);

  const handleAdd = () => {
    if (!newTitle.trim() || !newContent.trim()) return;
    const tags = newTags.split(',').map(t => t.trim()).filter(Boolean);
    memoryBrain.addMemory(activePartition, newTitle.trim(), newContent.trim(), tags);
    setNewTitle('');
    setNewContent('');
    setNewTags('');
    setShowAddModal(false);
    refreshMemories();
  };

  const handleDelete = (id: string) => {
    memoryBrain.deleteMemory(activePartition, id);
    refreshMemories();
  };

  const handleTogglePin = (id: string) => {
    memoryBrain.togglePin(activePartition, id);
    refreshMemories();
  };

  const handleClear = () => {
    if (confirm(`Are you sure you want to clear unpinned items from ${activePartition.toUpperCase()} partition?`)) {
      memoryBrain.clearPartition(activePartition);
      refreshMemories();
    }
  };

  const filteredMemories = memories.filter(m => 
    m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className={`p-4 md:p-6 space-y-6 ${theme === 'dark' ? 'text-slate-100' : 'text-slate-900'}`}>
      
      {/* 1. Header & Storage Health Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-4 border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-amber-400" />
            <h1 className="text-xl md:text-2xl font-black tracking-tight">MemoryBrain V111</h1>
          </div>
          <p className="text-xs text-slate-400">
            5 Sovereign Memory Partitions with auto-summarization, deduplication, and safeStorage bounding.
          </p>
        </div>

        <div className={`px-3 py-1.5 rounded-xl border text-xs font-mono flex items-center gap-2 ${
          theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <ShieldCheck className="w-4 h-4 text-teal-400" />
          <span>Storage: {storageHealth.quotaUsagePercent}% used (~{Math.round(storageHealth.approximateBytes / 1024)} KB)</span>
        </div>
      </div>

      {/* 2. Partition Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {partitions.map(p => {
          const Icon = p.icon;
          const isActive = activePartition === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setActivePartition(p.id)}
              className={`p-3 rounded-xl border flex flex-col text-left transition-all ${
                isActive
                  ? 'bg-amber-400/10 border-amber-400/40 text-amber-400 shadow-md'
                  : theme === 'dark'
                  ? 'bg-slate-900/60 border-slate-800 hover:bg-slate-900 text-slate-400'
                  : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <Icon className="w-4 h-4" />
                <span className="text-[10px] font-bold font-mono">
                  {memoryBrain.getPartition(p.id).length}
                </span>
              </div>
              <span className="text-xs font-bold truncate">{p.name}</span>
              <span className="text-[10px] opacity-70 truncate">{p.desc}</span>
            </button>
          );
        })}
      </div>

      {/* 3. Search Bar & Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-2 justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search ${activePartition} memories...`}
            className={`w-full pl-9 pr-4 py-2 text-xs rounded-xl border focus:outline-none ${
              theme === 'dark' ? 'bg-slate-950 border-slate-800 focus:border-amber-400' : 'bg-white border-slate-300'
            }`}
          />
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Memory</span>
          </button>

          <button
            type="button"
            onClick={handleClear}
            className="px-3 py-2 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/10 text-xs font-bold flex items-center gap-1.5 transition-colors"
            title="Clear unpinned records"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Unpinned</span>
          </button>
        </div>
      </div>

      {/* 4. Memories List */}
      <div className="space-y-3">
        {filteredMemories.length === 0 ? (
          <div className="p-8 text-center rounded-2xl border border-dashed border-slate-800 text-slate-500 text-xs">
            No memories found in {activePartition} partition. Click "Add Memory" or converse with JSJ to populate context.
          </div>
        ) : (
          filteredMemories.map(item => (
            <div
              key={item.id}
              className={`p-4 rounded-xl border flex flex-col sm:flex-row items-start justify-between gap-3 transition-all ${
                item.pinned 
                  ? 'border-amber-400/40 bg-amber-500/5' 
                  : theme === 'dark' ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-xs sm:text-sm font-bold">{item.title}</h3>
                  {item.pinned && (
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-500/20 text-amber-400 font-mono">
                      PINNED
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{item.content}</p>
                {item.tags.length > 0 && (
                  <div className="flex gap-1.5 pt-1">
                    {item.tags.map((tag, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-400 text-[10px]">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-1 shrink-0 self-end sm:self-center">
                <button
                  type="button"
                  onClick={() => handleTogglePin(item.id)}
                  className={`p-2 rounded-lg transition-colors ${
                    item.pinned ? 'text-amber-400 bg-amber-500/10' : 'text-slate-400 hover:text-white'
                  }`}
                  title={item.pinned ? "Unpin" : "Pin (Preserve permanently)"}
                >
                  <Pin className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="p-2 rounded-lg text-slate-400 hover:text-red-400 transition-colors"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Memory Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-md p-6 rounded-2xl border space-y-4 ${
            theme === 'dark' ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
          }`}>
            <h2 className="text-sm font-black uppercase tracking-wider text-amber-400 flex items-center gap-2">
              <Plus className="w-4 h-4" />
              <span>Add to {activePartition.toUpperCase()} Memory</span>
            </h2>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block mb-1 font-semibold text-slate-400">Title</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="E.g., Preferred Coding Paradigm"
                  className="w-full p-2.5 rounded-xl border bg-slate-950 border-slate-800 text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block mb-1 font-semibold text-slate-400">Content / Memory Fact</label>
                <textarea
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="E.g., Always use TypeScript with strict interfaces..."
                  rows={3}
                  className="w-full p-2.5 rounded-xl border bg-slate-950 border-slate-800 text-white focus:outline-none resize-none"
                />
              </div>

              <div>
                <label className="block mb-1 font-semibold text-slate-400">Tags (comma separated)</label>
                <input
                  type="text"
                  value={newTags}
                  onChange={(e) => setNewTags(e.target.value)}
                  placeholder="typescript, style, preferences"
                  className="w-full p-2.5 rounded-xl border bg-slate-950 border-slate-800 text-white focus:outline-none"
                />
              </div>
            </div>

            <div className="flex gap-2 justify-end pt-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-3 py-1.5 rounded-xl text-xs text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAdd}
                className="px-4 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs hover:bg-amber-300"
              >
                Save Record
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
