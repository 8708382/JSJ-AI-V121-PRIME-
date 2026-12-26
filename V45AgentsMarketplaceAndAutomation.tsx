import React, { useState, useEffect } from "react";
import { 
  Bot, ShoppingBag, Radio, Zap, BarChart3, Users, Network, Database, Cpu, 
  Sparkles, RefreshCw, Star, CheckCircle, CheckCircle2, Play, PlusCircle, ArrowUpRight, 
  GitBranch, HelpCircle, FileText, AlertTriangle, Layers, Send
} from "lucide-react";
import { INITIAL_AGENTS, Agent } from "../agents/AgentRegistry";
import { SharedMemoryFrame, AgentMemoryBus } from "../agents/AgentMemoryBus";
import { PRESET_GOALS, SwarmGoal, CollaborationStep } from "../agents/AgentCollaboration";
import { INITIAL_METRICS, INITIAL_PERFORMANCES, AgentPerformance } from "../agents/AgentAnalytics";

import AgentMarketplace from "../agents/AgentMarketplace";
import AutomationHub from "../agents/AutomationHub";

interface Props {
  theme: "light" | "dark";
  profile: any;
}

export default function V45AgentsMarketplaceAndAutomation({ theme, profile }: Props) {
  const [activeTab, setActiveTab] = useState<"marketplace" | "collaboration" | "automation" | "analytics">("marketplace");
  
  // Cross-component states
  const [agents, setAgents] = useState<Agent[]>(INITIAL_AGENTS);
  const [memoryBus] = useState(() => new AgentMemoryBus());
  const [memoryFrames, setMemoryFrames] = useState<SharedMemoryFrame[]>(() => memoryBus.getFrames());

  // Collaboration state
  const [swarmGoals, setSwarmGoals] = useState<SwarmGoal[]>(PRESET_GOALS);
  const [selectedGoalId, setSelectedGoalId] = useState<string>("goal-1");
  const [runningGoalId, setRunningGoalId] = useState<string | null>(null);
  const [goalStepIndex, setGoalStepIndex] = useState<number>(-1);
  const [leaderCandidate, setLeaderCandidate] = useState<string>("research-agent");
  const [isElectingLeader, setIsElectingLeader] = useState<boolean>(false);
  const [activeLeaderId, setActiveLeaderId] = useState<string>("research-agent");

  // Analytics states
  const [metrics, setMetrics] = useState(INITIAL_METRICS);
  const [performances, setPerformances] = useState<AgentPerformance[]>(INITIAL_PERFORMANCES);

  // New Global Objective custom form variables
  const [customGoalText, setCustomGoalText] = useState("");

  const activeGoal = swarmGoals.find(g => g.id === selectedGoalId) || swarmGoals[0];

  // Sync leader state if active goal updates
  useEffect(() => {
    if (activeGoal) {
      setActiveLeaderId(activeGoal.leaderAgentId);
    }
  }, [selectedGoalId, swarmGoals]);

  // Handle Custom Goal Insertion
  const handleCreateCustomGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customGoalText.trim()) return;

    const newSwarmGoal: SwarmGoal = {
      id: `goal-${Date.now()}`,
      goal: customGoalText,
      leaderAgentId: activeLeaderId,
      status: "idle",
      steps: [
        {
          id: `step-c1`,
          agentId: activeLeaderId,
          agentName: agents.find(a => a.id === activeLeaderId)?.name || "Primary Swarm Leader",
          agentAvatar: agents.find(a => a.id === activeLeaderId)?.avatar || "🤖",
          action: "Analyze client operational goal & split workload allocations based on active parameters",
          status: "pending"
        },
        {
          id: `step-c2`,
          agentId: "automation-agent",
          agentName: "Vector Cron Trigger",
          agentAvatar: "⚙️",
          action: "Open real-time WhatsApp, Email channels or Sheets row insertions securely",
          status: "pending"
        },
        {
          id: `step-c3`,
          agentId: "sales-agent",
          agentName: "Astra Sales Agent",
          agentAvatar: "💼",
          action: "Compile final outcomes & register milestones audit inside Cognitive Memory Bus",
          status: "pending"
        }
      ]
    };

    setSwarmGoals([newSwarmGoal, ...swarmGoals]);
    setSelectedGoalId(newSwarmGoal.id);
    setCustomGoalText("");

    // Add Memory Bus event
    const userFrame = memoryBus.pushFrame(
      "user-boss",
      profile?.name || "Boss User",
      `Constructed custom Swarm Objective: "${customGoalText}" targeting Leader: ${activeLeaderId}`,
      "system"
    );
    setMemoryFrames([...memoryBus.getFrames()]);
  };

  // Run Leader Swarm Election Simulator
  const triggerSwarmLeaderElection = () => {
    setIsElectingLeader(true);
    const installerFrame = memoryBus.pushFrame(
      "system-kernel",
      "SYS CONSENSUS CONTEXT",
      `Triggered swarm coordination consensus recheck. Polling installed agent resources...`,
      "system"
    );
    setMemoryFrames([...memoryBus.getFrames()]);

    setTimeout(() => {
      // Find installed agents to assign as leader
      const installedAgents = agents.filter(a => a.installed);
      const chosenLeader = installedAgents.length > 0 
        ? installedAgents[Math.floor(Math.random() * installedAgents.length)] 
        : agents[0];

      setActiveLeaderId(chosenLeader.id);
      setIsElectingLeader(false);

      memoryBus.pushFrame(
        chosenLeader.id,
        chosenLeader.name,
        `Consensus Finalized on Core Port 3000: Swarm elected me to lead active strategic workloads. Ready to delegate!`,
        "collaboration"
      );
      setMemoryFrames([...memoryBus.getFrames()]);

      // update current goal leader ID state
      setSwarmGoals(prev => prev.map(g => {
        if (g.id === selectedGoalId) {
          return { ...g, leaderAgentId: chosenLeader.id };
        }
        return g;
      }));

    }, 1500);
  };

  // Run Collaborative Goal Stepper Simulator
  const executeActiveGoalSteps = () => {
    if (!activeGoal) return;
    setRunningGoalId(activeGoal.id);
    setGoalStepIndex(0);

    // Initial log
    memoryBus.pushFrame(
      activeLeaderId,
      agents.find(a => a.id === activeLeaderId)?.name || "Swarm Leader",
      `Commencing operational delegation for goal: "${activeGoal.goal}"`,
      "collaboration"
    );
    setMemoryFrames([...memoryBus.getFrames()]);

    // reset steps status
    setSwarmGoals(prev => prev.map(g => {
      if (g.id === activeGoal.id) {
        return {
          ...g,
          status: "running",
          steps: g.steps.map(s => ({ ...s, status: "pending" }))
        };
      }
      return g;
    }));
  };

  useEffect(() => {
    if (runningGoalId === null || goalStepIndex === -1) return;

    const currentGoal = swarmGoals.find(g => g.id === runningGoalId);
    if (!currentGoal) return;

    if (goalStepIndex < currentGoal.steps.length) {
      const stepTimer = setTimeout(() => {
        const step = currentGoal.steps[goalStepIndex];
        
        // Mark step as processing
        setSwarmGoals(prev => prev.map(g => {
          if (g.id === runningGoalId) {
            const updatedSteps = [...g.steps];
            updatedSteps[goalStepIndex] = { ...step, status: "processing" };
            return { ...g, steps: updatedSteps };
          }
          return g;
        }));

        // Log step processing to Memory Bus
        memoryBus.pushFrame(
          step.agentId,
          step.agentName,
          `[Processing Task Chunk] -> ${step.action}`,
          "collaboration"
        );
        setMemoryFrames([...memoryBus.getFrames()]);

        // Complete the step in next tick
        setTimeout(() => {
          setSwarmGoals(prev => prev.map(g => {
            if (g.id === runningGoalId) {
              const updatedSteps = [...g.steps];
              updatedSteps[goalStepIndex] = { ...step, status: "completed", output: "Audit payload verified." };
              return { ...g, steps: updatedSteps };
            }
            return g;
          }));

          // Log step completion
          memoryBus.pushFrame(
            step.agentId,
            step.agentName,
            `✓ Successfully completed task chunk of Swarm Goal!`,
            "collaboration"
          );
          setMemoryFrames([...memoryBus.getFrames()]);

          // Move to next step
          setGoalStepIndex(prev => prev + 1);
        }, 1200);

      }, 1000);

      return () => clearTimeout(stepTimer);
    } else {
      // Completed all steps!
      setSwarmGoals(prev => prev.map(g => {
        if (g.id === runningGoalId) {
          return { ...g, status: "completed" };
        }
        return g;
      }));

      // Update total metrics completed (+3)
      setMetrics(prev => prev.map(m => {
        if (m.label === "Total Tasks Completed") {
          return { ...m, value: Number(m.value) + 3 };
        }
        if (m.label === "Cumulative Time Saved") {
          const rawHours = parseInt(m.value as string);
          return { ...m, value: `${rawHours + 6} Hours` };
        }
        return m;
      }));

      memoryBus.pushFrame(
        activeLeaderId,
        agents.find(a => a.id === activeLeaderId)?.name || "Swarm Leader",
        `🎉 Master Swarm Objective cleanly achieved! 100% telemetry pass verified on local execution engine.`,
        "global"
      );
      setMemoryFrames([...memoryBus.getFrames()]);

      setRunningGoalId(null);
      setGoalStepIndex(-1);
    }
  }, [runningGoalId, goalStepIndex, swarmGoals]);

  const activeLeaderAgentDetails = agents.find(a => a.id === activeLeaderId) || agents[0];

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* HEADER BANNER */}
      <div className="p-5 bg-gradient-to-r from-slate-950 via-[#050816] to-[#050816] border border-[#7B61FF]/30 rounded-3xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="absolute inset-0 bg-blueprint-grid opacity-10 pointer-events-none" />
        <div className="absolute -left-12 -top-12 w-44 h-44 bg-[#00E5FF]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -right-12 -bottom-12 w-44 h-44 bg-[#7B61FF]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex items-center gap-4 text-left">
          <div className="p-3.5 bg-slate-900 border border-[#00E5FF]/20 rounded-2xl shrink-0">
            <Bot className="w-8 h-8 text-[#00E5FF] animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#7B61FF]/20 border border-[#7B61FF]/30 text-[#7B61FF] font-black uppercase font-mono tracking-widest">v45 Suite Upgrade</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#00FF88]/15 border border-[#00FF88]/30 text-[#00FF88] font-black uppercase font-mono tracking-widest animate-pulse">● SWARM NETWORK ONLINE</span>
            </div>
            <h1 className="text-xl font-black text-white uppercase tracking-wider mt-1 font-sans">
              AI Agents Marketplace & Automation Hub
            </h1>
            <p className="text-[11px] text-slate-400 font-mono max-w-xl">
              Equip pre-built Sales, Support, Code & Automation agents. Chain infinite trigger-action triggers and dispatch Swarm networks.
            </p>
          </div>
        </div>

        <div className="relative z-10 font-mono text-[9px] text-right shrink-0 bg-slate-900/80 border border-slate-800/80 px-4 py-3 rounded-2xl">
          <div className="text-slate-400">Memory Core Sync: <span className="text-[#00FF88] font-bold">100% Stable</span></div>
          <div className="text-slate-400 mt-0.5">Installed Agents: <span className="text-[#00E5FF] font-bold">{agents.filter(a => a.installed).length} / {agents.length}</span></div>
          <div className="text-slate-400 mt-0.5">Automation triggers: <span className="text-purple-400 font-bold">Active</span></div>
        </div>
      </div>

      {/* HORIZONTAL GLASSMORPHIC NAV PILLS */}
      <div className="bg-slate-950/60 p-1.5 rounded-2xl border border-slate-950 flex flex-wrap gap-1 md:gap-2">
        <button
          type="button"
          onClick={() => setActiveTab("marketplace")}
          className={`flex-grow md:flex-grow-0 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
            activeTab === "marketplace"
              ? "bg-gradient-to-r from-[#7B61FF] to-[#00E5FF] text-slate-950 font-black shadow shadow-[#00E5FF]/10"
              : "text-slate-400 hover:text-white"
          }`}
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>Agent Store</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("collaboration")}
          className={`flex-grow md:flex-grow-0 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
            activeTab === "collaboration"
              ? "bg-gradient-to-r from-[#7B61FF] to-[#00E5FF] text-slate-950 font-black shadow shadow-[#00E5FF]/10"
              : "text-slate-400 hover:text-white"
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>Swarm Collaboration Network</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("automation")}
          className={`flex-grow md:flex-grow-0 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
            activeTab === "automation"
              ? "bg-gradient-to-r from-[#7B61FF] to-[#00E5FF] text-slate-950 font-black shadow shadow-[#00E5FF]/10"
              : "text-slate-400 hover:text-white"
          }`}
        >
          <Zap className="w-3.5 h-3.5" />
          <span>Automation Hub</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("analytics")}
          className={`flex-grow md:flex-grow-0 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
            activeTab === "analytics"
              ? "bg-gradient-to-r from-[#7B61FF] to-[#00E5FF] text-slate-950 font-black shadow shadow-[#00E5FF]/10"
              : "text-slate-400 hover:text-white"
          }`}
        >
          <BarChart3 className="w-3.5 h-3.5" />
          <span>Performance Dashboard</span>
        </button>
      </div>

      {/* DYNAMIC VIEWWORKSPACE BOARD */}
      <div>
        
        {/* TAB 1: STORE */}
        {activeTab === "marketplace" && (
          <div className="space-y-4">
            <div className="text-left py-1 pl-1">
              <h2 className="text-sm font-black uppercase text-[#00E5FF]">Pre-Built AI Agents Library</h2>
              <p className="text-[10px] text-slate-500 font-mono">ONE-CLICK DIRECT DEPLOYMENT CORE ON COGNITIVE CLOUD</p>
            </div>
            <AgentMarketplace agents={agents} setAgents={setAgents} />
          </div>
        )}

        {/* TAB 2: SWARM COLLABORATION NETWORK */}
        {activeTab === "collaboration" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* GOAL ASSIGNMENTS & CONTROLS (7 COLS) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Leader Election Board */}
              <div className="bg-slate-950/60 rounded-3xl border border-slate-900 p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-900 pb-3">
                  <div>
                    <h3 className="font-extrabold text-sm text-white uppercase tracking-wider flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-[#7B61FF]" />
                      Swarm Leader Consensus
                    </h3>
                    <p className="text-[9px] text-slate-500 font-mono uppercase font-bold">Democratic coordination algorithm</p>
                  </div>

                  <button
                    type="button"
                    disabled={isElectingLeader}
                    onClick={triggerSwarmLeaderElection}
                    className="px-3.5 py-1.5 bg-[#7B61FF]/25 border border-[#7B61FF]/40 hover:bg-[#7B61FF]/45 text-[#7B61FF] font-black uppercase rounded-xl text-[10px] tracking-wide flex items-center gap-1.5 transition"
                  >
                    {isElectingLeader ? <RefreshCw className="w-3 h-3 animate-spin text-[#7B61FF]" /> : <RefreshCw className="w-3 h-3" />}
                    <span>Run Swarm Election</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Current Elected Leader Card */}
                  <div className="p-4 bg-slate-900/60 rounded-2xl border border-[#00E5FF]/20 flex items-start gap-3 text-left">
                    <div className="text-2xl p-2 bg-slate-950 rounded-xl border border-slate-800">
                      {activeLeaderAgentDetails?.avatar || "🤖"}
                    </div>
                    <div>
                      <div className="text-[8px] font-black uppercase text-[#00E5FF] tracking-widest font-mono">Elected Swarm Boss</div>
                      <h4 className="font-extrabold text-xs text-white">{activeLeaderAgentDetails?.name}</h4>
                      <p className="text-[10px] text-slate-400 mt-1 leading-relaxed font-sans truncate max-w-[190px]">
                        {activeLeaderAgentDetails?.description}
                      </p>
                    </div>
                  </div>

                  {/* Task delegation logic metric */}
                  <div className="p-4 bg-slate-900/60 rounded-2xl border border-slate-850 text-left space-y-1">
                    <span className="text-[8px] font-black uppercase text-[#7B61FF] tracking-widest font-mono block">Delegation Logic Status</span>
                    <div className="flex items-center gap-2 mt-1.5">
                      <GitBranch className="w-4 h-4 text-purple-400" />
                      <div className="font-bold text-xs text-white font-mono">Consensus State: Valid</div>
                    </div>
                    <p className="text-[9px] font-mono text-slate-500 leading-relaxed pt-1">
                      Leader distributes workload segments autonomously across installed worker cores within 15ns limits.
                    </p>
                  </div>
                </div>
              </div>

              {/* Swarm Objectives Selector & Simulator */}
              <div className="bg-slate-950/60 rounded-3xl border border-slate-900 p-5 space-y-4">
                <div className="text-left">
                  <span className="text-[9px] font-semibold uppercase text-[#00FF88] tracking-widest font-mono block">Master Objectives Board</span>
                  <h3 className="font-extrabold text-sm text-white uppercase tracking-wider mt-0.5">Select & Simulate Swarm Solution</h3>
                </div>

                {/* Dropdown Goal selector */}
                <div className="space-y-2">
                  <label className="block text-[8px] font-black uppercase text-[#7B61FF] tracking-widest pl-1 font-mono">Select Preset Goal</label>
                  <div className="flex flex-wrap gap-2">
                    {swarmGoals.map(sg => (
                      <button
                        key={sg.id}
                        type="button"
                        onClick={() => setSelectedGoalId(sg.id)}
                        className={`text-left p-3 rounded-2xl border transition-all text-xs font-mono font-bold max-w-full md:max-w-md ${
                          selectedGoalId === sg.id 
                            ? "border-[#00E5FF]/40 bg-slate-900 text-[#00E5FF]" 
                            : "border-slate-850 bg-slate-950/50 text-slate-400 hover:border-slate-800"
                        }`}
                      >
                        <div className="flex items-center justify-between text-[8px] mb-1">
                          <span className={`${selectedGoalId === sg.id ? "text-[#00E5FF]" : "text-slate-500"} uppercase font-black`}>Objective: {sg.id}</span>
                          <span className={`uppercase font-black px-1.5 py-0.5 rounded bg-slate-950 ${sg.status === "completed" ? "text-[#00FF88]" : sg.status === "running" ? "text-cyan-400 animate-pulse" : "text-slate-400"}`}>
                            {sg.status}
                          </span>
                        </div>
                        <p className="line-clamp-2 leading-relaxed">{sg.goal}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Goal Form Expansion */}
                <form onSubmit={handleCreateCustomGoal} className="bg-slate-900/40 p-4 border border-slate-900 rounded-2xl space-y-3">
                  <span className="text-[9px] uppercase font-black text-[#00E5FF] tracking-widest font-mono block">Formulate custom global objective</span>
                  <div className="flex flex-col md:flex-row gap-3">
                    <input
                      type="text"
                      required
                      placeholder="e.g. Scrape new SaaS analytics, email dashboard links, and record sheets"
                      value={customGoalText}
                      onChange={(e) => setCustomGoalText(e.target.value)}
                      className="flex-grow bg-slate-950 border border-slate-850 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#7B61FF]"
                    />
                    <button
                      type="submit"
                      disabled={runningGoalId !== null}
                      className="px-4 py-2 bg-gradient-to-r from-[#7B61FF] to-[#00E5FF] hover:opacity-90 rounded-xl text-xs font-black uppercase text-slate-950 tracking-wider transition"
                    >
                      Inject Goal
                    </button>
                  </div>
                </form>

                {/* STEPS DELEGATION ENGINE VISUALIZATION */}
                {activeGoal && (
                  <div className="space-y-3.5 border-t border-slate-900 pt-4 text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase text-[#7B61FF] tracking-widest font-mono">Workload Delegation Flow</span>
                      <button
                        type="button"
                        disabled={runningGoalId !== null}
                        onClick={executeActiveGoalSteps}
                        className={`px-4 py-2 rounded-xl text-[10.5px] font-black uppercase tracking-wider flex items-center gap-1.5 transition ${
                          runningGoalId !== null 
                            ? "bg-slate-900 text-slate-500 cursor-not-allowed border border-slate-800"
                            : "bg-[#00FF88]/15 border border-[#00FF88]/30 hover:bg-[#00FF88]/25 text-[#00FF88]"
                        }`}
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>Run Delegation Chain</span>
                      </button>
                    </div>

                    <div className="space-y-2.5">
                      {activeGoal.steps.map((step, idx) => (
                        <div 
                          key={step.id}
                          className={`p-3 rounded-2xl border transition-all flex items-start gap-3 ${
                            step.status === "completed" 
                              ? "border-[#00FF88]/20 bg-[#00FF88]/5"
                              : step.status === "processing"
                              ? "border-cyan-500/30 bg-cyan-500/5 animate-pulse"
                              : "border-slate-900 bg-slate-950/80"
                          }`}
                        >
                          <div className="text-xl p-1.5 bg-slate-900 rounded-xl border border-slate-800 self-center">
                            {step.agentAvatar}
                          </div>
                          <div className="flex-grow">
                            <div className="flex items-center justify-between">
                              <span className="font-extrabold text-[11px] text-white">{step.agentName}</span>
                              <span className={`text-[8.5px] font-black uppercase font-mono tracking-widest px-2 py-0.5 rounded ${
                                step.status === "completed"
                                  ? "bg-[#00FF88]/15 text-[#00FF88]"
                                  : step.status === "processing"
                                  ? "bg-[#00E5FF]/10 text-[#00E5FF]"
                                  : "bg-slate-900 text-slate-400"
                              }`}>
                                {step.status}
                              </span>
                            </div>
                            <p className="text-[10.5px] text-slate-300 font-mono mt-0.5">{step.action}</p>
                            {step.output && (
                              <p className="text-[8.5px] text-[#00E5FF] font-mono mt-1 font-bold">↳ [Result Payload]: {step.output}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            </div>

            {/* COGNITIVE MEMORY BUS STREAM PANEL (5 COLS) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-slate-950 rounded-3xl border border-slate-900 p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-900 pb-3 text-left">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-[#00FF88]" />
                    <h3 className="font-extrabold text-sm text-white uppercase tracking-wider">Shared Memory Bus</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      memoryBus.clearBus();
                      setMemoryFrames([]);
                    }}
                    className="text-[8px] font-black font-mono uppercase bg-slate-900 px-2 py-1 rounded text-slate-400 hover:text-white"
                  >
                    Clear Bus logs
                  </button>
                </div>

                <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                  {memoryFrames.length === 0 && (
                    <div className="text-center py-12 text-xs italic text-slate-500">
                      Shared bus stands silent. Run a collaboration goal to sync logs.
                    </div>
                  )}

                  {memoryFrames.map(frame => (
                    <div 
                      key={frame.id}
                      className="p-3 bg-slate-900/50 rounded-2xl border border-slate-900 text-left space-y-1 relative"
                    >
                      <div className="flex items-center justify-between text-[9px]">
                        <span className="font-bold text-[#00E5FF] font-mono">{frame.senderAgentName}</span>
                        <span className="text-slate-500 text-[8.5px] font-mono">{frame.timestamp}</span>
                      </div>
                      <p className="text-slate-300 font-mono text-[10px] leading-relaxed">
                        {frame.message}
                      </p>
                      
                      <div className="absolute bottom-1 right-2.5 text-[7px] tracking-widest font-mono uppercase text-slate-600 font-extrabold">
                        {frame.scope} frame
                      </div>
                    </div>
                  ))}
                </div>

                {/* Test frame dispatching custom payload */}
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    const inputElement = e.currentTarget.elements.namedItem("customFrameText") as HTMLInputElement;
                    if (!inputElement || !inputElement.value.trim()) return;
                    
                    memoryBus.pushFrame(
                      "user-boss",
                      profile?.name || "Boss User",
                      inputElement.value,
                      "global"
                    );
                    setMemoryFrames([...memoryBus.getFrames()]);
                    inputElement.value = "";
                  }} 
                  className="pt-2 border-t border-slate-900 flex gap-2"
                >
                  <input
                    type="text"
                    required
                    name="customFrameText"
                    placeholder="Broadcast custom memory byte to swarm..."
                    className="flex-grow bg-slate-900 border border-slate-850 rounded-xl px-3.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#00FF88]"
                  />
                  <button
                    type="submit"
                    className="p-1 px-3 bg-emerald-600 hover:bg-emerald-700 text-slate-950 font-black rounded-xl text-xs uppercase flex items-center justify-center"
                  >
                    Send
                  </button>
                </form>

              </div>
            </div>

          </div>
        )}

        {/* TAB 3: AUTOMATION HUB */}
        {activeTab === "automation" && (
          <div className="space-y-4">
            <div className="text-left py-1 pl-1">
              <h2 className="text-sm font-black uppercase text-[#00E5FF]">System Event & Dispatch Engine</h2>
              <p className="text-[10px] text-slate-500 font-mono">ENFORCE DYNAMIC CLIENT TRIGGER WORKFLOWS INSIDE SANDBOX</p>
            </div>
            <AutomationHub />
          </div>
        )}

        {/* TAB 4: PERFORMANCE DASHBOARD */}
        {activeTab === "analytics" && (
          <div className="space-y-6">
            <div className="text-left py-1 pl-1">
              <h2 className="text-sm font-black uppercase text-[#00E5FF]">Agent Resources Metrology Dashboard</h2>
              <p className="text-[10px] text-slate-500 font-mono">REAL-TIME TELEMETRY AUDIT OVER SECURE CHANNELS</p>
            </div>

            {/* METRICS ROW CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {metrics.map((metric, idx) => (
                <div 
                  key={idx}
                  className="bg-slate-950/60 rounded-3xl border border-slate-900 p-5 text-left relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-16 h-16 opacity-5 pointer-events-none rounded-full blur-xl" style={{ backgroundColor: metric.color }} />
                  
                  <span className="text-[9.5px] font-black uppercase tracking-widest text-slate-500 font-mono block">
                    {metric.label}
                  </span>
                  
                  <div className="text-2xl font-black text-white mt-2 font-mono" style={{ color: metric.color }}>
                    {metric.value}
                  </div>

                  <span className="text-[9px] font-mono text-[#00FF88] block mt-1">
                    {metric.change}
                  </span>
                </div>
              ))}
            </div>

            {/* RESOURCE STACKS METRICS TABLE */}
            <div className="bg-slate-950/60 rounded-3xl border border-slate-900 p-6">
              <h3 className="font-extrabold text-xs text-white uppercase tracking-wider mb-4 text-left">
                Worker Core Resources Allocation Breakdown
              </h3>

              <div className="space-y-5">
                {performances.map(perf => {
                  const registryAgent = agents.find(a => a.id === perf.agentId);
                  const isInstalled = registryAgent ? registryAgent.installed : false;

                  return (
                    <div 
                      key={perf.agentId}
                      className={`p-4 bg-slate-900/40 rounded-2xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                        isInstalled ? "border-slate-800" : "border-slate-950/20 opacity-40"
                      }`}
                    >
                      {/* Avatar name info */}
                      <div className="flex items-center gap-3 text-left">
                        <div className="text-2xl p-1.5 bg-slate-950 rounded-xl border border-slate-800">
                          {perf.agentAvatar}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-extrabold text-xs text-white">{perf.agentName}</h4>
                            <span className={`text-[7px] uppercase font-black px-1 py-0.2 rounded ${isInstalled ? "bg-[#00FF88]/10 text-[#00FF88]" : "bg-slate-950 text-slate-500"}`}>
                              {isInstalled ? "Installed" : "Not Active"}
                            </span>
                          </div>
                          <span className="text-[8.5px] font-mono text-slate-500 block">ID: {perf.agentId}</span>
                        </div>
                      </div>

                      {/* Stats cols */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 text-left md:text-right font-mono text-[10px]">
                        <div>
                          <span className="text-slate-500 text-[8px] block uppercase font-bold">Tasks Assigned</span>
                          <span className="font-black text-white">{perf.tasksCompleted} syncs</span>
                        </div>
                        <div>
                          <span className="text-slate-500 text-[8px] block uppercase font-bold">Success Rate</span>
                          <span className="font-black text-[#00FF88]">{isInstalled ? `${perf.successRate}%` : "0%"}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 text-[8px] block uppercase font-bold">Hours Saved</span>
                          <span className="font-black text-purple-400">{perf.savedHours} hrs</span>
                        </div>
                        <div>
                          <span className="text-slate-500 text-[8px] block uppercase font-bold">Precision</span>
                          <span className="font-black text-[#00E5FF]">{isInstalled ? `${perf.accuracy}%` : "0%"}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
