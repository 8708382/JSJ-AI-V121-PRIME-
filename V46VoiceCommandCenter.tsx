import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Mic, MicOff, Volume2, Sparkles, VolumeX, Trash2, Globe, Command, 
  Settings, Bot, CheckCircle, Info, Radio, Zap, AlertCircle, ArrowRight, User
} from "lucide-react";
import { VoiceEngine, VoiceHistoryEntry } from "../voice/VoiceEngine";
import { INITIAL_AGENTS, Agent } from "../agents/AgentRegistry";
import { safeSetLocalStorage } from "../services/safeStorage";

interface Props {
  theme: "light" | "dark";
  profile: any;
}

export default function V46VoiceCommandCenter({ theme, profile }: Props) {
  const [agents, setAgents] = useState<Agent[]>(() => {
    // Attempt loading from localStorage or default to default registry
    const saved = localStorage.getItem("V45_AGENTS_STATE");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return INITIAL_AGENTS;
      }
    }
    return INITIAL_AGENTS;
  });

  const [activeLang, setActiveLang] = useState<"en-US" | "hi-IN" | "hinglish">("en-US");
  const [wakeWordMode, setWakeWordMode] = useState<boolean>(false);
  
  // Real-time voice states synchronized with the engine
  const [voiceState, setVoiceState] = useState({
    isListening: false,
    isSpeaking: false,
    wakeWordActive: false,
    currentTranscript: "Tap the microphone to start talking...",
    micLevel: 0,
    history: [] as VoiceHistoryEntry[]
  });

  // Keep a reference to the active VoiceEngine
  const voiceEngineRef = useRef<VoiceEngine | null>(null);

  // Helper function to update state and trigger local storage saves for agents
  const updateAgentInstall = (agentId: string, install: boolean) => {
    setAgents(prev => {
      const next = prev.map(a => a.id === agentId ? { ...a, installed: install } : a);
      safeSetLocalStorage("V45_AGENTS_STATE", next);
      // Dispatch a generic storage event to sync with other suite tools
      window.dispatchEvent(new Event("storage_agents_updated"));
      return next;
    });
  };

  useEffect(() => {
    // Handle cross-tab status updates if needed
    const handleSync = () => {
      const saved = localStorage.getItem("V45_AGENTS_STATE");
      if (saved) {
        try {
          setAgents(JSON.parse(saved));
        } catch (e) {}
      }
    };
    window.addEventListener("storage_agents_updated", handleSync);
    return () => {
      window.removeEventListener("storage_agents_updated", handleSync);
    };
  }, []);

  // Initialize Voice Engine on mount
  useEffect(() => {
    const engine = new VoiceEngine({
      onInstallAgent: (agentId) => {
        updateAgentInstall(agentId, true);
      },
      onUninstallAgent: (agentId) => {
        updateAgentInstall(agentId, false);
      },
      onDelegateTask: (agentId, task) => {
        // Find agent
        const target = agents.find(a => a.id === agentId);
        if (target) {
          // Store a mock task inside session/delegation lists
          const mockTaskKey = `DELEGATED_TASKS_${agentId}`;
          const currentTasks = JSON.parse(localStorage.getItem(mockTaskKey) || "[]");
          const newTask = {
            id: `dt-${Date.now()}`,
            task,
            timestamp: new Date().toLocaleTimeString(),
            status: "running"
          };
          safeSetLocalStorage(mockTaskKey, [newTask, ...currentTasks]);
          window.dispatchEvent(new Event("storage_tasks_updated"));
        }
      }
    });

    voiceEngineRef.current = engine;

    // Listen to real-time engine changes
    engine.registerStateListener((state) => {
      setVoiceState({
        isListening: state.isListening,
        isSpeaking: state.isSpeaking,
        wakeWordActive: state.wakeWordActive,
        currentTranscript: state.currentTranscript,
        micLevel: state.micLevel,
        history: state.history
      });
    });

    // Speak initial welcome greetings
    setTimeout(() => {
      engine.speakManualResponse(
        `Welcome ${profile?.name || "User"} to JSJ AI version 46 Command Center. Real-time bilingual voice interface is ready.`,
        "en-US"
      );
    }, 800);

    return () => {
      engine.stopListening();
    };
  }, []);

  // Sync language selection down to the speech recognition service
  useEffect(() => {
    if (voiceEngineRef.current) {
      voiceEngineRef.current.setLanguage(activeLang);
    }
  }, [activeLang]);

  // Handle Voice Trigger Main Orb Tap
  const handleOrbPress = () => {
    if (!voiceEngineRef.current) return;

    if (voiceState.isListening) {
      voiceEngineRef.current.stopListening();
    } else {
      if (wakeWordMode) {
        // Toggle engine with Wake Word Activated
        voiceEngineRef.current.toggleWakeWord(true);
      } else {
        voiceEngineRef.current.startListening();
      }
    }
  };

  const handleWakeWordToggle = (enabled: boolean) => {
    setWakeWordMode(enabled);
    if (voiceEngineRef.current) {
      voiceEngineRef.current.toggleWakeWord(enabled);
    }
  };

  // Preset speech command trigger helpers
  const triggerPresetCommand = (commandText: string) => {
    if (!voiceEngineRef.current) return;
    
    // Stop listening temporarily and speak simulation
    voiceEngineRef.current.stopListening();
    
    // Simulate user spoken input directly inside parser
    const fakeIntent = (voiceEngineRef.current as any).parser.parseTranscript(commandText);
    
    // Push simulated user comment to logs
    (voiceEngineRef.current as any).addHistoryEntry("user", commandText);
    
    // Complete action
    (voiceEngineRef.current as any).router.routeIntent(fakeIntent);
  };

  const clearLogs = () => {
    if (voiceEngineRef.current) {
      voiceEngineRef.current.clearHistory();
    }
  };

  // Determine current ambient color/glow of the Interactive Voice Orb
  const getOrbAesthetic = () => {
    if (voiceState.isSpeaking) {
      return {
        background: "bg-gradient-to-tr from-purple-600 via-indigo-600 to-pink-500",
        shadow: "shadow-[0_0_50px_20px_rgba(124,58,237,0.4)]",
        label: "Speaking",
        icon: <Volume2 className="w-10 h-10 text-white animate-bounce" />,
        scale: [1, 1.15, 1],
        borderRadius: "45%"
      };
    }
    if (voiceState.isListening) {
      return {
        background: "bg-gradient-to-tr from-cyan-500 via-teal-400 to-emerald-400",
        shadow: "shadow-[0_0_50px_20px_rgba(20,184,166,0.4)]",
        label: "Listening",
        icon: <Mic className="w-10 h-10 text-slate-900 animate-pulse" />,
        scale: [1, 1.08 + (voiceState.micLevel / 180), 1],
        borderRadius: "50%"
      };
    }
    if (wakeWordMode) {
      return {
        background: "bg-gradient-to-tr from-emerald-600 via-teal-600 to-cyan-600",
        shadow: "shadow-[0_0_40px_15px_rgba(16,185,129,0.25)]",
        label: "Wake Word Idle",
        icon: <Radio className="w-10 h-10 text-white animate-pulse" />,
        scale: [1, 1.03, 1],
        borderRadius: "48%"
      };
    }
    return {
      background: "bg-slate-800 border border-slate-700 hover:bg-slate-700",
      shadow: "shadow-[0_0_30px_5px_rgba(100,116,139,0.1)]",
      label: "Tap to talk",
      icon: <MicOff className="w-10 h-10 text-slate-400" />,
      scale: 1,
      borderRadius: "50%"
    };
  };

  const orbStyle = getOrbAesthetic();

  return (
    <div className={`space-y-6 ${theme === "dark" ? "text-white" : "text-slate-950"}`} id="v46-command-center">
      {/* V46 Custom Header Grid */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-indigo-950/20 pb-4">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-xs bg-indigo-500/10 text-indigo-400 border border-indigo-400/20 font-black px-2 py-0.5 rounded-full uppercase tracking-wider">v46 Engine</span>
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-widest">Voice Live</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white mt-1">🗣️ Voice Assistant & Command Center</h1>
          <p className="text-xs text-slate-400">Integrated bilingual audio controller, automatic intent-router, and agent installation pipelines.</p>
        </div>

        {/* Quick Language Selection and configuration bars */}
        <div className="flex items-center gap-3.5">
          <div className="flex items-center gap-2 bg-slate-950/50 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveLang("en-US")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${activeLang === "en-US" ? "bg-indigo-650 text-white" : "text-slate-450 hover:text-white"}`}
            >
              🇺🇸 English
            </button>
            <button
              onClick={() => setActiveLang("hi-IN")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${activeLang === "hi-IN" ? "bg-indigo-650 text-white" : "text-slate-450 hover:text-white"}`}
            >
              🇮🇳 हिंदी / Hinglish
            </button>
          </div>

          <button
            onClick={() => {
              if (voiceEngineRef.current) {
                voiceEngineRef.current.speakManualResponse(
                  "All system parameters optimal. Ready for physical telemetry instructions.",
                  "en-US"
                );
              }
            }}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-350 hover:text-white transition-all"
            title="Trigger TTS Status Alert"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: THE VOICE ORB STAGE & METERS */}
        <div className="lg:col-span-7 bg-slate-950/40 border border-indigo-950/30 p-6 rounded-2xl flex flex-col justify-between space-y-6 relative overflow-hidden backdrop-blur-md">
          {/* Subtle space design elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-radial-gradient from-indigo-500/10 to-transparent pointer-events-none" />
          
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase text-slate-400 font-mono flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
              CONVERSATIONAL STAGE
            </span>

            {/* Wake Word Selector Switch */}
            <div className="flex items-center gap-2 bg-slate-900/80 px-3 py-1.5 rounded-xl border border-slate-850">
              <span className="text-[10px] text-slate-400 font-bold font-mono">WAKE WORD ("Hey JSJ"):</span>
              <button
                onClick={() => handleWakeWordToggle(!wakeWordMode)}
                className={`w-9 h-5 rounded-full transition-all relative ${wakeWordMode ? "bg-emerald-550" : "bg-slate-750"}`}
              >
                <div className={`w-3.5 h-3.5 rounded-full bg-white absolute top-0.75 transition-all ${wakeWordMode ? "right-0.75" : "left-0.75"}`} />
              </button>
            </div>
          </div>

          {/* MAIN INTERACTIVE ORB AREA */}
          <div className="flex flex-col items-center justify-center py-8">
            <div className="relative">
              {/* Ripple Ring Indicators overlay */}
              {voiceState.isListening && (
                <div className="absolute inset-0 bg-teal-400/10 rounded-full animate-ping scale-150 pointer-events-none" />
              )}
              {voiceState.isSpeaking && (
                <div className="absolute inset-0 bg-indigo-500/10 rounded-full animate-pulse scale-125 pointer-events-none" />
              )}
              
              <motion.button
                onClick={handleOrbPress}
                animate={{
                  scale: orbStyle.scale,
                  borderRadius: orbStyle.borderRadius
                }}
                transition={{
                  repeat: Infinity,
                  repeatType: "reverse",
                  duration: voiceState.isListening ? 0.6 : 1.5,
                  ease: "easeInOut"
                }}
                className={`w-40 h-40 ${orbStyle.background} ${orbStyle.shadow} flex flex-col items-center justify-center transition-all cursor-pointer relative z-10`}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                {orbStyle.icon}
                <span className="text-[10px] font-black uppercase tracking-widest text-white/90 mt-2 font-mono">
                  {orbStyle.label}
                </span>
              </motion.button>
            </div>

            <div className="text-center mt-6 max-w-md">
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest font-mono">Current Audio Stream</span>
              <p className="text-sm font-semibold text-slate-100 min-h-[40px] px-4 mt-1 leading-relaxed">
                "{voiceState.currentTranscript}"
              </p>
            </div>
          </div>

          {/* WAVEFORM & MIC SENSITIVITY PANEL */}
          <div className="space-y-3 pt-4 border-t border-slate-900">
            {/* Sensitivity gauge */}
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold text-slate-400 font-mono w-28 uppercase">MIC SENSITIVITY</span>
              <div className="flex-1 h-3 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
                <div 
                  className={`h-full rounded-full transition-all duration-75 ${
                    voiceState.isListening 
                      ? "bg-gradient-to-r from-teal-500 to-emerald-400 shadow-[0_0_8px_rgba(20,184,166,0.5)]" 
                      : "bg-slate-750"
                  }`}
                  style={{ width: `${voiceState.isListening ? Math.max(2, voiceState.micLevel) : 0}%` }}
                />
              </div>
              <span className="text-xs text-slate-450 font-mono font-bold w-10 text-right">
                {voiceState.isListening ? voiceState.micLevel : 0}%
              </span>
            </div>

            {/* Futuristic Live Waveform Visualizer simulation */}
            <div className="h-10 bg-slate-950 rounded-xl flex items-center justify-center gap-0.75 px-3 border border-slate-900 overflow-hidden">
              {Array.from({ length: 48 }).map((_, idx) => {
                // Compute height dynamically based on micLevel state or speech status
                let hRatio = 0.1;
                if (voiceState.isListening) {
                  hRatio = Math.sin(idx * 0.4) * (voiceState.micLevel / 100) + 0.15;
                } else if (voiceState.isSpeaking) {
                  hRatio = Math.cos(idx * 0.3) * 0.6 + 0.3;
                }
                const height = Math.max(3, Math.min(36, 36 * Math.abs(hRatio)));
                return (
                  <div 
                    key={idx}
                    className={`w-1 rounded-full transition-all duration-75 ${
                      voiceState.isListening 
                        ? "bg-teal-400/80" 
                        : voiceState.isSpeaking 
                          ? "bg-indigo-400/80" 
                          : "bg-slate-800"
                    }`}
                    style={{ height: `${height}px` }}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: REQUISITE STATS & ACTION LOGS */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-slate-950/40 border border-slate-900 p-6 rounded-2xl gap-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase text-slate-400 font-mono flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                COMMAND HISTORY LOGS
              </span>
              
              <button
                onClick={clearLogs}
                className="text-[10px] text-slate-450 hover:text-rose-400 flex items-center gap-1 transition-all"
              >
                <Trash2 className="w-3 h-3" />
                Clear
              </button>
            </div>

            {/* Scrollable voice records log */}
            <div className="h-[320px] overflow-y-auto space-y-3 pr-1.5 scrollbar-thin scrollbar-thumb-slate-800">
              <AnimatePresence initial={false}>
                {voiceState.history.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-slate-900 rounded-xl">
                    <Info className="w-8 h-8 text-slate-650 mb-2" />
                    <p className="text-xs text-slate-500 font-bold">No verbal activities recorded yet.</p>
                    <p className="text-[10px] text-slate-500 mt-1">Deploy automated voice commands like "install marketing agent" or click sample prompts below!</p>
                  </div>
                ) : (
                  voiceState.history.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className={`p-3 rounded-xl text-xs space-y-1 border ${
                        item.type === "user" 
                          ? "bg-indigo-950/15 border-indigo-900/30 text-indigo-150 ml-4" 
                          : "bg-slate-950 border-slate-850 text-slate-300 mr-4"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-bold text-slate-450 font-mono">
                        <span className="flex items-center gap-1">
                          {item.type === "user" ? <User className="w-3 h-3 text-indigo-400" /> : <Bot className="w-3 h-3 text-teal-405" />}
                          {item.type === "user" ? "USER (SPEECHES)" : "JSJ VOICE RESPONSE"}
                        </span>
                        <span>{item.timestamp}</span>
                      </div>
                      <p className="font-semibold leading-relaxed font-mono text-white/90">
                        {item.text}
                      </p>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* QUICK VERBAL SAMPLE COMMUNICATORS */}
          <div className="space-y-3 pt-3 border-t border-slate-900">
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block font-mono">🎯 Try Saying (Sample Voice Prompts):</span>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-left">
              <button
                type="button"
                onClick={() => triggerPresetCommand("Marketing Agent को इंस्टॉल करो")}
                className="p-2.5 rounded-xl bg-slate-900 hover:bg-indigo-950/20 border border-slate-850 hover:border-indigo-500/30 transition-all text-[11px] text-left flex items-start gap-1.5 group"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1" />
                <div>
                  <div className="font-bold text-white group-hover:text-indigo-300">"Marketing Agent को..."</div>
                  <div className="text-[9.5px] text-slate-450 mt-0.5 font-mono">Installs Nova Marketing Agent</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => triggerPresetCommand("Astra Sales Agent remove करो")}
                className="p-2.5 rounded-xl bg-slate-900 hover:bg-rose-950/20 border border-slate-850 hover:border-rose-500/30 transition-all text-[11px] text-left flex items-start gap-1.5 group"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1" />
                <div>
                  <div className="font-bold text-white group-hover:text-rose-300">"Sales Agent remove..."</div>
                  <div className="text-[9.5px] text-slate-450 mt-0.5 font-mono">Uninstalls Sales Agent</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => triggerPresetCommand("Hey JSJ, Web check System Status")}
                className="p-2.5 rounded-xl bg-slate-900 hover:bg-amber-950/20 border border-slate-850 hover:border-amber-500/30 transition-all text-[11px] text-left flex items-start gap-1.5 group"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1" />
                <div>
                  <div className="font-bold text-white group-hover:text-amber-300">"System status report"</div>
                  <div className="text-[9.5px] text-slate-450 mt-0.5 font-mono">Reports telemetry parameters</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => triggerPresetCommand("Marketing deep research code setup")}
                className="p-2.5 rounded-xl bg-slate-900 hover:bg-cyan-950/20 border border-slate-850 hover:border-cyan-500/30 transition-all text-[11px] text-left flex items-start gap-1.5 group"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1" />
                <div>
                  <div className="font-bold text-white group-hover:text-cyan-300">"Delegate research..."</div>
                  <div className="text-[9.5px] text-slate-450 mt-0.5 font-mono">Delegate task automatically</div>
                </div>
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* CORE AGENT DISCOVERABILITY SYNCHRONIZATION OVERVIEW SECTION */}
      <div className="p-5 bg-slate-950/20 border border-slate-900 rounded-2xl text-left space-y-4">
        <div>
          <h4 className="text-xs font-black uppercase tracking-wider text-slate-350">🤖 Dynamic Agent Integration Pipeline Status</h4>
          <p className="text-[10.5px] text-slate-450 mt-0.5">Control installation statuses instantly utilizing direct Hinglish translation matrices.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {agents.map((agent) => (
            <div 
              key={agent.id}
              className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${
                agent.installed 
                  ? "bg-emerald-950/10 border-emerald-500/20" 
                  : "bg-slate-900/30 border-slate-850"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-xl" role="img" aria-label="avatar">{agent.avatar}</span>
                <div>
                  <div className="font-extrabold text-[11.5px] text-white leading-tight">{agent.name}</div>
                  <div className="text-[9px] text-slate-450 font-mono mt-0.5 leading-tight">{agent.category}</div>
                </div>
              </div>

              <span>
                {agent.installed ? (
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 font-bold px-2 py-0.5 rounded-md border border-emerald-500/10 uppercase tracking-widest font-mono">
                    ONLINE
                  </span>
                ) : (
                  <span className="text-[10px] bg-slate-800 text-slate-450 font-bold px-2 py-0.5 rounded-md uppercase tracking-widest font-mono">
                    OFFLINE
                  </span>
                )}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
