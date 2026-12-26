import React, { useRef, useEffect } from "react";
import { 
  Lightbulb, Brain, Mic, FileUp, Sparkles, Volume2, Copy, 
  Check, RefreshCw, Download, Globe, FileText, Bot, User, Eye,
  ShieldAlert, Layers, CheckCircle2, Radio, Clock, CheckCheck, AlertCircle
} from "lucide-react";
import { Message } from "../../types";
import MarkdownMessage from "./MarkdownMessage";
import ExplainableActionsPanel from "../v110_5/ExplainableActionsPanel";
import CopilotPlanView from "./CopilotPlanView";
import { V110OptimizationApprovalCard } from "../v110_5/V110OptimizationApprovalCard";

interface ChatMessagesListProps {
  theme: "dark" | "light";
  messages: Message[];
  userName: string;
  isAiResponding: boolean;
  streamingText?: string;
  thinkingDuration?: number;
  onQuickAction: (actionType: "image" | "ask" | "voice" | "file") => void;
  onRegenerate: (prompt: string) => void;
  onSpeak: (text: string) => void;
  onImageClick?: (url: string) => void;
  onRetry?: (message: Message) => void;
}

export default function ChatMessagesList({
  theme,
  messages,
  userName = "Sohil",
  isAiResponding,
  streamingText = "",
  thinkingDuration = 0,
  onQuickAction,
  onRegenerate,
  onSpeak,
  onImageClick,
  onRetry
}: ChatMessagesListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isAiResponding, streamingText]);

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex-1 overflow-y-auto px-3 sm:px-6 py-6 space-y-6 scrollbar-thin">
      {/* Empty State Hero Screen */}
      {messages.length === 0 && !isAiResponding && (
        <div className="max-w-xl mx-auto py-8 sm:py-16 text-center space-y-6 animate-fadeIn">
          {/* Greeting */}
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00D4FF]/10 border border-[#00D4FF]/30 text-[#00D4FF] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>Sovereign Intelligence OS</span>
            </div>
            <h1 className={`text-2xl sm:text-4xl font-extrabold tracking-tight ${
              theme === "dark" ? "text-[#F5F7FA]" : "text-slate-900"
            }`}>
              👋 Hello {userName}!
            </h1>
            <p className="text-sm sm:text-base text-slate-400 max-w-md mx-auto">
              How can I help you today?
            </p>
          </div>

          {/* 4 Quick Action Cards matching wireframe */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-left">
            {/* 1. Create an image */}
            <button
              type="button"
              onClick={() => onQuickAction("image")}
              className={`p-4 rounded-2xl border transition-all text-left group cursor-pointer ${
                theme === "dark"
                  ? "bg-[#151B23] border-slate-800/80 hover:border-[#00D4FF]/50 hover:bg-[#18202A] shadow-md"
                  : "bg-white border-zinc-200 hover:border-cyan-400 hover:bg-cyan-50/50 shadow-sm"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className={`text-xs sm:text-sm font-extrabold block ${
                    theme === "dark" ? "text-[#F5F7FA]" : "text-slate-900"
                  }`}>
                    💡 Create an image
                  </span>
                  <span className="text-[11px] text-slate-400 block truncate">
                    Generate realistic art, logos & designs
                  </span>
                </div>
              </div>
            </button>

            {/* 2. Ask anything */}
            <button
              type="button"
              onClick={() => onQuickAction("ask")}
              className={`p-4 rounded-2xl border transition-all text-left group cursor-pointer ${
                theme === "dark"
                  ? "bg-[#151B23] border-slate-800/80 hover:border-[#00D4FF]/50 hover:bg-[#18202A] shadow-md"
                  : "bg-white border-zinc-200 hover:border-cyan-400 hover:bg-cyan-50/50 shadow-sm"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Brain className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className={`text-xs sm:text-sm font-extrabold block ${
                    theme === "dark" ? "text-[#F5F7FA]" : "text-slate-900"
                  }`}>
                    🧠 Ask anything
                  </span>
                  <span className="text-[11px] text-slate-400 block truncate">
                    Explain topics, code, logic or ideas
                  </span>
                </div>
              </div>
            </button>

            {/* 3. Start voice chat */}
            <button
              type="button"
              onClick={() => onQuickAction("voice")}
              className={`p-4 rounded-2xl border transition-all text-left group cursor-pointer ${
                theme === "dark"
                  ? "bg-[#151B23] border-slate-800/80 hover:border-[#00D4FF]/50 hover:bg-[#18202A] shadow-md"
                  : "bg-white border-zinc-200 hover:border-cyan-400 hover:bg-cyan-50/50 shadow-sm"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-[#00D4FF] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Mic className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className={`text-xs sm:text-sm font-extrabold block ${
                    theme === "dark" ? "text-[#F5F7FA]" : "text-slate-900"
                  }`}>
                    🎙️ Start voice chat
                  </span>
                  <span className="text-[11px] text-slate-400 block truncate">
                    Continuous Hindi + English dialogue
                  </span>
                </div>
              </div>
            </button>

            {/* 4. Analyze a file */}
            <button
              type="button"
              onClick={() => onQuickAction("file")}
              className={`p-4 rounded-2xl border transition-all text-left group cursor-pointer ${
                theme === "dark"
                  ? "bg-[#151B23] border-slate-800/80 hover:border-[#00D4FF]/50 hover:bg-[#18202A] shadow-md"
                  : "bg-white border-zinc-200 hover:border-cyan-400 hover:bg-cyan-50/50 shadow-sm"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <FileUp className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className={`text-xs sm:text-sm font-extrabold block ${
                    theme === "dark" ? "text-[#F5F7FA]" : "text-slate-900"
                  }`}>
                    📁 Analyze a file
                  </span>
                  <span className="text-[11px] text-slate-400 block truncate">
                    Upload code, documents, or data
                  </span>
                </div>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* Messages Feed */}
      <div className="max-w-3xl mx-auto space-y-6">
        {messages.map((msg) => {
          const isUser = msg.sender === "user";

          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? "items-end" : "items-start"} space-y-1 animate-fadeIn`}
            >
              {/* Message Header Label */}
              <div className="flex items-center gap-1.5 px-1 text-[11px] font-bold text-slate-400">
                {isUser ? (
                  <>
                    <span className="uppercase tracking-wider">USER</span>
                    <div className="w-4 h-4 rounded-full bg-cyan-500/20 text-[#00D4FF] flex items-center justify-center text-[9px]">
                      <User className="w-2.5 h-2.5" />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-4 h-4 rounded-full bg-[#00D4FF]/20 text-[#00D4FF] flex items-center justify-center text-[9px]">
                      <Bot className="w-2.5 h-2.5" />
                    </div>
                    <span className="font-extrabold text-[#00D4FF] tracking-wide">JSJ AI 🤖</span>
                    {msg.metadata?.intent && (
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/25 uppercase">
                        {msg.metadata.intent}
                      </span>
                    )}
                    {msg.metadata?.criticScore && (
                      <span className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20">
                        <Check className="w-2.5 h-2.5" />
                        Critic {msg.metadata.criticScore}%
                      </span>
                    )}
                    {msg.metadata?.agentsUsed && msg.metadata.agentsUsed.length > 0 && (
                      <span className="hidden sm:inline-flex px-1.5 py-0.5 rounded text-[9px] font-mono text-purple-300 bg-purple-500/10 border border-purple-500/20">
                        {msg.metadata.agentsUsed.join(", ")}
                      </span>
                    )}
                  </>
                )}
              </div>

              {/* Message Bubble */}
              <div className={`relative max-w-[90%] sm:max-w-[82%] rounded-2xl p-4 transition-all ${
                isUser
                  ? "bg-gradient-to-br from-[#0B2545] to-[#0A192F] text-white border border-[#00D4FF]/30 shadow-md shadow-cyan-950/20 rounded-tr-xs"
                  : theme === "dark"
                    ? "bg-[#151B23] text-[#F5F7FA] border border-slate-800/80 shadow-md rounded-tl-xs"
                    : "bg-white text-slate-900 border border-zinc-200 shadow-sm rounded-tl-xs"
              }`}>
                {/* V110.6 Sovereign Mesh OS Execution Route & Checkpoint Badge */}
                {!isUser && (msg.routeUsed || msg.checkpointId) && (
                  <div className="mb-2.5 pb-2 border-b border-slate-800/60 flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
                    {msg.routeUsed && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-bold">
                        <Radio className="w-3 h-3 text-[#00D4FF]" />
                        Route: {msg.routeUsed}
                      </span>
                    )}
                    {msg.targetDevice && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 font-medium">
                        Device: {msg.targetDevice}
                      </span>
                    )}
                    {msg.checkpointId && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-medium">
                        Checkpoint: {msg.checkpointId}
                      </span>
                    )}
                    {msg.offlineQueued && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 font-bold">
                        📴 Offline Queued
                      </span>
                    )}
                  </div>
                )}

                {/* Task progress if message contains active task */}
                {msg.task && (
                  <div className="mb-3 p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs space-y-1.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-slate-200 font-mono flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                        {msg.task.title || `Task: ${msg.task.id}`}
                      </span>
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-cyan-500/20 text-cyan-300 uppercase">
                        {msg.task.status}
                      </span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full transition-all duration-500" 
                        style={{ width: `${Math.max(10, msg.task.progress || 100)}%` }} 
                      />
                    </div>
                  </div>
                )}
                {/* Attached Document Indicator if present */}
                {msg.attachedDocName && (
                  <div className="mb-2.5 p-2 rounded-xl bg-slate-950/40 border border-slate-700/60 flex items-center gap-2 text-xs font-semibold text-cyan-300">
                    <FileText className="w-3.5 h-3.5 text-[#00D4FF]" />
                    <span className="truncate">Attached: {msg.attachedDocName}</span>
                  </div>
                )}

                {/* Generated or attached image with live JSJ ART ENGINE loading placeholder */}
                {(msg.type === "image" || msg.containsImage || msg.loading) && (
                  <div className="generated-image-container mb-3 rounded-xl overflow-hidden border border-slate-800/80 group relative bg-black/60 shadow-lg">
                    {msg.loading && (
                      <div className="image-loading flex flex-col items-center justify-center p-7 py-9 text-center bg-gradient-to-b from-[#0A192F]/90 to-[#020C1B]/95 border border-[#00D4FF]/30 rounded-xl relative overflow-hidden">
                        <div className="absolute inset-0 bg-radial from-cyan-500/10 via-transparent to-transparent animate-pulse pointer-events-none" />
                        <div className="spinner w-10 h-10 border-3 border-cyan-500/20 border-t-[#00D4FF] rounded-full animate-spin mb-3 relative z-10" />
                        <p className="font-mono text-xs tracking-widest text-[#00D4FF] font-black uppercase mb-1 relative z-10 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                          JSJ ART ENGINE
                        </p>
                        <span className="text-xs text-slate-300 font-medium relative z-10">
                          {msg.prompt && (msg.prompt.toLowerCase().includes("add") || msg.prompt.toLowerCase().includes("remove") || msg.prompt.toLowerCase().includes("edit"))
                            ? "Editing your image..."
                            : "Generating your image..."}
                        </span>
                      </div>
                    )}

                    {!msg.loading && (msg.imageUrl || msg.containsImage) && (
                      <div className="image-result relative group">
                        <img
                          src={msg.imageUrl || msg.containsImage}
                          alt={msg.prompt || msg.originalImagePrompt || "Generated image"}
                          referrerPolicy="no-referrer"
                          className="generated-result w-full max-h-96 object-cover cursor-pointer hover:scale-[1.01] transition-transform"
                          onClick={() => onImageClick?.((msg.imageUrl || msg.containsImage)!)}
                        />

                        {/* Image Actions: Download, View, Regenerate */}
                        <div className="image-actions flex items-center justify-between p-2.5 bg-slate-950/90 border-t border-slate-800/80 text-xs">
                          <div className="flex items-center gap-1.5">
                            <a
                              href={msg.imageUrl || msg.containsImage}
                              download={`jsj-ai-${Date.now()}.png`}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 hover:text-white transition font-medium cursor-pointer"
                              title="Download Image"
                            >
                              <Download className="w-3.5 h-3.5 text-cyan-400" />
                              <span>Download</span>
                            </a>
                            <button
                              type="button"
                              onClick={() => onImageClick?.((msg.imageUrl || msg.containsImage)!)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#00D4FF]/20 hover:bg-[#00D4FF]/30 text-[#00D4FF] border border-[#00D4FF]/30 transition font-medium cursor-pointer"
                              title="View Fullscreen"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>View</span>
                            </button>
                          </div>
                          {(msg.prompt || msg.originalImagePrompt) && (
                            <button
                              type="button"
                              onClick={() => onRegenerate(msg.prompt || msg.originalImagePrompt || "")}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800/60 hover:bg-slate-700 text-slate-300 hover:text-white transition font-medium cursor-pointer"
                              title="Regenerate Image"
                            >
                              <RefreshCw className="w-3.5 h-3.5 text-emerald-400" />
                              <span>Regenerate</span>
                            </button>
                          )}
                        </div>
                      </div>
                    )}

                    {!msg.loading && msg.error && (
                      <div className="image-error p-4 bg-red-950/40 border border-red-500/30 rounded-xl text-red-300 text-xs flex items-center gap-2">
                        <span>⚠️</span>
                        <span>{msg.error}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Text Content */}
                {isUser ? (
                  <p className="whitespace-pre-wrap text-sm leading-relaxed">{msg.text}</p>
                ) : (
                  msg.type !== "image" && msg.text && !msg.text.trim().startsWith("IMAGE_EDIT") && !msg.text.trim().startsWith("{") ? (
                    <MarkdownMessage content={msg.text} theme={theme} />
                  ) : null
                )}

                {/* V110.5 Explainable Actions / Approval Cards */}
                {!isUser && msg.actions && msg.actions.length > 0 && (
                  <ExplainableActionsPanel actions={msg.actions} theme={theme} />
                )}

                {/* V110.5 Sovereign Copilot Strategy Plan */}
                {!isUser && msg.copilotPlan && (
                  <CopilotPlanView plan={msg.copilotPlan} theme={theme} />
                )}

                {/* V110.5 Optimization Approval Card (Review → Approval → Apply → Verify → Rollback Ready) */}
                {!isUser && (msg.changeSet || (msg.text && (msg.text.includes("5/5 Testing Gates Passed") || msg.text.includes("re-render overhead") || msg.text.includes("V110.5 OPTIMIZATION")))) && (
                  <V110OptimizationApprovalCard
                    changeSetId={msg.changeSet?.id || "cs-v110-opt-1"}
                    initialData={msg.changeSet as any}
                    theme={theme}
                  />
                )}

                {/* Grounded Search Citations */}
                {msg.searchSources && msg.searchSources.length > 0 && (
                  <div className="mt-3 pt-2.5 border-t border-slate-700/40 space-y-1.5">
                    <span className="text-[10px] uppercase font-bold text-emerald-400 flex items-center gap-1">
                      <Globe className="w-3 h-3 text-emerald-400" />
                      Grounded Real-Time Sources
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {msg.searchSources.map((source, sIdx) => (
                        <a
                          key={sIdx}
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[10px] px-2 py-0.5 rounded-lg bg-slate-900 border border-slate-700 text-cyan-300 hover:text-white font-mono truncate max-w-[200px]"
                        >
                          {source.title}
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* AI Message Action Strip */}
                {!isUser && (
                  <div className="mt-3 pt-2 border-t border-slate-800/50 flex items-center justify-between text-[11px] text-slate-400">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onSpeak(msg.text)}
                        className="flex items-center gap-1 hover:text-white transition-colors"
                        title="Read reply aloud"
                      >
                        <Volume2 className="w-3.5 h-3.5 text-[#00D4FF]" />
                        <span>Speak</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopyText(msg.id, msg.text)}
                        className="flex items-center gap-1 hover:text-white transition-colors"
                        title="Copy text"
                      >
                        {copiedId === msg.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400 font-semibold">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-slate-400" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onRegenerate(msg.originalImagePrompt || msg.text)}
                        className="flex items-center gap-1 hover:text-white transition-colors"
                        title="Regenerate reply"
                      >
                        <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Regenerate</span>
                      </button>
                    </div>

                    <span className="text-[10px] text-slate-500 font-mono">
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                )}
              </div>

              {/* User Timestamp & Delivery Status */}
              {isUser && (
                <div className="flex items-center gap-2 text-[10px] font-mono pr-1 text-slate-400">
                  <span>
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                  {msg.status === "sending" && (
                    <span className="inline-flex items-center gap-1 text-cyan-400">
                      <Clock className="w-2.5 h-2.5 animate-spin" />
                      sending...
                    </span>
                  )}
                  {msg.status === "delivered" && (
                    <span className="inline-flex items-center gap-0.5 text-emerald-400">
                      <CheckCheck className="w-3 h-3" />
                      delivered
                    </span>
                  )}
                  {msg.status === "failed" && (
                    <span className="inline-flex items-center gap-1 text-rose-400">
                      <AlertCircle className="w-2.5 h-2.5" />
                      failed
                      {onRetry && (
                        <button
                          type="button"
                          onClick={() => onRetry(msg)}
                          className="ml-1 px-1.5 py-0.5 rounded bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 font-semibold cursor-pointer"
                        >
                          Retry ↻
                        </button>
                      )}
                    </span>
                  )}
                </div>
              )}
            </div>
          );
        })}

        {/* AI Thinking / Streaming Box */}
        {isAiResponding && (
          <div className="flex flex-col items-start space-y-1 animate-fadeIn">
            <div className="flex items-center gap-1.5 px-1 text-[11px] font-bold text-slate-400">
              <div className="w-4 h-4 rounded-full bg-[#00D4FF]/20 text-[#00D4FF] flex items-center justify-center text-[9px]">
                <Bot className="w-2.5 h-2.5" />
              </div>
              <span className="font-extrabold text-[#00D4FF] tracking-wide">JSJ AI 🤖</span>
            </div>

            <div className={`p-4 rounded-2xl rounded-tl-xs max-w-[85%] border shadow-md ${
              theme === "dark"
                ? "bg-[#151B23] border-[#00D4FF]/30 text-[#F5F7FA]"
                : "bg-white border-cyan-300 text-slate-900"
            }`}>
              {streamingText ? (
                <div>
                  <MarkdownMessage content={streamingText} theme={theme} />
                  <span className="inline-block w-2 h-4 bg-[#00D4FF] ml-1 animate-pulse align-middle" />
                </div>
              ) : (
                <div className="flex items-center gap-3 text-xs text-slate-300">
                  <div className="flex space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#00D4FF] animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 rounded-full bg-[#00D4FF] animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 rounded-full bg-[#00D4FF] animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                  <span className="font-medium text-[#00D4FF]">
                    AI Thinking... {thinkingDuration > 0 ? `${thinkingDuration.toFixed(1)}s` : ""}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}
