/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V117 — Sovereign Autonomous Device Intelligence Console
 * High-performance UI widget for autonomous device control, JIT permission monitor,
 * TaskGraph DAG workflow visualizer, HITL approval gate, and verified audit logging.
 */

import React, { useState, useEffect, useCallback } from "react";
import { 
  Smartphone, ShieldAlert, ShieldCheck, Camera, Flashlight, Battery, 
  Cpu, PhoneCall, MessageSquare, Mic, 
  CheckCircle2, AlertTriangle, RefreshCw, Send, Radio,
  Layers, History, Lock, Activity, PlayCircle,
  AlertOctagon, Play, Zap
} from "lucide-react";
import { AutonomousDeviceController } from "../v117/AutonomousDeviceController";
import { AndroidBridgeDetector } from "../v116/AndroidBridgeDetector";
import { V117VerificationSuite, V117TestResult } from "../v117/V117VerificationSuite";
import { EmergencyKillSwitch } from "../core/v110_4/EmergencyKillSwitch";
import { DeviceAuditEntry, DeviceWorkflowDefinition, DeviceApprovalRequest } from "../v117/types/device";

interface Props {
  theme?: "light" | "dark";
  onSendToChat?: (text: string) => void;
}

export default function V117SovereignDeviceWidget({ theme = "dark", onSendToChat }: Props) {
  const controller = AutonomousDeviceController.getInstance();
  const detector = AndroidBridgeDetector.getInstance();
  const ks = EmergencyKillSwitch.getInstance();

  // State
  const [deviceState, setDeviceState] = useState<any>(null);
  const [auditLogs, setAuditLogs] = useState<DeviceAuditEntry[]>([]);
  const [pendingApprovals, setPendingApprovals] = useState<DeviceApprovalRequest[]>([]);
  const [activeWorkflow, setActiveWorkflow] = useState<DeviceWorkflowDefinition | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [userPrompt, setUserPrompt] = useState("");
  const [activeTab, setActiveTab] = useState<"CONSOLE" | "WORKFLOWS" | "AUDIT" | "VERIFY_SUITE">("CONSOLE");
  const [testResults, setTestResults] = useState<V117TestResult[]>([]);
  const [isRunningTests, setIsRunningTests] = useState(false);
  const [voiceOrbState, setVoiceOrbState] = useState<"IDLE" | "LISTENING" | "THINKING" | "EXECUTING" | "VERIFIED">("IDLE");
  const [killSwitchActive, setKillSwitchActive] = useState<boolean>(ks.getStatus().isKilled);
  const [actionFeedback, setActionFeedback] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);

  // Load state and logs
  const refreshState = useCallback(async () => {
    try {
      const state = await controller.stateEngine.getSnapshot();
      setDeviceState(state);
      setAuditLogs(controller.audit.getEntries(25));
      setPendingApprovals(controller.risk.getPendingApprovals());
      setKillSwitchActive(ks.getStatus().isKilled);
    } catch (e) {
      console.error("[V117Widget] Failed to refresh state:", e);
    }
  }, [controller, ks]);

  useEffect(() => {
    refreshState();
    const interval = setInterval(refreshState, 2000);
    return () => clearInterval(interval);
  }, [refreshState]);

  // Execute single action
  const handleQuickAction = async (action: string, payload?: any) => {
    setIsProcessing(true);
    setVoiceOrbState("EXECUTING");
    setActionFeedback(null);
    try {
      const res = await controller.executor.execute({
        action,
        payload,
        userPrompt: `Quick Action: ${action}`
      });

      if (res.success && res.verified) {
        setActionFeedback({ message: res.message || `${action} executed & verified successfully.`, type: "success" });
        setVoiceOrbState("VERIFIED");
      } else if (res.executionState === "PENDING") {
        setActionFeedback({ message: `Action [${action}] halted: Human approval required!`, type: "info" });
        setVoiceOrbState("IDLE");
      } else {
        setActionFeedback({ message: res.message || `Action failed: ${res.reason}`, type: "error" });
        setVoiceOrbState("IDLE");
      }
      setTimeout(() => setVoiceOrbState("IDLE"), 2500);
      refreshState();
    } catch (err: any) {
      setActionFeedback({ message: `Execution error: ${err.message}`, type: "error" });
      setVoiceOrbState("IDLE");
    } finally {
      setIsProcessing(false);
    }
  };

  // Submit natural command (Hindi, English, Hinglish)
  const handleNaturalCommand = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!userPrompt.trim()) return;

    const command = userPrompt.trim();
    setUserPrompt("");
    setIsProcessing(true);
    setVoiceOrbState("THINKING");
    setActionFeedback(null);

    try {
      const result = await controller.agent.handleUserCommand(command);

      if (result.isDeviceAction) {
        setVoiceOrbState(result.success ? "VERIFIED" : "IDLE");
        setActionFeedback({
          message: result.reply || result.response,
          type: result.success ? "success" : result.executionState === "PENDING" ? "info" : "error"
        });
      } else {
        // Chat routing
        if (onSendToChat) {
          onSendToChat(command);
        }
        setActionFeedback({
          message: `Cognitive response: ${result.reply || result.response}`,
          type: "info"
        });
        setVoiceOrbState("IDLE");
      }
      setTimeout(() => setVoiceOrbState("IDLE"), 3000);
      refreshState();
    } catch (err: any) {
      setActionFeedback({ message: `Agent error: ${err.message}`, type: "error" });
      setVoiceOrbState("IDLE");
    } finally {
      setIsProcessing(false);
    }
  };

  // Resolve Human-In-The-Loop Approval
  const handleApproval = async (token: string, approve: boolean) => {
    const res = controller.risk.resolveApproval(token, approve);
    if (res.success && approve && res.request) {
      // Dispatch the approved request
      await controller.executor.execute({
        action: res.request.action,
        target: res.request.target,
        payload: res.request.parameters,
        approvalToken: token
      });
      setActionFeedback({ message: `Approved & dispatched ${res.request.action} to hardware.`, type: "success" });
    } else {
      setActionFeedback({ message: `Action approval rejected.`, type: "info" });
    }
    refreshState();
  };

  // Run full verification suite
  const handleRunVerificationSuite = async () => {
    setIsRunningTests(true);
    try {
      const suite = V117VerificationSuite.getInstance();
      const res = await suite.runFullMatrix();
      setTestResults(res.results);
      refreshState();
    } catch (err: any) {
      console.error("[V117] Suite failed:", err);
    } finally {
      setIsRunningTests(false);
    }
  };

  const isDark = theme === "dark";
  const isNative = deviceState?.environment === "native_android";

  return (
    <div className={`w-full rounded-2xl border ${isDark ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-white border-slate-200 text-slate-800"} shadow-xl overflow-hidden`}>
      {/* Top Banner & Sovereign Identity */}
      <div className={`p-4 sm:p-6 border-b ${isDark ? "border-slate-800 bg-slate-950/40" : "border-slate-100 bg-slate-50/70"}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-sky-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
              <Smartphone className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-bold text-lg sm:text-xl tracking-tight">JSJ AI V117</h2>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-semibold">
                  Sovereign Device Intelligence
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Autonomous Android Hardware Intelligence Layer • TaskGraph V4 • JIT Permissions
              </p>
            </div>
          </div>

          <div className="flex items-center flex-wrap gap-2">
            {/* Environment Badge */}
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono font-medium ${
              isNative 
                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
                : "bg-amber-500/10 text-amber-400 border-amber-500/20"
            }`}>
              <span className={`w-2 h-2 rounded-full ${isNative ? "bg-emerald-400 animate-pulse" : "bg-amber-400"}`} />
              <span>{isNative ? "Native Android (APK)" : "Browser Sandbox (Truthful Mode)"}</span>
            </div>

            {/* Kill Switch Indicator */}
            {killSwitchActive ? (
              <button 
                onClick={() => { ks.resumeSystem(); refreshState(); }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-semibold hover:bg-rose-500/30 transition"
              >
                <AlertOctagon className="w-3.5 h-3.5" />
                <span>Kill Switch Active (Resume)</span>
              </button>
            ) : (
              <button 
                onClick={() => { ks.triggerEmergencyStop("Admin trigger via V117 UI", "USER"); refreshState(); }}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800/60 text-slate-400 border border-slate-700/60 hover:text-rose-400 hover:border-rose-500/30 text-xs transition"
                title="Emergency Kill Switch Halt"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Emergency Halt</span>
              </button>
            )}

            <button 
              onClick={refreshState}
              className="p-2 rounded-lg bg-slate-800/40 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-700/50 transition"
              title="Refresh Telemetry"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live Device Telemetry Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 pt-4 border-t border-slate-800/60 text-xs">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-slate-400" />
            <span className="text-slate-400">Device:</span>
            <span className="font-mono font-medium truncate">{deviceState?.model || "Web Container"}</span>
          </div>

          <div className="flex items-center gap-2">
            <Battery className={`w-4 h-4 ${deviceState?.battery && deviceState.battery < 20 ? "text-rose-400" : "text-emerald-400"}`} />
            <span className="text-slate-400">Battery:</span>
            <span className="font-mono font-medium">
              {deviceState?.battery !== undefined ? `${deviceState.battery}%` : "Unavailable"}
              {deviceState?.charging ? " (Charging)" : ""}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-sky-400" />
            <span className="text-slate-400">Bridge Status:</span>
            <span className="font-mono font-medium">{deviceState?.bridgeStatus || "CHECKING"}</span>
          </div>

          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-indigo-400" />
            <span className="text-slate-400">Active Permissions:</span>
            <span className="font-mono font-medium">
              {deviceState?.permissions ? Object.values(deviceState.permissions).filter(Boolean).length : 0} / 5
            </span>
          </div>
        </div>
      </div>

      {/* Action Feedback Banner */}
      {actionFeedback && (
        <div className={`px-4 py-2.5 border-b text-xs flex items-center justify-between ${
          actionFeedback.type === "success" ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-300" :
          actionFeedback.type === "error" ? "bg-rose-500/10 border-rose-500/20 text-rose-300" :
          "bg-sky-500/10 border-sky-500/20 text-sky-300"
        }`}>
          <div className="flex items-center gap-2">
            {actionFeedback.type === "success" ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> :
             actionFeedback.type === "error" ? <AlertTriangle className="w-4 h-4 text-rose-400" /> :
             <Activity className="w-4 h-4 text-sky-400" />}
            <span className="font-medium">{actionFeedback.message}</span>
          </div>
          <button onClick={() => setActionFeedback(null)} className="text-slate-400 hover:text-white text-sm">×</button>
        </div>
      )}

      {/* Human-In-The-Loop Pending Approvals Alert Bar */}
      {pendingApprovals.length > 0 && (
        <div className="p-4 bg-amber-500/10 border-b border-amber-500/20">
          <div className="flex items-center gap-2 text-amber-400 font-semibold text-xs mb-2">
            <ShieldAlert className="w-4 h-4" />
            <span>HUMAN-IN-THE-LOOP AUTHORIZATION REQUIRED ({pendingApprovals.length})</span>
          </div>
          <div className="space-y-2">
            {pendingApprovals.map((appr) => (
              <div key={appr.approvalToken} className="p-3 rounded-xl bg-slate-900/90 border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 font-mono font-bold text-[10px]">
                      {appr.riskLevel || "HIGH RISK"}
                    </span>
                    <span className="font-semibold text-white">{appr.action}</span>
                    {appr.target && <span className="text-slate-400">Target: {appr.target}</span>}
                  </div>
                  <p className="text-slate-400 mt-1 font-mono text-[11px]">Token: {appr.approvalToken}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleApproval(appr.approvalToken, true)}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium transition shadow-sm"
                  >
                    Approve & Dispatch
                  </button>
                  <button
                    onClick={() => handleApproval(appr.approvalToken, false)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium transition"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Natural Command & Voice Orb Input */}
      <div className={`p-4 sm:p-6 border-b ${isDark ? "border-slate-800 bg-slate-900/50" : "border-slate-100 bg-slate-50/50"}`}>
        <form onSubmit={handleNaturalCommand} className="flex flex-col sm:flex-row items-center gap-3">
          {/* Sovereign Voice Orb Indicator */}
          <div className="relative flex items-center justify-center">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${
              voiceOrbState === "EXECUTING" ? "bg-amber-500 shadow-lg shadow-amber-500/40 animate-pulse scale-105" :
              voiceOrbState === "THINKING" ? "bg-indigo-600 shadow-lg shadow-indigo-500/40 animate-spin" :
              voiceOrbState === "VERIFIED" ? "bg-emerald-500 shadow-lg shadow-emerald-500/40" :
              voiceOrbState === "LISTENING" ? "bg-rose-500 shadow-lg shadow-rose-500/40 animate-pulse" :
              "bg-slate-800 border border-slate-700 text-slate-400"
            }`}>
              <Mic className="w-5 h-5 text-white" />
            </div>
            {voiceOrbState !== "IDLE" && (
              <span className="absolute -bottom-5 text-[9px] font-mono uppercase font-bold text-slate-400">
                {voiceOrbState}
              </span>
            )}
          </div>

          <div className="flex-1 w-full relative">
            <input
              type="text"
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
              placeholder="Boliye ya type karein (e.g. 'Torch on karo', 'Battery check karo', 'Call Sohil Sir', 'Camera kholo')"
              className={`w-full px-4 py-3 rounded-xl border text-sm transition outline-none ${
                isDark 
                  ? "bg-slate-950 border-slate-800 focus:border-indigo-500 text-slate-100 placeholder-slate-500" 
                  : "bg-white border-slate-300 focus:border-indigo-600 text-slate-800 placeholder-slate-400"
              }`}
            />
          </div>

          <button
            type="submit"
            disabled={isProcessing || !userPrompt.trim()}
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-medium text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 transition"
          >
            <Send className="w-4 h-4" />
            <span>Execute</span>
          </button>
        </form>

        {/* Quick Suggestion Chips */}
        <div className="flex items-center flex-wrap gap-2 mt-3 pt-2 text-xs">
          <span className="text-slate-500">Quick Prompts:</span>
          {["Torch on karo", "Torch off karo", "Battery kitni hai?", "Camera kholo", "Call Sohil Sir", "Open YouTube"].map((cmd) => (
            <button
              key={cmd}
              onClick={() => { setUserPrompt(cmd); }}
              className="px-2.5 py-1 rounded-lg bg-slate-800/40 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/40 transition font-mono text-[11px]"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className={`flex border-b text-xs font-semibold ${isDark ? "border-slate-800 bg-slate-950/20" : "border-slate-200 bg-slate-50/50"}`}>
        <button
          onClick={() => setActiveTab("CONSOLE")}
          className={`flex items-center gap-2 px-4 py-3 border-b-2 transition ${
            activeTab === "CONSOLE"
              ? "border-indigo-500 text-indigo-400 bg-indigo-500/5"
              : "border-transparent text-slate-400 hover:text-slate-200"
          }`}
        >
          <Zap className="w-4 h-4" />
          <span>Hardware Console</span>
        </button>

        <button
          onClick={() => setActiveTab("WORKFLOWS")}
          className={`flex items-center gap-2 px-4 py-3 border-b-2 transition ${
            activeTab === "WORKFLOWS"
              ? "border-indigo-500 text-indigo-400 bg-indigo-500/5"
              : "border-transparent text-slate-400 hover:text-slate-200"
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>TaskGraph Workflows</span>
        </button>

        <button
          onClick={() => setActiveTab("AUDIT")}
          className={`flex items-center gap-2 px-4 py-3 border-b-2 transition ${
            activeTab === "AUDIT"
              ? "border-indigo-500 text-indigo-400 bg-indigo-500/5"
              : "border-transparent text-slate-400 hover:text-slate-200"
          }`}
        >
          <History className="w-4 h-4" />
          <span>Verified Audit Trail</span>
        </button>

        <button
          onClick={() => setActiveTab("VERIFY_SUITE")}
          className={`flex items-center gap-2 px-4 py-3 border-b-2 transition ${
            activeTab === "VERIFY_SUITE"
              ? "border-indigo-500 text-indigo-400 bg-indigo-500/5"
              : "border-transparent text-slate-400 hover:text-slate-200"
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>21-Test Matrix (A-U)</span>
        </button>
      </div>

      {/* Tab Contents */}
      <div className="p-4 sm:p-6">
        {/* Tab 1: Hardware Console */}
        {activeTab === "CONSOLE" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xs uppercase font-mono tracking-wider font-bold text-slate-400 mb-3">
                Immediate Hardware Dispatches
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <button
                  onClick={() => handleQuickAction("TOGGLE_TORCH", { state: true })}
                  disabled={isProcessing}
                  className="p-3.5 rounded-xl border border-slate-800 bg-slate-900/60 hover:bg-slate-850 hover:border-amber-500/30 transition flex flex-col items-center gap-2 text-center group"
                >
                  <Flashlight className="w-5 h-5 text-amber-400 group-hover:scale-110 transition" />
                  <span className="text-xs font-semibold">Turn Torch ON</span>
                  <span className="text-[10px] text-slate-500">Immediate dispatch</span>
                </button>

                <button
                  onClick={() => handleQuickAction("TOGGLE_TORCH", { state: false })}
                  disabled={isProcessing}
                  className="p-3.5 rounded-xl border border-slate-800 bg-slate-900/60 hover:bg-slate-850 hover:border-slate-700 transition flex flex-col items-center gap-2 text-center group"
                >
                  <Flashlight className="w-5 h-5 text-slate-400 group-hover:scale-110 transition" />
                  <span className="text-xs font-semibold">Turn Torch OFF</span>
                  <span className="text-[10px] text-slate-500">Immediate dispatch</span>
                </button>

                <button
                  onClick={() => handleQuickAction("OPEN_CAMERA")}
                  disabled={isProcessing}
                  className="p-3.5 rounded-xl border border-slate-800 bg-slate-900/60 hover:bg-slate-850 hover:border-indigo-500/30 transition flex flex-col items-center gap-2 text-center group"
                >
                  <Camera className="w-5 h-5 text-indigo-400 group-hover:scale-110 transition" />
                  <span className="text-xs font-semibold">Open Camera</span>
                  <span className="text-[10px] text-slate-500">JIT Permission verified</span>
                </button>

                <button
                  onClick={() => handleQuickAction("CHECK_BATTERY")}
                  disabled={isProcessing}
                  className="p-3.5 rounded-xl border border-slate-800 bg-slate-900/60 hover:bg-slate-850 hover:border-emerald-500/30 transition flex flex-col items-center gap-2 text-center group"
                >
                  <Battery className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition" />
                  <span className="text-xs font-semibold">Query Battery</span>
                  <span className="text-[10px] text-slate-500">Live hardware telemetry</span>
                </button>
              </div>
            </div>

            {/* Allowlisted App Launcher */}
            <div>
              <h3 className="text-xs uppercase font-mono tracking-wider font-bold text-slate-400 mb-3">
                Allowlisted Android Package Launcher
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 text-xs">
                {[
                  { name: "YouTube", pkg: "youtube" },
                  { name: "WhatsApp", pkg: "whatsapp" },
                  { name: "Camera", pkg: "camera" },
                  { name: "Phone", pkg: "dialer" },
                  { name: "Settings", pkg: "settings" },
                  { name: "Chrome", pkg: "chrome" }
                ].map((app) => (
                  <button
                    key={app.pkg}
                    onClick={() => handleQuickAction("OPEN_APP", { app: app.pkg })}
                    className="p-2.5 rounded-lg border border-slate-800 bg-slate-900/40 hover:bg-slate-850 hover:border-sky-500/30 text-center transition"
                  >
                    <span className="font-semibold block truncate">{app.name}</span>
                    <span className="text-[9px] font-mono text-slate-500">{app.pkg}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* High-Risk Direct Gating Demonstration */}
            <div>
              <h3 className="text-xs uppercase font-mono tracking-wider font-bold text-slate-400 mb-3">
                High-Risk Protected Actions (Requires Human Approval)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => handleQuickAction("MAKE_CALL", { number: "+919876543210", recipient: "Sohil Sir" })}
                  className="p-3 rounded-xl border border-rose-500/20 bg-rose-500/5 hover:bg-rose-500/10 flex items-center justify-between text-left transition"
                >
                  <div className="flex items-center gap-3">
                    <PhoneCall className="w-5 h-5 text-rose-400" />
                    <div>
                      <span className="text-xs font-semibold block">Cellular Phone Call</span>
                      <span className="text-[11px] text-slate-400">Target: Sohil Sir (+919876543210)</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold">
                    HIGH RISK
                  </span>
                </button>

                <button
                  onClick={() => handleQuickAction("SEND_SMS", { recipient: "Sohil Sir", message: "Meeting starts in 5 minutes" })}
                  className="p-3 rounded-xl border border-rose-500/20 bg-rose-500/5 hover:bg-rose-500/10 flex items-center justify-between text-left transition"
                >
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-5 h-5 text-rose-400" />
                    <div>
                      <span className="text-xs font-semibold block">Send SMS Text</span>
                      <span className="text-[11px] text-slate-400">Target: Sohil Sir</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold">
                    HIGH RISK
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: TaskGraph Workflows */}
        {activeTab === "WORKFLOWS" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-sm">Multi-Step DAG Autonomous Workflows</h3>
                <p className="text-xs text-slate-400">Orchestrated through TaskGraph V4 with strict step dependencies</p>
              </div>
              <button
                onClick={async () => {
                  const wf = controller.workflow.createWorkflow("Battery Saver Optimization", [
                    {
                      stepId: "step_check",
                      title: "Audit Battery Telemetry",
                      action: "CHECK_CAPABILITY",
                      payload: { capability: "battery" },
                      riskLevel: "LOW",
                      requiresApproval: false,
                      status: "PENDING",
                      verified: false
                    },
                    {
                      stepId: "step_torch_off",
                      title: "Dim/Disable Torch to Conserve Power",
                      action: "TOGGLE_TORCH",
                      payload: { state: false },
                      dependsOn: ["step_check"],
                      riskLevel: "LOW",
                      requiresApproval: false,
                      status: "PENDING",
                      verified: false
                    }
                  ]);
                  setActiveWorkflow(wf);
                  const executed = await controller.workflow.executeWorkflow(wf.workflowId);
                  setActiveWorkflow({ ...executed });
                  refreshState();
                }}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium flex items-center gap-1.5 transition"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Launch Sample Workflow</span>
              </button>
            </div>

            {activeWorkflow ? (
              <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/40 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-200">{activeWorkflow.title}</span>
                  <span className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold ${
                    activeWorkflow.executionState === "COMPLETED" ? "bg-emerald-500/20 text-emerald-400" :
                    activeWorkflow.executionState === "RUNNING" ? "bg-indigo-500/20 text-indigo-400" :
                    "bg-slate-800 text-slate-400"
                  }`}>
                    {activeWorkflow.executionState}
                  </span>
                </div>

                <div className="space-y-2">
                  {activeWorkflow.steps.map((s, idx) => (
                    <div key={s.stepId} className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-slate-500">{idx + 1}.</span>
                        <span className="font-medium text-slate-300">{s.title}</span>
                        {s.dependsOn && s.dependsOn.length > 0 && (
                          <span className="text-[10px] text-slate-500 font-mono">
                            (Depends on: {s.dependsOn.join(", ")})
                          </span>
                        )}
                      </div>
                      <span className={`px-2 py-0.5 rounded font-mono text-[10px] ${
                        s.status === "COMPLETED" ? "text-emerald-400 bg-emerald-500/10" :
                        s.status === "RUNNING" ? "text-indigo-400 bg-indigo-500/10" :
                        "text-slate-500 bg-slate-800"
                      }`}>
                        {s.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-8 text-center text-slate-500 text-xs border border-dashed border-slate-800 rounded-xl">
                No active workflow running. Click "Launch Sample Workflow" to observe DAG execution.
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Verified Audit Trail */}
        {activeTab === "AUDIT" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-xs uppercase font-mono tracking-wider text-slate-400">
                Immutable Sovereign Audit Trail (Ring-Buffered)
              </h3>
              <span className="text-xs text-slate-500 font-mono">{auditLogs.length} events</span>
            </div>

            {auditLogs.length === 0 ? (
              <div className="p-8 text-center text-slate-500 text-xs border border-dashed border-slate-800 rounded-xl">
                No audit records yet. Dispatch an action from the console to record verification signatures.
              </div>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                {auditLogs.map((entry) => (
                  <div key={entry.eventId} className="p-3 rounded-xl border border-slate-800 bg-slate-950/40 text-xs font-mono space-y-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-indigo-400">{entry.action}</span>
                        <span className={`px-1.5 py-0.2 rounded text-[10px] ${
                          entry.risk === "HIGH" || entry.risk === "CRITICAL" ? "bg-rose-500/20 text-rose-300" : "bg-slate-800 text-slate-400"
                        }`}>
                          {entry.risk}
                        </span>
                        <span className={`px-1.5 py-0.2 rounded text-[10px] ${
                          entry.executionState === "EXECUTED" ? "bg-emerald-500/20 text-emerald-300" :
                          entry.executionState === "BLOCKED" ? "bg-rose-500/20 text-rose-300" :
                          "bg-amber-500/20 text-amber-300"
                        }`}>
                          {entry.executionState}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-500">
                        {new Date(entry.timestamp).toLocaleTimeString()}
                      </span>
                    </div>

                    <div className="text-[11px] text-slate-400 flex items-center justify-between">
                      <span>Intent: "{entry.userIntent}"</span>
                      <span className="text-slate-500">Source: {entry.bridgeState === "ONLINE" ? "NATIVE_ANDROID" : "BROWSER_SANDBOX"}</span>
                    </div>

                    <div className="text-[10px] text-slate-600 truncate">
                      Sig: {entry.eventId}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 4: 21-Test Matrix (A-U) */}
        {activeTab === "VERIFY_SUITE" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-sm">21-Point Sovereign Test Matrix (A to U)</h3>
                <p className="text-xs text-slate-400">Rigorous non-regression, security, permission, and hardware verification suite</p>
              </div>

              <button
                onClick={handleRunVerificationSuite}
                disabled={isRunningTests}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-emerald-600/20 transition"
              >
                {isRunningTests ? <RefreshCw className="w-4 h-4 animate-spin" /> : <PlayCircle className="w-4 h-4" />}
                <span>{isRunningTests ? "Running Tests..." : "Run Test Matrix"}</span>
              </button>
            </div>

            {testResults.length > 0 ? (
              <div className="space-y-2">
                <div className="flex items-center gap-4 text-xs font-semibold p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-emerald-400">Passed: {testResults.filter(r => r.status === "PASS").length} / {testResults.length}</span>
                  <span className="text-rose-400">Failed: {testResults.filter(r => r.status === "FAIL").length}</span>
                  <span className="text-slate-400">Overall: {testResults.every(r => r.status === "PASS") ? "100% OPERATIONAL" : "DEGRADED"}</span>
                </div>

                <div className="grid grid-cols-1 gap-2 max-h-96 overflow-y-auto pr-1 text-xs font-mono">
                  {testResults.map((t) => (
                    <div key={t.code} className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-5 text-center font-bold text-indigo-400">[{t.code}]</span>
                        <span className="font-medium text-slate-300">{t.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-slate-500">{t.durationMs}ms</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          t.status === "PASS" ? "bg-emerald-500/20 text-emerald-400" : "bg-rose-500/20 text-rose-400"
                        }`}>
                          {t.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-8 text-center text-slate-500 text-xs border border-dashed border-slate-800 rounded-xl">
                Test matrix ready. Click "Run Test Matrix" to evaluate all 21 verification points.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
