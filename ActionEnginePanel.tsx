import React, { useState } from "react";
import { 
  Zap, ShieldAlert, ShieldCheck, AlertTriangle, Smartphone, 
  Terminal, Play, RefreshCw, CheckCircle2, XCircle, Database, 
  Image, Code, Lock, Shield, Check
} from "lucide-react";
import { JSJActionEngine } from "../../services/ActionEngine";
import { UniversalAction, ActionResult, ActionRiskLevel } from "../../types/v110";

interface ActionEnginePanelProps {
  theme: "light" | "dark";
  onShowToast: (msg: string) => void;
  onTriggerModal?: (action: UniversalAction) => void;
}

export default function ActionEnginePanel({
  theme,
  onShowToast,
  onTriggerModal
}: ActionEnginePanelProps) {
  const actionEngine = JSJActionEngine.getInstance();
  const [history, setHistory] = useState<ActionResult[]>(actionEngine.getHistory());
  const [selectedDomain, setSelectedDomain] = useState<"all" | "device" | "telecom" | "memory" | "image">("all");

  const sampleActionPresets: { title: string; action: UniversalAction }[] = [
    {
      title: "🟢 Toggle Flashlight (Low Risk)",
      action: actionEngine.createAction("device_action", "toggle_flashlight", { state: "on" })
    },
    {
      title: "🟡 Edit Image Background (Medium Risk)",
      action: actionEngine.createAction("image_action", "edit_image", {
        imagePath: "/user-photo.png",
        instruction: "Remove background and upscale 4K"
      })
    },
    {
      title: "🟠 Direct Carrier Call (High Risk)",
      action: actionEngine.createAction("telecom_action", "place_call", {
        phoneNumber: "+91 99887-76655",
        name: "Imran (Collaborator)"
      })
    },
    {
      title: "🔴 Purge Memory Vault (Critical Risk)",
      action: actionEngine.createAction("memory_action", "delete_memory_vault", {
        targetId: "ALL",
        reason: "User requested full factory reset"
      })
    }
  ];

  const handleExecutePreset = async (action: UniversalAction) => {
    if (action.risk === "high" || action.risk === "critical") {
      if (onTriggerModal) {
        onTriggerModal(action);
        return;
      }
    }

    const res = await actionEngine.executeAction(action);
    setHistory([...actionEngine.getHistory()]);
    if (res.success) {
      onShowToast(`Dispatched ${action.action} successfully!`);
    } else {
      onShowToast(`Action failed: ${res.error}`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`p-6 rounded-2xl border ${
        theme === "dark" 
          ? "bg-gradient-to-r from-slate-900 via-slate-900 to-amber-950/30 border-slate-800" 
          : "bg-white border-zinc-200 shadow-sm"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center text-slate-950 shadow-lg shadow-amber-500/20">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black tracking-tight">JSJ Universal Action Engine</h2>
                <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-amber-400 text-slate-950">
                  CENTRAL NERVOUS SYSTEM
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Standardized execution layer unifying Hardware, Agents, Vision, Memory, and Telecom with Risk Analysis.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-emerald-400 text-xs font-mono flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>Permission Guard: ACTIVE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Risk Tier Hierarchy */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { level: "🟢 Low Risk", desc: "Torch on, memory search, unit economics. Auto-executed with zero prompt.", color: "border-emerald-500/40 text-emerald-300" },
          { level: "🟡 Medium Risk", desc: "Open app, generate code, edit photo. Safe execution with activity logging.", color: "border-yellow-500/40 text-yellow-300" },
          { level: "🟠 High Risk", desc: "Place phone call, send SMS, mutate config. 1-touch confirmation required.", color: "border-amber-500/40 text-amber-300" },
          { level: "🔴 Critical Risk", desc: "Wipe memory vault, factory purge, billing. Mandatory 2-step security verification.", color: "border-rose-500/40 text-rose-300" }
        ].map((item, i) => (
          <div key={i} className={`p-4 rounded-xl border bg-slate-900/60 ${item.color}`}>
            <h4 className="font-bold text-xs mb-1">{item.level}</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Universal Action Dispatcher Console */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Presets & Action Schema */}
        <div className="lg:col-span-2 space-y-4">
          <div className={`p-5 rounded-2xl border ${
            theme === "dark" ? "bg-slate-900/70 border-slate-800" : "bg-white border-zinc-200"
          }`}>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
              <Play className="w-4 h-4 text-amber-400" />
              <span>Test Universal Action Dispatch</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              {sampleActionPresets.map((preset, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between"
                >
                  <div>
                    <h4 className="font-bold text-xs text-white mb-1">{preset.title}</h4>
                    <p className="text-[10px] text-slate-400 font-mono mb-2">
                      Intent: {preset.action.intent} | Target: {preset.action.action}
                    </p>
                  </div>
                  <button
                    onClick={() => handleExecutePreset(preset.action)}
                    className="w-full py-2 rounded-lg bg-amber-400/20 hover:bg-amber-400 text-amber-300 hover:text-slate-950 text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                  >
                    <Play className="w-3 h-3" />
                    <span>Dispatch Action</span>
                  </button>
                </div>
              ))}
            </div>

            {/* Universal JSON Schema Display */}
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                Universal Action Schema Standard:
              </span>
              <pre className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[11px] text-amber-300 overflow-x-auto">
{`{
  "intent": "device_action",
  "action": "toggle_flashlight",
  "parameters": {
    "state": "on"
  },
  "risk": "low",
  "confirmationRequired": false,
  "requiresPermission": ["CAMERA_FLASH"]
}`}
              </pre>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Execution History Log */}
        <div className={`p-5 rounded-2xl border flex flex-col ${
          theme === "dark" ? "bg-slate-900/70 border-slate-800" : "bg-white border-zinc-200"
        }`}>
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span>Action Dispatch Log</span>
            </h3>
            <span className="text-[10px] font-mono text-slate-500">{history.length} logged</span>
          </div>

          <div className="space-y-2.5 overflow-y-auto max-h-[380px] pr-1">
            {history.length === 0 ? (
              <div className="text-center py-8 text-slate-500 text-xs">
                No actions dispatched yet in this session.
              </div>
            ) : (
              history.map((item, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-xl border text-xs font-mono space-y-1 ${
                    item.success
                      ? "bg-slate-950/80 border-slate-800 text-slate-300"
                      : "bg-rose-950/20 border-rose-800 text-rose-300"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-amber-400 font-bold">{item.action}</span>
                    <span className="text-[10px] text-slate-500">{item.executedAt}</span>
                  </div>
                  <div className="text-[10px] text-slate-400 flex justify-between">
                    <span>Intent: {item.intent}</span>
                    <span className="text-cyan-400">{item.latencyMs}ms</span>
                  </div>
                  {item.error && (
                    <div className="text-[10px] text-rose-400">
                      Error: {item.error}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
