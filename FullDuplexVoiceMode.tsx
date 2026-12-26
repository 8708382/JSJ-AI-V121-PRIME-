import React, { useState, useEffect, useRef } from "react";
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Square,
  RotateCcw,
  AlertOctagon,
  Sparkles,
  Radio,
  Languages,
  AudioWaveform,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  Info
} from "lucide-react";
import {
  VoiceConversationEngine,
  VoiceState,
  DetectedVoiceLanguage,
  VoiceDeliveryState,
  JSJSignatureDeliveryProfile,
  JSJ_SIGNATURE_PROFILES
} from "../core/VoiceConversationEngine";
import { SovereignSecurityGate } from "../core/SovereignSecurityGate";

interface FullDuplexVoiceModeProps {
  userName?: string;
  onClose?: () => void;
  onEmergencyStopTriggered?: () => void;
}

export const FullDuplexVoiceMode: React.FC<FullDuplexVoiceModeProps> = ({
  userName = "Sohil",
  onClose,
  onEmergencyStopTriggered
}) => {
  const [engineState, setEngineState] = useState<VoiceState>("IDLE");
  const [deliveryState, setDeliveryState] = useState<VoiceDeliveryState>("NORMAL");
  const [activeProfile, setActiveProfile] = useState<JSJSignatureDeliveryProfile>(JSJ_SIGNATURE_PROFILES.NORMAL);
  const [transcript, setTranscript] = useState<string>("");
  const [isFinalTranscript, setIsFinalTranscript] = useState<boolean>(false);
  const [aiResponseText, setAiResponseText] = useState<string>(
    `Namaste ${userName} Sir! Main JSJ AI hoon. Bolna shuru kijiye, main turant sun rahi hoon aur answer dungi.`
  );
  const [spokenTextPreview, setSpokenTextPreview] = useState<string>("");
  const [detectedLang, setDetectedLang] = useState<DetectedVoiceLanguage>("hinglish");
  const [selectedLang, setSelectedLang] = useState<"auto" | "hi" | "en" | "hinglish">("auto");
  const [waveformBars, setWaveformBars] = useState<number[]>(new Array(24).fill(6));
  
  // Signature Prosody & Delivery Controls
  const [speechRate, setSpeechRate] = useState<number>(0.98);
  const [speechPitch, setSpeechPitch] = useState<number>(1.00);
  const [speechVolume, setSpeechVolume] = useState<number>(1.0);
  const [isAutoListen, setIsAutoListen] = useState<boolean>(true);
  const [isSignatureMode, setIsSignatureMode] = useState<boolean>(true);
  const [enableBreathingPauses, setEnableBreathingPauses] = useState<boolean>(true);
  const [showProsodyPanel, setShowProsodyPanel] = useState<boolean>(false);
  const [showCapabilitiesCard, setShowCapabilitiesCard] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const engineRef = useRef<VoiceConversationEngine>(VoiceConversationEngine.getInstance());
  const securityGate = SovereignSecurityGate.getInstance();
  const transcriptBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const engine = engineRef.current;

    engine.setConfig({
      userName,
      rate: speechRate,
      pitch: speechPitch,
      volume: speechVolume,
      preferredLanguage: selectedLang,
      autoRestartListening: isAutoListen,
      signatureVoiceMode: isSignatureMode,
      enableBreathingPauses
    });

    engine.setCallbacks({
      onStateChange: (state: VoiceState) => {
        setEngineState(state);
        if (state !== "ERROR") {
          setErrorMessage(null);
        }
      },
      onDeliveryStateChange: (state: VoiceDeliveryState, profile: JSJSignatureDeliveryProfile) => {
        setDeliveryState(state);
        setActiveProfile(profile);
      },
      onTranscript: (userText: string, isFinal: boolean) => {
        setTranscript(userText);
        setIsFinalTranscript(isFinal);
      },
      onResponse: (reply: string, spoken: string) => {
        setAiResponseText(reply);
        setSpokenTextPreview(spoken);
        setTimeout(() => {
          transcriptBottomRef.current?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      },
      onError: (errType: string, msg: string) => {
        setErrorMessage(msg);
      },
      onWaveform: (bars: number[]) => {
        setWaveformBars(bars);
      },
      onLanguageDetected: (lang: DetectedVoiceLanguage) => {
        setDetectedLang(lang);
      }
    });

    // Auto-engage listening on mount
    engine.startListening();

    return () => {
      engine.stopAll();
    };
  }, [userName]);

  // Sync config changes
  useEffect(() => {
    engineRef.current.setConfig({
      rate: speechRate,
      pitch: speechPitch,
      volume: speechVolume,
      preferredLanguage: selectedLang,
      autoRestartListening: isAutoListen,
      signatureVoiceMode: isSignatureMode,
      enableBreathingPauses
    });
  }, [speechRate, speechPitch, speechVolume, selectedLang, isAutoListen, isSignatureMode, enableBreathingPauses]);

  const toggleListening = () => {
    const engine = engineRef.current;
    engine.unlockAudioContext();
    if (engineState === "LISTENING") {
      engine.stopListening();
    } else {
      engine.startListening();
    }
  };

  const handleStopSpeaking = () => {
    engineRef.current.cancelSpeech();
  };

  const handleReplay = () => {
    const engine = engineRef.current;
    engine.unlockAudioContext();
    engine.replayLastAnswer();
  };

  const handleEmergencyStop = () => {
    engineRef.current.stopAll();
    securityGate.triggerEmergencyStop();
    setAiResponseText("🛑 EMERGENCY STOP TRIGGERED. All audio, AI generation, and hardware actions are completely halted.");
    if (onEmergencyStopTriggered) {
      onEmergencyStopTriggered();
    }
  };

  // State Badge Helper
  const getStateBadge = () => {
    switch (engineState) {
      case "LISTENING":
        return {
          icon: <Mic className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />,
          label: "LISTENING",
          color: "border-cyan-400/60 bg-cyan-500/15 text-cyan-300 shadow-[0_0_12px_rgba(0,229,255,0.4)]"
        };
      case "PROCESSING":
        return {
          icon: <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-spin" />,
          label: "THINKING",
          color: "border-purple-400/60 bg-purple-500/15 text-purple-300 shadow-[0_0_12px_rgba(168,85,247,0.4)]"
        };
      case "SPEAKING":
        return {
          icon: <Volume2 className="w-3.5 h-3.5 text-emerald-400 animate-bounce" />,
          label: "SPEAKING",
          color: "border-emerald-400/60 bg-emerald-500/15 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.4)]"
        };
      case "INTERRUPTED":
        return {
          icon: <Radio className="w-3.5 h-3.5 text-amber-400 animate-ping" />,
          label: "BARGE-IN / INTERRUPTED",
          color: "border-amber-400/60 bg-amber-500/15 text-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.4)]"
        };
      case "STOPPED":
        return {
          icon: <Square className="w-3.5 h-3.5 text-red-400" />,
          label: "STOPPED",
          color: "border-red-400/60 bg-red-500/15 text-red-300"
        };
      case "ERROR":
        return {
          icon: <AlertOctagon className="w-3.5 h-3.5 text-rose-400" />,
          label: "ERROR",
          color: "border-rose-400/60 bg-rose-500/15 text-rose-300"
        };
      case "IDLE":
      default:
        return {
          icon: <MicOff className="w-3.5 h-3.5 text-slate-400" />,
          label: "STANDBY",
          color: "border-slate-700 bg-slate-900/60 text-slate-400"
        };
    }
  };

  // Delivery State Badge Helper
  const getDeliveryBadge = () => {
    switch (deliveryState) {
      case "NORMAL":
        return {
          label: "NORMAL • CONVERSATIONAL",
          color: "bg-blue-500/20 border-cyan-400/40 text-cyan-300",
          icon: <Sparkles className="w-3 h-3 text-cyan-400" />
        };
      case "PROCESSING":
        return {
          label: "PROCESSING • FOCUSED",
          color: "bg-purple-500/20 border-purple-400/40 text-purple-300",
          icon: <Sparkles className="w-3 h-3 text-purple-400 animate-spin" />
        };
      case "SUCCESS":
        return {
          label: "SUCCESS • CONFIDENT",
          color: "bg-emerald-500/20 border-emerald-400/40 text-emerald-300",
          icon: <CheckCircle2 className="w-3 h-3 text-emerald-400" />
        };
      case "WARNING":
        return {
          label: "WARNING • SERIOUS",
          color: "bg-amber-500/20 border-amber-400/40 text-amber-300",
          icon: <AlertTriangle className="w-3 h-3 text-amber-400" />
        };
      case "ERROR":
        return {
          label: "ERROR • TRANSPARENT",
          color: "bg-rose-500/20 border-rose-400/40 text-rose-300",
          icon: <AlertOctagon className="w-3 h-3 text-rose-400" />
        };
      case "EMERGENCY":
        return {
          label: "EMERGENCY • DIRECT",
          color: "bg-red-500/30 border-red-500/80 text-red-200 animate-pulse",
          icon: <AlertOctagon className="w-3 h-3 text-red-400" />
        };
    }
  };

  const badge = getStateBadge();
  const deliveryBadge = getDeliveryBadge();

  return (
    <div className="relative w-full max-w-4xl mx-auto rounded-3xl bg-[#050B18]/95 border border-cyan-500/30 p-4 sm:p-6 shadow-[0_0_50px_rgba(0,229,255,0.15)] backdrop-blur-xl flex flex-col space-y-4 animate-fadeIn">
      {/* Top Bar Header */}
      <div className="flex items-center justify-between border-b border-blue-500/20 pb-3">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-cyan-500/20 to-blue-600/30 border border-cyan-400/40 shadow-[0_0_15px_rgba(0,229,255,0.3)]">
            <AudioWaveform className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-black text-white uppercase tracking-wider">
                JSJ AI V21.1.2 Signature Voice
              </h2>
              <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 border border-cyan-400/40 text-[9px] font-mono text-cyan-300 font-bold">
                MALE SOVEREIGN AI
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-mono">
              Warm &bull; Deep &bull; Intelligent &bull; Low-latency auto-TTS &bull; Barge-in ready
            </p>
          </div>
        </div>

        {/* Dynamic State Badges */}
        <div className="flex items-center gap-2">
          {/* Cognitive Delivery State Badge */}
          <div className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[9.5px] font-mono font-bold tracking-wider ${deliveryBadge.color}`}>
            {deliveryBadge.icon}
            <span>{deliveryBadge.label}</span>
          </div>

          {/* Engine Lifecycle State Badge */}
          <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-mono font-bold uppercase tracking-wider ${badge.color}`}>
            {badge.icon}
            <span>{badge.label}</span>
          </div>
        </div>
      </div>

      {/* Signature Delivery State Banner */}
      <div className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-blue-950/40 border border-cyan-500/20 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider">
            VOICE DELIVERY:
          </span>
          <span className="text-[11px] text-slate-300 font-medium">
            {activeProfile.toneDescriptor}
          </span>
        </div>
        <div className="flex items-center gap-3 text-[10px] font-mono text-slate-400">
          <span>Pitch: <strong className="text-cyan-300">{speechPitch.toFixed(2)}x</strong></span>
          <span>Tempo: <strong className="text-cyan-300">{speechRate.toFixed(2)}x</strong></span>
          <span>Barge-In: <strong className="text-emerald-400">Active</strong></span>
        </div>
      </div>

      {/* Central JARVIS Orb & Waveform Display */}
      <div className="py-3 sm:py-5 flex flex-col items-center justify-center space-y-4 relative">
        {/* Holographic Glowing Orb */}
        <div className="relative flex items-center justify-center">
          {/* Outer Pulsating Atmospheric Rings */}
          <div
            className={`absolute w-48 h-48 sm:w-56 sm:h-56 rounded-full transition-all duration-700 blur-2xl opacity-40 ${
              engineState === "LISTENING"
                ? "bg-cyan-500 scale-110 animate-pulse"
                : engineState === "PROCESSING"
                ? "bg-purple-600 scale-110 animate-pulse"
                : engineState === "SPEAKING"
                ? "bg-emerald-500 scale-125 animate-pulse"
                : engineState === "INTERRUPTED"
                ? "bg-amber-500 scale-115 animate-ping"
                : engineState === "STOPPED"
                ? "bg-red-600 opacity-20 scale-95"
                : "bg-blue-600/30 scale-95"
            }`}
          />

          {/* Rotating Synaptic Particle Rings */}
          <svg className="absolute w-40 h-40 sm:w-48 sm:h-48 pointer-events-none animate-[spin_16s_linear_infinite]" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke={
                engineState === "SPEAKING"
                  ? "#10b981"
                  : engineState === "LISTENING"
                  ? "#06b6d4"
                  : engineState === "PROCESSING"
                  ? "#a855f7"
                  : "#3b82f6"
              }
              strokeWidth="1"
              strokeDasharray="4 8 2 12"
              opacity="0.6"
            />
          </svg>

          <svg className="absolute w-44 h-44 sm:w-52 sm:h-52 pointer-events-none animate-[spin_24s_linear_infinite_reverse]" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="48"
              fill="none"
              stroke={engineState === "SPEAKING" ? "#34d399" : "#22d3ee"}
              strokeWidth="0.75"
              strokeDasharray="1 16"
              strokeLinecap="round"
              opacity="0.5"
            />
          </svg>

          {/* Core Interactive Sphere Button */}
          <button
            onClick={toggleListening}
            className={`relative z-10 w-28 h-28 sm:w-36 sm:h-36 rounded-full flex flex-col items-center justify-center p-3 transition-all duration-500 shadow-2xl border ${
              engineState === "LISTENING"
                ? "bg-gradient-to-tr from-cyan-900/60 via-blue-900/80 to-cyan-500/40 border-cyan-400 shadow-[0_0_35px_rgba(0,229,255,0.5)] scale-105"
                : engineState === "PROCESSING"
                ? "bg-gradient-to-tr from-purple-900/60 via-indigo-900/80 to-purple-500/40 border-purple-400 shadow-[0_0_35px_rgba(168,85,247,0.5)] animate-pulse"
                : engineState === "SPEAKING"
                ? "bg-gradient-to-tr from-emerald-900/60 via-teal-900/80 to-emerald-500/40 border-emerald-400 shadow-[0_0_40px_rgba(16,185,129,0.5)] scale-105"
                : engineState === "STOPPED"
                ? "bg-slate-950 border-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.3)]"
                : "bg-slate-950 border-blue-500/30 hover:border-cyan-400/70 shadow-[0_0_20px_rgba(59,130,246,0.3)]"
            }`}
            title="Click to toggle voice listening"
          >
            {engineState === "LISTENING" ? (
              <Mic className="w-8 h-8 sm:w-10 sm:h-10 text-cyan-300 animate-bounce" />
            ) : engineState === "PROCESSING" ? (
              <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-purple-300 animate-spin" />
            ) : engineState === "SPEAKING" ? (
              <Volume2 className="w-8 h-8 sm:w-10 sm:h-10 text-emerald-300 animate-pulse" />
            ) : engineState === "STOPPED" ? (
              <Square className="w-8 h-8 sm:w-10 sm:h-10 text-red-400" />
            ) : (
              <MicOff className="w-8 h-8 sm:w-10 sm:h-10 text-slate-500" />
            )}

            <span className="text-[9.5px] font-black uppercase font-mono tracking-widest mt-1 text-white">
              {engineState === "LISTENING"
                ? "LISTENING"
                : engineState === "PROCESSING"
                ? "THINKING"
                : engineState === "SPEAKING"
                ? "SPEAKING"
                : "TAP MIC"}
            </span>

            <span className="text-[8px] text-slate-400 font-mono">
              {detectedLang.toUpperCase()}
            </span>
          </button>
        </div>

        {/* Real-Time Animated Waveform Bars */}
        <div className="w-full max-w-md h-10 flex items-center justify-center gap-1.5 px-4 bg-slate-950/60 border border-cyan-500/20 rounded-2xl shadow-inner">
          {waveformBars.map((bar, idx) => (
            <div
              key={idx}
              className={`w-1 rounded-full transition-all duration-75 ${
                engineState === "SPEAKING"
                  ? "bg-gradient-to-t from-emerald-500 to-cyan-300 shadow-[0_0_6px_rgba(16,185,129,0.8)]"
                  : engineState === "LISTENING"
                  ? "bg-gradient-to-t from-cyan-500 to-blue-400 shadow-[0_0_6px_rgba(0,229,255,0.8)]"
                  : engineState === "PROCESSING"
                  ? "bg-gradient-to-t from-purple-500 to-pink-400"
                  : "bg-slate-700"
              }`}
              style={{
                height: `${Math.max(5, Math.min(36, bar * 0.36))}px`
              }}
            />
          ))}
        </div>
      </div>

      {/* Real-Time Transcript & Spoken Reply Displays */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* User Transcript Viewport */}
        <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-cyan-500/25 flex flex-col justify-between min-h-[110px]">
          <div>
            <div className="flex items-center justify-between pb-1.5 border-b border-slate-800">
              <span className="text-[9px] font-black uppercase tracking-wider text-cyan-400 font-mono flex items-center gap-1">
                <Mic className="w-3 h-3" /> You Said (Transcript)
              </span>
              <span className={`text-[8.5px] px-1.5 py-0.2 rounded font-mono ${
                isFinalTranscript ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "bg-slate-800 text-slate-400"
              }`}>
                {isFinalTranscript ? "FINAL" : "LISTENING..."}
              </span>
            </div>
            <p className="text-xs text-slate-200 mt-2 font-medium leading-relaxed italic">
              {transcript ? `"${transcript}"` : "(Aapki aawaz sunne ke liye taiyar...)"}
            </p>
          </div>
          <span className="text-[8.5px] text-slate-500 font-mono mt-2">
            Barge-in active: bolna shuru kijiye to interrupt JSJ anytime.
          </span>
        </div>

        {/* JSJ Spoken Response Viewport */}
        <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-blue-500/30 flex flex-col justify-between min-h-[110px] max-h-48 overflow-y-auto">
          <div>
            <div className="flex items-center justify-between pb-1.5 border-b border-slate-800">
              <span className="text-[9px] font-black uppercase tracking-wider text-blue-400 font-mono flex items-center gap-1">
                <Volume2 className="w-3 h-3" /> JSJ AI Response (Spoken Out Loud)
              </span>
              <span className="text-[8.5px] bg-blue-500/20 text-blue-300 border border-blue-500/30 px-1.5 py-0.2 rounded font-mono">
                {deliveryState}
              </span>
            </div>
            <div className="text-xs text-slate-100 mt-2 leading-relaxed whitespace-pre-wrap">
              {aiResponseText}
            </div>
          </div>
          <div ref={transcriptBottomRef} />
        </div>
      </div>

      {/* Error Banner (if any) */}
      {errorMessage && (
        <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
          <AlertOctagon className="w-4 h-4 text-rose-400 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Collapsible Prosody & Signature Settings Panel */}
      {showProsodyPanel && (
        <div className="p-3.5 rounded-2xl bg-slate-950/90 border border-cyan-500/30 space-y-3 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-cyan-400" />
              JSJ Signature Voice Prosody Tuning
            </span>
            <span className="text-[9px] font-mono text-cyan-300">
              Controlled Low-Medium Pitch &bull; Natural Pauses
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            {/* Pitch / Warmth Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-slate-300">
                <span>Warmth / Pitch:</span>
                <span className="font-mono text-cyan-300">{speechPitch.toFixed(2)}x</span>
              </div>
              <input
                type="range"
                min="0.80"
                max="1.15"
                step="0.01"
                value={speechPitch}
                onChange={(e) => setSpeechPitch(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
              <span className="text-[9px] text-slate-500 block">
                1.00x default for warm, natural female conversational tone.
              </span>
            </div>

            {/* Cadence / Rate Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-slate-300">
                <span>Cadence / Speed:</span>
                <span className="font-mono text-cyan-300">{speechRate.toFixed(2)}x</span>
              </div>
              <input
                type="range"
                min="0.85"
                max="1.25"
                step="0.01"
                value={speechRate}
                onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
              <span className="text-[9px] text-slate-500 block">
                0.98x default for relaxed conversational tempo.
              </span>
            </div>

            {/* Breathing Pauses & Signature Toggle */}
            <div className="space-y-2 flex flex-col justify-center">
              <label className="flex items-center gap-2 cursor-pointer text-[11px] text-slate-300">
                <input
                  type="checkbox"
                  checked={enableBreathingPauses}
                  onChange={(e) => setEnableBreathingPauses(e.target.checked)}
                  className="accent-cyan-400 rounded"
                />
                <span>Natural Breathing Pauses</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-[11px] text-slate-300">
                <input
                  type="checkbox"
                  checked={isSignatureMode}
                  onChange={(e) => setIsSignatureMode(e.target.checked)}
                  className="accent-cyan-400 rounded"
                />
                <span>JSJ Signature Female Profile</span>
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Collapsible Truthful Capabilities Card */}
      {showCapabilitiesCard && (
        <div className="p-3.5 rounded-2xl bg-blue-950/40 border border-blue-500/30 text-xs space-y-2 animate-fadeIn font-mono">
          <div className="flex items-center justify-between text-cyan-300 font-bold border-b border-blue-900 pb-1.5">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              JSJ AI Voice Engine Capability Truth Matrix
            </span>
            <span className="text-[9px] text-slate-400">AUDITED RUNTIME</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
            <div className="p-2 rounded-xl bg-slate-950/60 border border-emerald-500/30">
              <span className="text-emerald-400 font-bold block mb-0.5">✓ IMPLEMENTED</span>
              <p className="text-slate-300">
                Full-duplex STT/TTS pipeline, JSJ signature female voice ranking, adaptive cognitive delivery states (NORMAL, FRIENDLY, THINKING, PROCESSING, SUCCESS, WARNING, ERROR, EMERGENCY), clause breathing pauses, Hinglish code-switching, barge-in interruption, emergency kill switch.
              </p>
            </div>
            <div className="p-2 rounded-xl bg-slate-950/60 border border-blue-500/30">
              <span className="text-cyan-400 font-bold block mb-0.5">✓ TESTED</span>
              <p className="text-slate-300">
                Automated regression suite verifying voice language detection, sanitization, barge-in interruption, emergency stop kill switch, sentence chunking, and permission gating.
              </p>
            </div>
            <div className="p-2 rounded-xl bg-slate-950/60 border border-amber-500/30">
              <span className="text-amber-400 font-bold block mb-0.5">⚡ NOT TESTED</span>
              <p className="text-slate-300">
                Physical Android device microphone background noise suppression and hardware speaker decibel measurements (requires physical device).
              </p>
            </div>
            <div className="p-2 rounded-xl bg-slate-950/60 border border-purple-500/30">
              <span className="text-purple-400 font-bold block mb-0.5">ℹ️ KNOWN LIMITATION</span>
              <p className="text-slate-300">
                Exact voice timbre relies on client platform voices. Edge/Windows delivers Microsoft Madhur Natural, Chrome delivers Google Natural, Android uses native TTS engine.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Controls & Command Deck */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
        {/* Left: Stop Speech, Replay, Continuous Toggle, Tuning Accordion */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleStopSpeaking}
            disabled={engineState !== "SPEAKING"}
            className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white text-xs font-bold flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed transition"
            title="Stop current speech synthesis"
          >
            <Square className="w-3 h-3 text-red-400" /> Stop Speaking
          </button>

          <button
            onClick={handleReplay}
            disabled={!spokenTextPreview}
            className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white text-xs font-bold flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed transition"
            title="Replay last spoken answer"
          >
            <RotateCcw className="w-3 h-3 text-cyan-400" /> Replay
          </button>

          <button
            onClick={() => setIsAutoListen(!isAutoListen)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 ${
              isAutoListen
                ? "bg-cyan-500/15 border-cyan-400/50 text-cyan-300"
                : "bg-slate-900 border-slate-800 text-slate-500"
            }`}
            title="Toggle automatic listening after speech completes"
          >
            <Radio className="w-3 h-3" /> Auto-Listen: {isAutoListen ? "ON" : "OFF"}
          </button>

          <button
            onClick={() => setShowProsodyPanel(!showProsodyPanel)}
            className={`px-2.5 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1 ${
              showProsodyPanel
                ? "bg-purple-500/20 border-purple-400/60 text-purple-300"
                : "bg-slate-900 border-slate-700 text-slate-300 hover:text-white"
            }`}
            title="Adjust Voice Prosody (Pitch, Speed, Breathing Pauses)"
          >
            <Sliders className="w-3 h-3 text-cyan-400" />
            <span>Tuning</span>
            {showProsodyPanel ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>
        </div>

        {/* Right: Capabilities, Language, Emergency Kill Switch */}
        <div className="flex items-center gap-2">
          {/* Truthful Capabilities Toggle */}
          <button
            onClick={() => setShowCapabilitiesCard(!showCapabilitiesCard)}
            className={`px-2.5 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1 ${
              showCapabilitiesCard
                ? "bg-blue-500/20 border-cyan-400/60 text-cyan-300"
                : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
            }`}
            title="View Truthful Voice Capabilities Matrix"
          >
            <Info className="w-3 h-3 text-cyan-400" />
            <span>Audit</span>
          </button>

          {/* Language Selector */}
          <div className="flex items-center gap-1 bg-slate-950 border border-slate-800 rounded-xl px-2 py-1 text-xs">
            <Languages className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={selectedLang}
              onChange={(e) => setSelectedLang(e.target.value as any)}
              className="bg-transparent text-slate-200 text-xs font-medium focus:outline-none"
            >
              <option value="auto" className="bg-slate-900 text-white">Auto Code-Switch</option>
              <option value="hinglish" className="bg-slate-900 text-white">Hinglish</option>
              <option value="hi" className="bg-slate-900 text-white">Hindi (hi-IN)</option>
              <option value="en" className="bg-slate-900 text-white">English (en-US)</option>
            </select>
          </div>

          {/* Emergency Stop Kill Switch Button */}
          <button
            onClick={handleEmergencyStop}
            className="px-3.5 py-1.5 rounded-xl bg-red-600/20 hover:bg-red-600/30 border border-red-500/60 text-red-300 hover:text-white text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-[0_0_15px_rgba(239,68,68,0.3)] transition active:scale-95"
            title="Instant Emergency Stop: Halts all audio, AI generation, and device actions"
          >
            <AlertOctagon className="w-3.5 h-3.5 text-red-400 animate-pulse" /> Kill Switch
          </button>
        </div>
      </div>
    </div>
  );
};
