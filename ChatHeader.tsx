import React, { useState, useRef, useEffect } from "react";
import { 
  Menu, MoreVertical, Sparkles, ChevronDown, Check, 
  Trash2, Download, Sun, Moon, Settings, Zap, Cpu, Volume2, ShieldCheck,
  Radio, Network, Smartphone, Monitor, ArrowRightLeft, RefreshCw, X, Shield
} from "lucide-react";
import { useConnectionHealth } from "../../services/connectionHealth";

export interface AIModelOption {
  id: string;
  name: string;
  tag: string;
  description: string;
  speed: string;
  isOffline?: boolean;
}

export const AVAILABLE_MODELS: AIModelOption[] = [
  {
    id: "v110-sovereign",
    name: "JSJ V110 Sovereign Mesh AI",
    tag: "V110.6 Sovereign AI",
    description: "Connected Sovereign Mesh OS, Cognitive Control Plane & Multi-Agent Swarm Router",
    speed: "~95ms"
  },
  {
    id: "gemini-flash",
    name: "JSJ Sovereign Flash",
    tag: "Gemini 2.5 Flash",
    description: "Lightning-fast, multimodal responses with search grounding",
    speed: "~140ms"
  },
  {
    id: "gemini-pro",
    name: "JSJ Deep Reason Pro",
    tag: "Gemini 2.5 Pro",
    description: "Advanced cognitive reasoning, deep analysis & complex coding",
    speed: "~350ms"
  },
  {
    id: "claude-sonnet",
    name: "Claude 3.7 Sonnet",
    tag: "Anthropic Smart Router",
    description: "Full-stack code generation, precision architecture & refactor",
    speed: "~280ms"
  },
  {
    id: "offline-engine",
    name: "Local Offline Engine",
    tag: "On-Device 0ms",
    description: "Zero internet dependency for math, device control & queries",
    speed: "0ms",
    isOffline: true
  }
];

interface ChatHeaderProps {
  theme: "dark" | "light";
  onToggleSidebar: () => void;
  onToggleTheme: () => void;
  selectedModelId: string;
  onSelectModel: (modelId: string) => void;
  onClearChat: () => void;
  onExportChat: () => void;
  onOpenSettings: () => void;
  onToggleVoice: () => void;
  isVoiceActive: boolean;
}

export default function ChatHeader({
  theme,
  onToggleSidebar,
  onToggleTheme,
  selectedModelId,
  onSelectModel,
  onClearChat,
  onExportChat,
  onOpenSettings,
  onToggleVoice,
  isVoiceActive
}: ChatHeaderProps) {
  const [modelDropdownOpen, setModelDropdownOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [meshModalOpen, setMeshModalOpen] = useState(false);
  const [isHandingOff, setIsHandingOff] = useState(false);
  const [handoffMsg, setHandoffMsg] = useState<string | null>(null);
  const [meshDevices, setMeshDevices] = useState<any[]>([
    { id: "dev-web-client-live", name: "Web Sovereign Portal", type: "web", status: "online", trusted: true },
    { id: "dev-desktop-workstation", name: "Desktop Workstation Node", type: "desktop", status: "online", trusted: true },
    { id: "dev-android-pixel9", name: "Pixel 9 Client", type: "android", status: "online", trusted: true },
  ]);

  const modelRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const connState = useConnectionHealth();

  const selectedModel = AVAILABLE_MODELS.find(m => m.id === selectedModelId) || AVAILABLE_MODELS[0];

  // Fetch live mesh context
  useEffect(() => {
    fetch("/api/v110.6/chat/context")
      .then(res => res.json())
      .then(data => {
        if (data.success && data.context) {
          // updated context
        }
      })
      .catch(() => {});
  }, []);

  const handleTriggerHandoff = async (targetDeviceId: string) => {
    setIsHandingOff(true);
    setHandoffMsg(null);
    try {
      const res = await fetch("/api/v110.6/chat/session-main/handoff", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sourceDeviceId: "dev-web-client-live",
          targetDeviceId,
          reason: "User requested task handoff via Chat UI"
        })
      });
      const data = await res.json();
      if (data.success) {
        setHandoffMsg(data.message || `Chat state migrated to ${targetDeviceId}`);
      } else {
        setHandoffMsg(`Handoff rejected: ${data.error}`);
      }
    } catch (e: any) {
      setHandoffMsg(`Handoff issue: ${e.message}`);
    } finally {
      setIsHandingOff(false);
    }
  };

  // Click outside listener
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modelRef.current && !modelRef.current.contains(event.target as Node)) {
        setModelDropdownOpen(false);
      }
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMoreMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className={`sticky top-0 z-30 px-3 sm:px-4 py-2.5 border-b backdrop-blur-md flex items-center justify-between transition-colors ${
      theme === "dark" 
        ? "bg-[#0B0F14]/90 border-slate-800/80 text-[#F5F7FA]" 
        : "bg-white/90 border-zinc-200 text-slate-900 shadow-xs"
    }`}>
      {/* Left: Menu Button (☰) & Mesh Status */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleSidebar}
          className={`p-2 rounded-xl border transition-all cursor-pointer ${
            theme === "dark"
              ? "bg-[#151B23] hover:bg-slate-800 border-slate-800 text-slate-200 hover:text-white"
              : "bg-zinc-100 hover:bg-zinc-200 border-zinc-200 text-slate-700"
          }`}
          title="Toggle Navigation Menu"
        >
          <Menu className="w-4 h-4" />
        </button>

        {/* Sovereign Mesh OS Status Indicator */}
        <button
          type="button"
          onClick={() => setMeshModalOpen(true)}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[10px] font-mono font-bold transition-all cursor-pointer ${
            theme === "dark"
              ? "bg-cyan-500/10 hover:bg-cyan-500/20 border-cyan-500/30 text-[#00D4FF]"
              : "bg-cyan-50 hover:bg-cyan-100 border-cyan-200 text-cyan-700"
          }`}
          title="Sovereign Mesh OS Status & Device Handoff"
        >
          <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="hidden md:inline">Mesh:</span>
          <span>{meshDevices.length} Nodes</span>
        </button>

        {/* Speed Indicator */}
        <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>{selectedModel.speed}</span>
        </div>
      </div>

      {/* Center: JSJ AI Brand & Dynamic Model Selector */}
      <div className="relative" ref={modelRef}>
        <button
          type="button"
          onClick={() => setModelDropdownOpen(!modelDropdownOpen)}
          className={`px-3 py-1.5 rounded-xl flex items-center gap-2 border transition-all cursor-pointer ${
            theme === "dark"
              ? "bg-[#151B23] hover:bg-slate-800/80 border-slate-800 text-[#F5F7FA]"
              : "bg-zinc-100 hover:bg-zinc-200/80 border-zinc-300 text-slate-900"
          }`}
        >
          <div className="w-5 h-5 rounded-md bg-gradient-to-tr from-[#00D4FF] to-blue-600 flex items-center justify-center text-slate-950 font-black shadow-xs">
            <Sparkles className="w-3 h-3" />
          </div>
          
          <div className="flex flex-col items-start leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xs tracking-tight">JSJ AI</span>
              <span className="px-1.5 py-0.2 rounded-md bg-cyan-500/20 text-[#00D4FF] border border-cyan-500/30 text-[9px] font-mono font-bold">V118</span>
              <span className="text-[9px] font-semibold text-zinc-400 tracking-wider hidden md:inline">SOVEREIGN AI</span>
              <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${modelDropdownOpen ? "rotate-180" : ""}`} />
            </div>
          </div>
        </button>

        {/* Model Dropdown Menu */}
        {modelDropdownOpen && (
          <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 sm:w-80 p-2 rounded-2xl border shadow-2xl z-50 animate-fadeIn ${
            theme === "dark"
              ? "bg-[#151B23] border-slate-700/80 text-slate-100"
              : "bg-white border-zinc-300 text-slate-900 shadow-xl"
          }`}>
            <div className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-700/40 mb-1">
              Select AI Engine
            </div>

            <div className="space-y-1">
              {AVAILABLE_MODELS.map((model) => {
                const isSelected = model.id === selectedModelId;
                return (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => {
                      onSelectModel(model.id);
                      setModelDropdownOpen(false);
                    }}
                    className={`w-full text-left p-2.5 rounded-xl flex items-start justify-between gap-2 transition-all cursor-pointer ${
                      isSelected
                        ? theme === "dark"
                          ? "bg-[#00D4FF]/15 border border-[#00D4FF]/40 text-white"
                          : "bg-cyan-50 border border-cyan-300 text-cyan-950"
                        : theme === "dark"
                          ? "hover:bg-slate-800/60 text-slate-300"
                          : "hover:bg-zinc-100 text-slate-700"
                    }`}
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <span className="font-extrabold text-xs">{model.name}</span>
                        {model.isOffline && (
                          <span className="px-1 py-0.2 rounded text-[8px] font-mono font-bold bg-amber-500/20 text-amber-300">
                            Offline
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-slate-400 line-clamp-1">{model.description}</p>
                    </div>

                    <div className="flex items-center gap-1 shrink-0 pt-0.5">
                      <span className="text-[9px] font-mono text-cyan-400 font-bold">{model.speed}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-[#00D4FF]" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Right: Actions & More Menu (⋮) */}
      <div className="flex items-center gap-1.5">
        {/* V118 Connection Status Indicator */}
        <div 
          id="jsj-v118-connection-indicator"
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[10px] font-mono font-bold transition-all ${
            connState.status === "ONLINE"
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
              : connState.status === "DEGRADED"
              ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
              : "bg-rose-500/10 border-rose-500/30 text-rose-400"
          }`}
          title={`System Health: ${connState.status} (${connState.latencyMs}ms)`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${
            connState.status === "ONLINE"
              ? "bg-emerald-400 animate-pulse"
              : connState.status === "DEGRADED"
              ? "bg-amber-400"
              : "bg-rose-400"
          }`} />
          <span>● {connState.status}</span>
        </div>

        {/* Voice Speech Toggle */}
        <button
          type="button"
          onClick={onToggleVoice}
          className={`p-2 rounded-xl border transition-all cursor-pointer hidden sm:flex items-center justify-center ${
            isVoiceActive
              ? "bg-[#00D4FF]/20 border-[#00D4FF]/50 text-[#00D4FF] shadow-xs shadow-cyan-500/20"
              : theme === "dark"
                ? "bg-[#151B23] border-slate-800 text-slate-400 hover:text-white"
                : "bg-zinc-100 border-zinc-200 text-slate-600 hover:text-slate-900"
          }`}
          title={isVoiceActive ? "Voice Audio Response Active" : "Voice Audio Response Muted"}
        >
          <Volume2 className="w-4 h-4" />
        </button>

        {/* Theme Toggle Button */}
        <button
          type="button"
          onClick={onToggleTheme}
          className={`p-2 rounded-xl border transition-all cursor-pointer hidden sm:flex items-center justify-center ${
            theme === "dark"
              ? "bg-[#151B23] hover:bg-slate-800 border-slate-800 text-amber-400"
              : "bg-zinc-100 hover:bg-zinc-200 border-zinc-200 text-slate-800"
          }`}
          title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
        >
          {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* More Options Dropdown (⋮) */}
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMoreMenuOpen(!moreMenuOpen)}
            className={`p-2 rounded-xl border transition-all cursor-pointer ${
              theme === "dark"
                ? "bg-[#151B23] hover:bg-slate-800 border-slate-800 text-slate-200"
                : "bg-zinc-100 hover:bg-zinc-200 border-zinc-200 text-slate-700"
            }`}
            title="More Options"
          >
            <MoreVertical className="w-4 h-4" />
          </button>

          {moreMenuOpen && (
            <div className={`absolute right-0 mt-2 w-52 p-1.5 rounded-2xl border shadow-2xl z-50 animate-fadeIn ${
              theme === "dark"
                ? "bg-[#151B23] border-slate-700/80 text-slate-200"
                : "bg-white border-zinc-300 text-slate-800 shadow-xl"
            }`}>
              <button
                type="button"
                onClick={() => {
                  onExportChat();
                  setMoreMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center gap-2 transition-colors ${
                  theme === "dark" ? "hover:bg-slate-800 text-slate-200" : "hover:bg-zinc-100 text-slate-800"
                }`}
              >
                <Download className="w-3.5 h-3.5 text-[#00D4FF]" />
                <span>Export Chat History</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onToggleTheme();
                  setMoreMenuOpen(false);
                }}
                className={`w-full sm:hidden text-left px-3 py-2 rounded-xl text-xs flex items-center gap-2 transition-colors ${
                  theme === "dark" ? "hover:bg-slate-800 text-slate-200" : "hover:bg-zinc-100 text-slate-800"
                }`}
              >
                {theme === "dark" ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-slate-700" />}
                <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onOpenSettings();
                  setMoreMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center gap-2 transition-colors ${
                  theme === "dark" ? "hover:bg-slate-800 text-slate-200" : "hover:bg-zinc-100 text-slate-800"
                }`}
              >
                <Settings className="w-3.5 h-3.5 text-slate-400" />
                <span>Chat Settings</span>
              </button>

              <div className="h-px bg-slate-800 my-1" />

              <button
                type="button"
                onClick={() => {
                  onClearChat();
                  setMoreMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2 rounded-xl text-xs flex items-center gap-2 text-rose-400 hover:bg-rose-500/20 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear Conversation</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Sovereign Mesh OS Dialog Modal (Phase 8 & Phase 6) */}
      {meshModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fadeIn">
          <div className={`w-full max-w-lg p-5 rounded-3xl border shadow-2xl space-y-4 ${
            theme === "dark"
              ? "bg-[#0F141C] border-slate-700/80 text-slate-100"
              : "bg-white border-zinc-200 text-slate-900"
          }`}>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-[#00D4FF]">
                  <Network className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold flex items-center gap-1.5">
                    JSJ AI V110.6 Sovereign Mesh OS
                    <span className="px-1.5 py-0.5 rounded text-[9px] bg-emerald-500/20 text-emerald-400 font-mono">ACTIVE</span>
                  </h3>
                  <p className="text-xs text-slate-400">Multi-Device Continuous Execution Layer</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMeshModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-800/60 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Notification alert if handoff triggered */}
            {handoffMsg && (
              <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs flex items-center gap-2">
                <ArrowRightLeft className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>{handoffMsg}</span>
              </div>
            )}

            {/* Connected Mesh Devices */}
            <div className="space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                <span>Verified Mesh Nodes</span>
                <span className="text-emerald-400 text-[10px] font-mono">3 / 3 Online</span>
              </div>

              <div className="space-y-2">
                {meshDevices.map(device => {
                  const isCurrent = device.id === "dev-web-client-live";
                  return (
                    <div
                      key={device.id}
                      className={`p-3 rounded-2xl border flex items-center justify-between transition-all ${
                        isCurrent
                          ? "bg-cyan-500/5 border-cyan-500/30 text-slate-100"
                          : "bg-slate-900/60 border-slate-800 text-slate-300"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-slate-800/80 text-cyan-400">
                          {device.type === "desktop" ? (
                            <Monitor className="w-4 h-4" />
                          ) : device.type === "android" ? (
                            <Smartphone className="w-4 h-4" />
                          ) : (
                            <Radio className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <div className="text-xs font-bold flex items-center gap-1.5">
                            {device.name}
                            {isCurrent && (
                              <span className="px-1.5 py-0.2 rounded text-[9px] bg-cyan-500/20 text-cyan-300 font-mono">
                                THIS DEVICE
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] text-slate-400 font-mono">
                            ID: {device.id} • Status: <span className="text-emerald-400">Online</span>
                          </div>
                        </div>
                      </div>

                      {/* Handoff Trigger Button */}
                      {!isCurrent && (
                        <button
                          type="button"
                          disabled={isHandingOff}
                          onClick={() => handleTriggerHandoff(device.id)}
                          className="px-2.5 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer disabled:opacity-50"
                        >
                          <ArrowRightLeft className="w-3.5 h-3.5" />
                          <span>Handoff</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Architecture Details Banner */}
            <div className="p-3 rounded-2xl bg-slate-900/40 border border-slate-800/80 text-[11px] text-slate-300 space-y-1.5">
              <div className="flex items-center justify-between text-slate-400">
                <span>Active Routing Strategy:</span>
                <span className="text-cyan-300 font-mono font-bold">Edge Multi-Factor</span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>Continuous AI Checkpoint:</span>
                <span className="text-emerald-400 font-mono">Zero-Loss Resumable</span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>Kill Switch Status:</span>
                <span className="text-emerald-400 font-mono">Arm Active (Armed)</span>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setMeshModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition cursor-pointer"
              >
                Close Mesh Monitor
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
