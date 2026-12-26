import React from "react";
import { 
  Sparkles, Zap, Code, Mic, Smartphone, Brain, Layers, 
  Activity, ArrowRight, ShieldCheck, CheckCircle2, Clock, 
  Compass, Play, Cpu, HardDrive, Wifi, Battery, MessageSquare,
  Image as ImageIcon, RefreshCw, ChevronRight, Terminal, Puzzle
} from "lucide-react";
import { SystemTelemetry, Memory2Block, V110Tab } from "../../types/v110";

interface CommandCenterHomeProps {
  theme: "light" | "dark";
  telemetry: SystemTelemetry;
  memories: Memory2Block[];
  userName?: string;
  onNavigateTab: (tab: V110Tab) => void;
  onQuickAction: (action: string) => void;
  onShowToast: (msg: string) => void;
}

export default function CommandCenterHome({
  theme,
  telemetry,
  memories,
  userName = "Sohil",
  onNavigateTab,
  onQuickAction,
  onShowToast
}: CommandCenterHomeProps) {
  // Compute greeting based on time
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  const recentMemories = memories.slice(0, 3);

  const activeTasks = [
    { id: "TASK-11042", title: "Refactor Kotlin Dispatcher & Telecom Bridge", status: "RUNNING", progress: 68, agent: "Coding Agent", color: "from-amber-400 to-yellow-500" },
    { id: "TASK-11043", title: "Memory 2.0 Semantic Context Indexing", status: "COMPLETED", progress: 100, agent: "Memory Engine", color: "from-emerald-400 to-teal-500" },
    { id: "TASK-11044", title: "Universal Action Risk Guard Verification", status: "RUNNING", progress: 85, agent: "Security Guard", color: "from-cyan-400 to-blue-500" }
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* 1. Hero Greeting & Interactive JSJ AI Orb */}
      <div className={`p-8 rounded-3xl border relative overflow-hidden text-center flex flex-col items-center justify-center ${
        theme === "dark" 
          ? "bg-gradient-to-b from-slate-900/90 via-slate-950 to-slate-950 border-slate-800 text-slate-100 shadow-2xl" 
          : "bg-gradient-to-b from-amber-50/70 via-white to-white border-zinc-200 text-zinc-900 shadow-lg"
      }`}>
        {/* Ambient Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-10 right-10 w-40 h-40 bg-yellow-400/5 rounded-full blur-2xl pointer-events-none" />

        {/* Greeting */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-cyan-400/10 text-cyan-400 border border-cyan-400/20 mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>JSJ AI V110.5 • Sovereign Nexus Active</span>
        </div>

        {/* V110.6 Sovereign Chatbot & Copilot Feature Banners */}
        <div className="w-full max-w-xl mb-4 space-y-2">
          {/* 1. Live Chatbot Connection Banner */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-950/60 via-slate-900/80 to-yellow-950/60 border border-amber-500/40 flex items-center justify-between gap-3 text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/50 flex items-center justify-center text-amber-400">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-black uppercase text-amber-400 tracking-wider flex items-center gap-1.5">
                  <span>💬 V110 Sovereign Chatbot</span>
                  <span className="px-1.5 py-0.2 bg-emerald-500/20 text-emerald-400 text-[9px] font-mono rounded">CONNECTED</span>
                </div>
                <p className="text-[11px] text-slate-300">Live AI Core • Sovereign Mesh Router • Multi-Model Intelligence</p>
              </div>
            </div>
            <button
              onClick={() => onNavigateTab("dashboard" as V110Tab)}
              className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-black text-xs hover:brightness-110 shrink-0 shadow flex items-center gap-1"
            >
              <span>Open Chat</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* 2. Copilot Banner */}
          <div className="p-3 rounded-2xl bg-gradient-to-r from-cyan-950/50 to-blue-950/50 border border-cyan-500/30 flex items-center justify-between gap-3 text-left">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-400">
                <Sparkles className="w-4 h-4 animate-pulse" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase text-cyan-400 tracking-wider">🌟 V110.5 Sovereign Copilot</div>
                <p className="text-[10px] text-slate-400">Goal → Context → Top 3 Plans → Sandbox Sim → Approve</p>
              </div>
            </div>
            <button
              onClick={() => onNavigateTab("copilot" as V110Tab)}
              className="px-3 py-1 rounded-xl bg-cyan-400 text-slate-950 font-black text-[11px] hover:brightness-110 shrink-0"
            >
              Copilot
            </button>
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
          {getGreeting()}, <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-yellow-500">{userName}</span> 👋
        </h2>

        {/* Pulsing JSJ Orb */}
        <div className="my-6 relative cursor-pointer group" onClick={() => onNavigateTab("voice")}>
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-amber-400 via-yellow-400 to-amber-600 flex items-center justify-center shadow-2xl shadow-amber-500/40 animate-pulse group-hover:scale-105 transition-transform duration-300">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-slate-950 flex items-center justify-center border-2 border-amber-300/60">
              <Sparkles className="w-10 h-10 text-amber-400" />
            </div>
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-black uppercase bg-slate-950 text-amber-400 border border-amber-400/40 shadow">
            Say "Hey JSJ"
          </div>
        </div>

        <p className="text-base font-semibold text-slate-300 max-w-md">
          "What can I do for you today?"
        </p>
        <p className="text-xs text-slate-400 mt-1 max-w-sm">
          Tagline: <b className="text-amber-400">Think. Remember. Act.</b> Powered by Real Agent Orchestrator & Action Engine.
        </p>

        {/* Search / Command Bar */}
        <div className="w-full max-w-lg mt-6 flex items-center gap-2 p-1.5 rounded-2xl bg-slate-900/80 border border-slate-700/80 backdrop-blur-md shadow-inner">
          <input 
            type="text"
            placeholder="Chat with V110: 'Namaste JSJ AI', 'Torch on karo', 'Code likho'..."
            className="flex-1 bg-transparent px-3 py-2 text-xs text-slate-100 placeholder-slate-400 focus:outline-none"
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.currentTarget.value.trim()) {
                onQuickAction(e.currentTarget.value.trim());
                e.currentTarget.value = "";
              }
            }}
          />
          <button 
            onClick={() => onNavigateTab("dashboard")}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md hover:brightness-105"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Chatbot</span>
          </button>
        </div>
      </div>

      {/* 2. Quick Actions Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-black uppercase tracking-wider text-slate-300">⚡ Quick Modules</h3>
          </div>
          <span className="text-xs text-slate-400">One-tap intelligence shortcuts</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { id: "dashboard", label: "💬 V110 Chatbot", desc: "Live Connected Sovereign Core", tab: "dashboard" as V110Tab, color: "from-amber-500/20 to-yellow-600/10 border-amber-500/40 text-amber-400" },
            { id: "orchestrator", label: "🧠 Orchestrator", desc: "Cognitive AI Pipeline", tab: "orchestrator" as V110Tab, color: "from-cyan-500/20 to-blue-600/10 border-cyan-500/30 text-cyan-400" },
            { id: "tasks", label: "📋 Persistent Tasks", desc: "TASK-11042 Checkpoints", tab: "tasks" as V110Tab, color: "from-purple-500/20 to-indigo-600/10 border-purple-500/30 text-purple-400" },
            { id: "actions", label: "⚡ Action Engine", desc: "Universal Risk Dispatcher", tab: "actions" as V110Tab, color: "from-emerald-500/20 to-teal-600/10 border-emerald-500/30 text-emerald-400" }
          ].map((action) => (
            <button
              key={action.id}
              onClick={() => onNavigateTab(action.tab)}
              className={`p-4 rounded-2xl border text-left bg-gradient-to-br transition-all hover:scale-102 hover:shadow-lg ${action.color} ${
                theme === "dark" ? "bg-slate-900/80" : "bg-white"
              }`}
            >
              <h4 className="text-sm font-black text-slate-100">{action.label}</h4>
              <p className="text-[11px] text-slate-400 mt-1">{action.desc}</p>
              <div className="mt-3 flex items-center gap-1 text-[11px] font-bold text-amber-400">
                <span>Open module</span>
                <ChevronRight className="w-3 h-3" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 3. Three-Column Intelligence Section: Memories, Active Tasks, System Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Column 1: Recent Memories (4 Parts) */}
        <div className={`p-5 rounded-2xl border ${
          theme === "dark" 
            ? "bg-slate-900/90 border-slate-800 text-slate-100" 
            : "bg-white border-zinc-200 text-zinc-900 shadow-sm"
        }`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Brain className="w-4 h-4 text-amber-400" />
              <h4 className="text-xs font-black uppercase tracking-wider">🧠 Context Memory</h4>
            </div>
            <button 
              onClick={() => onNavigateTab("memory")}
              className="text-[11px] font-bold text-amber-400 hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-2.5">
            {recentMemories.map((mem) => (
              <div key={mem.id} className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs">
                <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                  <span className="font-mono text-amber-400">#{mem.id} {mem.key}</span>
                  <span className="text-emerald-400 font-mono">⭐ {mem.importance || 8}/10</span>
                </div>
                <p className="text-slate-200 line-clamp-2">{mem.value}</p>
              </div>
            ))}
          </div>

          <button 
            onClick={() => onQuickAction("JSJ ye yaad rakhna ki mera project deadline kal hai")}
            className="w-full mt-4 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 flex items-center justify-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Test "JSJ ye yaad rakhna..."</span>
          </button>
        </div>

        {/* Column 2: Active Autonomous Tasks */}
        <div className={`p-5 rounded-2xl border ${
          theme === "dark" 
            ? "bg-slate-900/90 border-slate-800 text-slate-100" 
            : "bg-white border-zinc-200 text-zinc-900 shadow-sm"
        }`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" />
              <h4 className="text-xs font-black uppercase tracking-wider">🤖 Persistent Tasks</h4>
            </div>
            <button 
              onClick={() => onNavigateTab("tasks")}
              className="text-[11px] font-bold text-cyan-400 hover:underline flex items-center gap-1"
            >
              <span>Task Engine</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-2.5">
            {activeTasks.map((t) => (
              <div key={t.id} className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs">
                <div className="flex items-center justify-between text-[10px] mb-1">
                  <span className="font-mono font-bold text-amber-400">{t.id}</span>
                  <span className="text-cyan-400 font-mono">{t.progress}%</span>
                </div>
                <p className="text-slate-200 line-clamp-1 font-semibold">{t.title}</p>
                <div className="w-full bg-slate-800 rounded-full h-1 mt-1.5 overflow-hidden">
                  <div className={`h-full bg-gradient-to-r ${t.color}`} style={{ width: `${t.progress}%` }} />
                </div>
              </div>
            ))}
          </div>

          <button 
            onClick={() => onQuickAction("JSJ, meri app ko improve karne ka plan banao")}
            className="w-full mt-4 py-2 rounded-xl text-xs font-bold bg-cyan-950/40 hover:bg-cyan-900/50 text-cyan-300 border border-cyan-800/60 flex items-center justify-center gap-1.5"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Launch "Improve App Plan"</span>
          </button>
        </div>

        {/* Column 3: System Telemetry & Kernel */}
        <div className={`p-5 rounded-2xl border ${
          theme === "dark" 
            ? "bg-slate-900/90 border-slate-800 text-slate-100" 
            : "bg-white border-zinc-200 text-zinc-900 shadow-sm"
        }`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-emerald-400" />
              <h4 className="text-xs font-black uppercase tracking-wider">⚡ V110 Kernel Status</h4>
            </div>
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-mono font-bold">
              OPTIMIZED
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs font-mono mb-4">
            <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 block">CPU Usage</span>
              <span className="text-amber-400 font-bold">{telemetry.cpuUsage}%</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 block">RAM Footprint</span>
              <span className="text-emerald-400 font-bold">{telemetry.ramUsageGB} GB</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 block">Battery Level</span>
              <span className="text-cyan-400 font-bold">{telemetry.batteryLevel}%</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 block">Ping Latency</span>
              <span className="text-purple-400 font-bold">{telemetry.networkLatencyMs} ms</span>
            </div>
          </div>

          <button 
            onClick={() => onNavigateTab("device")}
            className="w-full py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 flex items-center justify-center gap-1.5"
          >
            <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
            <span>Open Android Control Center</span>
          </button>
        </div>
      </div>
    </div>
  );
}
