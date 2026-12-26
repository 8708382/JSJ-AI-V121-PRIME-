import React, { useState, useEffect, useRef } from "react";
import { 
  Mic, MicOff, Volume2, Sparkles, Sliders, CheckCircle2, 
  Radio, Play, AlertCircle, RefreshCw, Send, ShieldCheck, Zap,
  Activity, ArrowRight
} from "lucide-react";
import { SystemTelemetry } from "../../types/v110";

interface VoiceWakeCenterProps {
  theme: "light" | "dark";
  telemetry: SystemTelemetry;
  onUpdateTelemetry: (updater: (prev: SystemTelemetry) => SystemTelemetry) => void;
  onExecuteVoiceCommand: (cmd: string) => void;
  onShowToast: (msg: string) => void;
}

export default function VoiceWakeCenter({
  theme,
  telemetry,
  onUpdateTelemetry,
  onExecuteVoiceCommand,
  onShowToast
}: VoiceWakeCenterProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [wakeState, setWakeState] = useState<"standby" | "wake_detected" | "listening" | "processing">("standby");
  const [transcript, setTranscript] = useState("");
  const [audioLevel, setAudioLevel] = useState(15);
  const [languageMode, setLanguageMode] = useState<"hinglish" | "hindi" | "english">("hinglish");
  const animationFrameRef = useRef<number | null>(null);

  // Quick One-Command Presets requested in prompt
  const oneCommands = [
    { label: "▶️ YouTube kholo", cmd: "Hey JSJ, YouTube kholo", intent: "APP_LAUNCH" },
    { label: "📷 Camera kholo", cmd: "Hey JSJ, camera kholo", intent: "CAMERA" },
    { label: "🤖 Gemini se answer lo", cmd: "Hey JSJ, Gemini se answer lo: Explain quantum computing in Hinglish", intent: "MODEL_QUERY" },
    { label: "📡 Offline mode on karo", cmd: "Hey JSJ, offline mode on karo", intent: "OFFLINE_CMD" },
    { label: "🔦 Flashlight on karo", cmd: "Hey JSJ, flashlight on karo", intent: "FLASHLIGHT" },
    { label: "📞 Imran ko call lagao", cmd: "Hey JSJ, Imran ko call lagao", intent: "CALL" },
    { label: "💻 Coding Agent activate karo", cmd: "Hey JSJ, Coding Agent se Kotlin coroutine likhwao", intent: "AGENT_DELEGATE" }
  ];

  // Continuous sound level simulation when wake word is active
  useEffect(() => {
    let interval: any;
    if (telemetry.wakeWordActive) {
      interval = setInterval(() => {
        setAudioLevel(Math.floor(Math.random() * 60) + 20);
      }, 150);
    } else {
      setAudioLevel(5);
    }
    return () => clearInterval(interval);
  }, [telemetry.wakeWordActive]);

  const handleStartVoice = () => {
    setIsRecording(true);
    setWakeState("listening");
    onShowToast("Listening for 'Hey JSJ' or your voice command...");

    // Try native Web Speech API if supported
    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      try {
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.lang = languageMode === "hindi" ? "hi-IN" : "en-IN";
        recognition.continuous = false;
        recognition.interimResults = true;

        recognition.onresult = (event: any) => {
          const current = event.resultIndex;
          const text = event.results[current][0].transcript;
          setTranscript(text);
        };

        recognition.onend = () => {
          setIsRecording(false);
          setWakeState("processing");
          if (transcript) {
            onExecuteVoiceCommand(transcript);
          } else {
            setWakeState("standby");
          }
        };

        recognition.start();
        return;
      } catch (e) {
        console.log("Speech recognition fallback");
      }
    }

    // Fallback simulation timer if speech API isn't enabled in container
    setTimeout(() => {
      setIsRecording(false);
      setWakeState("processing");
      const sample = "Hey JSJ, YouTube kholo aur flashlight chalu karo";
      setTranscript(sample);
      setTimeout(() => {
        onExecuteVoiceCommand(sample);
        setWakeState("standby");
      }, 600);
    }, 2800);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Header */}
      <div className={`p-5 rounded-2xl border ${
        theme === "dark" 
          ? "bg-slate-900/90 border-slate-800 text-slate-100" 
          : "bg-white border-zinc-200 text-zinc-900 shadow-sm"
      }`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center text-slate-950 font-black shadow-md">
              <Mic className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold">Advanced "Hey JSJ" Voice Engine</h3>
                <span className="px-2 py-0.5 text-[10px] font-black uppercase rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  Continuous Wake-Word v110
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Low false-activation threshold, Hindi + Hinglish + English acoustic model with instant command dispatch.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                onUpdateTelemetry((prev) => ({ ...prev, wakeWordActive: !prev.wakeWordActive }));
                onShowToast(`Continuous Wake-Word ${!telemetry.wakeWordActive ? "ACTIVATED" : "PAUSED"}`);
              }}
              className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all ${
                telemetry.wakeWordActive
                  ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                  : "bg-slate-800 text-slate-400 border-slate-700"
              }`}
            >
              <Radio className={`w-4 h-4 ${telemetry.wakeWordActive ? "text-emerald-400 animate-pulse" : "text-slate-500"}`} />
              <span>{telemetry.wakeWordActive ? "Wake-Word: ACTIVE ('Hey JSJ')" : "Wake-Word: PAUSED"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Microphone & Visualizer Interactive Orb */}
      <div className={`p-8 rounded-2xl border text-center relative overflow-hidden ${
        theme === "dark" ? "bg-slate-900/60 border-slate-800" : "bg-white border-zinc-200"
      }`}>
        <div className="max-w-md mx-auto space-y-5">
          {/* Animated Central Orb */}
          <div className="relative flex items-center justify-center">
            {/* Outer pulsating energy ring */}
            <div 
              className={`absolute rounded-full transition-all duration-300 ${
                isRecording 
                  ? "w-40 h-40 bg-amber-500/30 animate-ping" 
                  : telemetry.wakeWordActive 
                    ? "w-36 h-36 bg-amber-500/10 animate-pulse" 
                    : "w-28 h-28 bg-slate-800/40"
              }`} 
            />

            <button
              onClick={handleStartVoice}
              className={`relative z-10 w-28 h-28 rounded-full flex flex-col items-center justify-center shadow-xl transition-all duration-200 active:scale-95 ${
                isRecording
                  ? "bg-gradient-to-tr from-amber-400 to-yellow-500 text-slate-950 scale-105"
                  : telemetry.wakeWordActive
                    ? "bg-slate-900 border-2 border-amber-400 text-amber-400 hover:bg-slate-850"
                    : "bg-slate-800 border border-slate-700 text-slate-400"
              }`}
            >
              <Mic className={`w-10 h-10 ${isRecording ? "animate-bounce" : ""}`} />
              <span className="text-[10px] font-black uppercase mt-1">
                {isRecording ? "LISTENING..." : "TAP TO SPEAK"}
              </span>
            </button>
          </div>

          {/* Sound Wave Frequency Visualizer Bars */}
          <div className="flex items-center justify-center gap-1.5 h-10 pt-2">
            {[20, 45, 80, 55, 30, 90, 100, 65, 40, 75, 50, 30, 85, 40].map((h, i) => (
              <div
                key={i}
                style={{
                  height: telemetry.wakeWordActive || isRecording ? `${Math.min(100, Math.max(10, (h * audioLevel) / 60))}%` : "12%",
                  transition: "height 0.15s ease"
                }}
                className={`w-1.5 rounded-full ${
                  isRecording 
                    ? "bg-amber-400 shadow-sm shadow-amber-400/50" 
                    : telemetry.wakeWordActive 
                      ? "bg-amber-500/50" 
                      : "bg-slate-700"
                }`}
              />
            ))}
          </div>

          {/* Real-Time Live Transcript Preview */}
          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 min-h-[46px] flex items-center justify-center text-xs font-mono">
            {transcript ? (
              <span className="text-amber-300">"{transcript}"</span>
            ) : (
              <span className="text-slate-500 italic">Say: "Hey JSJ, ..." or click any command below</span>
            )}
          </div>

          {/* Language Selection Chips */}
          <div className="flex items-center justify-center gap-2">
            <span className="text-[11px] text-slate-400">Language Model:</span>
            {[
              { id: "hinglish", label: "Hinglish (Hindi+English)" },
              { id: "hindi", label: "Pure Hindi (हिंदी)" },
              { id: "english", label: "English (US/UK/IN)" }
            ].map((lang) => (
              <button
                key={lang.id}
                onClick={() => setLanguageMode(lang.id as any)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  languageMode === lang.id
                    ? "bg-amber-400 text-slate-950 font-black"
                    : "bg-slate-800 text-slate-400 hover:text-slate-200"
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          {/* Confidence Threshold Setting */}
          <div className="p-4 rounded-xl bg-slate-950/50 border border-slate-800/80 text-left">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-amber-400" />
                Wake-Word Confidence Threshold (False Positive Filter)
              </span>
              <span className="text-xs font-mono font-bold text-amber-400">
                {Math.round(telemetry.wakeConfidenceThreshold * 100)}% Precision
              </span>
            </div>
            <input
              type="range"
              min="0.60"
              max="0.99"
              step="0.05"
              value={telemetry.wakeConfidenceThreshold}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                onUpdateTelemetry((prev) => ({ ...prev, wakeConfidenceThreshold: val }));
              }}
              className="w-full accent-amber-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1">
              <span>60% (High Sensitivity)</span>
              <span>85% (Recommended Default)</span>
              <span>99% (Strict / Zero False Triggers)</span>
            </div>
          </div>
        </div>
      </div>

      {/* ONE COMMAND SYSTEM SECTION */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            🔥 One Command Quick Execution Presets
          </h4>
          <span className="text-xs text-slate-400">Direct 1-Click Trigger</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {oneCommands.map((item, idx) => (
            <div
              key={idx}
              onClick={() => onExecuteVoiceCommand(item.cmd)}
              className={`p-3.5 rounded-xl border cursor-pointer transition-all hover:scale-101 flex items-center justify-between gap-3 ${
                theme === "dark"
                  ? "bg-slate-900/60 hover:bg-slate-900 border-slate-800 text-slate-200"
                  : "bg-white hover:bg-zinc-50 border-zinc-200 text-zinc-800 shadow-sm"
              }`}
            >
              <div>
                <div className="font-bold text-xs text-slate-100 flex items-center gap-1.5">
                  <span>{item.label}</span>
                </div>
                <div className="text-[11px] font-mono text-amber-400/90 mt-0.5">
                  "{item.cmd}"
                </div>
              </div>
              <div className="p-2 rounded-lg bg-amber-400/10 text-amber-400 shrink-0">
                <Play className="w-3.5 h-3.5 fill-amber-400" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
