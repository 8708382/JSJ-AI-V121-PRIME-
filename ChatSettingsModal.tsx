import React, { useState, useEffect } from "react";
import { 
  X, Check, Settings, Moon, Sun, Key, Volume2, 
  Trash2, ShieldCheck, Palette, Sparkles, User, Cpu, Sliders
} from "lucide-react";
import { AVAILABLE_MODELS } from "./ChatHeader";
import AIProvidersSection from "./AIProvidersSection";

interface ChatSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  userName: string;
  onUpdateUserName: (name: string) => void;
  selectedModelId: string;
  onSelectModel: (modelId: string) => void;
  onClearAllChats: () => void;
  initialTab?: "providers" | "identity" | "preferences";
}

export default function ChatSettingsModal({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
  userName,
  onUpdateUserName,
  selectedModelId,
  onSelectModel,
  onClearAllChats,
  initialTab = "providers"
}: ChatSettingsModalProps) {
  const [activeTab, setActiveTab] = useState<"providers" | "identity" | "preferences">(initialTab);
  const [tempName, setTempName] = useState(userName);

  useEffect(() => {
    setTempName(userName);
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [isOpen, userName, initialTab]);

  if (!isOpen) return null;

  const handleSaveProfile = () => {
    if (tempName.trim()) {
      onUpdateUserName(tempName.trim());
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-xs animate-fadeIn">
      <div className={`w-full max-w-2xl rounded-3xl border p-4 sm:p-6 shadow-2xl space-y-5 max-h-[92vh] overflow-y-auto scrollbar-thin ${
        theme === "dark" 
          ? "bg-[#0B0F14] border-slate-800 text-[#F5F7FA]" 
          : "bg-white border-zinc-200 text-slate-900"
      }`}>
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-800/60 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-[#00D4FF]/20 border border-[#00D4FF]/40 text-[#00D4FF] flex items-center justify-center shadow-xs">
              <Settings className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h2 className="font-extrabold text-base tracking-tight flex items-center gap-2">
                <span>JSJ AI Control Center</span>
                <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-bold uppercase">
                  v110 Sovereign
                </span>
              </h2>
              <span className="text-[11px] text-slate-400">Manage AI Providers, Custom API Keys & Identity</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-800/60 pb-2 gap-1 overflow-x-auto scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveTab("providers")}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition cursor-pointer shrink-0 ${
              activeTab === "providers"
                ? "bg-[#00D4FF]/20 text-[#00D4FF] border border-[#00D4FF]/40 shadow-xs"
                : theme === "dark"
                  ? "text-slate-400 hover:text-slate-200 hover:bg-slate-850"
                  : "text-slate-600 hover:text-slate-900 hover:bg-zinc-100"
            }`}
          >
            <Key className="w-3.5 h-3.5" />
            <span>AI Providers & API Keys</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("identity")}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition cursor-pointer shrink-0 ${
              activeTab === "identity"
                ? "bg-[#00D4FF]/20 text-[#00D4FF] border border-[#00D4FF]/40 shadow-xs"
                : theme === "dark"
                  ? "text-slate-400 hover:text-slate-200 hover:bg-slate-850"
                  : "text-slate-600 hover:text-slate-900 hover:bg-zinc-100"
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Identity & Engine</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("preferences")}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition cursor-pointer shrink-0 ${
              activeTab === "preferences"
                ? "bg-[#00D4FF]/20 text-[#00D4FF] border border-[#00D4FF]/40 shadow-xs"
                : theme === "dark"
                  ? "text-slate-400 hover:text-slate-200 hover:bg-slate-850"
                  : "text-slate-600 hover:text-slate-900 hover:bg-zinc-100"
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Theme & Data</span>
          </button>
        </div>

        {/* Tab 1: AI PROVIDERS & API KEYS SECTION */}
        {activeTab === "providers" && (
          <AIProvidersSection 
            theme={theme} 
            onProviderChange={() => {}} 
          />
        )}

        {/* Tab 2: IDENTITY & ENGINE */}
        {activeTab === "identity" && (
          <div className="space-y-5 animate-fadeIn text-left">
            {/* User Identity Section */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#00D4FF]" />
                Your Name / Companion Greeting
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  placeholder="e.g. Sohil"
                  className={`flex-1 px-3.5 py-2.5 rounded-xl text-xs outline-none border transition-colors ${
                    theme === "dark"
                      ? "bg-[#151B23] border-slate-800 text-white focus:border-[#00D4FF]"
                      : "bg-zinc-100 border-zinc-300 text-slate-900 focus:border-cyan-500"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => onUpdateUserName(tempName.trim() || "Sohil")}
                  className="px-4 py-2 rounded-xl bg-[#00D4FF] text-slate-950 font-black text-xs hover:bg-cyan-400 transition cursor-pointer"
                >
                  Update
                </button>
              </div>
            </div>

            {/* Quick Engine Switcher */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#00D4FF]" />
                Default Chat Header Engine Model
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {AVAILABLE_MODELS.map((model) => (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => onSelectModel(model.id)}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      model.id === selectedModelId
                        ? "bg-[#00D4FF]/15 border-[#00D4FF] text-white"
                        : theme === "dark"
                          ? "bg-[#151B23] border-slate-800 text-slate-300 hover:border-slate-700"
                          : "bg-zinc-50 border-zinc-200 text-slate-800 hover:border-zinc-300"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-extrabold text-xs">{model.name}</span>
                      {model.id === selectedModelId && <Check className="w-3.5 h-3.5 text-[#00D4FF]" />}
                    </div>
                    <span className="text-[10px] text-slate-400 block line-clamp-1">{model.description}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: THEME & PREFERENCES */}
        {activeTab === "preferences" && (
          <div className="space-y-5 animate-fadeIn text-left">
            {/* Theme & Palette Showcase */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-[#00D4FF]" />
                Interface Theme & Color Style
              </label>
              <div className={`p-4 rounded-2xl border flex items-center justify-between ${
                theme === "dark" ? "bg-[#151B23] border-slate-800" : "bg-zinc-50 border-zinc-200"
              }`}>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-[#0B0F14] border border-slate-700" />
                    <div className="w-4 h-4 rounded-full bg-[#151B23] border border-slate-700" />
                    <div className="w-4 h-4 rounded-full bg-[#00D4FF]" />
                    <span className="text-xs font-extrabold text-[#00D4FF]">Electric Cyan & Deep Obsidian</span>
                  </div>
                  <span className="text-[10px] text-slate-400 block">Sovereign OS High-Contrast Palette</span>
                </div>

                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="px-3.5 py-2 rounded-xl border border-slate-700 flex items-center gap-2 text-xs font-bold hover:bg-slate-800 transition cursor-pointer"
                >
                  {theme === "dark" ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-slate-800" />}
                  <span>{theme === "dark" ? "Dark Mode" : "Light Mode"}</span>
                </button>
              </div>
            </div>

            {/* Danger Zone: Clear Chats */}
            <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between">
              <div>
                <span className="text-xs font-extrabold text-rose-400 block">Clear All Conversations</span>
                <span className="text-[10px] text-slate-500">Wipe locally saved chat history</span>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (confirm("Are you sure you want to delete all chat conversations? This cannot be undone.")) {
                    onClearAllChats();
                    onClose();
                  }
                }}
                className="px-3.5 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/40 text-rose-400 font-bold text-xs transition cursor-pointer"
              >
                Clear Data
              </button>
            </div>
          </div>
        )}

        {/* Bottom Done Button */}
        <div className="pt-2 border-t border-slate-800/60 flex justify-end">
          <button
            type="button"
            onClick={handleSaveProfile}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#00D4FF] to-cyan-400 text-slate-950 font-black text-xs shadow-lg shadow-cyan-500/20 active:scale-98 transition cursor-pointer"
          >
            Done / Close
          </button>
        </div>
      </div>
    </div>
  );
}
