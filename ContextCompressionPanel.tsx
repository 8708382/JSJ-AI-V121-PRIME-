import React, { useState, useEffect } from "react";
import {
  Brain,
  Zap,
  CheckCircle2,
  ListTodo,
  Sliders,
  Sparkles,
  ArrowRight,
  TrendingDown,
  RefreshCw,
  FileText,
} from "lucide-react";
import { CompressedContext } from "../../shared/types/v110_4";
import { V110_4_Service } from "../../services/v110_4_Service";

interface Props {
  theme: "dark" | "light";
}

export default function ContextCompressionPanel({ theme }: Props) {
  const [history, setHistory] = useState<CompressedContext[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeContext, setActiveContext] = useState<CompressedContext | null>(null);
  const [simulating, setSimulating] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const items = await V110_4_Service.getCompressionHistory();
      setHistory(items);
      if (items.length > 0 && !activeContext) {
        setActiveContext(items[0]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSimulate1000Messages = async () => {
    setSimulating(true);
    try {
      // Simulate large 1000 message corpus distillation
      const mock1000Messages: string[] = [
        "User: Hi JSJ, please always respond in short Hinglish on Android.",
        "JSJ: Roger that, Hinglish default set.",
        "User: We decided to deploy V110.4 with strict Emergency Kill Switch.",
        "JSJ: Confirmed. Kill switch will revoke all active capability tokens.",
        "User: Please remind me: Android Background WorkManager task is pending for tomorrow.",
        "User: Ensure database uses Knowledge Graph schema.",
        "User: Preference: Never execute high-risk terminal commands without Simulation dry-run.",
        "User: Key decision: Encryption keys stay strictly on-device in Sovereign Vault.",
      ];
      // Expand with synthetic messages
      for (let i = 1; i <= 992; i++) {
        mock1000Messages.push(`Msg #${i}: Context synchronization heartbeat acknowledgment.`);
      }

      const compressed = await V110_4_Service.compressMessages(mock1000Messages);
      setHistory([compressed, ...history]);
      setActiveContext(compressed);
    } catch (err) {
      console.error(err);
    } finally {
      setSimulating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div
        className={`p-6 rounded-2xl border transition-all ${
          theme === "dark"
            ? "bg-gradient-to-r from-slate-900 via-indigo-950/20 to-slate-900 border-indigo-800/40 shadow-xl"
            : "bg-gradient-to-r from-white via-indigo-50 to-white border-indigo-200 shadow-sm"
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white shadow-xl shadow-indigo-500/20">
              <Brain className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  CONTEXT COMPRESSION ENGINE (V110.4)
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  ~80% TOKEN REDUCTION
                </span>
              </div>
              <h2 className="text-xl font-black tracking-tight mt-1 text-white">
                Long-Session Context Distillation
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                Solves context window degradation. Automatically parses lengthy conversations into verified architectural facts, binding decisions, open commitments, and interaction preferences.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-center">
            <button
              id="btn-compress-1000"
              onClick={handleSimulate1000Messages}
              disabled={simulating}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-all shadow-lg shadow-indigo-600/20 disabled:opacity-50"
            >
              <Zap className="w-4 h-4" />
              <span>{simulating ? "Compressing 1,000 Msgs..." : "Compress 1,000 Messages"}</span>
            </button>
            <button
              onClick={loadData}
              className="p-2.5 rounded-xl border border-slate-700 bg-slate-900 text-slate-300 hover:text-white"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      {activeContext && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl border bg-slate-900/80 border-slate-800 space-y-1">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Token Savings</span>
              <TrendingDown className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-black text-emerald-400">
              {activeContext.savingsPercentage}%
            </div>
            <div className="text-[10px] text-slate-500">
              Reduced from {activeContext.originalTokens} to {activeContext.compressedTokens} tokens
            </div>
          </div>

          <div className="p-4 rounded-xl border bg-slate-900/80 border-slate-800 space-y-1">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Original Conversation</span>
              <FileText className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="text-2xl font-black text-white">
              {activeContext.originalMessageCount} Msgs
            </div>
            <div className="text-[10px] text-slate-500">Parsed across full session history</div>
          </div>

          <div className="p-4 rounded-xl border bg-slate-900/80 border-slate-800 space-y-1">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Decisions & Facts</span>
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-2xl font-black text-cyan-300">
              {activeContext.decisions.length + activeContext.facts.length}
            </div>
            <div className="text-[10px] text-slate-500">Extracted and pinned to working memory</div>
          </div>

          <div className="p-4 rounded-xl border bg-slate-900/80 border-slate-800 space-y-1">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Open Tasks</span>
              <ListTodo className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl font-black text-amber-300">
              {activeContext.openTasks.length}
            </div>
            <div className="text-[10px] text-slate-500">Unresolved obligations tracked</div>
          </div>
        </div>
      )}

      {/* Main Distilled Context Inspector */}
      {activeContext && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Categorized Pillars */}
          <div className="space-y-4">
            {/* 1. Important Facts */}
            <div className="p-4 rounded-xl border bg-slate-900/90 border-slate-800 space-y-2">
              <span className="text-xs font-mono font-bold uppercase text-indigo-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>1. Verified Facts ({activeContext.facts.length})</span>
              </span>
              <ul className="space-y-1.5">
                {activeContext.facts.map((fact, i) => (
                  <li key={i} className="text-xs text-slate-300 pl-3 border-l-2 border-indigo-500">
                    {fact}
                  </li>
                ))}
              </ul>
            </div>

            {/* 2. Decisions Made */}
            <div className="p-4 rounded-xl border bg-slate-900/90 border-slate-800 space-y-2">
              <span className="text-xs font-mono font-bold uppercase text-emerald-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>2. Binding Decisions ({activeContext.decisions.length})</span>
              </span>
              <ul className="space-y-1.5">
                {activeContext.decisions.map((dec, i) => (
                  <li key={i} className="text-xs text-slate-300 pl-3 border-l-2 border-emerald-500">
                    {dec}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            {/* 3. Open Tasks */}
            <div className="p-4 rounded-xl border bg-slate-900/90 border-slate-800 space-y-2">
              <span className="text-xs font-mono font-bold uppercase text-amber-300 flex items-center gap-1.5">
                <ListTodo className="w-3.5 h-3.5" />
                <span>3. Open Tasks ({activeContext.openTasks.length})</span>
              </span>
              <ul className="space-y-1.5">
                {activeContext.openTasks.map((t, i) => (
                  <li key={i} className="text-xs text-slate-300 pl-3 border-l-2 border-amber-500">
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* 4. User Preferences */}
            <div className="p-4 rounded-xl border bg-slate-900/90 border-slate-800 space-y-2">
              <span className="text-xs font-mono font-bold uppercase text-purple-300 flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5" />
                <span>4. User Preferences ({activeContext.userPreferences.length})</span>
              </span>
              <ul className="space-y-1.5">
                {activeContext.userPreferences.map((pref, i) => (
                  <li key={i} className="text-xs text-slate-300 pl-3 border-l-2 border-purple-500">
                    {pref}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
