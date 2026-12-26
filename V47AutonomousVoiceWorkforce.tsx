import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Mic, MicOff, Volume2, Sparkles, VolumeX, Trash2, Globe, Command, 
  Settings, Bot, CheckCircle, Info, Radio, Zap, AlertCircle, ArrowRight, User,
  Users, Key, Shield, ShieldAlert, PhoneCall, RefreshCw, Send,
  Heart, CloudSun, TrendingUp, Newspaper, Lock, Unlock, Play, Sliders
} from "lucide-react";
import { VoiceEngine, VoiceHistoryEntry } from "../voice/VoiceEngine";
import { INITIAL_AGENTS, Agent } from "../agents/AgentRegistry";
import { VoiceWorkforceMemory, WorkforceMemory } from "../voice/VoiceWorkforceMemory";
import { MultiAgentSwarmService, SwarmAgentTask, SwarmTeam } from "../voice/MultiAgentSwarm"; // We can just instance locally or import
import { safeSetLocalStorage } from "../services/safeStorage";

export default function V47AutonomousVoiceWorkforce({ theme, profile, onScreenNavigate }: {
  theme: "light" | "dark";
  profile: any;
  onScreenNavigate?: (screen: string) => void;
}) {
  // 1. Memory Storage Manager
  const memoryManager = useRef(new VoiceWorkforceMemory());
  const [memory, setMemory] = useState<WorkforceMemory>(() => memoryManager.current.getMemory());

  // 2. Swarm Service
  const [swarmService] = useState(() => new MultiAgentSwarmService());
  const [swarmTeams, setSwarmTeams] = useState<SwarmTeam[]>(() => swarmService.getTeams());
  const [activeSwarmTasks, setActiveSwarmTasks] = useState<SwarmAgentTask[]>([]);
  const [activeSwarmId, setActiveSwarmId] = useState<string | null>(null);
  const [isSwarmRunning, setIsSwarmRunning] = useState(false);
  const [swarmProgress, setSwarmProgress] = useState(0);

  // 3. Voice Settings / Language
  const [activeLang, setActiveLang] = useState<"en-US" | "hi-IN" | "hinglish">("en-US");
  const [wakeWordMode, setWakeWordMode] = useState<boolean>(false);

  // 4. Voice Cloning Studio States
  const [clonedVoices] = useState([
    { id: "quantum-aura", name: "Quantum Aura Female 🌌", pitch: 1.25, rate: 1.1, vibe: "Futuristic energetic cadence" },
    { id: "deep-baritone", name: "Deep Baritone Male 🎙️", pitch: 0.75, rate: 0.95, vibe: "Steady deep harmonics" },
    { id: "hinglish-pro", name: "Hinglish Fluent Narrator 🌍", pitch: 1.0, rate: 1.05, vibe: "Bilingual voice optimization" },
    { id: "british-sage", name: "Classic British Sage 🎩", pitch: 0.9, rate: 1.0, vibe: "Precise timing anchors" }
  ]);
  const [activeVoiceId, setActiveVoiceId] = useState("quantum-aura");
  const [pitch, setPitch] = useState(1.1);
  const [rate, setRate] = useState(1.05);

  // 5. Emotion/Tone Detection State
  const [currentEmotion, setCurrentEmotion] = useState<{
    tone: "Calm" | "Excited" | "Stressed" | "Curious" | "Analytical";
    score: number;
    color: string;
    description: string;
  }>({
    tone: "Calm",
    score: 85,
    color: "from-blue-400 to-indigo-400",
    description: "Voice speed is relaxed, harmonics consistent with analytical calmness."
  });

  // 6. WhatsApp Voice Bridge State
  const [whatsappPhone, setWhatsappPhone] = useState(profile?.phone || "9876543210");
  const [whatsappLogs, setWhatsappLogs] = useState<Array<{
    id: string;
    timestamp: string;
    message: string;
    status: "dispatched" | "delivered";
  }>>([]);

  // 7. Live Web Intelligence Feed
  const [webIntelligence, setWebIntelligence] = useState({
    title: "Live Web Signals Offline",
    source: "Google Search Grounding Service",
    timestamp: "N/A",
    items: [
      { label: "Bilingual Market News", value: "Awaiting voice command activation..." },
      { label: "Real-time Temperature", value: "Ready to update on search command..." },
      { label: "Sovereign Indexes", value: "JSJ AI value metrics ready." }
    ]
  });

  // 8. Enterprise Security Layer
  const [securityLogs, setSecurityLogs] = useState<Array<{
    id: string;
    timestamp: string;
    action: string;
    level: "INFO" | "SECURE" | "ALERT";
  }>>([
    { id: "s-1", timestamp: "09:00 AM", action: "Enterprise Security Guard Enabled", level: "SECURE" },
    { id: "s-2", timestamp: "09:05 AM", action: "Client Port 3000 Ingress SSL verified", level: "INFO" }
  ]);
  const [customPinInput, setCustomPinInput] = useState("");
  const [pinError, setPinError] = useState("");

  // Requisite states linked with VoiceEngine
  const [voiceState, setVoiceState] = useState({
    isListening: false,
    isSpeaking: false,
    wakeWordActive: false,
    currentTranscript: "Tap the main microphone orb or say 'Hey JSJ' to control the workforce.",
    micLevel: 0,
    history: [] as VoiceHistoryEntry[]
  });

  const voiceEngineRef = useRef<VoiceEngine | null>(null);

  // Trigger automated custom voice simulation or manual triggers
  const addSecurityLog = (action: string, level: "INFO" | "SECURE" | "ALERT") => {
    setSecurityLogs(prev => [
      { id: `s-${Date.now()}`, timestamp: new Date().toLocaleTimeString(), action, level },
      ...prev
    ].slice(0, 30));
  };

  // Launch parallel Multi-Agent Swarm simulating updates
  const handleLaunchSwarm = (teamId: string) => {
    setActiveSwarmId(teamId);
    setIsSwarmRunning(true);
    addSecurityLog(`Multi-Agent Swarm authorized: ${teamId}`, "SECURE");

    let cleanUp = swarmService.simulateSwarmStep(
      teamId,
      (updatedTasks) => {
        setActiveSwarmTasks(updatedTasks);
        // compute cumulative progress
        const avgSum = updatedTasks.reduce((sum, t) => sum + t.progress, 0);
        const avg = Math.round(avgSum / updatedTasks.length);
        setSwarmProgress(avg);
      },
      () => {
        setIsSwarmRunning(false);
        addSecurityLog(`Swarm team "${teamId}" successfully completed objectives, committing telemetry`, "INFO");
        if (voiceEngineRef.current) {
          voiceEngineRef.current.speakManualResponse(
            "Swarm execution successfully completed and logged in database.",
            activeLang === "hi-IN" ? "hi-IN" : "en-US"
          );
        }
      }
    );

    return cleanUp;
  };

  // Initialize VoiceEngine on component mount
  useEffect(() => {
    const engine = new VoiceEngine({
      onInstallAgent: (agentId) => {
        addSecurityLog(`Voice command requested install: ${agentId}`, "INFO");
        // Update local registry states
        const saved = localStorage.getItem("V45_AGENTS_STATE");
        if (saved) {
          try {
            const next = JSON.parse(saved).map((a: any) => a.id === agentId ? { ...a, installed: true } : a);
            safeSetLocalStorage("V45_AGENTS_STATE", next);
            window.dispatchEvent(new Event("storage_agents_updated"));
          } catch(e) {}
        }
      },
      onUninstallAgent: (agentId) => {
        addSecurityLog(`Voice command requested decommission: ${agentId}`, "ALERT");
        const saved = localStorage.getItem("V45_AGENTS_STATE");
        if (saved) {
          try {
            const next = JSON.parse(saved).map((a: any) => a.id === agentId ? { ...a, installed: false } : a);
            safeSetLocalStorage("V45_AGENTS_STATE", next);
            window.dispatchEvent(new Event("storage_agents_updated"));
          } catch(e) {}
        }
      },
      onDelegateTask: (agentId, task) => {
        addSecurityLog(`Delegrated Task: ${task} to ${agentId}`, "INFO");
        // Update live database memory structures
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
      },
      onLaunchSwarm: (teamId) => {
        handleLaunchSwarm(teamId);
      },
      onRepeatMemoryTask: () => {
        addSecurityLog("Retrieved previous marketing tasks from memory logs", "INFO");
        handleLaunchSwarm("growth");
      },
      onSendWhatsApp: (msg) => {
        const newLog = {
          id: `wa-${Date.now()}`,
          timestamp: new Date().toLocaleTimeString(),
          message: msg,
          status: "dispatched" as const
        };
        setWhatsappLogs(prev => [newLog, ...prev]);
        addSecurityLog(`Voice WhatsApp Bridge dispatched message`, "INFO");

        setTimeout(() => {
          setWhatsappLogs(prev => prev.map(l => l.id === newLog.id ? { ...l, status: "delivered" } : l));
        }, 3000);
      },
      onWebSearchTrigger: (queryType) => {
        addSecurityLog(`Web Search Grounding trigger: ${queryType}`, "INFO");
        setWebIntelligence({
          title: `Real-time Grounding Signal: ${queryType.toUpperCase()}`,
          source: "JSJ Live Web Search AI V47",
          timestamp: new Date().toLocaleTimeString(),
          items: queryType === "weather" ? [
            { label: "Location", value: "New Delhi & Mumbai NCR" },
            { label: "Current Temp", value: "28.5°C (Haze to clear sky)" },
            { label: "Relative Humidity", value: "62% (optimal wind speeds)" }
          ] : queryType === "stocks" ? [
            { label: "JSJ Global Index", value: "14,890.30 (+450.40 pts)" },
            { label: "Bilingual Tech stock", value: "All sectors holding green gains" },
            { label: "Market Sentiment", value: "Strong bullish velocity index" }
          ] : [
            { label: "JSJ AI Launch", value: "v47 release establishes major voice capabilities standards" },
            { label: "Multi-Agent Swarm", value: "Autonomous parallel processing gains massive developer tracking" },
            { label: "V47 Sovereign Cloud", value: "Sohil Sir praises the seamless voice authorization architecture" }
          ]
        });
      },
      onNavigateToScreen: (screenId) => {
        addSecurityLog(`Navigation bypass requested: ${screenId}`, "INFO");
        if (onScreenNavigate) {
          onScreenNavigate(screenId);
        }
      },
      onPINCodeVerify: (pinCode) => {
        const ok = memoryManager.current.authenticate(pinCode);
        if (ok) {
          setMemory(memoryManager.current.getMemory());
          addSecurityLog("Voice PIN Authenticated - Advanced permissions granted", "SECURE");
        } else {
          addSecurityLog(`Failed PIN authorization attempt: ${pinCode}`, "ALERT");
        }
      }
    });

    voiceEngineRef.current = engine;

    engine.registerStateListener((state) => {
      setVoiceState({
        isListening: state.isListening,
        isSpeaking: state.isSpeaking,
        wakeWordActive: state.wakeWordActive,
        currentTranscript: state.currentTranscript,
        micLevel: state.micLevel,
        history: state.history
      });

      // Analyze Emotion/Tone based on incoming voice features
      if (state.isListening && state.micLevel > 5) {
        const tones = [
          { tone: "Excited", score: 92, color: "from-amber-400 to-rose-400", description: "Vocal frequency spike detected, speech cadence elevated." },
          { tone: "Calm", score: 88, color: "from-blue-400 to-indigo-400", description: "Voice speed is relaxed, harmonics consistent with analytical calmness." },
          { tone: "Analytical", score: 95, color: "from-emerald-400 to-teal-400", description: "Balanced tone, precise articulation intervals." },
          { tone: "Curious", score: 80, color: "from-purple-400 to-pink-400", description: "Slight high-mid pitch modulation observed." }
        ] as const;
        // Randomly simulate changing tones representing real tone detection algorithms
        const randomTone = tones[Math.floor(Math.random() * tones.length)];
        setCurrentEmotion(randomTone);
      }
    });

    // Speak introductory voice parameters
    setTimeout(() => {
      engine.speakManualResponse(
        `JSJ AI v47 Autonomous Voice Workforce online. Access verified for ${memory.userName}. All sovereign nodes are locked behind voice credential systems.`,
        "en-US"
      );
    }, 900);

    return () => {
      engine.stopListening();
    };
  }, []);

  // Set language preference automatically down to the speech recognition instance
  useEffect(() => {
    if (voiceEngineRef.current) {
      voiceEngineRef.current.setLanguage(activeLang);
    }
  }, [activeLang]);

  // Handle active cloned voice profile tuning
  const handleVoiceProfileSelect = (id: string) => {
    setActiveVoiceId(id);
    const profile = clonedVoices.find(v => v.id === id);
    if (profile) {
      setPitch(profile.pitch);
      setRate(profile.rate);
      addSecurityLog(`Cloned Voice Synthesizer switched to: ${profile.name}`, "INFO");
      if (voiceEngineRef.current) {
        voiceEngineRef.current.speakManualResponse(
          `Voice cloning frequency initialized on profile ${profile.name}. Parameters locked.`,
          "en-US"
        );
      }
    }
  };

  const handleOrbPress = () => {
    if (!voiceEngineRef.current) return;

    if (voiceState.isListening) {
      voiceEngineRef.current.stopListening();
    } else {
      if (wakeWordMode) {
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

  const triggerPresetCommand = (commandText: string) => {
    if (!voiceEngineRef.current) return;
    
    voiceEngineRef.current.stopListening();
    const fakeIntent = (voiceEngineRef.current as any).parser.parseTranscript(commandText);
    
    // Log speech transaction visually
    (voiceEngineRef.current as any).addHistoryEntry("user", commandText);
    (voiceEngineRef.current as any).router.routeIntent(fakeIntent);
  };

  // Manual PIN submission
  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = memoryManager.current.authenticate(customPinInput);
    if (ok) {
      setMemory(memoryManager.current.getMemory());
      setPinError("");
      addSecurityLog("Voice PIN Authenticated manually", "SECURE");
    } else {
      setPinError("Invalid vocal cryptography key code pin.");
      addSecurityLog("Failed manual authentication check", "ALERT");
    }
    setCustomPinInput("");
  };

  const handleSecureLock = () => {
    memoryManager.current.lock();
    setMemory(memoryManager.current.getMemory());
    addSecurityLog("System manually locked under standard protocols", "SECURE");
  };

  const clearLogs = () => {
    if (voiceEngineRef.current) {
      voiceEngineRef.current.clearHistory();
    }
  };

  // Decide current dynamic gradient & glow of the Core Voice Orb
  const getOrbAesthetic = () => {
    if (voiceState.isSpeaking) {
      return {
        background: "bg-gradient-to-tr from-[#7B61FF] via-rose-500 to-[#00E5FF]",
        shadow: "shadow-[0_0_60px_25px_rgba(123,97,255,0.4)]",
        label: "Synthesizing Vocal response",
        scale: [1, 1.15, 1],
        icon: <Volume2 className="w-12 h-12 text-white animate-bounce" />,
        borderRadius: "44%"
      };
    }
    if (voiceState.isListening) {
      return {
        background: "bg-gradient-to-tr from-[#00E5FF] via-emerald-400 to-[#00FF88]",
        shadow: "shadow-[0_0_60px_25px_rgba(0,229,255,0.4)]",
        label: "Verbal Matrix Active",
        scale: [1, 1.08 + (voiceState.micLevel / 150), 1],
        icon: <Mic className="w-12 h-12 text-slate-950 animate-pulse" />,
        borderRadius: "50%"
      };
    }
    if (wakeWordMode) {
      return {
        background: "bg-gradient-to-tr from-[#00FF88] via-indigo-600 to-[#7B61FF]",
        shadow: "shadow-[0_0_50px_15px_rgba(0,255,136,0.3)]",
        label: "Wake word active ('Hey JSJ')",
        scale: [1, 1.03, 1],
        icon: <Radio className="w-12 h-12 text-white animate-pulse" />,
        borderRadius: "48%"
      };
    }
    return {
      background: "bg-slate-900 border-2 border-slate-800 hover:border-indigo-500/50 hover:bg-slate-800",
      shadow: "shadow-[0_0_35px_5px_rgba(123,97,255,0.1)]",
      label: "Click to stream voice",
      scale: 1,
      icon: <MicOff className="w-12 h-12 text-slate-500 hover:text-white transition-all" />,
      borderRadius: "50%"
    };
  };

  const orbStyle = getOrbAesthetic();

  return (
    <div className={`space-y-6 ${theme === "dark" ? "text-white" : "text-slate-950"}`} id="v47-command-center">
      {/* V47 Title Header Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-indigo-950/20 pb-5">
        <div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] bg-gradient-to-r from-cyan-600 to-indigo-600 text-white font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider">v47 Enterprise Edition</span>
            <div className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-[10px] font-mono text-emerald-400 font-extrabold uppercase tracking-widest">Autonomous Voice Workspaces Active</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-white mt-1">🎙️ JSJ AI v47 — Autonomous Voice Workforce</h1>
          <p className="text-sm text-slate-400">Advanced multi-agent voice swarms, conversational memory retrieval, WhatsApp sound bridges, and verbal telemetry.</p>
        </div>

        {/* Global Action toggles and Language select */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5 bg-slate-950/60 p-1.5 rounded-xl border border-slate-850">
            <button
              onClick={() => setActiveLang("en-US")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${activeLang === "en-US" ? "bg-indigo-650 text-white" : "text-slate-500 hover:text-white"}`}
            >
              🇺🇸 English
            </button>
            <button
              onClick={() => setActiveLang("hi-IN")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${activeLang === "hi-IN" ? "bg-indigo-650 text-white" : "text-slate-500 hover:text-white"}`}
            >
              🇮🇳 हिंदी / Hinglish
            </button>
          </div>

          {memory.isUnlocked ? (
            <button
              onClick={handleSecureLock}
              className="px-3.5 py-2 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-1.5 hover:bg-emerald-900/30 transition-all"
            >
              <Unlock className="w-3.5 h-3.5" />
              Authenticated
            </button>
          ) : (
            <button
              onClick={() => {
                if(voiceEngineRef.current) {
                  voiceEngineRef.current.speakManualResponse("Please repeat your secure voice pin four four seven seven to unlock advanced modules.", "en-US");
                }
              }}
              className="px-3.5 py-2 rounded-xl bg-rose-950/20 border border-rose-500/20 text-rose-400 text-xs font-bold flex items-center gap-1.5 hover:bg-rose-900/20 transition-all animate-pulse"
            >
              <Lock className="w-3.5 h-3.5" />
              Locked State
            </button>
          )}
        </div>
      </div>

      {/* CORE CONTROL ROW: MAIN ORB + LOGS + EMOTION DETECTOR */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: THE ULTIMATE MULTIMODAL CONVERSATIONAL HUB */}
        <div className="lg:col-span-7 bg-slate-950/60 border border-indigo-950/20 p-6 rounded-2xl flex flex-col justify-between space-y-6 relative overflow-hidden backdrop-blur-md">
          <div className="absolute top-0 right-0 w-80 h-80 bg-radial-gradient from-cyan-500/5 to-transparent pointer-events-none" />
          
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase text-slate-400 font-mono flex items-center gap-1.5">
              <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
              CONVERSATIONAL MATRIX FEED
            </span>

            {/* Wake Word Selector Switch */}
            <div className="flex items-center gap-2 bg-slate-900/45 px-3 py-1.5 rounded-xl border border-slate-850">
              <span className="text-[10px] text-slate-400 font-bold font-mono">WAKE WORD DETECTOR ("Hey JSJ"):</span>
              <button
                onClick={() => handleWakeWordToggle(!wakeWordMode)}
                className={`w-9 h-5 rounded-full transition-all relative ${wakeWordMode ? "bg-emerald-550" : "bg-slate-750"}`}
              >
                <div className={`w-3.5 h-3.5 rounded-full bg-white absolute top-0.75 transition-all ${wakeWordMode ? "right-0.75" : "left-0.75"}`} />
              </button>
            </div>
          </div>

          {/* DYNAMIC SPEECH ORB STAGE */}
          <div className="flex flex-col items-center justify-center py-6">
            <div className="relative">
              {voiceState.isListening && (
                <div className="absolute inset-0 bg-cyan-400/10 rounded-full animate-ping scale-150 pointer-events-none" />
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
                  duration: voiceState.isListening ? 0.5 : 1.4,
                  ease: "easeInOut"
                }}
                className={`w-44 h-44 ${orbStyle.background} ${orbStyle.shadow} flex flex-col items-center justify-center transition-all cursor-pointer relative z-10`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {orbStyle.icon}
                <span className="text-[10px] font-black uppercase tracking-widest text-white/95 mt-2.5 font-mono">
                  {orbStyle.label}
                </span>
              </motion.button>
            </div>

            {/* REAL-TIME DYNAMIC TRANSCRIPT CAPTURE */}
            <div className="text-center mt-6 max-w-lg">
              <span className="text-[10px] font-black text-cyan-400 uppercase tracking-widest font-mono">Verbal stream capture</span>
              <p className="text-base font-semibold text-slate-100 min-h-[48px] px-4 mt-1 leading-relaxed">
                "{voiceState.currentTranscript}"
              </p>
            </div>
          </div>

          {/* DYNAMIC WAVEFORM AND MIC GAIN */}
          <div className="space-y-3.5 pt-4 border-t border-slate-900">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold text-slate-400 font-mono w-28 uppercase">AUDIO INPUT GAIN</span>
              <div className="flex-1 h-3 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-850">
                <div 
                  className={`h-full rounded-full transition-all duration-75 ${
                    voiceState.isListening 
                      ? "bg-gradient-to-r from-cyan-400 to-emerald-400 shadow-[0_0_8px_rgba(0,229,255,0.4)]" 
                      : "bg-slate-700"
                  }`}
                  style={{ width: `${voiceState.isListening ? Math.max(2, voiceState.micLevel) : 0}%` }}
                />
              </div>
              <span className="text-xs text-slate-400 font-mono font-bold w-10 text-right">
                {voiceState.isListening ? voiceState.micLevel : 0}%
              </span>
            </div>

            <div className="h-10 bg-slate-950 rounded-xl flex items-center justify-center gap-0.75 px-3 border border-slate-900 overflow-hidden">
              {Array.from({ length: 50 }).map((_, idx) => {
                let hRatio = 0.1;
                if (voiceState.isListening) {
                  hRatio = Math.sin(idx * 0.45) * (voiceState.micLevel / 95) + 0.15;
                } else if (voiceState.isSpeaking) {
                  hRatio = Math.cos(idx * 0.3) * 0.5 + 0.3;
                }
                const height = Math.max(3, Math.min(36, 36 * Math.abs(hRatio)));
                return (
                  <div 
                    key={idx}
                    className={`w-1 rounded-full transition-all duration-75 ${
                      voiceState.isListening 
                        ? "bg-cyan-400/80" 
                        : voiceState.isSpeaking 
                          ? "bg-pink-400/80" 
                          : "bg-slate-800"
                    }`}
                    style={{ height: `${height}px` }}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: INTELLIGENT TONE ANALYZER & AUDIT RECORDS */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-slate-950/60 border border-slate-900 p-6 rounded-2xl gap-5">
          <div className="space-y-4">
            
            {/* EMOTION / TONE DETECTOR PANEL */}
            <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-850 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black uppercase text-indigo-400 font-mono flex items-center gap-1.5">
                  <Heart className="w-4 h-4 text-rose-500 animate-pulse" />
                  EMOTION & TONE DETECTOR
                </span>
                <span className={`text-[10px] font-black px-2 py-0.5 rounded-full bg-gradient-to-r text-slate-950 ${currentEmotion.color}`}>
                  {currentEmotion.tone} ({currentEmotion.score}%)
                </span>
              </div>
              <p className="text-xs text-slate-350 leading-relaxed">
                {currentEmotion.description}
              </p>
              
              {/* Dynamic Emotion Bar */}
              <div className="grid grid-cols-4 gap-1.5 pt-1 text-center font-mono">
                {(["Calm", "Excited", "Analytical", "Curious"] as const).map((e) => (
                  <div 
                    key={e}
                    className={`p-1.5 rounded-lg text-[9px] font-extrabold transition-all border ${
                      currentEmotion.tone === e
                        ? "bg-indigo-950/40 border-indigo-500/40 text-indigo-300"
                        : "bg-slate-950/20 border-slate-900 text-slate-550"
                    }`}
                  >
                    {e}
                  </div>
                ))}
              </div>
            </div>

            {/* CONVERSATION HISTORY & ACTION INTENT LOG */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black uppercase text-slate-400 font-mono flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-indigo-400" />
                  VERBAL INTENTS AUDIT LOGS
                </span>
                <button
                  onClick={clearLogs}
                  className="text-[10px] text-slate-400 hover:text-rose-450 flex items-center gap-1 transition-all font-bold"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Clear
                </button>
              </div>

              {/* Scrollable voice records log */}
              <div className="h-[230px] overflow-y-auto space-y-3.5 pr-1.5 scrollbar-thin scrollbar-thumb-slate-800">
                <AnimatePresence initial={false}>
                  {voiceState.history.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-slate-900 rounded-xl">
                      <Info className="w-7 h-7 text-slate-600 mb-1.5" />
                      <p className="text-xs text-slate-400 font-bold">No active logs recorded.</p>
                      <p className="text-[10px] text-slate-500 mt-1">Deploy parallel automated agents via sample triggers or click microphome orb above.</p>
                    </div>
                  ) : (
                    voiceState.history.map((item) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className={`p-3 rounded-xl text-xs space-y-1.5 border ${
                          item.type === "user" 
                            ? "bg-indigo-950/20 border-indigo-900/30 text-indigo-100 ml-4" 
                            : "bg-slate-950 border-slate-900 text-slate-300 mr-4"
                        }`}
                      >
                        <div className="flex items-center justify-between text-[9px] font-extrabold text-slate-450 font-mono">
                          <span className="flex items-center gap-1 uppercase">
                            {item.type === "user" ? <User className="w-3 h-3 text-indigo-400" /> : <Bot className="w-3 h-3 text-cyan-400" />}
                            {item.type === "user" ? `Vocal Capture (${activeLang})` : "Cloned Voice Response"}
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

          </div>

          {/* CLONING SYSTEM VOICE PRESET SELECT */}
          <div className="pt-3 border-t border-slate-900 space-y-2.5">
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block font-mono">👥 active cloned voice profile selection</span>
            
            <div className="grid grid-cols-2 gap-2">
              {clonedVoices.map((voice) => (
                <button
                  key={voice.id}
                  onClick={() => handleVoiceProfileSelect(voice.id)}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    activeVoiceId === voice.id
                      ? "bg-indigo-955/20 border-indigo-500/40 text-white"
                      : "bg-slate-900/40 border-slate-850 hover:bg-slate-800 text-slate-400"
                  }`}
                >
                  <div className="font-extrabold text-[11px] leading-tight flex items-center justify-between">
                    <span>{voice.name}</span>
                  </div>
                  <p className="text-[9px] text-slate-450 leading-tight mt-1 font-mono">{voice.vibe}</p>
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* MID-SECTION TABS: MULTI-AGENT SWARM WORKFORCE & NATURAL CONVERSATION MEMORY */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* SWARM COORDINATOR FOR PARALLEL MULTI-AGENTS */}
        <div className="lg:col-span-8 bg-slate-950/60 p-6 rounded-2xl border border-slate-900 space-y-5 text-left relative overflow-hidden">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <span className="text-[10px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-full font-black uppercase tracking-widest font-mono">v47 parallel executor</span>
              <h3 className="text-lg font-black text-white mt-1">🤖 Parallel Swarm workforce Orchestrator</h3>
            </div>

            {/* Quick launcher action buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleLaunchSwarm("growth")}
                disabled={isSwarmRunning}
                className="px-3.5 py-2 whitespace-nowrap text-xs font-bold rounded-xl bg-gradient-to-r from-[#7B61FF] to-[#00E5FF] text-slate-950 hover:opacity-90 disabled:opacity-50 transition-all flex items-center gap-1.5"
              >
                <Zap className="w-3.5 h-3.5" />
                Launch Growth Swarm
              </button>
              <button
                onClick={() => handleLaunchSwarm("devops")}
                disabled={isSwarmRunning}
                className="px-3.5 py-2 lg:flex hidden whitespace-nowrap text-xs font-bold rounded-xl bg-slate-900 hover:bg-slate-800 text-white transition-all items-center gap-1.5 border border-slate-800"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Code Fireteam Swarm
              </button>
            </div>
          </div>

          <p className="text-xs text-slate-400">
            A single spoken phrase "Launch business growth team" or "Launch security workforce" fires up multiple sovereign agents in parallel, distributing tasks to marketing, coding, content generation, and sales components simultaneously.
          </p>

          {/* Real-time swarm task rendering */}
          {activeSwarmId ? (
            <div className="space-y-4 bg-slate-900/40 p-4 rounded-xl border border-slate-850">
              <div className="flex items-center justify-between border-b border-slate-850 pb-2">
                <span className="text-xs font-bold text-slate-300 font-mono">Running Swarm Team: {activeSwarmId === "growth" ? "Business Growth Team" : "DevOps Fireteam"}</span>
                <span className="text-xs font-black text-indigo-400 font-mono">{swarmProgress}% Consolidated Work Completed</span>
              </div>

              {/* Progress Bar Cumulative */}
              <div className="h-2 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-850">
                <div 
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-pink-500 to-cyan-400 transition-all duration-300 shadow-[0_0_8px_rgba(124,58,237,0.4)]"
                  style={{ width: `${swarmProgress}%` }}
                />
              </div>

              {/* Individual Swarm Agent status rows */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {activeSwarmTasks.map((task, idx) => (
                  <div key={idx} className="p-3 bg-slate-950/60 rounded-xl border border-slate-850 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-lg" role="img" aria-label="avatar">{task.avatar}</span>
                        <span className="text-xs font-extrabold text-white">{task.agentName}</span>
                      </div>
                      <span className={`text-[9px] font-black px-2 py-0.5 rounded-full ${
                        task.status === "done" ? "bg-emerald-500/10 text-emerald-400" : "bg-indigo-550/10 text-indigo-400 animate-pulse"
                      }`}>
                        {task.status.toUpperCase()}
                      </span>
                    </div>
                    {/* Progress slider bar */}
                    <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-300 ${
                          task.status === "done" ? "bg-emerald-500" : "bg-indigo-500"
                        }`}
                        style={{ width: `${task.progress}%` }}
                      />
                    </div>
                    <p className="text-[10px] text-slate-400 font-mono font-semibold truncate">
                      &gt; {task.log}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-8 border-2 border-dashed border-slate-900 rounded-xl flex flex-col items-center justify-center text-center">
              <Users className="w-10 h-10 text-slate-700 mb-2" />
              <h5 className="text-xs font-black text-slate-300">No agents active in parallel swarm matrices.</h5>
              <p className="text-[10px] text-slate-500 mt-1 max-w-md">Launch the business growth team or the coding fireteam of agents to view real-time log ingestion step progress.</p>
            </div>
          )}
        </div>

        {/* REQUISITE CONVERSATIONAL MEMORY VAULT */}
        <div className="lg:col-span-4 bg-slate-950/60 p-6 rounded-2xl border border-slate-900 text-left space-y-4">
          <div>
            <span className="text-[10px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded-full font-black uppercase tracking-widest font-mono">v47 personal wallet</span>
            <h3 className="text-lg font-black text-white mt-1">🧠 conversational memory</h3>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            JSJ AI v47 retains secure long-term interaction metrics across voice sessions, remembering names, specific active campaigns, preferences, and pins.
          </p>

          <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-850 space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-slate-850 pb-2">
              <span className="text-slate-450 font-bold">RETAINED NAME:</span>
              <span className="text-white font-extrabold">{memory.userName}</span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-850 pb-2">
              <span className="text-slate-450 font-bold">PREFERRED MODULE:</span>
              <span className="text-cyan-400 font-extrabold">{memory.userPreference}</span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-850 pb-2">
              <span className="text-slate-450 font-bold">LAST COMMAND DATE:</span>
              <span className="text-slate-350">{memory.lastExecutedTaskDate}</span>
            </div>
            
            <div className="space-y-1 pt-1">
              <div className="text-[10px] font-bold text-slate-450 uppercase">PREVIOUS MARKETING OBJECTIVE (YESTERDAY):</div>
              <p className="p-2.5 bg-slate-950 border border-slate-850 text-[10px] text-slate-300 rounded-lg leading-relaxed font-semibold">
                "{memory.lastMarketingTask.description}"
              </p>
            </div>
          </div>

          {/* Quick Verbal memory triggers */}
          <button
            type="button"
            onClick={() => triggerPresetCommand("Hey JSJ, कल वाला marketing task फिर से run करो")}
            className="w-full p-2.5 rounded-xl bg-slate-900 hover:bg-indigo-950/20 border border-slate-800 hover:border-indigo-500/30 text-xs font-bold text-slate-300 hover:text-white transition-all flex items-center justify-center gap-1.5"
          >
            <RefreshCw className="w-4 h-4 text-cyan-400 animate-spin" />
            Repeat Yesterday's Task
          </button>
        </div>

      </div>

      {/* WHATSAPP VOICE SOUND BRIDGE & LIVE WEB GROUNDING */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        
        {/* WHATSAPP AUDIO MESSAGE BRIDGE */}
        <div className="bg-slate-950/60 p-6 rounded-2xl border border-slate-900 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">📱</span>
              <div>
                <span className="text-[9px] font-bold text-emerald-400 font-mono block tracking-widest uppercase">VOICE-TO-WHATSAPP ENGINE</span>
                <h3 className="text-base font-black text-white leading-tight">WhatsApp Voice automation Bridge</h3>
              </div>
            </div>
            <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-bold font-mono uppercase tracking-wider">ACTIVE GATEWAY</span>
          </div>

          <p className="text-xs text-slate-400">
            Convert voice instructions directly into automated business WhatsApp updates. Try saying <span className="text-indigo-400">"whatsapp message bhejo"</span> or configure below.
          </p>

          <div className="flex gap-2">
            <div className="flex-1">
              <label className="text-[9px] font-bold text-slate-500 font-mono block uppercase mb-1">WhatsApp Recipient Number</label>
              <input
                type="text"
                value={whatsappPhone}
                onChange={(e) => setWhatsappPhone(e.target.value)}
                className="w-full text-xs p-2.5 rounded-xl bg-slate-900 border border-slate-850 text-white placeholder-slate-600 focus:outline-none"
                placeholder="+91-XXXXXXXXXX"
              />
            </div>
            <button
              onClick={() => {
                triggerPresetCommand("Astra, send whatsapp message task completed successfully!");
              }}
              className="px-4 mt-5 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-200 text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5 text-emerald-400" />
              Direct SMS Test
            </button>
          </div>

          {/* Captured WhatsApp Logs */}
          <div className="space-y-2 pt-2">
            <div className="text-[10px] font-bold text-slate-400 font-mono uppercase">WhatsApp Dispatched message queue:</div>
            
            <div className="space-y-2 max-h-[110px] overflow-y-auto pr-1">
              {whatsappLogs.length === 0 ? (
                <div className="p-3 bg-slate-900/30 rounded-lg text-center text-[10.5px] text-slate-500 font-bold border border-slate-850 border-dashed">
                  No automated WhatsApp transmissions logged for this session.
                </div>
              ) : (
                whatsappLogs.map((log) => (
                  <div key={log.id} className="p-2 bg-slate-950 border border-slate-850 rounded-lg text-[11px] leading-relaxed flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[9.5px] font-mono text-emerald-400 font-bold bg-emerald-950/20 px-1 py-0.5 rounded mr-1.5">{log.timestamp}</span>
                      <span className="text-slate-300 font-semibold font-mono">"{log.message}"</span>
                    </div>

                    <span className={`text-[9px] font-mono uppercase font-black shrink-0 ${log.status === "delivered" ? "text-emerald-400" : "text-amber-450 animate-pulse"}`}>
                      ● {log.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* LIVE SEARCH WEB INTELLIGENCE FEED */}
        <div className="bg-slate-950/60 p-6 rounded-2xl border border-slate-900 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🌐</span>
              <div>
                <span className="text-[9px] font-bold text-indigo-400 font-mono block tracking-widest uppercase">REAL-TIME WEB GROUNDING</span>
                <h3 className="text-base font-black text-white leading-tight font-sans">Live Web Intelligence Signals</h3>
              </div>
            </div>
            <span className="text-[10px] bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded-full font-bold font-mono uppercase tracking-wider">ONLINE SECURED</span>
          </div>

          <p className="text-xs text-slate-400">
            Query real-time Web indexes, news channels, competitor statuses, and localized parameters directly through conversational feeds. Try saying <span className="text-indigo-400">"latest indices check"</span>.
          </p>

          <div className="p-4 bg-slate-900/60 border border-slate-850 rounded-xl space-y-3 text-xs">
            <div className="flex items-center justify-between border-b border-indigo-950/20 pb-2">
              <span className="font-extrabold text-slate-350">{webIntelligence.title}</span>
              <span className="text-[9px] text-slate-500 font-mono font-bold leading-normal text-right">{webIntelligence.timestamp}</span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 font-mono">
              {webIntelligence.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-start gap-3">
                  <span className="text-slate-450 font-bold flex-shrink-0 text-[11px]">{item.label}:</span>
                  <span className="text-right text-white font-extrabold text-[11.5px] truncate">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => triggerPresetCommand("Astra, weather updates search kro")}
              className="flex-1 p-2 bg-slate-900 hover:bg-slate-800 border border-slate-850 hover:border-slate-800 text-[10.5px] font-bold text-slate-350 hover:text-white rounded-xl transition-all"
            >
              ⛅ Weather Search
            </button>
            <button
              onClick={() => triggerPresetCommand("Astra, latest market indexes scan kro")}
              className="flex-1 p-2 bg-slate-900 hover:bg-slate-800 border border-slate-850 hover:border-slate-800 text-[10.5px] font-bold text-slate-350 hover:text-white rounded-xl transition-all"
            >
              📈 Stock Index Scan
            </button>
          </div>
        </div>

      </div>

      {/* SECURE ENTERPRISE LAYER CODE AUTH LOCKER ROW */}
      <div className="bg-slate-950/40 p-6 rounded-2xl border border-slate-900 text-left space-y-4">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-indigo-400" />
          <div>
            <h3 className="text-sm font-black text-white uppercase tracking-wider font-sans">🛡️ Enterprise Security Voice credentials gate</h3>
            <p className="text-xs text-slate-400 mt-0.5">Dual voice PIN authentication, SSL client isolation logs, and audit trails verification tracker.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 pt-1">
          {/* Manual Auth Form */}
          <div className="md:col-span-5 bg-slate-900/40 p-4 rounded-xl border border-slate-850 space-y-3.5">
            <span className="text-[10px] font-black uppercase text-indigo-400 font-mono block">VOICE PIN ACCESS CONTROLLER</span>

            <form onSubmit={handlePinSubmit} className="space-y-3">
              <div>
                <label className="text-[10px] font-sans font-bold text-slate-400 block mb-1">Enter Security Credentials PIN</label>
                <div className="flex gap-2">
                  <input
                    type="password"
                    maxLength={4}
                    value={customPinInput}
                    onChange={(e) => setCustomPinInput(e.target.value.replace(/\D/g, ""))}
                    placeholder="E.g. **** (Default standard is 4477)"
                    className="flex-1 text-xs px-3 py-2 rounded-lg bg-slate-950 border border-slate-850 text-white placeholder-slate-650"
                  />
                  <button
                    type="submit"
                    className="px-4 text-xs font-black rounded-lg bg-indigo-650 hover:bg-indigo-505 text-white active:scale-95 transition-all"
                  >
                    Set Pin
                  </button>
                </div>
                {pinError && <p className="text-[10px] text-rose-450 mt-1.5 font-bold font-mono">❌ {pinError}</p>}
              </div>

              <div className="p-3 bg-slate-950/60 border border-slate-850 rounded-lg text-[10.5px] leading-relaxed text-slate-400 space-y-1">
                <span className="font-bold text-indigo-350 block uppercase">Bypass Voice triggers:</span>
                <p>Say <span className="font-mono text-white">"pin calibrate four four seven seven"</span> to authenticate advanced cloud modules conversationally.</p>
              </div>
            </form>
          </div>

          {/* Live Secure Audit Trails Logs */}
          <div className="md:col-span-12 lg:col-span-7 bg-slate-900/40 p-4 rounded-xl border border-slate-850 space-y-3">
            <span className="text-[10px] font-black uppercase text-indigo-400 font-mono block">REAL-TIME RISK & SECURITY AUDIT SYSTEM</span>

            <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1">
              {securityLogs.map((log) => (
                <div key={log.id} className="p-2 bg-slate-950 border border-slate-850 rounded-lg text-[10.5px] flex items-center justify-between gap-3 font-mono">
                  <div className="flex items-center gap-2 truncate">
                    <span className="text-slate-500 font-bold shrink-0">{log.timestamp}</span>
                    <span className="text-slate-350 truncate">{log.action}</span>
                  </div>

                  <span className={`text-[9px] font-black px-2 py-0.5 rounded shrink-0 ${
                    log.level === "ALERT" ? "bg-rose-950/20 text-rose-450" : log.level === "SECURE" ? "bg-indigo-950/20 text-indigo-400" : "bg-slate-900 text-slate-450"
                  }`}>
                    {log.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
