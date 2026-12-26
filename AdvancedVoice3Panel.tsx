import React, { useState, useEffect } from "react";
import { 
  Mic, MicOff, Volume2, PauseCircle, PlayCircle, Split, 
  Sparkles, CheckCircle2, MessageSquare, RefreshCw, Send, 
  ArrowRight, ShieldCheck, Zap, AlertCircle
} from "lucide-react";
import { VoiceInteractionState, SplitCommand } from "../../shared/types/v110_3";
import { V110_3_Service } from "../../services/v110_3_Service";

interface Props {
  theme: "dark" | "light";
}

export default function AdvancedVoice3Panel({ theme }: Props) {
  const [voiceState, setVoiceState] = useState<VoiceInteractionState | null>(null);
  const [multiPrompt, setMultiPrompt] = useState("Torch on karo, battery check karo aur Sohil ko update bhejo");
  const [splitResult, setSplitResult] = useState<SplitCommand[]>([]);
  const [followupInput, setFollowupInput] = useState("Ab band kar do");
  const [followupResponse, setFollowupResponse] = useState<string | null>(null);
  const [interruptLog, setInterruptLog] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const loadState = async () => {
    try {
      const state = await V110_3_Service.getVoiceState();
      setVoiceState(state);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadState();
    // Run an initial split demo
    handleRunSplit("Torch on karo, battery check karo aur Sohil ko update bhejo");
  }, []);

  const handleInterrupt = async (phrase: string = "Ruko JSJ, pehle ye suno...") => {
    try {
      const res = await V110_3_Service.triggerVoiceInterrupt(phrase);
      setInterruptLog(res.result.interruptionTriggered 
        ? `🚨 Interrupted! AI halted speech stream. Context preserved: "${res.result.activeContextVariable}". State is now READY.`
        : "No interruption needed."
      );
      loadState();
    } catch (err) {
      console.error(err);
    }
  };

  const handleRunSplit = async (promptText: string) => {
    if (!promptText.trim()) return;
    setLoading(true);
    try {
      const commands = await V110_3_Service.splitVoiceCommands(promptText);
      setSplitResult(commands);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFollowup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!followupInput.trim()) return;
    try {
      const res = await V110_3_Service.resolveContextualVoice(followupInput);
      setFollowupResponse(`Resolved: "${res.resolvedPrompt}" (Contextual variable linked: ${res.wasContextual ? "YES" : "NO"})`);
      loadState();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className={`p-6 rounded-2xl border transition-all ${
        theme === "dark"
          ? "bg-gradient-to-r from-slate-900 via-rose-950/30 to-slate-900 border-rose-800/40 shadow-xl"
          : "bg-gradient-to-r from-white via-rose-50 to-white border-rose-200 shadow-sm"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center text-white shadow-lg shadow-rose-500/20">
              <Mic className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-500/30">
                  VOICE INTELLIGENCE 3.0
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-400 text-slate-950">
                  LIVE INTERRUPT & CONTEXT PIPELINE
                </span>
              </div>
              <h2 className="text-xl font-black tracking-tight mt-1 text-white">
                Conversational Sovereign Voice Core
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                Natural interruption ("Ruko JSJ"), anaphoric follow-up memory resolution ("Ab band kar do"), and multi-command sentence decomposition into execution DAGs.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-rose-300">
              <span className={`w-2 h-2 rounded-full ${voiceState?.isSpeaking ? "bg-rose-500 animate-ping" : "bg-emerald-400"}`} />
              <span>{voiceState?.isSpeaking ? "AI SPEAKING" : "LISTENING READY"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Feature 1: Natural Interruption Tester */}
      <div className={`p-5 rounded-2xl border ${
        theme === "dark" ? "bg-slate-900/90 border-slate-800" : "bg-white border-zinc-200 shadow-sm"
      }`}>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-2">
            <PauseCircle className="w-4 h-4" />
            <span>1. Natural Interruption Engine ("Ruko JSJ... / Stop Bhai")</span>
          </h3>
          <span className="text-[10px] font-mono text-slate-400">Zero-Latency Audio Stream Abort</span>
        </div>

        <p className="text-xs text-slate-300 mb-3">
          Test real-time barge-in. When user interrupts mid-sentence, the system instantly truncates TTS output, shifts attention buffer, and responds without requiring a re-wake gesture.
        </p>

        {interruptLog && (
          <div className="p-3 mb-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 font-mono flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{interruptLog}</span>
          </div>
        )}

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => handleInterrupt("Ruko JSJ, pehle battery batao")}
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow flex items-center gap-2 transition-all"
          >
            <PauseCircle className="w-4 h-4" />
            <span>Trigger: "Ruko JSJ, pehle battery batao"</span>
          </button>
          <button
            onClick={() => handleInterrupt("Wait, stop right there")}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center gap-2 transition-all"
          >
            <MicOff className="w-4 h-4 text-slate-400" />
            <span>Trigger: "Wait, stop right there"</span>
          </button>
        </div>
      </div>

      {/* Feature 2: Contextual Follow-up (Anaphora Resolver) */}
      <div className={`p-5 rounded-2xl border ${
        theme === "dark" ? "bg-slate-900/90 border-slate-800" : "bg-white border-zinc-200 shadow-sm"
      }`}>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            <span>2. Contextual Follow-up Resolver (Anaphora & Pronouns)</span>
          </h3>
          <span className="text-[10px] font-mono text-slate-400">
            Active Object: "{voiceState?.activeContextVariable?.targetEntity || "flashlight"}"
          </span>
        </div>

        <p className="text-xs text-slate-300 mb-3">
          If user said: <span className="text-emerald-400 font-bold">"Torch on karo"</span>, saying <span className="text-amber-300 font-bold">"Ab band kar do"</span> or <span className="text-amber-300 font-bold">"Iski intensity badhao"</span> will automatically infer target entity without asking user to repeat.
        </p>

        {followupResponse && (
          <div className="p-3 mb-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 font-mono">
            {followupResponse}
          </div>
        )}

        <form onSubmit={handleFollowup} className="flex gap-2">
          <input
            type="text"
            value={followupInput}
            onChange={(e) => setFollowupInput(e.target.value)}
            placeholder="e.g. Ab band kar do / Iska color change karo"
            className="flex-grow px-4 py-2.5 rounded-xl text-xs bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-400 font-mono"
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-bold text-xs shadow flex items-center gap-1.5 hover:opacity-90 transition-all"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Resolve Intent</span>
          </button>
        </form>
      </div>

      {/* Feature 3: Multi-Command Voice Execution DAG */}
      <div className={`p-5 rounded-2xl border ${
        theme === "dark" ? "bg-slate-900/90 border-slate-800" : "bg-white border-zinc-200 shadow-sm"
      }`}>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
            <Split className="w-4 h-4" />
            <span>3. Multi-Command Sentence Decomposition into DAG</span>
          </h3>
          <span className="text-[10px] font-mono text-slate-400">Natural Hinglish & English Conjunction Parsing</span>
        </div>

        <div className="flex gap-2 mb-3">
          <input
            type="text"
            value={multiPrompt}
            onChange={(e) => setMultiPrompt(e.target.value)}
            placeholder="e.g. Torch on karo, battery check karo aur Sohil ko update bhejo"
            className="flex-grow px-4 py-2.5 rounded-xl text-xs bg-slate-950 border border-slate-800 text-slate-100 font-mono"
          />
          <button
            onClick={() => handleRunSplit(multiPrompt)}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xs shadow flex items-center gap-2 hover:opacity-90 transition-all"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>Split & Schedule</span>
          </button>
        </div>

        {/* Split DAG Output Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
          {splitResult.map((cmd) => (
            <div key={cmd.id} className="p-3.5 rounded-xl bg-slate-950 border border-cyan-500/40 space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-cyan-500/20 text-cyan-300">
                  STEP #{cmd.executionOrder}
                </span>
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">
                  {cmd.actionType} ACTION
                </span>
              </div>
              <div className="font-bold text-xs text-white">{cmd.rawFragment}</div>
              <div className="text-[10px] font-mono text-slate-400">
                Action: <span className="text-cyan-400">{cmd.actionType}</span> • Status: {cmd.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
