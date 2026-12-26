/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V116 — Sovereign Android Bridge & Hardware Control Console
 * UI Widget providing live bridge detection, hardware telemetry, JIT permission monitor,
 * human-in-the-loop approval cards, dynamic voice orb, and TaskGraph device runner.
 */

import React, { useState, useEffect } from "react";
import { 
  Smartphone, ShieldAlert, ShieldCheck, Camera, Flashlight, Battery, 
  Cpu, PhoneCall, MessageSquare, Bell, Mic, Volume2, Play, CheckCircle2, 
  XCircle, AlertTriangle, RefreshCw, Send, Radio, ExternalLink, Zap
} from "lucide-react";
import { AndroidBridgeDetector } from "../v116/AndroidBridgeDetector";
import { AndroidBridgeController } from "../v116/AndroidBridgeController";
import { JSJAndroidBridge } from "../v116/JSJAndroidBridge";
import { V116NativeVoiceService } from "../v116/V116NativeVoiceService";
import { V116DeviceWorkflowRunner, DeviceWorkflow } from "../v116/V116DeviceWorkflowRunner";
import { 
  AndroidBridgeDetectorState, 
  DeviceActionContract, 
  VoiceState, 
  AndroidPermission, 
  PermissionState 
} from "../v116/types";

interface Props {
  theme?: "light" | "dark";
  onSendToChat?: (text: string) => void;
}

export default function V116AndroidBridgeWidget({ theme = "dark", onSendToChat }: Props) {
  const [detectorState, setDetectorState] = useState<AndroidBridgeDetectorState>(() => 
    AndroidBridgeDetector.getInstance().getState()
  );
  const [voiceState, setVoiceState] = useState<VoiceState>("IDLE");
  const [pendingApprovals, setPendingApprovals] = useState<DeviceActionContract[]>([]);
  const [executionLogs, setExecutionLogs] = useState<any[]>([]);
  const [activeWorkflow, setActiveWorkflow] = useState<DeviceWorkflow | null>(null);
  const [customActionText, setCustomActionText] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [torchOn, setTorchOn] = useState(false);

  const detector = AndroidBridgeDetector.getInstance();
  const controller = AndroidBridgeController.getInstance();
  const bridge = JSJAndroidBridge.getInstance();
  const voiceService = V116NativeVoiceService.getInstance();
  const workflowRunner = V116DeviceWorkflowRunner.getInstance();

  useEffect(() => {
    const unsubDetector = detector.subscribe(setDetectorState);
    const unsubVoice = voiceService.subscribe(setVoiceState);

    // Initial load of pending approvals
    setPendingApprovals(controller.getPendingApprovals());

    // Refresh pending approvals interval
    const interval = setInterval(() => {
      setPendingApprovals(controller.getPendingApprovals());
    }, 1500);

    return () => {
      unsubDetector();
      unsubVoice();
      clearInterval(interval);
    };
  }, []);

  const addLog = (title: string, data: any, type: "success" | "warn" | "error" = "success") => {
    setExecutionLogs(prev => [
      {
        id: "log_" + Date.now() + "_" + Math.random().toString(36).substr(2, 4),
        time: new Date().toLocaleTimeString(),
        title,
        data,
        type
      },
      ...prev.slice(0, 40)
    ]);
  };

  const handleQuickAction = async (action: string) => {
    setIsProcessing(true);
    try {
      if (action === "OPEN_CAMERA") {
        const res = await bridge.openCamera();
        addLog("Open Camera Action", res, res.executed ? "success" : "warn");
      } else if (action === "TOGGLE_TORCH") {
        const nextState = !torchOn;
        const res = await bridge.toggleTorch(nextState);
        if (res.executed) setTorchOn(nextState);
        addLog(`Torch ${nextState ? "ON" : "OFF"}`, res, res.executed ? "success" : "warn");
      } else if (action === "CHECK_BATTERY") {
        const res = await bridge.getBatteryStatus();
        addLog("Battery Telemetry", res, res.executed ? "success" : "warn");
      } else if (action === "DEVICE_INFO") {
        const res = await bridge.getDeviceInfo();
        addLog("Hardware Specifications", res, "success");
      } else if (action === "GET_CONTACTS") {
        const res = await bridge.getContacts();
        addLog("Contacts Provider Query", res, res.executed ? "success" : "warn");
      } else if (action === "OPEN_YOUTUBE") {
        const res = await bridge.openApp("YouTube");
        addLog("Launch YouTube", res, res.executed ? "success" : "warn");
      } else if (action === "TEST_HIGH_RISK_CALL") {
        const contract = controller.parseIntentToAction("call Sohil Sir 9876543210");
        if (contract) {
          const res = await controller.dispatchAction(contract);
          setPendingApprovals(controller.getPendingApprovals());
          addLog("High-Risk Call Authorization", res, "warn");
        }
      } else if (action === "TEST_HIGH_RISK_SMS") {
        const contract = controller.parseIntentToAction("send sms to 9876543210 with message Alert from JSJ AI V116");
        if (contract) {
          const res = await controller.dispatchAction(contract);
          setPendingApprovals(controller.getPendingApprovals());
          addLog("High-Risk SMS Authorization", res, "warn");
        }
      }
    } catch (e: any) {
      addLog("Action Exception", { error: e.message }, "error");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleApprove = async (actionId: string) => {
    setIsProcessing(true);
    try {
      const res = await controller.approveAction(actionId);
      setPendingApprovals(controller.getPendingApprovals());
      addLog("Action Approved", res, res.success ? "success" : "warn");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReject = (actionId: string) => {
    const res = controller.rejectAction(actionId, "Cancelled by user via V116 Console");
    setPendingApprovals(controller.getPendingApprovals());
    addLog("Action Rejected", res, "warn");
  };

  const handleCustomActionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customActionText.trim()) return;
    setIsProcessing(true);
    try {
      const contract = controller.parseIntentToAction(customActionText);
      if (contract) {
        const res = await controller.dispatchAction(contract);
        setPendingApprovals(controller.getPendingApprovals());
        addLog(`Dispatched: ${customActionText}`, res, res.status === "EXECUTED" ? "success" : "warn");
      } else {
        addLog("Unrecognized Device Action", { text: customActionText }, "warn");
      }
    } finally {
      setCustomActionText("");
      setIsProcessing(false);
    }
  };

  const handleToggleVoice = async () => {
    if (voiceState === "LISTENING") {
      voiceService.stopListening();
    } else {
      const started = await voiceService.startListening((transcript) => {
        addLog("Voice Transcript", { transcript }, "success");
        if (onSendToChat) {
          onSendToChat(transcript);
        }
      });
      if (!started) {
        addLog("Voice Service Notice", { message: "Microphone speech recognition not active in current sandbox." }, "warn");
      }
    }
  };

  const handleStartWorkflow = () => {
    const wf = workflowRunner.createWorkflowForGoal("Autonomous Multi-Step Camera Visual Inspection Workflow");
    setActiveWorkflow(wf);
    addLog("TaskGraph Workflow Initialized", wf, "success");
  };

  const handleStepWorkflow = async () => {
    if (!activeWorkflow) return;
    setIsProcessing(true);
    try {
      const updated = await workflowRunner.executeNextStep(activeWorkflow.id);
      setActiveWorkflow({ ...updated });
      addLog(`Workflow Step ${updated.currentNodeIndex}`, updated, "success");
    } finally {
      setIsProcessing(false);
    }
  };

  const getOrbColor = () => {
    switch (voiceState) {
      case "LISTENING":
        return "bg-cyan-500 shadow-cyan-500/50 animate-pulse";
      case "PROCESSING":
        return "bg-amber-500 shadow-amber-500/50 animate-spin";
      case "EXECUTING":
        return "bg-emerald-500 shadow-emerald-500/50 animate-bounce";
      case "SPEAKING":
        return "bg-indigo-500 shadow-indigo-500/50 animate-pulse";
      case "ERROR":
        return "bg-rose-500 shadow-rose-500/50";
      default:
        return "bg-slate-600 shadow-slate-900";
    }
  };

  return (
    <div className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 md:p-6 text-slate-100 shadow-2xl space-y-6">
      {/* 1. Header & Bridge Status Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg">
            <Smartphone className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-white tracking-wide">JSJ AI V116</h2>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-950 text-indigo-300 border border-indigo-700/50">
                ANDROID BRIDGE LAYER
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Sovereign Hardware Controller • Just-In-Time Permissions • Safe Execution Boundaries
            </p>
          </div>
        </div>

        {/* Real-time Environment Status Badge */}
        <div className="flex items-center gap-2">
          {detectorState.bridgeAvailable ? (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Android APK Native Bridge (Connected)</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-950/40 border border-amber-600/40 text-amber-300 text-xs font-semibold">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span>Web Browser Sandbox (Hardware Gated)</span>
            </div>
          )}
          <button 
            type="button"
            onClick={() => detector.refresh()}
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 transition-all"
            title="Refresh Bridge Detector"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 2. Top Metric Ribbon (Environment Truthfulness) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-slate-900/80 border border-slate-800/80 rounded-xl p-3">
          <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider block">Environment</span>
          <div className="mt-1 flex items-center gap-1.5 font-bold text-sm text-slate-200">
            <span className={`w-2 h-2 rounded-full ${detectorState.environment === "ANDROID" ? "bg-emerald-400" : "bg-sky-400"}`} />
            {detectorState.environment === "ANDROID" ? "Android WebView" : "Standard Web"}
          </div>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Mode: {detectorState.executionMode}</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800/80 rounded-xl p-3">
          <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider block">Hardware Control</span>
          <div className="mt-1 flex items-center gap-1.5 font-bold text-sm">
            {detectorState.hardwareExecution ? (
              <span className="text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Native Direct
              </span>
            ) : (
              <span className="text-amber-400 flex items-center gap-1">
                <ShieldAlert className="w-4 h-4" /> Truthful Sandbox
              </span>
            )}
          </div>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Bridge Ver: {detectorState.bridgeVersion}</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800/80 rounded-xl p-3">
          <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider block">Voice Service State</span>
          <div className="mt-1 flex items-center gap-1.5 font-bold text-sm text-slate-200">
            <span className={`w-2 h-2 rounded-full ${voiceState === "LISTENING" ? "bg-cyan-400 animate-ping" : "bg-slate-400"}`} />
            {voiceState}
          </div>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Foreground Service</span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800/80 rounded-xl p-3">
          <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider block">Pending Approvals</span>
          <div className="mt-1 flex items-center gap-1.5 font-bold text-sm">
            <span className={pendingApprovals.length > 0 ? "text-amber-400" : "text-slate-300"}>
              {pendingApprovals.length} Action{pendingApprovals.length === 1 ? "" : "s"}
            </span>
          </div>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Human-In-The-Loop</span>
        </div>
      </div>

      {/* 3. Human-In-The-Loop Approval Cards (If pending) */}
      {pendingApprovals.length > 0 && (
        <div className="space-y-3 bg-amber-950/20 border border-amber-600/40 rounded-xl p-4">
          <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
            <ShieldAlert className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>High-Risk Action Authorization Gate ({pendingApprovals.length} Pending)</span>
          </div>
          <p className="text-xs text-slate-300">
            JSJ AI V116 enforces strict Human-In-The-Loop safety: cellular phone calls and SMS dispatches must be explicitly approved before native intent execution.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
            {pendingApprovals.map(card => (
              <div key={card.actionId} className="bg-slate-900/90 border border-amber-500/40 rounded-lg p-3.5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-900/60 text-amber-200 border border-amber-500/40">
                    {card.action}
                  </span>
                  <span className="text-[10px] text-slate-400">ID: {card.actionId.slice(-6)}</span>
                </div>
                <div>
                  <div className="text-xs font-semibold text-white">Target: {card.recipient || "Specified Contact"}</div>
                  <div className="text-[11px] text-slate-300 mt-0.5 line-clamp-2">
                    {card.message || card.approvalRationale || "Hardware dispatch awaiting sovereign confirmation."}
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    disabled={isProcessing}
                    onClick={() => handleApprove(card.actionId)}
                    className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-md text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> Approve & Send
                  </button>
                  <button
                    type="button"
                    disabled={isProcessing}
                    onClick={() => handleReject(card.actionId)}
                    className="flex-1 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-md text-xs font-bold transition-all border border-slate-700 flex items-center justify-center gap-1.5"
                  >
                    <XCircle className="w-3.5 h-3.5" /> Cancel
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Voice Orb & Quick Hardware Controls Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left: Interactive Voice Orb */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex flex-col items-center justify-center text-center space-y-4">
          <div className="relative flex items-center justify-center">
            {/* Pulsing visual halo */}
            <div className={`w-24 h-24 rounded-full ${getOrbColor()} transition-all duration-300 flex items-center justify-center shadow-xl`}>
              <button 
                type="button"
                onClick={handleToggleVoice}
                className="w-16 h-16 rounded-full bg-slate-950 hover:bg-slate-900 border border-white/20 flex items-center justify-center text-white transition-all transform active:scale-95"
                title="Tap to speak or start voice loop"
              >
                {voiceState === "LISTENING" ? (
                  <Mic className="w-7 h-7 text-cyan-400 animate-bounce" />
                ) : voiceState === "SPEAKING" ? (
                  <Volume2 className="w-7 h-7 text-indigo-400 animate-pulse" />
                ) : (
                  <Mic className="w-7 h-7 text-slate-300" />
                )}
              </button>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">V116 Sovereign Voice Orb</h3>
            <p className="text-[11px] text-slate-400 mt-1 max-w-xs">
              State: <strong className="text-indigo-300">{voiceState}</strong>. Tap orb to speak voice commands or invoke foreground voice listener.
            </p>
          </div>
        </div>

        {/* Middle: Hardware Action Dispatcher */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-3 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">Direct Hardware Dispatch Pad</h3>
            <span className="text-[10px] text-slate-400">Truthful execution checks enabled</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button
              type="button"
              disabled={isProcessing}
              onClick={() => handleQuickAction("OPEN_CAMERA")}
              className="p-2.5 bg-slate-950 hover:bg-slate-800/90 border border-slate-800 rounded-lg text-left flex flex-col gap-1 text-slate-200 transition-all hover:border-indigo-500/50"
            >
              <Camera className="w-4 h-4 text-indigo-400" />
              <span className="text-xs font-semibold">Camera</span>
              <span className="text-[9px] text-slate-400">JIT Permission</span>
            </button>

            <button
              type="button"
              disabled={isProcessing}
              onClick={() => handleQuickAction("TOGGLE_TORCH")}
              className={`p-2.5 bg-slate-950 hover:bg-slate-800/90 border rounded-lg text-left flex flex-col gap-1 text-slate-200 transition-all ${torchOn ? "border-amber-500 bg-amber-950/20" : "border-slate-800"}`}
            >
              <Flashlight className={`w-4 h-4 ${torchOn ? "text-amber-400" : "text-slate-400"}`} />
              <span className="text-xs font-semibold">Torch {torchOn ? "(ON)" : "(OFF)"}</span>
              <span className="text-[9px] text-slate-400">Toggle Flash</span>
            </button>

            <button
              type="button"
              disabled={isProcessing}
              onClick={() => handleQuickAction("CHECK_BATTERY")}
              className="p-2.5 bg-slate-950 hover:bg-slate-800/90 border border-slate-800 rounded-lg text-left flex flex-col gap-1 text-slate-200 transition-all hover:border-emerald-500/50"
            >
              <Battery className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-semibold">Battery</span>
              <span className="text-[9px] text-slate-400">Telemetry Status</span>
            </button>

            <button
              type="button"
              disabled={isProcessing}
              onClick={() => handleQuickAction("DEVICE_INFO")}
              className="p-2.5 bg-slate-950 hover:bg-slate-800/90 border border-slate-800 rounded-lg text-left flex flex-col gap-1 text-slate-200 transition-all hover:border-cyan-500/50"
            >
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-semibold">Specs</span>
              <span className="text-[9px] text-slate-400">Hardware Info</span>
            </button>

            <button
              type="button"
              disabled={isProcessing}
              onClick={() => handleQuickAction("OPEN_YOUTUBE")}
              className="p-2.5 bg-slate-950 hover:bg-slate-800/90 border border-slate-800 rounded-lg text-left flex flex-col gap-1 text-slate-200 transition-all hover:border-rose-500/50"
            >
              <ExternalLink className="w-4 h-4 text-rose-400" />
              <span className="text-xs font-semibold">Open YouTube</span>
              <span className="text-[9px] text-slate-400">Package Allowlist</span>
            </button>

            <button
              type="button"
              disabled={isProcessing}
              onClick={() => handleQuickAction("GET_CONTACTS")}
              className="p-2.5 bg-slate-950 hover:bg-slate-800/90 border border-slate-800 rounded-lg text-left flex flex-col gap-1 text-slate-200 transition-all hover:border-purple-500/50"
            >
              <PhoneCall className="w-4 h-4 text-purple-400" />
              <span className="text-xs font-semibold">Contacts</span>
              <span className="text-[9px] text-slate-400">ContentProvider</span>
            </button>

            <button
              type="button"
              disabled={isProcessing}
              onClick={() => handleQuickAction("TEST_HIGH_RISK_CALL")}
              className="p-2.5 bg-slate-950 hover:bg-slate-800/90 border border-amber-600/40 rounded-lg text-left flex flex-col gap-1 text-amber-200 transition-all hover:border-amber-400"
            >
              <PhoneCall className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-semibold">Test Call Gate</span>
              <span className="text-[9px] text-amber-400/80">High Risk (HITL)</span>
            </button>

            <button
              type="button"
              disabled={isProcessing}
              onClick={() => handleQuickAction("TEST_HIGH_RISK_SMS")}
              className="p-2.5 bg-slate-950 hover:bg-slate-800/90 border border-amber-600/40 rounded-lg text-left flex flex-col gap-1 text-amber-200 transition-all hover:border-amber-400"
            >
              <MessageSquare className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-semibold">Test SMS Gate</span>
              <span className="text-[9px] text-amber-400/80">High Risk (HITL)</span>
            </button>
          </div>

          {/* Natural Language Intent Input */}
          <form onSubmit={handleCustomActionSubmit} className="flex gap-2 pt-1">
            <input
              type="text"
              value={customActionText}
              onChange={e => setCustomActionText(e.target.value)}
              placeholder="Type device action (e.g. 'open camera', 'call Sohil', 'torch on')..."
              className="flex-1 px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              disabled={isProcessing || !customActionText.trim()}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all"
            >
              <Send className="w-3.5 h-3.5" /> Dispatch
            </button>
          </form>
        </div>
      </div>

      {/* 5. Just-In-Time Permissions Matrix & TaskGraph Workflow Runner */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* JIT Permissions */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">Just-In-Time Android Permissions</h3>
            <span className="text-[10px] text-slate-400">Zero startup spam</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            {Object.entries(detectorState.permissions).map(([perm, state]) => (
              <div key={perm} className="flex items-center justify-between bg-slate-950 p-2 rounded-lg border border-slate-800/80">
                <span className="text-slate-300 font-mono text-[11px]">{perm}</span>
                <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                  state === "GRANTED" ? "bg-emerald-950 text-emerald-300 border border-emerald-700/50" :
                  state === "DENIED" ? "bg-rose-950 text-rose-300 border border-rose-700/50" :
                  "bg-slate-900 text-slate-400 border border-slate-700/50"
                }`}>
                  {state}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* TaskGraph Device Workflow Runner */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">TaskGraph Device Workflows</h3>
            {!activeWorkflow ? (
              <button
                type="button"
                onClick={handleStartWorkflow}
                className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded text-[11px] font-bold transition-all"
              >
                Create Inspection DAG
              </button>
            ) : (
              <button
                type="button"
                onClick={handleStepWorkflow}
                disabled={activeWorkflow.status === "COMPLETED" || isProcessing}
                className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded text-[11px] font-bold transition-all flex items-center gap-1"
              >
                <Play className="w-3 h-3" /> Advance Step ({activeWorkflow.currentNodeIndex + 1}/{activeWorkflow.nodes.length})
              </button>
            )}
          </div>

          {activeWorkflow ? (
            <div className="space-y-2">
              <div className="text-xs font-semibold text-indigo-300">{activeWorkflow.title}</div>
              <div className="space-y-1.5">
                {activeWorkflow.nodes.map((node, idx) => (
                  <div 
                    key={node.id} 
                    className={`p-2 rounded-lg border text-xs flex items-center justify-between ${
                      node.status === "COMPLETED" ? "bg-emerald-950/40 border-emerald-600/40 text-emerald-200" :
                      node.status === "RUNNING" ? "bg-cyan-950/40 border-cyan-600/40 text-cyan-200 animate-pulse" :
                      node.status === "PAUSED_FOR_APPROVAL" ? "bg-amber-950/40 border-amber-600/40 text-amber-200" :
                      "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px]">#{idx + 1}</span>
                      <span>{node.title}</span>
                    </div>
                    <span className="text-[10px] font-bold uppercase">{node.status}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-xs text-slate-400 bg-slate-950 p-3 rounded-lg border border-slate-800">
              Click &apos;Create Inspection DAG&apos; to orchestrate a multi-step hardware workflow (Camera -&gt; Vision Agent -&gt; Synthesis) with state checkpoints.
            </div>
          )}
        </div>
      </div>

      {/* 6. Execution Audit Trail Console */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Radio className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            <span>V116 Real-Time Hardware Audit Trail</span>
          </h3>
          <button
            type="button"
            onClick={() => setExecutionLogs([])}
            className="text-[10px] text-slate-400 hover:text-slate-200"
          >
            Clear
          </button>
        </div>

        <div className="max-h-40 overflow-y-auto space-y-1.5 font-mono text-[11px] pr-1">
          {executionLogs.length === 0 ? (
            <div className="text-slate-500 italic py-2">No hardware actions logged in current session.</div>
          ) : (
            executionLogs.map(log => (
              <div 
                key={log.id} 
                className={`p-1.5 rounded border ${
                  log.type === "error" ? "bg-rose-950/40 border-rose-800/40 text-rose-300" :
                  log.type === "warn" ? "bg-amber-950/40 border-amber-800/40 text-amber-300" :
                  "bg-slate-950 border-slate-800/80 text-slate-300"
                }`}
              >
                <div className="flex items-center justify-between text-[10px] text-slate-400">
                  <span className="font-bold text-slate-200">{log.title}</span>
                  <span>{log.time}</span>
                </div>
                <div className="text-[10px] mt-0.5 opacity-90 truncate">
                  {typeof log.data === "string" ? log.data : JSON.stringify(log.data)}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
