import React from "react";
import { Plus, History, Settings, X, MessageSquare, Sun, Moon, Sparkles } from "lucide-react";
import { ChatSession } from "../../types";

interface MobileBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onNewChat: () => void;
  onOpenSettings: () => void;
  sessions: ChatSession[];
  currentSessionId: string;
  onSelectSession: (id: string) => void;
}

export default function MobileBottomSheet({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
  onNewChat,
  onOpenSettings,
  sessions,
  currentSessionId,
  onSelectSession
}: MobileBottomSheetProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden animate-fadeIn">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-xs transition-opacity" 
      />

      {/* Slide-up sheet */}
      <div className={`absolute bottom-0 left-0 right-0 max-h-[85vh] rounded-t-3xl border-t p-5 flex flex-col space-y-4 shadow-2xl transition-transform ${
        theme === "dark" 
          ? "bg-[#0B0F14] border-slate-800 text-[#F5F7FA]" 
          : "bg-white border-zinc-200 text-slate-900"
      }`}>
        {/* Drag handle */}
        <div className="w-12 h-1.5 rounded-full bg-slate-700 mx-auto" />

        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-[#00D4FF] text-slate-950 flex items-center justify-center font-black">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <span className="font-extrabold text-sm tracking-tight">JSJ AI Navigation</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action: + New Chat */}
        <button
          type="button"
          onClick={() => {
            onNewChat();
            onClose();
          }}
          className="w-full py-3 px-4 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 bg-gradient-to-r from-[#00D4FF] to-cyan-400 text-slate-950 shadow-md shadow-cyan-500/20 active:scale-98"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>New Chat</span>
        </button>

        {/* Recent History List */}
        <div className="space-y-2 flex-1 overflow-y-auto max-h-56 scrollbar-thin">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
            <History className="w-3.5 h-3.5 text-[#00D4FF]" />
            <span>Recent History</span>
          </div>

          <div className="space-y-1">
            {sessions.slice(0, 8).map((session) => {
              const isActive = session.id === currentSessionId;
              return (
                <button
                  key={session.id}
                  type="button"
                  onClick={() => {
                    onSelectSession(session.id);
                    onClose();
                  }}
                  className={`w-full text-left p-2.5 rounded-xl text-xs flex items-center gap-2.5 transition-all ${
                    isActive
                      ? "bg-[#151B23] border border-[#00D4FF]/40 text-white font-bold"
                      : "text-slate-300 hover:bg-[#151B23]/70"
                  }`}
                >
                  <MessageSquare className={`w-3.5 h-3.5 shrink-0 ${isActive ? "text-[#00D4FF]" : "text-slate-500"}`} />
                  <span className="truncate flex-1">{session.title || "New Chat"}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Bar: Settings & Theme Switch */}
        <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              onOpenSettings();
              onClose();
            }}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-slate-300 hover:text-white hover:bg-slate-800"
          >
            <Settings className="w-4 h-4 text-[#00D4FF]" />
            <span>Settings</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-slate-300 hover:text-white hover:bg-slate-800"
          >
            {theme === "dark" ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
