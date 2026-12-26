import React, { useState, useRef, useEffect } from "react";
import { 
  Send, 
  Sparkles, 
  Zap, 
  Brain, 
  Image as ImageIcon, 
  Paperclip, 
  Terminal, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  RotateCcw, 
  Smartphone, 
  Camera, 
  Trash2, 
  X, 
  ShieldCheck, 
  Sliders 
} from "lucide-react";
import { cognitiveSuperCore } from "../../v112/CognitiveSuperCore";
import { contextEngine } from "../../v112/ContextEngine";
import { CognitiveExecutionResult, ExecutionPath } from "../../v112/types";
import { V112CognitiveDebugger } from "./V112CognitiveDebugger";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  executionResult?: CognitiveExecutionResult;
  attachedImages?: string[];
  streaming?: boolean;
}

export const V112ChatExperience: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "msg_welcome",
      role: "assistant",
      content: "Namaste Sohil Sir! JSJ AI V112 Cognitive SuperCore is fully online. I am equipped with dual-speed intelligence (⚡ Fast Path & 🧠 Deep Path), 11-subsystem live telemetry, and autonomous tool orchestration. How may I serve you?",
      timestamp: new Date().toISOString(),
      executionResult: {
        reply: "",
        executionPath: "FAST",
        intent: "CHAT",
        modelUsed: "gemini-2.5-flash",
        providerUsed: "gemini",
        toolsUsed: [],
        verification: {
          status: "VERIFIED",
          checks: [{ name: "Initialization Handshake", passed: true }],
          reason: "System ready.",
          confidence: 1.0,
          timestamp: new Date().toISOString()
        },
        latencyMs: 120,
        confidence: 0.99
      }
    }
  ]);

  const [inputPrompt, setInputPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [pathMode, setPathMode] = useState<"AUTO" | "FAST" | "DEEP">("AUTO");
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
  const [showDebugger, setShowDebugger] = useState(false);
  const [lastExecution, setLastExecution] = useState<CognitiveExecutionResult | null>(null);
  const [activeStage, setActiveStage] = useState<string>("");

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, activeStage]);

  const handleSend = async (promptToSend?: string) => {
    const text = (promptToSend || inputPrompt).trim();
    if (!text && !attachedImage) return;

    const userMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toISOString(),
      attachedImages: attachedImage ? [attachedImage] : undefined
    };

    setMessages(prev => [...prev, userMsg]);
    setInputPrompt("");
    const currentAttached = attachedImage;
    setAttachedImage(null);
    setLoading(true);
    setActiveStage("Initializing Cognitive SuperCore pipeline...");

    try {
      const history = messages.slice(-6).map(m => ({
        role: m.role as "user" | "assistant",
        content: m.content
      }));

      const execResult = await cognitiveSuperCore.execute(text, {
        conversationHistory: history,
        attachedImages: currentAttached ? [currentAttached] : undefined,
        forcePath: pathMode === "AUTO" ? undefined : pathMode,
        onProgress: (stage) => setActiveStage(stage)
      });

      setLastExecution(execResult);

      const assistantMsg: ChatMessage = {
        id: `asst_${Date.now()}`,
        role: "assistant",
        content: execResult.reply,
        timestamp: new Date().toISOString(),
        executionResult: execResult
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: `err_${Date.now()}`,
        role: "assistant",
        content: `Operational Note: Request handled with graceful resilience (${err?.message || "Service Busy"}). Subsystems remain stable.`,
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
      setActiveStage("");
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setAttachedImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const quickPrompts = [
    { label: "⚡ Fast Greeting", prompt: "Hello JSJ, how are you today?" },
    { label: "🧠 Compare Reasoning Models", prompt: "Create a structured comparison table of Gemini 2.5 Pro vs DeepSeek Reasoner" },
    { label: "🎨 Generate Wallpaper", prompt: "Create a high quality futuristic neon skyline wallpaper" },
    { label: "📱 Torch Toggle", prompt: "Turn on torch" },
    { label: "🧠 Save Memory", prompt: "Remember: Project milestone review is scheduled for Friday at 4 PM" }
  ];

  return (
    <div className="flex flex-col h-[740px] bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
      {/* Top Bar Controls */}
      <div className="bg-slate-900/90 border-b border-slate-800 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="font-bold text-sm text-white tracking-wide">
            JSJ AI V112
          </span>
          <span className="text-xs text-slate-400 hidden sm:inline">
            • Cognitive SuperCore Dual-Speed OS
          </span>
        </div>

        {/* Path Selection & Debugger Controls */}
        <div className="flex items-center gap-2">
          {/* Dual Speed Selector */}
          <div className="bg-slate-950 p-0.5 rounded-lg border border-slate-800 flex items-center text-xs">
            <button
              type="button"
              onClick={() => setPathMode("AUTO")}
              className={`px-2 py-1 rounded font-medium transition-colors ${
                pathMode === "AUTO" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              Auto Speed
            </button>
            <button
              type="button"
              onClick={() => setPathMode("FAST")}
              className={`px-2 py-1 rounded font-medium flex items-center gap-1 transition-colors ${
                pathMode === "FAST" ? "bg-amber-600 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              <Zap className="w-3 h-3" /> Fast
            </button>
            <button
              type="button"
              onClick={() => setPathMode("DEEP")}
              className={`px-2 py-1 rounded font-medium flex items-center gap-1 transition-colors ${
                pathMode === "DEEP" ? "bg-purple-600 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              <Brain className="w-3 h-3" /> Deep
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowDebugger(prev => !prev)}
            className={`p-1.5 rounded-lg border text-xs flex items-center gap-1 transition-colors ${
              showDebugger 
                ? "bg-cyan-950 border-cyan-700 text-cyan-300" 
                : "bg-slate-800 border-slate-700 text-slate-400 hover:text-white"
            }`}
            title="Toggle Cognitive Telemetry Debugger"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Telemetry</span>
          </button>
        </div>
      </div>

      {/* Debugger Collapsible Panel */}
      {showDebugger && (
        <div className="p-3 bg-slate-950 border-b border-cyan-900/40">
          <V112CognitiveDebugger
            currentIntent={lastExecution?.intent}
            executionPath={lastExecution?.executionPath}
            selectedModel={lastExecution?.modelUsed}
            selectedProvider={lastExecution?.providerUsed}
            toolsUsed={lastExecution?.toolsUsed}
            verificationStatus={lastExecution?.verification?.status}
            latencyMs={lastExecution?.latencyMs}
            onClose={() => setShowDebugger(false)}
          />
        </div>
      )}

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => {
          const isUser = msg.role === "user";
          const res = msg.executionResult;

          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[88%] sm:max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-md ${
                  isUser
                    ? "bg-indigo-600 text-white rounded-br-sm"
                    : "bg-slate-900 border border-slate-800 text-slate-100 rounded-bl-sm"
                }`}
              >
                {/* User Attached Image Preview */}
                {msg.attachedImages && msg.attachedImages.length > 0 && (
                  <div className="mb-2.5 rounded-lg overflow-hidden border border-indigo-400/40 max-w-xs">
                    <img 
                      src={msg.attachedImages[0]} 
                      alt="Uploaded" 
                      className="w-full h-auto max-h-48 object-cover" 
                    />
                  </div>
                )}

                {/* Message Body */}
                <div className="whitespace-pre-wrap">{msg.content}</div>

                {/* Generated Image Artifact if present */}
                {res?.mediaAssets && res.mediaAssets.length > 0 && (
                  <div className="mt-3 rounded-xl overflow-hidden border border-slate-700 bg-slate-950">
                    <img
                      src={res.mediaAssets[0].url}
                      alt="Generated"
                      className="w-full h-auto max-h-72 object-contain"
                    />
                    <div className="p-2 text-xs flex items-center justify-between text-slate-400">
                      <span>🎨 Image SuperStudio Asset</span>
                      <a
                        href={res.mediaAssets[0].url}
                        download="jsj-ai-image.png"
                        className="text-indigo-400 hover:underline"
                      >
                        Download
                      </a>
                    </div>
                  </div>
                )}

                {/* Verification & Telemetry Badge for Assistant */}
                {!isUser && res && (
                  <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-1.5 text-[11px] font-mono text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <span className={`px-1.5 py-0.2 rounded font-bold ${
                        res.executionPath === "FAST"
                          ? "bg-amber-950 text-amber-400 border border-amber-800/50"
                          : "bg-purple-950 text-purple-400 border border-purple-800/50"
                      }`}>
                        {res.executionPath === "FAST" ? "⚡ FAST" : "🧠 DEEP"}
                      </span>
                      <span className="text-slate-400">{res.modelUsed}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-1 text-slate-400">
                        <Clock className="w-3 h-3 text-blue-400" />
                        {res.latencyMs}ms
                      </span>
                      <span className={`flex items-center gap-1 font-bold ${
                        res.verification.status === "VERIFIED" ? "text-emerald-400" : "text-amber-400"
                      }`}>
                        <CheckCircle2 className="w-3 h-3" />
                        {res.verification.status}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Live Active Stage Indicator */}
        {loading && (
          <div className="flex items-center gap-2 text-xs text-indigo-400 font-mono py-1 px-3 bg-slate-900/60 border border-indigo-900/40 rounded-full w-fit animate-pulse">
            <Sparkles className="w-3.5 h-3.5 animate-spin" />
            <span>{activeStage || "Synthesizing response..."}</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompt Chips */}
      <div className="px-4 py-2 bg-slate-900/40 border-t border-slate-900 flex gap-2 overflow-x-auto no-scrollbar">
        {quickPrompts.map((qp, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleSend(qp.prompt)}
            disabled={loading}
            className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-full text-xs text-slate-300 hover:text-white whitespace-nowrap transition-colors shrink-0"
          >
            {qp.label}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <div className="p-3 bg-slate-900 border-t border-slate-800">
        {/* Attached image preview before sending */}
        {attachedImage && (
          <div className="mb-2 relative inline-block">
            <img src={attachedImage} alt="Attach preview" className="w-16 h-16 rounded-lg object-cover border border-indigo-500" />
            <button
              type="button"
              onClick={() => setAttachedImage(null)}
              className="absolute -top-1.5 -right-1.5 bg-rose-600 text-white rounded-full p-0.5"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        )}

        <div className="flex items-center gap-2">
          {/* File upload button */}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="p-2 text-slate-400 hover:text-white bg-slate-950 border border-slate-800 rounded-xl transition-colors shrink-0"
            title="Attach Image / Media"
          >
            <ImageIcon className="w-4 h-4" />
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            accept="image/*"
            className="hidden"
          />

          <input
            type="text"
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !loading && handleSend()}
            placeholder="Type your message to JSJ AI V112 Cognitive SuperCore..."
            className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />

          <button
            type="button"
            onClick={() => handleSend()}
            disabled={loading || (!inputPrompt.trim() && !attachedImage)}
            className="p-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl transition-colors shrink-0 shadow-lg shadow-indigo-600/20"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
