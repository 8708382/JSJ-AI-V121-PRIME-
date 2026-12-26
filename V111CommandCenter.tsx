import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Bot, 
  Cpu, 
  ShieldCheck, 
  Zap, 
  Image as ImageIcon, 
  MessageSquare, 
  Mic, 
  Code2, 
  ListTodo, 
  Eye, 
  Smartphone, 
  CheckCircle2, 
  Clock, 
  Database,
  Activity
} from 'lucide-react';
import { evolutionCore } from '../../v111/EvolutionCore';
import { MemoryRecord, OrchestratedTask } from '../../v111/types';

interface V111CommandCenterProps {
  theme?: 'dark' | 'light';
  onNavigateTab: (tab: string, initialPrompt?: string) => void;
}

export const V111CommandCenter: React.FC<V111CommandCenterProps> = ({
  theme = 'dark',
  onNavigateTab
}) => {
  const [greeting, setGreeting] = useState('');
  const [orbState, setOrbState] = useState<'idle' | 'listening' | 'thinking' | 'speaking'>('idle');
  const [activeModel, setActiveModel] = useState('Gemini 2.5 Flash');
  const [latency, setLatency] = useState<number | null>(null);
  const [recentMemories, setRecentMemories] = useState<MemoryRecord[]>([]);
  const [activeTasks, setActiveTasks] = useState<OrchestratedTask[]>([]);
  const [overallHealth, setOverallHealth] = useState<'HEALTHY' | 'DEGRADED'>('HEALTHY');

  useEffect(() => {
    // Dynamic greeting based on real local time
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting('Good Morning, Sohil Sir');
    } else if (hour < 17) {
      setGreeting('Good Afternoon, Sohil Sir');
    } else {
      setGreeting('Good Evening, Sohil Sir');
    }

    // Load active config and memories
    const config = evolutionCore.router.getActiveConfig();
    setActiveModel(config.model || 'Gemini 2.5 Flash');
    setRecentMemories(evolutionCore.memory.getAllMemories().slice(0, 4));
    setActiveTasks(evolutionCore.tasks.getAllTasks().slice(0, 3));

    // Ping for latency
    const t0 = performance.now();
    fetch('/api/health')
      .then(res => {
        if (res.ok) {
          setLatency(Math.round(performance.now() - t0));
        }
      })
      .catch(() => setLatency(null));

    // Listen to event bus for state updates
    const unsub = evolutionCore.eventBus.subscribe('*', (evt) => {
      if (evt.type === 'CHAT_STARTED') setOrbState('thinking');
      if (evt.type === 'CHAT_COMPLETED') setOrbState('idle');
      if (evt.type === 'VOICE_STARTED') setOrbState('listening');
      if (evt.type === 'VOICE_STOPPED') setOrbState('idle');
      if (evt.type === 'MEMORY_UPDATED') {
        setRecentMemories(evolutionCore.memory.getAllMemories().slice(0, 4));
      }
      if (evt.type === 'TASK_PROGRESS' || evt.type === 'TASK_STARTED') {
        setActiveTasks(evolutionCore.tasks.getAllTasks().slice(0, 3));
      }
    });

    return () => unsub();
  }, []);

  return (
    <div className={`p-4 md:p-6 space-y-6 ${theme === 'dark' ? 'text-slate-100' : 'text-slate-900'}`}>
      
      {/* 1. Header Banner & State-Aware JSJ Orb */}
      <div className={`p-6 rounded-2xl border flex flex-col md:flex-row items-center justify-between gap-6 transition-all ${
        theme === 'dark' 
          ? 'bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-950 border-slate-800 shadow-xl' 
          : 'bg-gradient-to-br from-indigo-50 via-white to-amber-50/50 border-indigo-100 shadow-md'
      }`}>
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wide bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
            <span>JSJ AI V111 — EVOLUTION ACTIVE</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            {greeting}
          </h1>
          <p className="text-xs md:text-sm text-slate-400 max-w-xl">
            Sovereign OS Layer & Unified Intelligence Router ready. Offline resilient memory, multi-step orchestration, and native Android Device Bridge active.
          </p>
        </div>

        {/* The State-Aware JSJ Orb */}
        <div 
          onClick={() => {
            setOrbState(orbState === 'idle' ? 'listening' : 'idle');
            onNavigateTab('voice');
          }}
          className="relative group cursor-pointer flex items-center justify-center"
          title="Interactive JSJ Orb (Click for Voice Mode)"
        >
          <div className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-700 shadow-2xl ${
            orbState === 'thinking'
              ? 'bg-gradient-to-tr from-purple-600 to-indigo-500 animate-pulse shadow-purple-500/50 scale-105'
              : orbState === 'listening'
              ? 'bg-gradient-to-tr from-emerald-500 to-teal-400 animate-ping shadow-emerald-500/50'
              : 'bg-gradient-to-tr from-amber-500 via-orange-500 to-indigo-600 shadow-amber-500/30 hover:scale-105'
          }`}>
            <div className="w-16 h-16 rounded-full bg-slate-950/80 backdrop-blur-md flex items-center justify-center border border-amber-400/30">
              <Bot className="w-8 h-8 text-amber-400 animate-pulse" />
            </div>
          </div>
          <span className="absolute -bottom-5 text-[10px] uppercase font-bold tracking-wider text-slate-400 group-hover:text-amber-400 transition-colors">
            {orbState === 'idle' ? 'Orb Idle' : orbState.toUpperCase()}
          </span>
        </div>
      </div>

      {/* 2. Quick Actions Grid */}
      <div>
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-2">
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          <span>Quick Actions</span>
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          <button
            type="button"
            onClick={() => onNavigateTab('image')}
            className={`p-3.5 rounded-xl border flex flex-col items-center gap-2 transition-all hover:scale-102 ${
              theme === 'dark' 
                ? 'bg-slate-900/60 border-slate-800 hover:border-amber-400/50 hover:bg-slate-900' 
                : 'bg-white border-slate-200 hover:border-amber-400 hover:bg-amber-50/50 shadow-sm'
            }`}
          >
            <div className="w-9 h-9 rounded-lg bg-pink-500/10 text-pink-400 flex items-center justify-center">
              <ImageIcon className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold">+ Create Image</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('chat')}
            className={`p-3.5 rounded-xl border flex flex-col items-center gap-2 transition-all hover:scale-102 ${
              theme === 'dark' 
                ? 'bg-slate-900/60 border-slate-800 hover:border-amber-400/50 hover:bg-slate-900' 
                : 'bg-white border-slate-200 hover:border-amber-400 hover:bg-amber-50/50 shadow-sm'
            }`}
          >
            <div className="w-9 h-9 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
              <MessageSquare className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold">+ AI Chat</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('voice')}
            className={`p-3.5 rounded-xl border flex flex-col items-center gap-2 transition-all hover:scale-102 ${
              theme === 'dark' 
                ? 'bg-slate-900/60 border-slate-800 hover:border-amber-400/50 hover:bg-slate-900' 
                : 'bg-white border-slate-200 hover:border-amber-400 hover:bg-amber-50/50 shadow-sm'
            }`}
          >
            <div className="w-9 h-9 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Mic className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold">+ Voice Mode</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('chat', 'Write a clean TypeScript module for ')}
            className={`p-3.5 rounded-xl border flex flex-col items-center gap-2 transition-all hover:scale-102 ${
              theme === 'dark' 
                ? 'bg-slate-900/60 border-slate-800 hover:border-amber-400/50 hover:bg-slate-900' 
                : 'bg-white border-slate-200 hover:border-amber-400 hover:bg-amber-50/50 shadow-sm'
            }`}
          >
            <div className="w-9 h-9 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
              <Code2 className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold">+ Write Code</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('tasks')}
            className={`p-3.5 rounded-xl border flex flex-col items-center gap-2 transition-all hover:scale-102 ${
              theme === 'dark' 
                ? 'bg-slate-900/60 border-slate-800 hover:border-amber-400/50 hover:bg-slate-900' 
                : 'bg-white border-slate-200 hover:border-amber-400 hover:bg-amber-50/50 shadow-sm'
            }`}
          >
            <div className="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <ListTodo className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold">+ Task Mode</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('chat', 'Analyze this image and describe what is inside: ')}
            className={`p-3.5 rounded-xl border flex flex-col items-center gap-2 transition-all hover:scale-102 ${
              theme === 'dark' 
                ? 'bg-slate-900/60 border-slate-800 hover:border-amber-400/50 hover:bg-slate-900' 
                : 'bg-white border-slate-200 hover:border-amber-400 hover:bg-amber-50/50 shadow-sm'
            }`}
          >
            <div className="w-9 h-9 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center">
              <Eye className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold">+ Vision</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('device')}
            className={`p-3.5 rounded-xl border flex flex-col items-center gap-2 transition-all hover:scale-102 col-span-2 sm:col-span-1 ${
              theme === 'dark' 
                ? 'bg-slate-900/60 border-slate-800 hover:border-amber-400/50 hover:bg-slate-900' 
                : 'bg-white border-slate-200 hover:border-amber-400 hover:bg-amber-50/50 shadow-sm'
            }`}
          >
            <div className="w-9 h-9 rounded-lg bg-teal-500/10 text-teal-400 flex items-center justify-center">
              <Smartphone className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold">+ Device</span>
          </button>
        </div>
      </div>

      {/* 3. Live Dashboard Status Matrix */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className={`p-4 rounded-xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400 font-semibold uppercase">Active AI Model</span>
            <Cpu className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-base font-bold text-indigo-400 truncate">{activeModel}</div>
          <span className="text-[11px] text-slate-400">Multi-provider router active</span>
        </div>

        <div className={`p-4 rounded-xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400 font-semibold uppercase">Measured Latency</span>
            <Clock className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-base font-bold text-emerald-400">{latency !== null ? `${latency} ms` : 'Testing...'}</div>
          <span className="text-[11px] text-slate-400">Direct HTTP roundtrip</span>
        </div>

        <div className={`p-4 rounded-xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400 font-semibold uppercase">MemoryBrain Partitions</span>
            <Database className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-base font-bold text-amber-400">5 Partitions Active</div>
          <span className="text-[11px] text-slate-400">{recentMemories.length} loaded records</span>
        </div>

        <div className={`p-4 rounded-xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400 font-semibold uppercase">Subsystem Health</span>
            <ShieldCheck className="w-4 h-4 text-teal-400" />
          </div>
          <div className="text-base font-bold text-teal-400 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-teal-400" />
            <span>{overallHealth}</span>
          </div>
          <span className="text-[11px] text-slate-400">Zero-downtime shielded</span>
        </div>
      </div>

      {/* 4. Active Tasks & Recent Memories Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        
        {/* Recent Memories */}
        <div className={`p-4 rounded-xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="flex items-center justify-between mb-3 border-b border-slate-800/50 pb-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Database className="w-3.5 h-3.5 text-amber-400" />
              <span>Recent Memories (MemoryBrain V111)</span>
            </h3>
            <button 
              type="button" 
              onClick={() => onNavigateTab('memory')}
              className="text-xs text-amber-400 hover:underline font-semibold"
            >
              View All
            </button>
          </div>

          <div className="space-y-2">
            {recentMemories.length === 0 ? (
              <p className="text-xs text-slate-500 py-3 text-center">No memories recorded yet. Talk with JSJ to populate context.</p>
            ) : (
              recentMemories.map(mem => (
                <div key={mem.id} className={`p-2.5 rounded-lg border text-xs flex items-start justify-between gap-2 ${
                  theme === 'dark' ? 'bg-slate-950/40 border-slate-850' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="space-y-0.5">
                    <div className="font-bold flex items-center gap-1.5">
                      <span className="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 font-mono text-[10px] uppercase">
                        {mem.partition}
                      </span>
                      <span>{mem.title}</span>
                    </div>
                    <p className="text-slate-400 line-clamp-1">{mem.content}</p>
                  </div>
                  {mem.pinned && <span className="text-amber-400 text-xs">📌</span>}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Multi-Step Orchestrated Tasks */}
        <div className={`p-4 rounded-xl border ${theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="flex items-center justify-between mb-3 border-b border-slate-800/50 pb-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <ListTodo className="w-3.5 h-3.5 text-indigo-400" />
              <span>Orchestrated Tasks</span>
            </h3>
            <button 
              type="button" 
              onClick={() => onNavigateTab('tasks')}
              className="text-xs text-indigo-400 hover:underline font-semibold"
            >
              Task Studio
            </button>
          </div>

          <div className="space-y-2">
            {activeTasks.length === 0 ? (
              <div className="text-center py-4 space-y-2">
                <p className="text-xs text-slate-500">No active multi-step task running.</p>
                <button
                  type="button"
                  onClick={() => onNavigateTab('tasks')}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
                >
                  Create New Task Pipeline
                </button>
              </div>
            ) : (
              activeTasks.map(task => (
                <div key={task.id} className={`p-2.5 rounded-lg border text-xs space-y-1.5 ${
                  theme === 'dark' ? 'bg-slate-950/40 border-slate-850' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="flex items-center justify-between">
                    <span className="font-bold truncate max-w-[200px]">{task.title}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      task.status === 'completed' ? 'bg-emerald-500/10 text-emerald-400' :
                      task.status === 'running' ? 'bg-amber-500/10 text-amber-400 animate-pulse' :
                      'bg-slate-500/10 text-slate-400'
                    }`}>
                      {task.status} ({task.progressPercent}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <div 
                      className="bg-indigo-500 h-1.5 rounded-full transition-all duration-300"
                      style={{ width: `${task.progressPercent}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
