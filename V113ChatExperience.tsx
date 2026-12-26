/**
 * JSJ AI V113 — V113ChatExperience
 * Dual-Speed Sovereign Chat Interface (⚡ Fast Path & 🧠 Deep Path).
 * Features real-time status indication, truth verification badges, format controls, and multimodal attachments.
 */

import React, { useState, useRef, useEffect } from "react";
import {
  Send,
  Sparkles,
  Zap,
  Brain,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Image as ImageIcon,
  Mic,
  Volume2,
  RefreshCw,
  Clock,
  Layers
} from "lucide-react";
import { sovereignIntelligenceCore } from "../../v113/SovereignIntelligenceCore";
import {
  SovereignExecutionResult,
  JSJSystemStatus,
  ResponseFormatMode
} from "../../v113/types";
import { v113EventBus } from "../../v113/V113EventBus";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  result?: SovereignExecutionResult;
  attachedImage?: string;
}

export const V113ChatExperience: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "msg_v113_init",
      role: "assistant",
      content: "Namaste Sohil Sir! JSJ AI V113 Sovereign Intelligence Core is online and active. Equipped with Ultra-Fast Routing, Level 0–3 Adaptive Reasoning, DAG Task Engine, and Live Grounded Research. How may I assist you today?",
      timestamp: new Date().toISOString(),
      result: {
        reply: "",
        reasoningLevel: 0,
        executionPath: "FAST",
        intent: "CHAT",
        modelUsed: "gemini-2.5-flash",
        providerUsed: "gemini",
        toolsUsed: [],
        verification: {
          verified: true,
          confidence: "HIGH",
          factualConsistency: true,
          missingInformation: false,
          contradictorySources: false,
          toolExecutionSuccess: true,
          outputSchemaValid: true,
          hallucinationRisk: "NONE",
          checks: [{ name: "Sovereign Initialization", passed: true, details: "Subsystems online" }],
          summary: "Handshake verified with 100% confidence."
        },
        latencyMs: 85,
        routingLatencyMs: 1.2,
        status: "Ready"
      }
    }
  ]);

  const [inputPrompt, setInputPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<JSJSystemStatus>("Ready");
  const [formatMode, setFormatMode] = useState<ResponseFormatMode>("NORMAL");
  const [forceDeep, setForceDeep] = useState(false);
  const [attachedImage, setAttachedImage] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    const unsub = v113EventBus.on("STATUS_CHANGED", (payload) => {
      setStatus(payload.data?.status || "Ready");
    });
    return unsub;
  }, []);

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputPrompt.trim() && !attachedImage) return;

    const userPrompt = inputPrompt.trim();
    const currentImg = attachedImage || undefined;

    const userMessage: ChatMessage = {
      id: `usr_${Date.now()}`,
      role: "user",
      content: userPrompt || "(Attached Image)",
      timestamp: new Date().toISOString(),
      attachedImage: currentImg
    };

    setMessages(prev => [...prev, userMessage]);
    setInputPrompt("");
    setAttachedImage(null);
    setLoading(true);

    try {
      const history = messages.slice(-6).map(m => ({ role: m.role, content: m.content }));
      const result = await sovereignIntelligenceCore.execute({
        prompt: userPrompt || "Analyze this attached image.",
        attachedImage: currentImg,
        conversationHistory: history,
        forceDeepPath: forceDeep,
        formatMode
      });

      const assistantMsg: ChatMessage = {
        id: `asst_${Date.now()}`,
        role: "assistant",
        content: result.reply,
        timestamp: new Date().toISOString(),
        result
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err: any) {
      setMessages(prev => [
        ...prev,
        {
          id: `err_${Date.now()}`,
          role: "assistant",
          content: `⚠️ Sovereign Shield: Handled exception gracefully. ${err?.message || "Operational fallback active."}`,
          timestamp: new Date().toISOString()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAttachedImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSpeak = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 rounded-xl border border-slate-800/80 shadow-2xl overflow-hidden">
      {/* Top Controller Header */}
      <div className="flex flex-wrap items-center justify-between px-4 py-3 bg-slate-900/90 border-b border-slate-800 gap-2">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-indigo-950/80 border border-indigo-700/60">
            <span className={`w-2 h-2 rounded-full ${loading ? "bg-amber-400 animate-pulse" : "bg-emerald-400"}`} />
            <span className="text-xs font-semibold tracking-wide text-indigo-300">
              ● {status}
            </span>
          </div>
          <span className="text-xs font-mono text-slate-400 hidden sm:inline">
            JSJ V113 Sovereign Core
          </span>
        </div>

        {/* Execution Mode Controls */}
        <div className="flex items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => setForceDeep(!forceDeep)}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-md font-medium transition-all ${
              forceDeep
                ? "bg-purple-600 text-white shadow-lg shadow-purple-900/50"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
            title="Toggle Deep Path Reasoning"
          >
            {forceDeep ? <Brain className="w-3.5 h-3.5" /> : <Zap className="w-3.5 h-3.5 text-amber-400" />}
            <span>{forceDeep ? "Deep Path (L2-3)" : "Auto Dual-Speed"}</span>
          </button>

          {/* Format Mode Select */}
          <div className="flex items-center rounded-md bg-slate-800 p-0.5 border border-slate-700">
            {(["SHORT", "NORMAL", "DETAILED"] as ResponseFormatMode[]).map(mode => (
              <button
                key={mode}
                type="button"
                onClick={() => setFormatMode(mode)}
                className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors ${
                  formatMode === mode ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Message Stream */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
          >
            <div
              className={`max-w-[88%] sm:max-w-[78%] rounded-2xl p-4 text-sm leading-relaxed shadow-md ${
                msg.role === "user"
                  ? "bg-indigo-600 text-white rounded-br-none"
                  : "bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none"
              }`}
            >
              {msg.attachedImage && (
                <div className="mb-3 rounded-lg overflow-hidden border border-slate-700 max-h-56">
                  <img
                    src={msg.attachedImage}
                    alt="User Upload"
                    className="w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}

              <div className="whitespace-pre-wrap font-sans">{msg.content}</div>

              {/* Assistant Verification & Telemetry Badge */}
              {msg.result && (
                <div className="mt-3 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 font-mono text-cyan-400">
                      <Clock className="w-3 h-3" />
                      {msg.result.latencyMs}ms
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[10px]">
                      {msg.result.executionPath === "FAST" ? "⚡ FAST" : "🧠 DEEP"} (L{msg.result.reasoningLevel})
                    </span>
                    <span className="text-slate-500 font-mono">
                      {msg.result.modelUsed}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {msg.result.verification.verified ? (
                      <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Verified
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-amber-400 font-medium">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Unchecked
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => handleSpeak(msg.content)}
                      className="p-1 hover:text-indigo-300 rounded transition-colors"
                      title="Read Aloud"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
            <span className="text-[10px] text-slate-500 mt-1 px-2 font-mono">
              {new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </span>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-slate-400 text-xs px-2 py-2">
            <RefreshCw className="w-4 h-4 animate-spin text-indigo-400" />
            <span>Sovereign Core is {status.toLowerCase()}...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Attached Image Preview */}
      {attachedImage && (
        <div className="px-4 py-2 bg-slate-900 border-t border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src={attachedImage}
              alt="Preview"
              className="w-10 h-10 object-cover rounded border border-slate-700"
            />
            <span className="text-xs text-slate-300">Image attached for analysis</span>
          </div>
          <button
            type="button"
            onClick={() => setAttachedImage(null)}
            className="text-xs text-rose-400 hover:underline"
          >
            Remove
          </button>
        </div>
      )}

      {/* Input Form */}
      <form onSubmit={handleSendMessage} className="p-3 bg-slate-900 border-t border-slate-800">
        <div className="flex items-center gap-2 bg-slate-950 rounded-xl px-3 py-2 border border-slate-800 focus-within:border-indigo-500 transition-colors">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            accept="image/*"
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="p-1.5 text-slate-400 hover:text-indigo-400 rounded-lg transition-colors"
            title="Upload Image for Vision Analysis"
          >
            <ImageIcon className="w-5 h-5" />
          </button>

          <input
            type="text"
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            placeholder="Ask JSJ AI V113... (Hindi, English, Hinglish supported)"
            disabled={loading}
            className="flex-1 bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
          />

          <button
            type="submit"
            disabled={loading || (!inputPrompt.trim() && !attachedImage)}
            className="p-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:hover:bg-indigo-600 text-white rounded-lg transition-all shadow-md"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
};
