import React, { useState, useMemo } from "react";
import { 
  Plus, Search, MessageSquare, Trash2, Edit2, Check, X, 
  Settings as SettingsIcon, Sparkles, Sun, Moon, Zap, Shield, ChevronRight
} from "lucide-react";
import { ChatSession } from "../../types";

interface ChatSidebarProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
  isOpen: boolean;
  onClose: () => void;
  sessions: ChatSession[];
  currentSessionId: string;
  onSelectSession: (id: string) => void;
  onNewChat: () => void;
  onDeleteSession: (id: string) => void;
  onRenameSession: (id: string, newTitle: string) => void;
  onOpenSettings: () => void;
  onNavigateTab?: (tab: "chat" | "image" | "suite" | "history" | "settings") => void;
  userName?: string;
  userAvatar?: string;
  activeModelName?: string;
}

export default function ChatSidebar({
  theme,
  onToggleTheme,
  isOpen,
  onClose,
  sessions,
  currentSessionId,
  onSelectSession,
  onNewChat,
  onDeleteSession,
  onRenameSession,
  onOpenSettings,
  onNavigateTab,
  userName = "Sohil",
  userAvatar = "🤖",
  activeModelName = "JSJ Sovereign Flash"
}: ChatSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [editingSessionId, setEditingSessionId] = useState<string | null>(null);
  const [editTitleText, setEditTitleText] = useState("");

  // Categorize sessions into Today, Yesterday, Previous 7 Days, Older
  const groupedSessions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = sessions.filter((s) => 
      !query || s.title.toLowerCase().includes(query) || s.messages.some(m => m.text.toLowerCase().includes(query))
    );

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const yesterday = today - 86400000;
    const pastWeek = today - 7 * 86400000;

    const groups: { [key: string]: ChatSession[] } = {
      Today: [],
      Yesterday: [],
      "Previous 7 Days": [],
      Older: []
    };

    filtered.forEach((session) => {
      const sessionTime = new Date(session.createdAt || Date.now()).getTime();
      if (sessionTime >= today) {
        groups.Today.push(session);
      } else if (sessionTime >= yesterday) {
        groups.Yesterday.push(session);
      } else if (sessionTime >= pastWeek) {
        groups["Previous 7 Days"].push(session);
      } else {
        groups.Older.push(session);
      }
    });

    return groups;
  }, [sessions, searchQuery]);

  const handleStartRename = (session: ChatSession, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingSessionId(session.id);
    setEditTitleText(session.title);
  };

  const handleSaveRename = (id: string, e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (editTitleText.trim()) {
      onRenameSession(id, editTitleText.trim());
    }
    setEditingSessionId(null);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      {/* Sidebar Drawer */}
      <aside className={`fixed lg:static top-0 left-0 bottom-0 w-72 sm:w-80 flex flex-col z-50 transition-all duration-300 ease-in-out border-r ${
        isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      } ${
        theme === "dark"
          ? "bg-[#0B0F14] border-slate-800/80 text-[#F5F7FA]"
          : "bg-white border-zinc-200 text-slate-900 shadow-xl lg:shadow-none"
      }`}>
        {/* Top Header */}
        <div className="p-4 flex items-center justify-between border-b border-slate-800/50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#00D4FF] via-cyan-400 to-blue-600 flex items-center justify-center text-slate-950 font-black shadow-md shadow-cyan-500/20">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-sm tracking-tight">JSJ AI</span>
                <span className="px-1.5 py-0.2 rounded text-[9px] font-black uppercase tracking-wider bg-[#00D4FF]/20 text-[#00D4FF] border border-[#00D4FF]/30">
                  SOVEREIGN
                </span>
              </div>
              <span className="text-[10px] text-slate-400 font-mono block">v110 Autonomous OS</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Actions Area: + New Chat Button & Search */}
        <div className="p-3.5 space-y-2.5">
          <button
            type="button"
            onClick={() => {
              onNewChat();
              if (window.innerWidth < 1024) onClose();
            }}
            className="w-full py-2.5 px-3.5 rounded-xl font-bold text-xs flex items-center justify-between transition-all group cursor-pointer bg-gradient-to-r from-[#00D4FF] to-cyan-400 text-slate-950 shadow-md shadow-cyan-500/20 hover:opacity-95 active:scale-98"
          >
            <div className="flex items-center gap-2">
              <Plus className="w-4 h-4 text-slate-950 stroke-[3]" />
              <span className="font-extrabold tracking-wide">New Chat</span>
            </div>
            <span className="text-[10px] font-mono opacity-70 px-1.5 py-0.5 rounded bg-slate-950/10">
              ⌘K
            </span>
          </button>

          {/* Search Chats Input */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search conversations..."
              className={`w-full pl-8 pr-3 py-1.5 rounded-xl text-xs outline-none border transition-colors ${
                theme === "dark"
                  ? "bg-[#151B23] border-slate-800/80 text-slate-200 placeholder-slate-500 focus:border-[#00D4FF]/60"
                  : "bg-zinc-100 border-zinc-300 text-slate-900 placeholder-zinc-400 focus:border-cyan-500"
              }`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Chat History List */}
        <div className="flex-1 overflow-y-auto px-2.5 py-1 space-y-4 scrollbar-thin">
          {Object.entries(groupedSessions).map(([category, items]) => {
            if (items.length === 0) return null;
            return (
              <div key={category} className="space-y-1">
                <span className="px-2.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {category}
                </span>
                <div className="space-y-0.5 mt-1">
                  {items.map((session) => {
                    const isActive = session.id === currentSessionId;
                    const isEditing = editingSessionId === session.id;

                    return (
                      <div
                        key={session.id}
                        onClick={() => {
                          onSelectSession(session.id);
                          if (window.innerWidth < 1024) onClose();
                        }}
                        className={`group relative flex items-center justify-between p-2.5 rounded-xl text-xs cursor-pointer transition-all ${
                          isActive
                            ? theme === "dark"
                              ? "bg-[#151B23] text-white border border-[#00D4FF]/40 shadow-xs shadow-cyan-500/10"
                              : "bg-cyan-50 text-cyan-950 border border-cyan-300 font-semibold"
                            : theme === "dark"
                              ? "text-slate-300 hover:bg-[#151B23]/60 hover:text-white"
                              : "text-slate-600 hover:bg-zinc-100 hover:text-slate-900"
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0 flex-1">
                          <MessageSquare className={`w-3.5 h-3.5 shrink-0 ${
                            isActive ? "text-[#00D4FF]" : "text-slate-500 group-hover:text-slate-300"
                          }`} />
                          
                          {isEditing ? (
                            <form 
                              onSubmit={(e) => handleSaveRename(session.id, e)}
                              className="flex items-center gap-1 flex-1"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <input
                                type="text"
                                value={editTitleText}
                                autoFocus
                                onChange={(e) => setEditTitleText(e.target.value)}
                                className="w-full text-xs px-1.5 py-0.5 rounded bg-slate-950 border border-[#00D4FF] text-white outline-none"
                              />
                              <button
                                type="submit"
                                className="p-1 rounded text-emerald-400 hover:bg-emerald-500/20"
                              >
                                <Check className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setEditingSessionId(null);
                                }}
                                className="p-1 rounded text-slate-400 hover:bg-slate-800"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </form>
                          ) : (
                            <span className="truncate font-medium block">
                              {session.title || "New Conversation"}
                            </span>
                          )}
                        </div>

                        {/* Action buttons on hover */}
                        {!isEditing && (
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity ml-1 shrink-0">
                            <button
                              type="button"
                              onClick={(e) => handleStartRename(session, e)}
                              className="p-1 rounded hover:bg-slate-700/50 text-slate-400 hover:text-white transition-colors"
                              title="Rename chat"
                            >
                              <Edit2 className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onDeleteSession(session.id);
                              }}
                              className="p-1 rounded hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition-colors"
                              title="Delete chat"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {sessions.length === 0 && (
            <div className="p-6 text-center text-slate-500 space-y-2">
              <MessageSquare className="w-8 h-8 mx-auto opacity-30" />
              <p className="text-xs">No chat history yet.</p>
              <p className="text-[10px]">Start a new conversation with JSJ AI!</p>
            </div>
          )}
        </div>

        {/* Footer: User profile & Settings button */}
        <div className={`p-3 border-t space-y-2 ${
          theme === "dark" ? "border-slate-800/80 bg-[#0B0F14]" : "border-zinc-200 bg-zinc-50"
        }`}>
          {/* Quick App Suite Switchers */}
          {onNavigateTab && (
            <div className="flex items-center gap-1 pb-1">
              <button
                type="button"
                onClick={() => onNavigateTab("suite")}
                className="flex-1 py-1 px-2 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 font-bold text-[10px] flex items-center justify-center gap-1 transition"
              >
                <Zap className="w-3 h-3 text-indigo-400" />
                <span>v110 Suite OS</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab("image")}
                className="flex-1 py-1 px-2 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 text-purple-400 font-bold text-[10px] flex items-center justify-center gap-1 transition"
              >
                <Sparkles className="w-3 h-3 text-purple-400" />
                <span>Studio</span>
              </button>
            </div>
          )}

          {/* User Capsule */}
          <div className="flex items-center justify-between px-2 py-1.5 rounded-xl">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-sm shadow-xs shrink-0">
                {userAvatar}
              </div>
              <div className="min-w-0">
                <span className="font-bold text-xs block truncate">{userName}</span>
                <span className="text-[9px] text-[#00D4FF] font-mono block truncate">
                  {activeModelName}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onToggleTheme}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
              >
                {theme === "dark" ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
              </button>

              <button
                type="button"
                onClick={onOpenSettings}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                title="Open Settings"
              >
                <SettingsIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
