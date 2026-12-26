/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V21.1 — Quick Command Panel
 * Iron-Man / JARVIS Sovereign Blue Swipe-Down Control Center
 * 
 * Includes 10 Primary Controls:
 * 1. 🔇 Mute / Unmute AI voice
 * 2. 🎤 Voice Mode
 * 3. 🧠 Memory
 * 4. 👁 Vision
 * 5. 📷 Camera
 * 6. 🔦 Torch
 * 7. 🔋 Battery
 * 8. 📱 Device
 * 9. ⚙ Settings
 * 10. 🛑 EMERGENCY STOP (Mandatory & Non-bypassable)
 */

import React, { useState, useEffect } from "react";
import {
  Volume2,
  VolumeX,
  Mic,
  MicOff,
  Brain,
  Eye,
  Camera,
  Flashlight,
  Battery as BatteryIcon,
  Smartphone,
  Settings,
  AlertOctagon,
  ChevronUp,
  Shield,
  Activity,
  Wifi,
  Sparkles,
  Info,
  CheckCircle2,
  AlertTriangle,
  Lock,
  RefreshCw,
  X
} from "lucide-react";
import { RuntimeCapabilities, RiskLevel } from "../types/gesture";
import { SovereignSecurityGate } from "../core/SovereignSecurityGate";

interface QuickCommandPanelProps {
  isOpen: boolean;
  progress: number; // 0 (closed) to 1 (fully open)
  onClose: () => void;
  // System State Props
  isVoiceMuted: boolean;
  onToggleVoiceMute: () => void;
  voiceListening: boolean;
  onToggleVoiceMode: () => void;
  memoriesCount: number;
  onNavigateToTab: (tab: "home" | "chat" | "voice" | "vision" | "device" | "task" | "studio" | "memory" | "settings" | "diagnostics") => void;
  isEmergencyActive: boolean;
  onTriggerEmergencyStop: () => void;
  onUnlockEmergencyStop: () => void;
  batteryLevel: number;
  isOffline: boolean;
  torchActive: boolean;
  onToggleTorch: () => void;
  activeAgent: string;
  theme?: "dark" | "light";
  onRunTestGestureSuite?: () => void;
}

export const QuickCommandPanel: React.FC<QuickCommandPanelProps> = ({
  isOpen,
  progress,
  onClose,
  isVoiceMuted,
  onToggleVoiceMute,
  voiceListening,
  onToggleVoiceMode,
  memoriesCount,
  onNavigateToTab,
  isEmergencyActive,
  onTriggerEmergencyStop,
  onUnlockEmergencyStop,
  batteryLevel,
  isOffline,
  torchActive,
  onToggleTorch,
  activeAgent,
  theme = "dark",
  onRunTestGestureSuite
}) => {
  const [capabilities, setCapabilities] = useState<RuntimeCapabilities>(() => {
    return SovereignSecurityGate.getInstance().detectRuntimeCapabilities();
  });

  const [hardwareNotice, setHardwareNotice] = useState<string | null>(null);
  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [liveBattery, setLiveBattery] = useState<{ level: number; charging: boolean } | null>(null);

  useEffect(() => {
    const gate = SovereignSecurityGate.getInstance();
    const caps = gate.detectRuntimeCapabilities();
    setCapabilities(caps);

    // Read real battery API if available
    if (typeof navigator !== "undefined" && "getBattery" in navigator) {
      (navigator as any).getBattery().then((batt: any) => {
        setLiveBattery({
          level: Math.round(batt.level * 100),
          charging: batt.charging
        });
        batt.addEventListener("levelchange", () => {
          setLiveBattery({ level: Math.round(batt.level * 100), charging: batt.charging });
        });
        batt.addEventListener("chargingchange", () => {
          setLiveBattery({ level: Math.round(batt.level * 100), charging: batt.charging });
        });
      }).catch(() => {
        // Battery API permission restricted
      });
    }

    // Escape key listener for accessible closing
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Handle hardware torch with truthful runtime verification
  const handleTorchClick = async () => {
    if (isEmergencyActive) {
      setHardwareNotice("Action blocked: Emergency Stop is currently active.");
      setTimeout(() => setHardwareNotice(null), 3000);
      return;
    }

    if (capabilities.runtimeMode === "BROWSER_SANDBOX") {
      setHardwareNotice("Physical flashlight unavailable in this runtime.");
      setTimeout(() => setHardwareNotice(null), 4000);
      return;
    }

    if (capabilities.isAndroidBridge) {
      // Native Android Bridge call
      try {
        const bridge = (window as any).AndroidBridge || (window as any).JSJAndroidBridge;
        if (bridge?.toggleTorch) {
          bridge.toggleTorch();
          onToggleTorch();
          return;
        }
      } catch (err) {
        console.warn("Android bridge torch invoke error", err);
      }
    }

    setHardwareNotice("Physical flashlight unavailable in this runtime.");
    setTimeout(() => setHardwareNotice(null), 4000);
  };

  // Handle Camera quick snapshot / preview
  const handleCameraClick = async () => {
    if (isEmergencyActive) {
      setHardwareNotice("Action blocked: Emergency Stop is currently active.");
      setTimeout(() => setHardwareNotice(null), 3000);
      return;
    }

    if (cameraActive) {
      if (cameraStream) {
        cameraStream.getTracks().forEach(t => t.stop());
        setCameraStream(null);
      }
      setCameraActive(false);
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setHardwareNotice("Native device control unavailable in this environment (No camera media device).");
      setTimeout(() => setHardwareNotice(null), 4000);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      setCameraStream(stream);
      setCameraActive(true);
      setHardwareNotice("Camera active: Front/Back sensor linked via secure WebRTC channel.");
      setTimeout(() => setHardwareNotice(null), 3500);
    } catch (e: any) {
      setHardwareNotice("Camera permission denied or camera device unavailable.");
      setTimeout(() => setHardwareNotice(null), 4000);
    }
  };

  // Keyboard accessibility: Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // If closed and progress is 0, do not render to preserve memory & prevent layout passes
  if (!isOpen && progress <= 0.01) {
    return null;
  }

  // Calculate panel translation (follow finger smoothly during swipe, or slide in)
  const translateYPercent = isOpen ? (1 - progress) * -100 : (1 - progress) * -100;

  return (
    <div
      role="dialog"
      aria-label="JSJ Quick Command Panel"
      aria-modal="true"
      className="fixed inset-0 z-50 pointer-events-none flex flex-col justify-start"
    >
      {/* Backdrop with dynamic opacity based on progress */}
      <div
        onClick={onClose}
        style={{ opacity: Math.min(0.75, progress * 0.75) }}
        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-200 pointer-events-auto cursor-pointer"
        title="Tap to dismiss Quick Command Panel"
      />

      {/* Main Command Sheet Card */}
      <div
        style={{
          transform: `translateY(${translateYPercent}%)`,
          transition: progress === 1 || progress === 0 ? "transform 0.28s cubic-bezier(0.16, 1, 0.3, 1)" : "none"
        }}
        className="relative w-full max-w-xl mx-auto bg-gradient-to-b from-[#060D24]/98 via-[#0A163B]/95 to-[#040817]/98 border-b-2 border-cyan-400/50 rounded-b-3xl shadow-[0_20px_60px_rgba(0,229,255,0.25)] text-slate-100 pointer-events-auto p-4 sm:p-5 max-h-[92vh] overflow-y-auto overscroll-contain select-none"
      >
        {/* Futuristic Top Header Pill & Handle */}
        <div className="flex items-center justify-between pb-3 border-b border-blue-500/25">
          <div className="flex items-center gap-2.5">
            {/* Holographic JSJ Orb Indicator */}
            <div className="relative w-7 h-7 rounded-full bg-cyan-500/20 border border-cyan-400/60 flex items-center justify-center shadow-[0_0_15px_rgba(0,229,255,0.5)]">
              <Sparkles className="w-3.5 h-3.5 text-cyan-300 animate-pulse" />
              <div className="absolute inset-0 rounded-full border border-dashed border-cyan-400/40 animate-spin" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black tracking-widest text-white uppercase">
                  JSJ QUICK COMMANDS
                </span>
                <span className="text-[9px] font-mono font-bold bg-cyan-500/20 text-cyan-300 px-1.5 py-0.2 rounded border border-cyan-400/40">
                  V21.1.2
                </span>
              </div>
              <span className="text-[9.5px] text-slate-400 font-mono flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${isOffline ? "bg-amber-400" : "bg-emerald-400 shadow-[0_0_6px_#10b981]"}`} />
                {capabilities.environmentName}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Accessible Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl bg-blue-950/60 border border-blue-500/30 text-slate-300 hover:text-white hover:border-cyan-400 transition"
              aria-label="Close Command Panel"
              title="Close Quick Command Panel (Swipe Up or Esc)"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Hardware Notice Banner (if any message) */}
        {hardwareNotice && (
          <div className="mt-3 p-2.5 rounded-xl bg-blue-950/70 border border-cyan-500/40 text-[10px] text-cyan-300 font-mono flex items-start gap-2 animate-fadeIn">
            <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
            <span>{hardwareNotice}</span>
          </div>
        )}

        {/* EMERGENCY STOP HERO SECTION (MANDATORY & NON-BYPASSABLE) */}
        <div className="mt-3.5 p-3 rounded-2xl border transition-all duration-300 bg-gradient-to-r from-red-950/70 via-red-900/50 to-red-950/70 border-red-500/60 shadow-[0_0_25px_rgba(239,68,68,0.25)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-red-600/30 border border-red-400 text-red-300 shadow-[0_0_12px_rgba(239,68,68,0.5)]">
                <AlertOctagon className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <div className="text-xs font-black uppercase tracking-wider text-red-200 flex items-center gap-2">
                  <span>SOVEREIGN EMERGENCY STOP</span>
                  <span className="text-[8.5px] font-mono px-1.5 py-0.5 rounded bg-red-500/20 text-red-300 border border-red-400/30">
                    KILL SWITCH
                  </span>
                </div>
                <div className="text-[10px] text-red-300/80 font-mono">
                  {isEmergencyActive 
                    ? "🛑 JSJ AI ACTIONS STOPPED: All cancellable AI actions have been stopped." 
                    : "Halt all active AI generation, speech output, and device actions."}
                </div>
              </div>
            </div>

            {/* Emergency Toggle Button */}
            {isEmergencyActive ? (
              <button
                type="button"
                onClick={onUnlockEmergencyStop}
                className="px-3 py-1.5 bg-white text-red-700 hover:bg-rose-50 text-[10px] font-black uppercase tracking-wider rounded-xl shadow-lg shadow-red-500/30 transition active:scale-95"
              >
                RESUME
              </button>
            ) : (
              <button
                type="button"
                onClick={onTriggerEmergencyStop}
                className="px-3.5 py-1.5 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white text-[10px] font-black uppercase tracking-wider rounded-xl shadow-[0_0_15px_rgba(239,68,68,0.6)] transition active:scale-95"
              >
                STOP ALL
              </button>
            )}
          </div>
        </div>

        {/* PRIMARY 9 CONTROLS GRID */}
        <div className="mt-3.5 grid grid-cols-3 gap-2.5">
          
          {/* 1. Mute / Unmute AI voice */}
          <button
            type="button"
            onClick={onToggleVoiceMute}
            className={`p-3 rounded-2xl border flex flex-col items-center justify-center gap-1.5 transition active:scale-95 ${
              isVoiceMuted
                ? "bg-amber-950/40 border-amber-500/50 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.2)]"
                : "bg-[#0A163B]/70 border-blue-500/30 text-cyan-400 hover:border-cyan-400/50"
            }`}
            aria-label={isVoiceMuted ? "Unmute AI voice" : "Mute AI voice"}
          >
            {isVoiceMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            <span className="text-[10px] font-bold uppercase tracking-tight">
              {isVoiceMuted ? "Voice Muted" : "Mute Voice"}
            </span>
            <span className="text-[8px] font-mono text-slate-400">
              {isVoiceMuted ? "OFF" : "ACTIVE"}
            </span>
          </button>

          {/* 2. Voice Mode */}
          <button
            type="button"
            onClick={() => {
              onToggleVoiceMode();
              onNavigateToTab("voice");
              onClose();
            }}
            className={`p-3 rounded-2xl border flex flex-col items-center justify-center gap-1.5 transition active:scale-95 ${
              voiceListening
                ? "bg-red-950/40 border-red-500/60 text-red-300 shadow-[0_0_15px_rgba(239,68,68,0.3)]"
                : "bg-[#0A163B]/70 border-blue-500/30 text-cyan-400 hover:border-cyan-400/50"
            }`}
            aria-label="Toggle Voice Mode"
          >
            {voiceListening ? <Mic className="w-5 h-5 animate-pulse text-red-400" /> : <MicOff className="w-5 h-5 text-slate-400" />}
            <span className="text-[10px] font-bold uppercase tracking-tight">
              Voice Mode
            </span>
            <span className="text-[8px] font-mono text-slate-400">
              {voiceListening ? "LISTENING" : "TAP TO TALK"}
            </span>
          </button>

          {/* 3. Memory V3 */}
          <button
            type="button"
            onClick={() => {
              onNavigateToTab("memory");
              onClose();
            }}
            className="p-3 rounded-2xl bg-[#0A163B]/70 border border-blue-500/30 text-cyan-400 hover:border-cyan-400/50 flex flex-col items-center justify-center gap-1.5 transition active:scale-95"
            aria-label="Open Memory Vault"
          >
            <Brain className="w-5 h-5 text-indigo-400" />
            <span className="text-[10px] font-bold uppercase tracking-tight">
              Memory V3
            </span>
            <span className="text-[8px] font-mono text-cyan-300">
              {memoriesCount} FACTS VAULT
            </span>
          </button>

          {/* 4. Vision */}
          <button
            type="button"
            onClick={() => {
              onNavigateToTab("vision");
              onClose();
            }}
            className="p-3 rounded-2xl bg-[#0A163B]/70 border border-blue-500/30 text-cyan-400 hover:border-cyan-400/50 flex flex-col items-center justify-center gap-1.5 transition active:scale-95"
            aria-label="Open Vision Studio"
          >
            <Eye className="w-5 h-5 text-cyan-400" />
            <span className="text-[10px] font-bold uppercase tracking-tight">
              Vision Core
            </span>
            <span className="text-[8px] font-mono text-cyan-300">
              OCR &bull; CAMERA2
            </span>
          </button>

          {/* 5. Camera */}
          <button
            type="button"
            onClick={handleCameraClick}
            className={`p-3 rounded-2xl border flex flex-col items-center justify-center gap-1.5 transition active:scale-95 ${
              cameraActive
                ? "bg-emerald-950/40 border-emerald-500/60 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                : "bg-[#0A163B]/70 border-blue-500/30 text-cyan-400 hover:border-cyan-400/50"
            }`}
            aria-label="Toggle Camera Preview"
          >
            <Camera className="w-5 h-5" />
            <span className="text-[10px] font-bold uppercase tracking-tight">
              Camera
            </span>
            <span className="text-[8px] font-mono text-slate-400">
              {cameraActive ? "ACTIVE SENSOR" : capabilities.hasCameraApi ? "READY" : "RESTRICTED"}
            </span>
          </button>

          {/* 6. Torch */}
          <button
            type="button"
            onClick={handleTorchClick}
            className={`p-3 rounded-2xl border flex flex-col items-center justify-center gap-1.5 transition active:scale-95 ${
              torchActive
                ? "bg-amber-400 text-black border-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.6)]"
                : "bg-[#0A163B]/70 border-blue-500/30 text-amber-400 hover:border-amber-400/50"
            }`}
            aria-label="Toggle Hardware Torch"
          >
            <Flashlight className="w-5 h-5" />
            <span className="text-[10px] font-bold uppercase tracking-tight">
              Torch
            </span>
            <span className="text-[8px] font-mono">
              {torchActive ? "LIGHT ON" : capabilities.isAndroidBridge ? "NATIVE" : "BROWSER API"}
            </span>
          </button>

          {/* 7. Battery Status (Truthful Runtime) */}
          <div className="p-3 rounded-2xl bg-[#0A163B]/70 border border-blue-500/30 text-cyan-400 flex flex-col items-center justify-center gap-1.5">
            <div className="flex items-center gap-1">
              <BatteryIcon className="w-5 h-5 text-emerald-400" />
              {liveBattery?.charging && <span className="text-[9px] text-amber-400 font-bold">⚡</span>}
            </div>
            <span className="text-[10px] font-bold uppercase tracking-tight">
              Battery
            </span>
            <span className="text-[8px] font-mono text-emerald-300 font-bold">
              {liveBattery ? `${liveBattery.level}% ${liveBattery.charging ? "(CHG)" : ""}` : `${batteryLevel}% (EST)`}
            </span>
          </div>

          {/* 8. Device Center */}
          <button
            type="button"
            onClick={() => {
              onNavigateToTab("device");
              onClose();
            }}
            className="p-3 rounded-2xl bg-[#0A163B]/70 border border-blue-500/30 text-cyan-400 hover:border-cyan-400/50 flex flex-col items-center justify-center gap-1.5 transition active:scale-95"
            aria-label="Open Device Center"
          >
            <Smartphone className="w-5 h-5 text-cyan-400" />
            <span className="text-[10px] font-bold uppercase tracking-tight">
              Device
            </span>
            <span className="text-[8px] font-mono text-cyan-300">
              {capabilities.isAndroidBridge ? "ANDROID BRIDGE" : "WEB RUNTIME"}
            </span>
          </button>

          {/* 9. Settings */}
          <button
            type="button"
            onClick={() => {
              onNavigateToTab("settings");
              onClose();
            }}
            className="p-3 rounded-2xl bg-[#0A163B]/70 border border-blue-500/30 text-cyan-400 hover:border-cyan-400/50 flex flex-col items-center justify-center gap-1.5 transition active:scale-95"
            aria-label="Open Settings"
          >
            <Settings className="w-5 h-5 text-slate-300" />
            <span className="text-[10px] font-bold uppercase tracking-tight">
              Settings
            </span>
            <span className="text-[8px] font-mono text-slate-400">
              THEME V21 &bull; KEYS
            </span>
          </button>
        </div>

        {/* Live Camera Viewfinder (if camera active) */}
        {cameraActive && cameraStream && (
          <div className="mt-3.5 p-3 rounded-2xl bg-[#060D24] border border-cyan-400/50 space-y-2 animate-fadeIn">
            <div className="flex items-center justify-between text-[10px] font-mono text-cyan-300 font-bold">
              <span>LIVE SENSOR FEED</span>
              <button
                type="button"
                onClick={handleCameraClick}
                className="text-red-400 hover:text-red-300 text-[10px]"
              >
                Close Feed ✕
              </button>
            </div>
            <video
              ref={el => {
                if (el && cameraStream && el.srcObject !== cameraStream) {
                  el.srcObject = cameraStream;
                  el.play().catch(() => {});
                }
              }}
              autoPlay
              playsInline
              muted
              className="w-full h-36 object-cover rounded-xl border border-blue-500/30 bg-black"
            />
          </div>
        )}

        {/* Footer Swipe Handle & Accessibility Guide */}
        <div className="mt-4 pt-2.5 border-t border-blue-500/20 flex items-center justify-between text-[9px] font-mono text-slate-400">
          <div className="flex items-center gap-1">
            <Shield className="w-3 h-3 text-cyan-400" />
            <span>Sovereign Security Gate Active</span>
          </div>

          <div className="flex items-center gap-2">
            {onRunTestGestureSuite && (
              <button
                type="button"
                onClick={onRunTestGestureSuite}
                className="px-2 py-0.5 rounded bg-blue-950/80 border border-blue-500/40 text-cyan-300 hover:text-white text-[8.5px] font-mono transition"
                title="Run Gesture & Safety Diagnostic Audit"
              >
                Audit Suite &rarr;
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="text-cyan-400 hover:text-cyan-300 font-bold"
            >
              Swipe Up to Close ▲
            </button>
          </div>
        </div>

        {/* Small Bottom Drag Handle Bar */}
        <div 
          onClick={onClose}
          className="w-12 h-1.5 rounded-full bg-cyan-400/40 hover:bg-cyan-400 mx-auto mt-2 cursor-pointer transition"
          title="Swipe up or tap to close"
        />
      </div>
    </div>
  );
};
