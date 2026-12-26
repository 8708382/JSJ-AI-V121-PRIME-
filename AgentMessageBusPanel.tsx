import React, { useState, useEffect } from "react";
import { 
  Radio, Send, RefreshCw, Sparkles, MessageSquare, 
  ArrowRight, ShieldCheck, Terminal, Cpu, Bot
} from "lucide-react";
import { AgentMessage, AgentMessageType } from "../../shared/types/jsj";
import { messagingService } from "../../services/v110_2_Service";

interface AgentMessageBusPanelProps {
  theme: "light" | "dark";
}

export default function AgentMessageBusPanel({ theme }: AgentMessageBusPanelProps) {
  const [messages, setMessages] = useState<AgentMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [fromAgent, setFromAgent] = useState("coding");
  const [toAgent, setToAgent] = useState("research");
  const [msgType, setMsgType] = useState<AgentMessageType>("request");
  const [msgPayload, setMsgPayload] = useState('{\n  "query": "Requesting security policy review for Android telephony bridge",\n  "priority": "HIGH"\n}');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const res = await messagingService.getMessages();
      if (res.success) {
        setMessages(res.messages || []);
      }
    } catch (err: any) {
      console.error("Fetch messages failed:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleSendMessage = async () => {
    try {
      let parsedPayload: any;
      try {
        parsedPayload = JSON.parse(msgPayload);
      } catch {
        parsedPayload = { text: msgPayload };
      }

      const res = await messagingService.sendMessage({
        taskId: "TASK-11042",
        from: fromAgent,
        to: toAgent,
        type: msgType,
        payload: parsedPayload
      });

      if (res.success) {
        setStatusMsg(`Enveloped message [${res.message.id}] dispatched successfully from ${fromAgent} to ${toAgent}!`);
        fetchMessages();
        setTimeout(() => setStatusMsg(null), 4000);
      }
    } catch (err: any) {
      setStatusMsg(`Dispatch error: ${err.message}`);
    }
  };

  const isDark = theme === "dark";

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className={`p-5 rounded-2xl border ${
        isDark ? "bg-slate-900/90 border-slate-800" : "bg-white border-zinc-200"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center border border-purple-500/30">
              <Radio className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-black tracking-tight">Agent Messaging Protocol (AMP)</h2>
                <span className="px-2 py-0.5 text-[10px] font-black uppercase rounded bg-purple-400/20 text-purple-400 border border-purple-400/30">
                  Standardized Envelope
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Peer-to-peer and broadcast messaging bus between specialist agents with structured payloads, handoff tokens, and audit signatures.
              </p>
            </div>
          </div>

          <button
            onClick={fetchMessages}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
              isDark ? "bg-slate-800 hover:bg-slate-700 text-slate-300" : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700"
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
        </div>

        {statusMsg && (
          <div className="mt-4 p-3 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-medium flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>{statusMsg}</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Envelope Dispatcher */}
        <div className={`p-5 rounded-2xl border space-y-4 ${
          isDark ? "bg-slate-900/80 border-slate-800" : "bg-white border-zinc-200"
        }`}>
          <div className="flex items-center gap-2 text-sm font-black text-purple-400">
            <Send className="w-4 h-4" />
            <span>Dispatch Agent Envelope</span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-slate-400 mb-1 font-bold">From Agent</label>
                <select
                  value={fromAgent}
                  onChange={(e) => setFromAgent(e.target.value)}
                  className={`w-full p-2.5 rounded-xl border text-xs font-mono ${
                    isDark ? "bg-slate-950 border-slate-800 text-slate-200" : "bg-zinc-50 border-zinc-200 text-zinc-800"
                  }`}
                >
                  <option value="orchestrator">Orchestrator</option>
                  <option value="coding">Coding Agent</option>
                  <option value="research">Research Agent</option>
                  <option value="device">Device Agent</option>
                  <option value="business">Business Agent</option>
                  <option value="image">Image Agent</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-bold">To Agent</label>
                <select
                  value={toAgent}
                  onChange={(e) => setToAgent(e.target.value)}
                  className={`w-full p-2.5 rounded-xl border text-xs font-mono ${
                    isDark ? "bg-slate-950 border-slate-800 text-slate-200" : "bg-zinc-50 border-zinc-200 text-zinc-800"
                  }`}
                >
                  <option value="*">All (* Broadcast)</option>
                  <option value="research">Research Agent</option>
                  <option value="coding">Coding Agent</option>
                  <option value="device">Device Agent</option>
                  <option value="business">Business Agent</option>
                  <option value="image">Image Agent</option>
                  <option value="orchestrator">Orchestrator</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-slate-400 mb-1 font-bold">Message Envelope Type</label>
              <div className="grid grid-cols-3 gap-1.5">
                {(["request", "result", "error", "handoff", "broadcast"] as AgentMessageType[]).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setMsgType(type)}
                    className={`py-1.5 px-2 rounded-lg text-[10px] font-mono font-bold uppercase border transition ${
                      msgType === type
                        ? "bg-purple-500/20 border-purple-500/40 text-purple-300"
                        : isDark
                        ? "bg-slate-950 border-slate-800 text-slate-400"
                        : "bg-zinc-50 border-zinc-200 text-zinc-600"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-slate-400 mb-1 font-bold">JSON Envelope Payload</label>
              <textarea
                value={msgPayload}
                onChange={(e) => setMsgPayload(e.target.value)}
                rows={5}
                className={`w-full p-2.5 rounded-xl border text-xs font-mono resize-none ${
                  isDark ? "bg-slate-950 border-slate-800 text-slate-200" : "bg-zinc-50 border-zinc-200 text-zinc-800"
                }`}
              />
            </div>

            <button
              onClick={handleSendMessage}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white font-black text-xs shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Transmit Envelope</span>
            </button>
          </div>
        </div>

        {/* Live Message Stream */}
        <div className={`lg:col-span-2 p-5 rounded-2xl border space-y-4 ${
          isDark ? "bg-slate-900/80 border-slate-800" : "bg-white border-zinc-200"
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-black text-slate-100">
              <Bot className="w-4 h-4 text-purple-400" />
              <span>Inter-Agent Message Bus Log ({messages.length})</span>
            </div>
            <span className="text-[11px] font-mono text-slate-400">Low-latency In-Memory Bus</span>
          </div>

          {messages.length === 0 ? (
            <div className="text-center py-12 text-slate-500 space-y-2">
              <Radio className="w-8 h-8 mx-auto text-purple-400 opacity-40 animate-pulse" />
              <p className="text-xs font-bold text-slate-300">Listening for Agent Envelopes...</p>
              <p className="text-[11px] text-slate-400">Agent messages automatically exchange during multi-step orchestration workflows.</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`p-3.5 rounded-xl border transition ${
                    isDark ? "bg-slate-950/70 border-slate-800" : "bg-zinc-50 border-zinc-200"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold">
                      <span className="text-purple-300">{msg.from}</span>
                      <ArrowRight className="w-3 h-3 text-slate-500" />
                      <span className="text-cyan-300">{msg.to}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-black uppercase ${
                        msg.type === "request" 
                          ? "bg-cyan-500/20 text-cyan-300"
                          : msg.type === "result"
                          ? "bg-emerald-500/20 text-emerald-300"
                          : msg.type === "handoff"
                          ? "bg-amber-500/20 text-amber-300"
                          : msg.type === "error"
                          ? "bg-rose-500/20 text-rose-300"
                          : "bg-purple-500/20 text-purple-300"
                      }`}>
                        {msg.type}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500">
                        {new Date(msg.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                  </div>

                  <pre className={`p-2.5 rounded-lg text-[11px] font-mono overflow-x-auto ${
                    isDark ? "bg-slate-950 border border-slate-900 text-slate-300" : "bg-white border border-zinc-200 text-zinc-800"
                  }`}>
                    {typeof msg.payload === "object" ? JSON.stringify(msg.payload, null, 2) : String(msg.payload)}
                  </pre>

                  {msg.signature && (
                    <div className="text-[9px] font-mono text-slate-500 mt-1.5 truncate">
                      Signature: {msg.signature}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
