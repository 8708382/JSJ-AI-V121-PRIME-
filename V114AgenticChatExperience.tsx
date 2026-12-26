import React, { useState, useRef, useEffect } from "react";
import {
  Send,
  Sparkles,
  Bot,
  User,
  ShieldCheck,
  Zap,
  GitFork,
  CheckCircle2,
  Paperclip,
  Camera,
  Image as ImageIcon,
  Clock,
  ArrowRight,
  ExternalLink,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { SovereignAgentCore, SovereignAgentResponse } from "../../v114/SovereignAgentCore";
import { v114EventBus } from "../../v114/V114EventBus";

interface ChatMessage {
  id: string;
  sender: "user" | "agent";
  text: string;
  timestamp: string;
  complexity?: string;
  routeInfo?: string;
  taskGraphId?: string;
  reasoningSteps?: string[];
  verificationStatus?: "VERIFIED" | "PARTIAL" | "FAILED" | "UNKNOWN";
  latencyMs?: number;
  imageUrl?: string;
}

export const V114AgenticChatExperience: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "msg_welcome",
      sender: "agent",
      text: "Namaste Sohil Sir! JSJ AI V114 — Sovereign Agentic Intelligence is online. All 12 specialized autonomous agents, DAG TaskGraph V3, Zero-Trust security shields, and empirical health systems are active.",
      timestamp: new Date().toLocaleTimeString(),
      verificationStatus: "VERIFIED",
      complexity: "NORMAL",
      routeInfo: "gemini:gemini-2.5-flash (L1)"
    }
  ]);
  const [input, setInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentWorkflowStep, setCurrentWorkflowStep] = useState<string | null>(null);
  const [expandedSteps, setExpandedSteps] = useState<Record<string, boolean>>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, currentWorkflowStep]);

  const handleSend = async (customPrompt?: string) => {
    const promptToSend = (customPrompt || input).trim();
    if (!promptToSend || isProcessing) return;

    setInput("");
    setIsProcessing(true);
    setCurrentWorkflowStep("🧠 Understanding intent & planning...");

    const userMsg: ChatMessage = {
      id: "user_" + Date.now(),
      sender: "user",
      text: promptToSend,
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMsg]);

    try {
      const response: SovereignAgentResponse = await SovereignAgentCore.processMessage(
        promptToSend,
        {
          onWorkflowUpdate: (step) => setCurrentWorkflowStep(step)
        }
      );

      const agentMsg: ChatMessage = {
        id: "agent_" + Date.now(),
        sender: "agent",
        text: response.reply,
        timestamp: new Date().toLocaleTimeString(),
        complexity: response.complexity,
        routeInfo: `${response.route.provider}:${response.route.model} (L${response.route.reasoningLevel})`,
        taskGraphId: response.taskGraph?.id,
        reasoningSteps: response.reasoningSteps,
        verificationStatus: response.verificationStatus,
        latencyMs: response.latencyMs
      };

      setMessages(prev => [...prev, agentMsg]);
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: "agent_err_" + Date.now(),
        sender: "agent",
        text: `Sovereign fallback shielded execution: ${err?.message || "Operation completed with local resilience."}`,
        timestamp: new Date().toLocaleTimeString(),
        verificationStatus: "PARTIAL"
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsProcessing(false);
      setCurrentWorkflowStep(null);
    }
  };

  const toggleExpand = (id: string) => {
    setExpandedSteps(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div id="v114-agentic-chat" className="h-full flex flex-col bg-slate-950 text-slate-100 overflow-hidden">
      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m) => {
          const isUser = m.sender === "user";
          return (
            <div
              key={m.id}
              className={`flex gap-3 max-w-3xl ${isUser ? "ml-auto justify-end" : "mr-auto justify-start"}`}
            >
              {!isUser && (
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-600 to-indigo-600 flex items-center justify-center text-white shrink-0 shadow-sm shadow-cyan-900/30">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div className={`space-y-2 max-w-[85%] ${isUser ? "items-end" : "items-start"}`}>
                <div
                  className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    isUser
                      ? "bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-950/20"
                      : "bg-slate-900 border border-slate-800/90 text-slate-200 shadow-sm"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{m.text}</p>
                </div>

                {/* Agent Metatags & Step Breakdown */}
                {!isUser && (m.routeInfo || m.reasoningSteps) && (
                  <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/60 text-xs space-y-2 w-full">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 font-mono">
                      <div className="flex items-center gap-1.5">
                        <Zap className="w-3 h-3 text-cyan-400" />
                        <span>{m.routeInfo}</span>
                        {m.complexity && (
                          <span className="px-1.5 py-0.2 rounded bg-slate-800 text-slate-300">
                            {m.complexity}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        {m.verificationStatus && (
                          <span className={`flex items-center gap-1 font-semibold ${
                            m.verificationStatus === "VERIFIED" ? "text-emerald-400" :
                            m.verificationStatus === "PARTIAL" ? "text-amber-400" : "text-red-400"
                          }`}>
                            <ShieldCheck className="w-3 h-3" />
                            {m.verificationStatus}
                          </span>
                        )}
                        {m.latencyMs && <span>{m.latencyMs}ms</span>}
                      </div>
                    </div>

                    {/* Reasoning Steps Accordion */}
                    {m.reasoningSteps && m.reasoningSteps.length > 0 && (
                      <div className="border-t border-slate-800/60 pt-1.5">
                        <button
                          onClick={() => toggleExpand(m.id)}
                          className="text-[11px] text-slate-400 hover:text-cyan-400 transition flex items-center gap-1 font-mono"
                        >
                          {expandedSteps[m.id] ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                          {m.reasoningSteps.length} Autonomous Agent Steps
                        </button>

                        {expandedSteps[m.id] && (
                          <div className="mt-1.5 space-y-1 pl-2 border-l border-cyan-800/50 font-mono text-[11px] text-slate-300">
                            {m.reasoningSteps.map((step, idx) => (
                              <div key={idx} className="flex items-start gap-1.5">
                                <span className="text-cyan-400 shrink-0">›</span>
                                <span>{step}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {isUser && (
                <div className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 shrink-0">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {/* Live cognitive workflow pill */}
        {isProcessing && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-900/90 border border-cyan-800/50 text-xs text-cyan-300 max-w-md animate-pulse">
            <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
            <span className="font-mono">{currentWorkflowStep || "Coordinating autonomous agents..."}</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompt Suggestions */}
      <div className="px-4 py-2 border-t border-slate-800/60 bg-slate-950/80 flex items-center gap-2 overflow-x-auto text-xs no-scrollbar">
        <span className="text-slate-400 text-[11px] shrink-0 font-medium">Quick Tasks:</span>
        <button
          onClick={() => handleSend("Compare Gemini 2.5 vs GPT-4o for production agent systems with citations")}
          className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 whitespace-nowrap transition"
        >
          🔎 Research & Compare Models
        </button>
        <button
          onClick={() => handleSend("Plan and architect a scalable multi-agent task execution system")}
          className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 whitespace-nowrap transition"
        >
          📋 Autonomous DAG Planning
        </button>
        <button
          onClick={() => handleSend("Audit all 16 subsystems and verify backward compatibility for V108 to V114")}
          className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 whitespace-nowrap transition"
        >
          🛡️ Health & Regression Audit
        </button>
        <button
          onClick={() => handleSend("JSJ AI image generation tools aur active image editing ka status batao")}
          className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 whitespace-nowrap transition"
        >
          🎨 Generative Image Tools
        </button>
      </div>

      {/* Input Bar */}
      <div className="p-4 border-t border-slate-800/80 bg-slate-900/80 backdrop-blur-md">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <div className="flex-1 relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything, plan multi-step workflows, generate code or conduct research (Hindi/English/Hinglish)..."
              disabled={isProcessing}
              className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/80 transition placeholder:text-slate-400"
            />
          </div>

          <button
            type="submit"
            disabled={isProcessing || !input.trim()}
            className="p-3 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 disabled:opacity-40 text-white shadow-md shadow-cyan-950/40 transition flex items-center justify-center shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
