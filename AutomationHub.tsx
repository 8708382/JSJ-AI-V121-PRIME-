import React, { useState } from "react";
import { Zap, Play, CheckCircle2, RefreshCw, Send, AlertCircle, Sparkles, MessageSquare, Mail, Layers, Database, FileSpreadsheet } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Workflow {
  id: string;
  name: string;
  trigger: string;
  actionType: "whatsapp" | "email" | "crm" | "sheets";
  enabled: boolean;
  lastTriggered?: string;
  successCount: number;
}

const PRESET_WORKFLOWS: Workflow[] = [
  {
    id: "wf-1",
    name: "WhatsApp Multi-Lang Lead Reply",
    trigger: "New lead filled pricing question on landing page",
    actionType: "whatsapp",
    enabled: true,
    lastTriggered: "04:45",
    successCount: 164
  },
  {
    id: "wf-2",
    name: "Autodoc Synthesis Dispatch",
    trigger: "Academic source PDF loaded in memory vault",
    actionType: "email",
    enabled: true,
    lastTriggered: "04:12",
    successCount: 88
  },
  {
    id: "wf-3",
    name: "SaaS HubSpot CRM Auto-Contact Creation",
    trigger: "Sales Qualification complete by Astra Agent",
    actionType: "crm",
    enabled: false,
    lastTriggered: "Never",
    successCount: 0
  },
  {
    id: "wf-4",
    name: "Vector Cron Data Sheets Synchronization",
    trigger: "Hourly milestone heartbeat pulse",
    actionType: "sheets",
    enabled: true,
    lastTriggered: "04:00",
    successCount: 1240
  }
];

export default function AutomationHub() {
  const [workflows, setWorkflows] = useState<Workflow[]>(PRESET_WORKFLOWS);
  
  // Create workflow form states
  const [wfName, setWfName] = useState("");
  const [wfTrigger, setWfTrigger] = useState("New chat feedback received");
  const [wfAction, setWfAction] = useState<"whatsapp" | "email" | "crm" | "sheets">("whatsapp");
  
  // Live Simulator states
  const [activeWorkflowId, setActiveWorkflowId] = useState<string>("wf-1");
  const [simulatorStatus, setSimulatorStatus] = useState<"idle" | "running" | "done" | "failed">("idle");
  const [simulatorLogs, setSimulatorLogs] = useState<string[]>([]);

  const handleAddWorkflow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wfName.trim()) return;
    
    const newWf: Workflow = {
      id: `wf-${Date.now()}`,
      name: wfName,
      trigger: wfTrigger,
      actionType: wfAction,
      enabled: true,
      lastTriggered: "Never",
      successCount: 0
    };

    setWorkflows([newWf, ...workflows]);
    setWfName("");
  };

  const handleToggleWorkflow = (id: string) => {
    setWorkflows(prev => prev.map(w => w.id === id ? { ...w, enabled: !w.enabled } : w));
  };

  const handleDeleteWorkflow = (id: string) => {
    setWorkflows(prev => prev.filter(w => w.id !== id));
  };

  const runSimulation = (workflow: Workflow) => {
    setSimulatorStatus("running");
    setSimulatorLogs([]);
    
    const steps = [
      `[Trigger Detected] Initializing listener for: "${workflow.trigger}"`,
      `[Memory Fetch] Querying active local agent knowledge base frame for context parameters...`,
      `[Integration Layer] Authorizing secure endpoint channel key sync...`,
      workflow.actionType === "whatsapp" 
        ? `[Dispatch] WhatsApp Template payload injected successfully to Twilio Dev sandboxed port`
        : workflow.actionType === "email"
        ? `[Dispatch] Dynamic SMTP server compiled, dispatched email digest to team client queue`
        : workflow.actionType === "crm"
        ? `[Dispatch] REST PUT transaction succeeded: HubSpot contact ID updated cleanly`
        : `[Dispatch] Google Drive auth granted. Appended 4 data arrays to targeted spreadsheet`,
      `[Finalizing] Pulse heartbeat recorded on Port 3000. Workflow run accomplished gracefully!`
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setSimulatorLogs(prev => [...prev, steps[currentStep]]);
        currentStep++;
      } else {
        clearInterval(interval);
        setSimulatorStatus("done");
        // increment workflow count
        setWorkflows(prev => prev.map(w => {
          if (w.id === workflow.id) {
            return {
              ...w,
              successCount: w.successCount + 1,
              lastTriggered: new Date().toTimeString().split(' ')[0].substring(0, 5)
            };
          }
          return w;
        }));
      }
    }, 900);
  };

  const getActionIcon = (actionType: "whatsapp" | "email" | "crm" | "sheets") => {
    switch (actionType) {
      case "whatsapp": return <MessageSquare className="w-4 h-4 text-[#00FF88]" />;
      case "email": return <Mail className="w-4 h-4 text-purple-400" />;
      case "crm": return <Layers className="w-4 h-4 text-cyan-400" />;
      case "sheets": return <FileSpreadsheet className="w-4 h-4 text-emerald-400" />;
    }
  };

  const getActionName = (actionType: "whatsapp" | "email" | "crm" | "sheets") => {
    switch (actionType) {
      case "whatsapp": return "WhatsApp Business API";
      case "email": return "Smart Email Deliverer";
      case "crm": return "Enterprise HubSpot CRM Sync";
      case "sheets": return "Google Sheets Cloud Sync";
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: ACTIVE WORKFLOWS LIST & ADD FORM (7 COLS) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Create Workflow Form */}
          <div className="bg-slate-950/60 backdrop-blur-md rounded-2xl border border-[#7B61FF]/20 p-5">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-5 h-5 text-[#00E5FF] animate-pulse" />
              <h3 className="font-bold text-sm text-white uppercase tracking-wider">Configure Trigger → Action Automation</h3>
            </div>
            
            <form onSubmit={handleAddWorkflow} className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase font-black tracking-widest text-[#7B61FF] mb-1.5">Workflow Name</label>
                <input
                  type="text"
                  placeholder="e.g., Lead HubSpot auto integration"
                  value={wfName}
                  onChange={(e) => setWfName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF] transition-all font-mono"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-black tracking-widest text-[#7B61FF] mb-1.5">Trigger Definition</label>
                  <select
                    value={wfTrigger}
                    onChange={(e) => setWfTrigger(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF] transition-all font-mono"
                  >
                    <option value="New lead filled pricing question on landing page">Landing Page Lead Form Query</option>
                    <option value="Academic source PDF loaded in memory vault">New PDF Memory Document Added</option>
                    <option value="Sales Qualification complete by Astra Agent">Astra Agent Qualification Pass</option>
                    <option value="Hourly milestone heartbeat pulse">Cron Hourly Trigger Pulse</option>
                    <option value="Customer sentiment drop detected">Customer Frustration Sentiment Trigger</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-black tracking-widest text-[#7B61FF] mb-1.5">Action System</label>
                  <select
                    value={wfAction}
                    onChange={(e) => setWfAction(e.target.value as any)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF] transition-all font-mono"
                  >
                    <option value="whatsapp">📱 WhatsApp Automatic Dispatch</option>
                    <option value="email">📧 Smart Email Sender Pipeline</option>
                    <option value="crm">🏢 HubSpot CRM Auto Contact Sync</option>
                    <option value="sheets">📊 Google Sheets Database Row Append</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-gradient-to-r from-[#7B61FF] to-[#00E5FF] hover:opacity-90 rounded-xl text-xs font-black uppercase text-slate-950 tracking-wider flex items-center justify-center gap-1.5 transition-all"
              >
                <Sparkles className="w-3.5 h-3.5 text-slate-950 animate-pulse" />
                Add Workflow Rule
              </button>
            </form>
          </div>

          {/* Workflow Status List */}
          <div className="space-y-3">
            <h4 className="text-[10px] uppercase font-black tracking-widest text-slate-400 pl-1">Operational Integration Rules</h4>
            {workflows.map(wf => (
              <div 
                key={wf.id}
                onClick={() => setActiveWorkflowId(wf.id)}
                className={`p-4 bg-slate-900/60 rounded-2xl border transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                  activeWorkflowId === wf.id 
                    ? "border-[#00E5FF]/40 bg-slate-950/90 shadow-md shadow-[#00E5FF]/5" 
                    : "border-slate-800 hover:border-slate-700"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 shrink-0">
                    {getActionIcon(wf.actionType)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-white">{wf.name}</span>
                      <span className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                        {getActionName(wf.actionType)}
                      </span>
                    </div>
                    <p className="text-[10px] font-mono text-slate-500 mt-1">
                      <span className="text-[#00E5FF]">⚡ Trigger:</span> {wf.trigger}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0 pl-11 md:pl-0">
                  <div className="text-right">
                    <div className="text-[10px] font-mono text-slate-400">
                      Syncs: <span className="text-[#00FF88] font-bold">{wf.successCount}</span>
                    </div>
                    <div className="text-[8px] font-mono text-slate-500">
                      Last: {wf.lastTriggered}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleWorkflow(wf.id);
                    }}
                    className={`text-[9px] font-black uppercase px-2.5 py-1 rounded-md border transition ${
                      wf.enabled 
                        ? "bg-[#00FF88]/10 text-[#00FF88] border-[#00FF88]/20 hover:bg-[#00FF88]/20" 
                        : "bg-slate-950 text-slate-500 border-slate-800 hover:text-slate-400"
                    }`}
                  >
                    {wf.enabled ? "Enabled" : "Disabled"}
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteWorkflow(wf.id);
                    }}
                    className="text-slate-500 hover:text-rose-400 text-xs font-mono font-bold transition duration-150 p-1"
                  >
                    ❌
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* RIGHT COLUMN: WORKSPACE CONNECT & PILOT SIMULATOR (5 COLS) */}
        <div className="lg:col-span-5 space-y-6">
          {(() => {
            const activeWf = workflows.find(w => w.id === activeWorkflowId) || workflows[0];
            if (!activeWf) {
              return (
                <div className="p-8 text-center text-slate-500 bg-slate-950/60 rounded-2xl border border-slate-800">
                  Add a workflow rule to get started with live visual simulations.
                </div>
              );
            }

            return (
              <div className="space-y-6">
                {/* Visual Connector Scheme */}
                <div className="bg-slate-950/60 rounded-2xl border border-slate-800 p-5 relative overflow-hidden">
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-r from-[#00E5FF]/5 via-transparent to-[#7B61FF]/5 h-1" />
                  
                  <span className="text-[8px] font-black uppercase tracking-widest text-[#00E5FF] font-mono block mb-4">
                    Active Pipeline Schema
                  </span>

                  <div className="flex flex-col items-center justify-center py-6 relative">
                    
                    {/* Source Node */}
                    <div className="bg-slate-900 border border-slate-800 px-4 py-2.5 rounded-xl text-center max-w-[200px] z-10 shadow-lg">
                      <div className="text-[8px] font-bold text-[#7B61FF] uppercase font-mono mb-0.5">Event Sensor</div>
                      <div className="font-bold text-[10px] text-white truncate max-w-[170px]">{activeWf.trigger}</div>
                    </div>

                    {/* Gradient Line connector */}
                    <div className="w-[2px] h-12 bg-gradient-to-b from-[#7B61FF] to-[#00FF88] relative my-1">
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#00E5FF] animate-ping" />
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#00FF88] shadow-md shadow-[#00FF88]/50" />
                    </div>

                    {/* Action Dispatch Node */}
                    <div className="bg-slate-900 border border-[#00FF88]/30 px-4 py-2.5 rounded-xl text-center max-w-[200px] z-10 shadow-lg">
                      <div className="text-[8px] font-bold text-[#00FF88] uppercase font-mono mb-0.5">Automated Dispatcher</div>
                      <div className="font-bold text-[10px] text-white flex items-center justify-center gap-1.5">
                        {getActionIcon(activeWf.actionType)}
                        <span>{getActionName(activeWf.actionType)}</span>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Sandbox Pilot Simulator */}
                <div className="bg-slate-950 rounded-2xl border border-slate-800 p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Play className="w-4 h-4 text-[#00FF88]" />
                      <h4 className="font-bold text-xs text-white uppercase tracking-wider">Pilot Sandbox Simulator</h4>
                    </div>
                    {simulatorStatus === "running" && (
                      <span className="flex items-center gap-1 text-[8.5px] text-[#00E5FF] uppercase font-mono font-bold">
                        <RefreshCw className="w-2.5 h-2.5 animate-spin" />
                        Running Pipeline
                      </span>
                    )}
                  </div>

                  <div className="p-3 bg-slate-950 border border-slate-900 rounded-xl space-y-2.5 min-h-[160px] max-h-[220px] overflow-y-auto font-mono text-[9.5px]">
                    {simulatorLogs.length === 0 && (
                      <div className="text-slate-500 italic h-full flex items-center justify-center pt-8">
                        Select a workflow on the left & hit run to view sandbox logs.
                      </div>
                    )}
                    
                    {simulatorLogs.map((log, idx) => (
                      <div key={idx} className="text-slate-300 leading-relaxed border-l-2 border-indigo-500/20 pl-2">
                        {log.startsWith("[Dispatch]") ? (
                          <span className="text-[#00FF88] font-bold">{log}</span>
                        ) : log.startsWith("[Finalizing]") ? (
                          <span className="text-[#00E5FF] font-bold">{log}</span>
                        ) : log}
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    disabled={simulatorStatus === "running" || !activeWf.enabled}
                    onClick={() => runSimulation(activeWf)}
                    className={`w-full py-2 rounded-xl text-[10.5px] font-black uppercase text-white tracking-widest flex items-center justify-center gap-2 transition ${
                      !activeWf.enabled 
                        ? "bg-slate-800 text-slate-500 cursor-not-allowed" 
                        : "bg-cyan-950/50 border border-cyan-500/40 hover:bg-cyan-950/80 text-[#00E5FF]"
                    }`}
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>{!activeWf.enabled ? "Enable Workflow target to Run sandbox" : "Trigger Sandbox Run"}</span>
                  </button>
                </div>

              </div>
            );
          })()}
        </div>

      </div>
    </div>
  );
}
