import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, VolumeX, Sparkles, RefreshCw, AudioLines, Radio } from 'lucide-react';
import { FullDuplexVoiceMode } from './FullDuplexVoiceMode';

interface VoiceAssistantProps {
  onSpeakText: (text: string) => void;
  lang: 'en' | 'hi' | 'ur';
  onNewUserSpeech: (transcribedText: string) => Promise<string>;
}

export default function VoiceAssistant({ onSpeakText, lang, onNewUserSpeech }: VoiceAssistantProps) {
  const [activeVoiceTab, setActiveVoiceTab] = useState<'fullduplex' | 'classic'>('fullduplex');
  const [isActiveMode, setIsActiveMode] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isAiSpeaking, setIsAiSpeaking] = useState(false);
  const [wakeWordEnabled, setWakeWordEnabled] = useState(false);
  const [isListeningToQuery, setIsListeningToQuery] = useState(false);
  
  const [activeSpeechText, setActiveSpeechText] = useState("Tap 'Activate Orb' to start hands-free voice engine.");
  const [lastTranscript, setLastTranscript] = useState("");
  const [lastResponse, setLastResponse] = useState("");

  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);

  // Initialize Web Speech APIs
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = wakeWordEnabled;
      rec.interimResults = wakeWordEnabled;
      rec.lang = lang === 'hi' ? 'hi-IN' : lang === 'ur' ? 'ur-PK' : 'en-US';

      rec.onstart = () => {
        setIsListening(true);
        if (wakeWordEnabled) {
          setActiveSpeechText(
            lang === 'hi' 
              ? "Continuous Wake Word Mode active: Boliyen 'Hey JSJ'..." 
              : lang === 'ur'
              ? "Mohtaram Adaab! Wake word chalu hai: Farmaiye 'Hey JSJ'..." 
              : "Continuous Wake Word active: Say 'Hey JSJ'..."
          );
        } else {
          setActiveSpeechText(
            lang === 'hi' ? "Aapki aawaz sun raha hoon..." : 
            lang === 'ur' ? "Mohtaram, aapki mukaddas aawaz sun raha hoon..." : 
            "Listening for voice command..."
          );
        }
      };

      rec.onresult = async (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';
        
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }

        const combinedText = (finalTranscript || interimTranscript).toLowerCase().trim();

        // Check for "hey jsj" / "jsj" wake word trigger when the system is idling
        if (wakeWordEnabled && !isListeningToQuery && (combinedText.includes("hey jsj") || combinedText.includes("jsj") || combinedText.includes("hey jarves") || combinedText.includes("jarvis") || combinedText.includes("bataiye"))) {
          setIsListeningToQuery(true);
          const alertChime = lang === 'hi' 
            ? "Haan ji Sohil Sir! Main sun raha hoon, bataiye kya help chahiye?" 
            : lang === 'ur'
            ? "Ji huzoor! Adaab Sohil Sahib, main farmabardari ke liye hazir hoon. Farmaiye, kya khidmat karu?"
            : "Yes Boss! JSJ is listening. What can I do for you?";
          setActiveSpeechText(alertChime);
          speakOutLoud(alertChime);
          return;
        }

        // Dispatch when final user utterance is parsed
        if (finalTranscript && (!wakeWordEnabled || isListeningToQuery)) {
          setLastTranscript(finalTranscript);
          setActiveSpeechText(
            lang === 'hi' ? `Aapne kaha: "${finalTranscript}"` : 
            lang === 'ur' ? `Aapne farmaya: "${finalTranscript}"` : 
            `You said: "${finalTranscript}"`
          );
          setIsListening(false);
          setIsListeningToQuery(false);
          
          try {
            const responseReply = await onNewUserSpeech(finalTranscript);
            setLastResponse(responseReply);
            speakOutLoud(responseReply);
          } catch (err) {
            console.error(err);
            setActiveSpeechText("Error contacting JSJ gateway.");
          }
        }
      };

      rec.onerror = (err: any) => {
        console.warn("Speech recognition error:", err);
        if (err.error === 'no-speech') {
          if (!wakeWordEnabled) {
            setActiveSpeechText(lang === 'hi' ? "Koyi aawaz nahi mili. Dobara koshish karein." : "No speech detected. Click orb to retry.");
          }
        } else {
          setActiveSpeechText(`Voice transmission error: ${err.error || 'unknown'}`);
        }
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
        // In wake-word mode, restart continuous loop automatically 
        if (isActiveMode && wakeWordEnabled) {
          try {
            rec.start();
          } catch (e) {
            // ignores already started err
          }
        }
      };

      recognitionRef.current = rec;
    }

    if ('speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis;
    }

    return () => {
      if (recognitionRef.current) recognitionRef.current.abort();
      if (synthRef.current) synthRef.current.cancel();
    };
  }, [lang, wakeWordEnabled, isActiveMode, isListeningToQuery]);

  const toggleVoiceMode = () => {
    if (isActiveMode) {
      // Deactivate
      if (recognitionRef.current) recognitionRef.current.stop();
      if (synthRef.current) synthRef.current.cancel();
      setIsListening(false);
      setIsAiSpeaking(false);
      setIsActiveMode(false);
      setIsListeningToQuery(false);
      setActiveSpeechText("Voice Assistant mode paused.");
    } else {
      // Activate
      setIsActiveMode(true);
      const greeting = lang === 'hi' 
        ? "Namaste, main JSJ AI hoon. Main aapki kya sahayata kar sakti hoon?"
        : lang === 'ur'
        ? "Adaab Janab Sohil Sahib, main JSJ AI hoon. Main aapki kya khidmat kar sakti hoon?"
        : "Namaste! I am your JSJ AI voice assistant. What can I build for you today?";
      setActiveSpeechText(greeting);
      speakOutLoud(greeting);
    }
  };

  const startListening = () => {
    if (!recognitionRef.current) {
      alert("Your browser environment doesn't support Chrome/Edge SpeechRecognition.");
      return;
    }
    if (synthRef.current) synthRef.current.cancel(); // cancel any active speech
    setIsAiSpeaking(false);

    try {
      recognitionRef.current.start();
    } catch (e) {
      console.warn("Recognition already active", e);
    }
  };

  const speakOutLoud = (rawText: string) => {
    if (!synthRef.current) return;
    synthRef.current.cancel();

    // Clean up emojis/markdown tags for clean speech synthesis
    const textToSpeak = rawText.replace(/[*#_`~[\]]/g, "").substring(0, 150);
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = lang === 'hi' ? 'hi-IN' : lang === 'ur' ? 'ur-PK' : 'en-US';

    utterance.onstart = () => {
      setIsAiSpeaking(true);
      setActiveSpeechText(rawText);
    };

    utterance.onend = () => {
      setIsAiSpeaking(false);
      // Auto-restart listening for natural response loop after 500ms
      setTimeout(() => {
        if (isActiveMode && !isListening && !wakeWordEnabled) {
          startListening();
        }
      }, 700);
    };

    utterance.onerror = () => {
      setIsAiSpeaking(false);
    };

    synthRef.current.speak(utterance);
  };

  return (
    <div className="space-y-4">
      {/* Mode Switcher */}
      <div className="flex items-center justify-between p-1.5 rounded-2xl bg-slate-950/80 border border-slate-800">
        <button
          type="button"
          onClick={() => setActiveVoiceTab('fullduplex')}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition ${
            activeVoiceTab === 'fullduplex'
              ? 'bg-gradient-to-r from-cyan-500/25 to-blue-600/30 border border-cyan-400/50 text-cyan-300 shadow-[0_0_15px_rgba(0,229,255,0.3)]'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Radio className="w-3.5 h-3.5" /> Full-Duplex Spoken Voice
        </button>

        <button
          type="button"
          onClick={() => setActiveVoiceTab('classic')}
          className={`py-2 px-4 rounded-xl text-xs font-bold transition ${
            activeVoiceTab === 'classic'
              ? 'bg-slate-900 border border-slate-700 text-slate-200'
              : 'text-slate-500 hover:text-slate-300'
          }`}
        >
          Wake Word &amp; Presets
        </button>
      </div>

      {activeVoiceTab === 'fullduplex' ? (
        <FullDuplexVoiceMode userName="Sohil" />
      ) : (
        <div id="voice-assistant-mode" className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-4.5 space-y-4 shadow-xl text-center relative overflow-hidden">
          {/* Visual neon atmospheric background */}
          {isActiveMode && (
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-indigo-500/5 to-pink-500/5 backdrop-blur" />
          )}

          <div className="flex items-center justify-between text-left">
            <div className="flex items-center gap-2">
              <AudioLines className={`w-4 h-4 ${isActiveMode ? 'text-indigo-400 animate-pulse' : 'text-slate-400'}`} />
              <h4 className="font-extrabold text-slate-200 text-xs uppercase tracking-wider">
                Hands-Free Voice Assailant
              </h4>
            </div>
            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${
              isActiveMode 
                ? 'bg-indigo-900/30 border-indigo-500/30 text-indigo-400 animate-pulse' 
                : 'bg-slate-950 border-slate-850 text-slate-500'
            }`}>
              {isActiveMode ? 'ACTIVE ORB' : 'STANDBY'}
            </span>
          </div>

          <p className="text-[11px] text-slate-400 text-left leading-normal">
            Perfect for hands-free voice commands. Switch language choices anytime to toggle synthetic accents.
          </p>

      {/* Wake Word Toggler Switch */}
      <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950/60 border border-slate-850 text-left">
        <div className="space-y-0.5">
          <span className="text-[10px] font-extrabold text-indigo-400 block uppercase tracking-wide">🎙️ Wake Word Activation</span>
          <p className="text-[9px] text-slate-500 leading-none">Continuous background trigger ("Hey JSJ" or "JSJ")</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setWakeWordEnabled(!wakeWordEnabled);
            setIsListeningToQuery(false);
          }}
          className={`px-2.5 py-1.5 text-[9px] font-black rounded-lg border transition ${
            wakeWordEnabled 
              ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400 font-extrabold' 
              : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-400'
          }`}
        >
          {wakeWordEnabled ? 'WAKE ON' : 'STANDBY'}
        </button>
      </div>

      {/* Futuristic Animated Voice Orb */}
      <div className="py-8 flex flex-col items-center justify-center space-y-5 relative">
        <button
          onClick={toggleVoiceMode}
          className="relative group focus:outline-none"
          aria-label="Toggle JSJ 3D Orb Core"
        >
          {/* Main Container Core representing 3D holographic sphere */}
          <div className={`relative w-36 h-36 rounded-full flex items-center justify-center transition-all duration-700 shadow-2xl overflow-visible ${
            isActiveMode
              ? isListeningToQuery
                ? 'bg-gradient-to-tr from-amber-500/25 to-yellow-500/35 ring-12 ring-amber-500/20'
                : isListening
                ? 'bg-gradient-to-tr from-emerald-500/25 to-cyan-500/35 ring-12 ring-cyan-500/20 scale-105'
                : isAiSpeaking
                ? 'bg-gradient-to-tr from-pink-500/25 to-violet-500/35 ring-12 ring-pink-500/20 scale-105'
                : 'bg-gradient-to-tr from-indigo-600/25 to-purple-600/35 ring-8 ring-indigo-600/10'
              : 'bg-slate-950 border border-slate-800 hover:border-slate-700/80 hover:scale-105'
          }`}>
            
            {/* Outer Particle Orbit Rings (Rotating SVGs) */}
            {isActiveMode && (
              <>
                {/* Ring Layer 1 - Synaptic Processing Chain */}
                <svg className={`absolute inset-[-16px] w-[170px] h-[170px] pointer-events-none transition-transform duration-1000 ${
                  isListeningToQuery ? 'animate-spin' : isListening ? 'animate-pulse' : isAiSpeaking ? 'animate-bounce' : 'animate-[spin_12s_linear_infinite]'
                }`} viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="46" fill="none" stroke={isListeningToQuery ? '#f59e0b' : isListening ? '#06b6d4' : isAiSpeaking ? '#ec4899' : '#6366f1'} strokeWidth="1" strokeDasharray="6 14 3 8" opacity="0.4" />
                </svg>

                {/* Ring Layer 2 - Counter Rotating Harmonic Star Grid */}
                <svg className="absolute inset-[-24px] w-[186px] h-[186px] pointer-events-none animate-[spin_20s_linear_infinite_reverse]" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="48" fill="none" stroke={isListeningToQuery ? '#fbbf24' : isListening ? '#10b981' : isAiSpeaking ? '#8b5cf6' : '#a855f7'} strokeWidth="0.75" strokeDasharray="1 18" strokeLinecap="round" opacity="0.6" />
                </svg>

                {/* Harmonic Atmospheric Pulsating Halo */}
                <div className={`absolute inset-0 rounded-full transition-all duration-1000 ${
                  isListeningToQuery 
                    ? 'bg-amber-400/25 blur-xl scale-125 animate-pulse' 
                    : isListening 
                    ? 'bg-cyan-400/20 blur-xl scale-120 animate-pulse' 
                    : isAiSpeaking 
                    ? 'bg-pink-400/20 blur-xl scale-120' 
                    : 'bg-indigo-500/10 blur-lg scale-105'
                }`} />
              </>
            )}

            {/* Central Holographic Multi-Shade Orb Core */}
            <div className={`w-28 h-28 rounded-full relative flex items-center justify-center transition-all overflow-hidden ${
              isActiveMode
                ? isListeningToQuery
                  ? 'bg-radial from-amber-400 via-amber-600 to-transparent shadow-[inset_0_0_20px_rgba(245,158,11,0.6)] animate-pulse'
                  : isListening
                  ? 'bg-radial from-cyan-400 via-emerald-600 to-transparent shadow-[inset_0_0_20px_rgba(6,182,212,0.6)]'
                  : isAiSpeaking
                  ? 'bg-radial from-pink-400 via-violet-600 to-transparent shadow-[inset_0_0_20px_rgba(236,72,153,0.6)]'
                  : 'bg-radial from-indigo-500 via-indigo-950 to-transparent shadow-[inset_0_0_15px_rgba(99,102,241,0.4)]'
                : 'bg-slate-900 border border-slate-800'
            }`}>
              {/* Internal spinning nebulas */}
              {isActiveMode && (
                <div className={`absolute inset-0 opacity-40 mix-blend-screen animate-[spin_8s_linear_infinite] ${
                  isListeningToQuery ? 'bg-gradient-to-tr from-amber-500 via-yellow-400 to-red-500' :
                  isListening ? 'bg-gradient-to-tr from-cyan-400 via-teal-300 to-blue-500' :
                  isAiSpeaking ? 'bg-gradient-to-tr from-pink-500 via-purple-400 to-red-400' :
                  'bg-gradient-to-tr from-indigo-600 via-slate-900 to-purple-600'
                }`} />
              )}

              {/* Glowing Icon state */}
              <div className="z-20 text-white flex flex-col items-center justify-center space-y-1 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
                {isActiveMode ? (
                  isListeningToQuery ? (
                    <Sparkles className="w-9 h-9 text-amber-300 animate-spin" style={{ animationDuration: '6s' }} />
                  ) : isListening ? (
                    <Mic className="w-9 h-9 text-cyan-200 animate-bounce" />
                  ) : isAiSpeaking ? (
                    <Volume2 className="w-9 h-9 text-pink-200 animate-pulse" />
                  ) : (
                    <AudioLines className="w-9 h-9 text-indigo-200 animate-pulse" />
                  )
                ) : (
                  <MicOff className="w-9 h-9 text-slate-500 group-hover:text-slate-400 transition-colors" />
                )}

                <span className={`text-[8px] font-black tracking-widest uppercase transition-colors px-1.5 py-0.5 rounded bg-black/40 backdrop-blur-sm ${
                  isListeningToQuery ? 'text-amber-400 font-extrabold' : isListening ? 'text-teal-300' : isAiSpeaking ? 'text-pink-300' : 'text-indigo-300'
                }`}>
                  {isActiveMode ? (isListeningToQuery ? 'BOSS ALERT' : isListening ? 'RECEIVING' : isAiSpeaking ? 'SPEAKING' : 'JSJ v3 LIVE') : 'WAKE JSJ'}
                </span>
              </div>
            </div>
          </div>
        </button>

        {isActiveMode && (
          <div className="flex gap-2.5 z-10">
            <button
              onClick={startListening}
              disabled={isListening}
              className="px-3.5 py-1.5 bg-slate-950 border border-slate-850 hover:bg-slate-900 rounded-xl text-[10px] text-slate-200 font-bold flex items-center gap-1.5 transition active:scale-95 shadow-lg shadow-black/80 hover:border-slate-700"
            >
              <Mic className="w-3.5 h-3.5 text-indigo-400" /> Listen Prompt
            </button>
            <button
              onClick={() => speakOutLoud(activeSpeechText)}
              className="px-3.5 py-1.5 bg-slate-950 border border-slate-850 hover:bg-slate-900 rounded-xl text-[10px] text-slate-200 font-bold flex items-center gap-1.5 transition active:scale-95 shadow-lg shadow-black/80 hover:border-slate-700"
            >
              <Volume2 className="w-3.5 h-3.5 text-pink-400" /> Speak Last
            </button>
          </div>
        )}
      </div>

      {/* Glowing subtitles preview monitor */}
      <div className="bg-slate-950/80 rounded-xl border border-slate-855/80 p-3 min-h-[64px] flex items-center justify-center flex-col justify-center">
        <span className="text-[9px] font-mono font-bold uppercase text-indigo-505 tracking-widest pb-1 self-start block">Subtitles</span>
        <p className="text-[11px] font-sans font-medium text-slate-200 leading-normal">
          {activeSpeechText}
        </p>
      </div>
    </div>
    )}
  </div>
);
}
