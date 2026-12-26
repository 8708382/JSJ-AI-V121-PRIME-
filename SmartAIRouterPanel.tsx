import React, { useState } from "react";
import { 
  Sparkles, Cpu, Zap, Code, Search, Image as ImageIcon, MessageSquare, 
  Layers, CheckCircle2, ArrowRight, RefreshCw, Smartphone, ShieldCheck, 
  HelpCircle, Sliders, Check
} from "lucide-react";
import { AIModelType } from "../../types/v110";

interface SmartAIRouterPanelProps {
  theme: "light" | "dark";
  activeModel: AIModelType;
  onModelSelect: (model: AIModelType) => void;
  isOfflineMode: boolean;
  onToggleOffline: () => void;
  onRunTestQuery: (query: string) => void;
}

export default function SmartAIRouterPanel({
  theme,
  activeModel,
  onModelSelect,
  isOfflineMode,
  onToggleOffline,
  onRunTestQuery
}: SmartAIRouterPanelProps) {
  const [testInput, setTestInput] = useState("");
  const [analyzedRoute, setAnalyzedRoute] = useState<{
    domain: string;
    model: string;
    reason: string;
    latency: string;
    confidence: number;
    offlineReady: boolean;
  } | null>(null);

  const modelOptions: {
    id: AIModelType;
    name: string;
    badge: string;
    provider: string;
    bestFor: string;
    latency: string;
    color: string;
    borderColor: string;
  }[] = [
    {
      id: "auto-router",
      name: "⚡ Smart AI Router (Auto-Dispatch)",
      badge: "RECOMMENDED",
      provider: "JSJ Dynamic Engine",
      bestFor: "Automatically classifies query domain and assigns optimal AI model in real time.",
      latency: "~12ms Routing",
      color: "from-amber-500/20 to-yellow-500/10 text-amber-400",
      borderColor: "border-amber-500/40"
    },
    {
      id: "gemini-2.5-flash",
      name: "Gemini 2.5 Flash",
      badge: "ULTRA FAST",
      provider: "Google Cloud Vertex AI",
      bestFor: "Real-time responses, voice conversations, Hindi/Hinglish NLP, everyday tasks.",
      latency: "140ms",
      color: "from-blue-500/20 to-indigo-500/10 text-blue-400",
      borderColor: "border-blue-500/40"
    },
    {
      id: "gemini-2.5-pro",
      name: "Gemini 2.5 Pro",
      badge: "DEEP REASONING",
      provider: "Google Cloud Vertex AI",
      bestFor: "Multi-step logic, technical analysis, document synthesis, grounded search.",
      latency: "320ms",
      color: "from-indigo-500/20 to-purple-500/10 text-indigo-400",
      borderColor: "border-indigo-500/40"
    },
    {
      id: "claude-3.7-sonnet",
      name: "Claude 3.7 Sonnet / DeepSeek",
      badge: "TOP CODING",
      provider: "Anthropic / DeepSeek AI",
      bestFor: "Complex Kotlin programming, bug diagnostics, refactoring, Jetpack Compose.",
      latency: "280ms",
      color: "from-emerald-500/20 to-teal-500/10 text-emerald-400",
      borderColor: "border-emerald-500/40"
    },
    {
      id: "openai-gpt4o",
      name: "OpenAI GPT-4o",
      badge: "MULTIMODAL",
      provider: "OpenAI Core",
      bestFor: "Structured business proposals, strategic planning, cross-language nuance.",
      latency: "260ms",
      color: "from-purple-500/20 to-pink-500/10 text-purple-400",
      borderColor: "border-purple-500/40"
    },
    {
      id: "local-offline-engine",
      name: "JSJ Local Offline Rule Engine",
      badge: "ZERO INTERNET",
      provider: "On-Device Neural Cache",
      bestFor: "Calling, flashlight, contacts, notes, alarms, calculations without Wi-Fi/data.",
      latency: "8ms",
      color: "from-zinc-500/20 to-slate-500/10 text-zinc-300",
      borderColor: "border-zinc-500/40"
    }
  ];

  const handleAnalyze = (query: string) => {
    const text = query.trim().toLowerCase();
    if (!text) return;

    if (isOfflineMode || text.includes("torch") || text.includes("flashlight") || text.includes("call") || text.includes("kholo") || text.includes("lagao")) {
      setAnalyzedRoute({
        domain: "Android OS Hardware / Offline Intent",
        model: "JSJ Local Offline Rule Engine",
        reason: "Detected hardware control or offline voice trigger. Executing with 0 internet dependency.",
        latency: "8ms",
        confidence: 99,
        offlineReady: true
      });
    } else if (text.includes("code") || text.includes("kotlin") || text.includes("bug") || text.includes("function") || text.includes("api") || text.includes("script")) {
      setAnalyzedRoute({
        domain: "Software Development & Architecture",
        model: "Claude 3.7 Sonnet / DeepSeek-V3",
        reason: "Programming tokens detected. Routing to specialized code synthesis model for highest precision.",
        latency: "280ms",
        confidence: 98,
        offlineReady: false
      });
    } else if (text.includes("image") || text.includes("photo") || text.includes("logo") || text.includes("draw") || text.includes("banner") || text.includes("generate picture")) {
      setAnalyzedRoute({
        domain: "Neural Visual Generation",
        model: "JSJ Vision Neural Engine",
        reason: "Creative visual prompt detected. Routing to image renderer agent.",
        latency: "850ms",
        confidence: 97,
        offlineReady: false
      });
    } else if (text.includes("research") || text.includes("explain") || text.includes("compare") || text.includes("history") || text.includes("why")) {
      setAnalyzedRoute({
        domain: "Deep Research & Fact Verification",
        model: "Gemini 2.5 Pro (Grounded)",
        reason: "Information retrieval and complex reasoning requested. Routing to deep-reasoning LLM.",
        latency: "310ms",
        confidence: 94,
        offlineReady: false
      });
    } else {
      setAnalyzedRoute({
        domain: "General Conversational NLP",
        model: "Gemini 2.5 Flash",
        reason: "Conversational dialog intent. Routing to ultra-low latency conversational engine.",
        latency: "140ms",
        confidence: 95,
        offlineReady: false
      });
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Header Card */}
      <div className={`p-5 rounded-2xl border ${
        theme === "dark" 
          ? "bg-slate-900/90 border-slate-800 text-slate-100" 
          : "bg-white border-zinc-200 text-zinc-900 shadow-sm"
      }`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center text-slate-950 font-black shadow-md">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold">⚡ Smart AI Router 2.0</h3>
                <span className="px-2 py-0.5 text-[10px] font-black uppercase rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  Auto Domain Classifier
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Automatically inspects user query context (Coding, Image, Research, Android Control, Offline) and selects the best model.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onToggleOffline}
              className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all ${
                isOfflineMode
                  ? "bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse"
                  : theme === "dark"
                    ? "bg-slate-800 hover:bg-slate-750 text-slate-300 border-slate-700"
                    : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700 border-zinc-300"
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>{isOfflineMode ? "Offline Mode: ON (Local Engine)" : "Offline Mode: OFF (Cloud AI Active)"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Live Interactive Query Router Simulator */}
      <div className={`p-5 rounded-2xl border ${
        theme === "dark" ? "bg-slate-900/60 border-slate-800" : "bg-white border-zinc-200"
      }`}>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-black uppercase tracking-wider text-amber-400 flex items-center gap-2">
            <Zap className="w-3.5 h-3.5" />
            Live Query Classification & Routing Simulator
          </span>
          <span className="text-[11px] text-slate-400">Type any English or Hinglish instruction</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={testInput}
            onChange={(e) => {
              setTestInput(e.target.value);
              handleAnalyze(e.target.value);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && testInput) {
                onRunTestQuery(testInput);
              }
            }}
            placeholder="E.g. 'Write a Kotlin function', 'Draw a gold logo', 'Call Imran', 'Flashlight on karo'..."
            className={`flex-grow px-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-amber-500/50 ${
              theme === "dark" 
                ? "bg-slate-950 border-slate-800 text-slate-100 placeholder-slate-500" 
                : "bg-zinc-50 border-zinc-300 text-zinc-900 placeholder-zinc-400"
            }`}
          />
          <button
            onClick={() => {
              if (testInput) {
                handleAnalyze(testInput);
                onRunTestQuery(testInput);
              }
            }}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-bold text-sm shadow hover:opacity-90 flex items-center justify-center gap-2"
          >
            <span>Analyze & Run</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Preset quick test chips */}
        <div className="flex flex-wrap gap-2 mt-3">
          <span className="text-[11px] text-slate-400 self-center">Test presets:</span>
          {[
            { label: "💻 Coding (Kotlin Coroutine)", query: "Write Kotlin code for background wake-word audio listener" },
            { label: "🖼️ Image (Gold AI Icon)", query: "Generate a futuristic gold glowing sovereign OS wallpaper" },
            { label: "📱 Android (Flashlight & Call)", query: "Hey JSJ flashlight chalu karo aur Imran ko phone lagao" },
            { label: "🔎 Research (Android 15)", query: "Research foreground microphone permission changes in Android 15" },
            { label: "💬 Chat (Hinglish)", query: "JSJ tumhara v110 architecture kaise operate karta hai?" }
          ].map((preset, idx) => (
            <button
              key={idx}
              onClick={() => {
                setTestInput(preset.query);
                handleAnalyze(preset.query);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs border transition-all ${
                theme === "dark" 
                  ? "bg-slate-800/80 hover:bg-slate-700 border-slate-700 text-slate-300" 
                  : "bg-zinc-100 hover:bg-zinc-200 border-zinc-200 text-zinc-700"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Live Analysis Result Box */}
        {analyzedRoute && (
          <div className="mt-4 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 animate-fadeIn text-left">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-500/20 pb-2 mb-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold text-amber-300">Route Classification: {analyzedRoute.domain}</span>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="text-slate-400">Confidence: <b className="text-emerald-400">{analyzedRoute.confidence}%</b></span>
                <span className="text-slate-400">Est. Latency: <b className="text-amber-400">{analyzedRoute.latency}</b></span>
                {analyzedRoute.offlineReady && (
                  <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">Offline Ready</span>
                )}
              </div>
            </div>
            <div className="text-xs text-slate-300">
              <span className="text-slate-400 font-bold">Assigned Model: </span>
              <span className="text-amber-200 font-mono font-bold">{analyzedRoute.model}</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">{analyzedRoute.reason}</p>
          </div>
        )}
      </div>

      {/* Model Selection Matrix */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
            <Layers className="w-4 h-4 text-amber-400" />
            Model Registry & Override Matrix
          </h4>
          <span className="text-xs text-slate-400">Current Model: <b className="text-amber-400 font-mono">{activeModel}</b></span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {modelOptions.map((opt) => {
            const isSelected = activeModel === opt.id;
            return (
              <div
                key={opt.id}
                onClick={() => onModelSelect(opt.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  isSelected
                    ? `bg-slate-900 border-2 ${opt.borderColor} shadow-lg shadow-amber-500/10 scale-[1.01]`
                    : theme === "dark"
                      ? "bg-slate-900/50 hover:bg-slate-900 border-slate-800 text-slate-300"
                      : "bg-white hover:bg-zinc-50 border-zinc-200 text-zinc-800 shadow-sm"
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <h5 className="font-bold text-sm text-slate-100 flex items-center gap-1.5">
                      {opt.name}
                    </h5>
                    <span className="text-[10px] text-slate-400 font-mono">{opt.provider}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-black tracking-wider ${
                    isSelected ? "bg-amber-400 text-slate-950" : "bg-slate-800 text-slate-400"
                  }`}>
                    {opt.badge}
                  </span>
                </div>

                <p className="text-xs text-slate-400 line-clamp-2 mb-3">
                  {opt.bestFor}
                </p>

                <div className="flex items-center justify-between text-[11px] border-t border-slate-800/80 pt-2">
                  <span className="text-slate-500 font-mono">Latency: <b className="text-slate-300">{opt.latency}</b></span>
                  <div className="flex items-center gap-1 font-bold text-xs text-amber-400">
                    {isSelected ? (
                      <span className="flex items-center gap-1 text-amber-300">
                        <Check className="w-3.5 h-3.5" /> Selected
                      </span>
                    ) : (
                      <span className="text-slate-500 hover:text-slate-300">Switch Model</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
