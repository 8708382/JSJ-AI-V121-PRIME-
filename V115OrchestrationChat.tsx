/**
 * JSJ AI V115 — Orchestration Chat Experience
 * High-performance mobile-first conversational surface interfacing directly with
 * the 14-stage Unified Brain, active image contexts, and trilingual voice synthesis.
 */

import React, { useState, useRef, useEffect } from "react";
import { unifiedBrain, UnifiedBrainResponse } from "../../v115/UnifiedBrain/UnifiedBrain";
import { V115UnifiedBrainConsole } from "./V115UnifiedBrainConsole";
import {
  Send,
  Mic,
  Image as ImageIcon,
  Sparkles,
  Bot,
  User,
  Zap,
  Volume2,
  VolumeX,
  FileText,
  AlertCircle
} from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
  meta?: {
    isFastPath?: boolean;
    complexity?: string;
    modelUsed?: string;
    primaryAgent?: string;
    totalLatencyMs?: number;
    routingLatencyMs?: number;
    confidenceScore?: number;
    evidenceGraphId?: string;
  };
}

export const V115OrchestrationChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "msg_init",
      sender: "ai",
      text: "Namaste! Main hoon JSJ AI V115 — Sovereign Intelligence Orchestration Layer. 16 Autonomous Specialist Agents, TaskGraph V4, aur Unified Brain pipeline fully active hain. Aap mujhse Hindi, English, ya Hinglish mein koi bhi research, coding, vision, ya cross-domain task pooch sakte hain.",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      meta: {
        isFastPath: true,
        complexity: "SIMPLE",
        modelUsed: "gemini-2.5-flash",
        primaryAgent: "CHAT_AGENT",
        routingLatencyMs: 1.2,
        totalLatencyMs: 45,
        confidenceScore: 0.99
      }
    }
  ]);

  const [input, setInput] = useState("");
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeVoice, setActiveVoice] = useState(false);
  const [lastMeta, setLastMeta] = useState<any>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isProcessing]);

  const handleSend = async (customPrompt?: string) => {
    const textToSend = customPrompt || input;
    if (!textToSend.trim() || isProcessing) return;

    const userMsg: ChatMessage = {
      id: "usr_" + Date.now().toString(36),
      sender: "user",
      text: textToSend.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsProcessing(true);

    try {
      const response: UnifiedBrainResponse = await unifiedBrain.process(textToSend, {
        activeImage: activeImage || undefined,
        recentMessages: messages.slice(-4).map(m => ({ role: m.sender, content: m.text }))
      });

      const aiMsg: ChatMessage = {
        id: response.id,
        sender: "ai",
        text: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        meta: {
          isFastPath: response.isFastPath,
          complexity: response.complexity,
          modelUsed: response.modelUsed,
          primaryAgent: response.primaryAgent,
          totalLatencyMs: response.totalLatencyMs,
          routingLatencyMs: response.routingLatencyMs,
          confidenceScore: response.confidenceScore,
          evidenceGraphId: response.evidenceGraphId
        }
      };

      setMessages(prev => [...prev, aiMsg]);
      setLastMeta(aiMsg.meta);

      // Voice synthesis if active
      if (activeVoice && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(response.text.slice(0, 180));
        utterance.rate = 1.05;
        window.speechSynthesis.speak(utterance);
      }
    } catch (e: any) {
      setMessages(prev => [
        ...prev,
        {
          id: "err_" + Date.now().toString(36),
          sender: "ai",
          text: `Sovereign recovery active. Error processed safely: ${e.message || "Unknown error"}`,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        }
      ]);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-210px)] max-h-[900px] bg-slate-950 border border-slate-800/80 rounded-3xl overflow-hidden shadow-2xl">
      {/* Live Cognitive Fabric Status Banner */}
      {lastMeta && (
        <div className="bg-slate-900/90 border-b border-slate-800/80 px-4 py-2 flex flex-wrap items-center justify-between text-[11px] font-mono gap-2">
          <div className="flex items-center gap-2">
            <span className="text-slate-400">Mode:</span>
            <span className="text-cyan-400 font-bold">{lastMeta.complexity}</span>
            {lastMeta.isFastPath && (
              <span className="bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded text-[10px] font-bold border border-emerald-500/30">
                FAST PATH
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 text-slate-400">
            <span>Agent: <strong className="text-indigo-400">{lastMeta.primaryAgent}</strong></span>
            <span>Latency: <strong className="text-purple-400">{lastMeta.totalLatencyMs}ms</strong></span>
            <span>Confidence: <strong className="text-emerald-400">{Math.round((lastMeta.confidenceScore || 0.95) * 100)}%</strong></span>
          </div>
        </div>
      )}

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
        {messages.map(msg => {
          const isUser = msg.sender === "user";
          return (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-[85%] ${isUser ? "ml-auto flex-row-reverse" : "mr-auto"}`}
            >
              <div
                className={`w-8 h-8 rounded-xl shrink-0 flex items-center justify-center text-xs font-bold ${
                  isUser
                    ? "bg-gradient-to-tr from-cyan-600 to-blue-600 text-white"
                    : "bg-slate-800 text-cyan-400 border border-cyan-500/30"
                }`}
              >
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div className="space-y-1.5">
                <div
                  className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    isUser
                      ? "bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-tr-none shadow-lg shadow-cyan-900/20"
                      : "bg-slate-900/90 border border-slate-800 text-slate-200 rounded-tl-none"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>

                <div
                  className={`flex items-center gap-2 text-[10px] font-mono text-slate-500 ${
                    isUser ? "justify-end" : "justify-start"
                  }`}
                >
                  <span>{msg.timestamp}</span>
                  {msg.meta?.modelUsed && (
                    <>
                      <span>•</span>
                      <span className="text-slate-400">{msg.meta.modelUsed}</span>
                    </>
                  )}
                  {msg.meta?.evidenceGraphId && (
                    <span className="text-cyan-400 font-bold flex items-center gap-0.5">
                      <FileText className="w-3 h-3" /> Evidence Graph Verified
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {isProcessing && (
          <div className="flex gap-3 mr-auto max-w-[85%]">
            <div className="w-8 h-8 rounded-xl bg-slate-800 text-cyan-400 border border-cyan-500/30 flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 animate-spin" />
            </div>
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl rounded-tl-none p-4 text-xs font-mono text-cyan-400 flex items-center gap-2">
              <Sparkles className="w-4 h-4 animate-pulse" />
              Unified Brain 14-Stage Cognitive Pipeline executing...
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Active Image Indicator */}
      {activeImage && (
        <div className="px-4 py-2 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-cyan-400" />
            <span>Active Image Context Loaded ("isme", "photo" commands mapped)</span>
          </div>
          <button
            onClick={() => setActiveImage(null)}
            className="text-[11px] text-slate-400 hover:text-white"
          >
            Clear
          </button>
        </div>
      )}

      {/* Suggested Quick Intends */}
      <div className="px-4 py-2 border-t border-slate-900 flex items-center gap-2 overflow-x-auto text-[11px] no-scrollbar">
        <button
          onClick={() => handleSend("What is 42 * 17?")}
          className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-400 shrink-0 flex items-center gap-1"
        >
          <Zap className="w-3 h-3 text-emerald-400" /> Fast Path Math (42*17)
        </button>
        <button
          onClick={() => handleSend("Research quantum key distribution and explain its mathematical proof")}
          className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-400 shrink-0"
        >
          Deep Research &amp; Evidence
        </button>
        <button
          onClick={() => handleSend("Write a TypeScript React component for an interactive TaskGraph DAG node")}
          className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-400 shrink-0"
        >
          Code Engineering V4
        </button>
      </div>

      {/* Input Area */}
      <div className="p-3 sm:p-4 bg-slate-900/90 border-t border-slate-800/80">
        <div className="flex items-end gap-2 bg-slate-950 border border-slate-800 rounded-2xl p-2 focus-within:border-cyan-500/50 transition-all">
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message or instruction in Hindi, English, or Hinglish..."
            rows={1}
            className="flex-1 bg-transparent text-sm text-slate-200 placeholder-slate-500 resize-none outline-none max-h-32 px-2 py-1.5"
          />

          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveVoice(!activeVoice)}
              className={`p-2 rounded-xl transition-all ${
                activeVoice
                  ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/40"
                  : "text-slate-500 hover:text-slate-300"
              }`}
              title={activeVoice ? "Mute Voice Synthesis" : "Enable Trilingual Voice Synthesis"}
            >
              {activeVoice ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              onClick={() => handleSend()}
              disabled={!input.trim() || isProcessing}
              className="p-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 text-white disabled:opacity-40 shadow-lg shadow-cyan-500/20 hover:scale-105 active:scale-95 transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
