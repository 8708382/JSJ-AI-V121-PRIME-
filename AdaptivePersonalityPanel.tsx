import React, { useState, useEffect } from "react";
import {
  Sparkles,
  Sliders,
  Languages,
  Mic2,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
  Send,
  MessageSquare,
  Bot,
} from "lucide-react";
import { PersonalityConfig, DetectedUserStyle } from "../../shared/types/v110_4";
import { V110_4_Service } from "../../services/v110_4_Service";

interface Props {
  theme: "dark" | "light";
}

export default function AdaptivePersonalityPanel({ theme }: Props) {
  const [config, setConfig] = useState<PersonalityConfig | null>(null);
  const [detected, setDetected] = useState<DetectedUserStyle | null>(null);
  const [loading, setLoading] = useState(true);
  const [testInput, setTestInput] = useState("Bhai, network layer optimize karo jaldi");
  const [analyzedOutput, setAnalyzedOutput] = useState<{ detected: DetectedUserStyle; sampleResponse: string } | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await V110_4_Service.getPersonality();
      setConfig(res.config);
      setDetected(res.detectedStyle);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleUpdate = async (updates: Partial<PersonalityConfig>) => {
    if (!config) return;
    try {
      const updated = await V110_4_Service.updatePersonality(updates);
      setConfig(updated);
    } catch (err) {
      console.error(err);
    }
  };

  const handleTestAnalyze = async () => {
    if (!testInput.trim()) return;
    setAnalyzing(true);
    try {
      const res = await V110_4_Service.analyzePrompt(testInput);
      setAnalyzedOutput(res);
      setDetected(res.detected);
    } catch (err) {
      console.error(err);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div
        className={`p-6 rounded-2xl border transition-all ${
          theme === "dark"
            ? "bg-gradient-to-r from-slate-900 via-pink-950/20 to-slate-900 border-pink-800/40 shadow-xl"
            : "bg-gradient-to-r from-white via-pink-50 to-white border-pink-200 shadow-sm"
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center text-white shadow-xl shadow-pink-500/20">
              <Sparkles className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-pink-500/20 text-pink-300 border border-pink-500/30">
                  ADAPTIVE PERSONALITY ENGINE
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-pink-400 text-slate-950">
                  HUMAN STYLE MIRRORING
                </span>
              </div>
              <h2 className="text-xl font-black tracking-tight mt-1 text-white">
                Context-Adaptive Communication
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                JSJ AI dynamically mirrors your natural communication patterns. If you speak in brief Hinglish, it responds in crisp Hinglish. If you request detailed English specs, it delivers comprehensive technical prose.
              </p>
            </div>
          </div>

          <button
            onClick={loadData}
            className="p-2.5 rounded-xl border border-slate-700 bg-slate-900 text-slate-300 hover:text-white self-start sm:self-center"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {/* User Controls Grid */}
      {config && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* 1. Reply Brevity */}
          <div className="p-4 rounded-xl border bg-slate-900/90 border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-300">
              <span>Reply Length</span>
              <Sliders className="w-4 h-4 text-pink-400" />
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {(["short", "balanced", "detailed"] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => handleUpdate({ brevity: mode })}
                  className={`py-2 rounded-lg text-xs font-bold capitalize transition-all ${
                    config.brevity === mode
                      ? "bg-pink-500 text-white shadow-md shadow-pink-500/20"
                      : "bg-slate-950 text-slate-400 hover:text-white"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Tone */}
          <div className="p-4 rounded-xl border bg-slate-900/90 border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-300">
              <span>Conversation Tone</span>
              <Bot className="w-4 h-4 text-pink-400" />
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {(["friendly", "formal", "tech_savvy"] as const).map((tone) => (
                <button
                  key={tone}
                  onClick={() => handleUpdate({ tone })}
                  className={`py-2 rounded-lg text-xs font-bold capitalize transition-all ${
                    config.tone === tone
                      ? "bg-pink-500 text-white shadow-md shadow-pink-500/20"
                      : "bg-slate-950 text-slate-400 hover:text-white"
                  }`}
                >
                  {tone === "tech_savvy" ? "Tech" : tone}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Language Selection */}
          <div className="p-4 rounded-xl border bg-slate-900/90 border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-300">
              <span>Language Mode</span>
              <Languages className="w-4 h-4 text-pink-400" />
            </div>
            <div className="grid grid-cols-4 gap-1">
              {(["hinglish", "hindi", "english", "auto"] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => handleUpdate({ language: lang })}
                  className={`py-2 rounded-lg text-[11px] font-bold capitalize transition-all ${
                    config.language === lang
                      ? "bg-pink-500 text-white shadow-md shadow-pink-500/20"
                      : "bg-slate-950 text-slate-400 hover:text-white"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Voice Persona */}
          <div className="p-4 rounded-xl border bg-slate-900/90 border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-300">
              <span>Acoustic Persona</span>
              <Mic2 className="w-4 h-4 text-pink-400" />
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {(["mitra", "jarvis", "sovereign_core"] as const).map((vp) => (
                <button
                  key={vp}
                  onClick={() => handleUpdate({ voicePersona: vp })}
                  className={`py-2 rounded-lg text-xs font-bold capitalize transition-all ${
                    config.voicePersona === vp
                      ? "bg-pink-500 text-white shadow-md shadow-pink-500/20"
                      : "bg-slate-950 text-slate-400 hover:text-white"
                  }`}
                >
                  {vp === "sovereign_core" ? "Core" : vp}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Live Mirroring Simulator */}
      <div className="p-5 rounded-2xl border bg-slate-900/90 border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-pink-400" />
          <span>Interactive Personality Adaptation Simulator</span>
        </h3>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="input-style-test"
            type="text"
            value={testInput}
            onChange={(e) => setTestInput(e.target.value)}
            placeholder="Type in any style (e.g. 'Bhai suno', or formal English)..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-pink-500"
          />
          <button
            id="btn-analyze-personality"
            onClick={handleTestAnalyze}
            disabled={analyzing}
            className="px-5 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md shadow-pink-600/20 disabled:opacity-50"
          >
            <span>{analyzing ? "Analyzing..." : "Test Adaptation"}</span>
          </button>
        </div>

        {analyzedOutput && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Detected Style Telemetry:</span>
              <div className="text-xs text-slate-300">
                Language: <span className="font-bold text-pink-400 uppercase">{analyzedOutput.detected.detectedLanguage}</span>
              </div>
              <div className="text-xs text-slate-300">
                Length Category: <span className="font-bold text-cyan-400 uppercase">{analyzedOutput.detected.averageLength}</span>
              </div>
              <div className="text-xs text-slate-300">
                Formality Score: <span className="font-bold text-amber-400">{analyzedOutput.detected.formalityScore}/100</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-pink-500/30 space-y-2">
              <span className="text-[10px] font-mono text-pink-400 uppercase">Synthesized JSJ AI Output:</span>
              <p className="text-xs font-mono text-white leading-relaxed">
                "{analyzedOutput.sampleResponse}"
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
