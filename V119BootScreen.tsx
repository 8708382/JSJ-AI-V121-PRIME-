/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V119 — Direct Android Startup Screen & Cold-Recovery Interface
 * Implements deterministic status transitions:
 * STARTING -> CONNECTING -> RECOVERING -> READY (or OFFLINE)
 * Displays structured diagnostics, attempt counter, manual retry, and offline continuation.
 */

import React, { useState, useEffect } from "react";
import {
  Shield,
  Zap,
  RefreshCw,
  AlertTriangle,
  ArrowRight,
  Wifi,
  WifiOff,
  Terminal,
  Activity,
  CheckCircle2,
  Cpu
} from "lucide-react";
import { V119AndroidStartupManager } from "../v119/AndroidStartupManager";
import { StartupState, DirectStartupDiagnostics } from "../v119/types/startup";

interface V119BootScreenProps {
  onBootComplete: (state: StartupState) => void;
}

export default function V119BootScreen({ onBootComplete }: V119BootScreenProps) {
  const startupManager = V119AndroidStartupManager.getInstance();
  const [startupState, setStartupState] = useState<StartupState>("STARTING");
  const [diagnostics, setDiagnostics] = useState<DirectStartupDiagnostics>(startupManager.getDiagnostics());
  const [showDiagnostics, setShowDiagnostics] = useState<boolean>(false);

  useEffect(() => {
    // Subscribe to state machine updates
    const unsubscribe = startupManager.subscribe((state, diag) => {
      setStartupState(state);
      setDiagnostics(diag);

      if (state === "READY") {
        setTimeout(() => {
          onBootComplete("READY");
        }, 150);
      } else if (state === "OFFLINE") {
        // Leave screen open with clear offline prompt
      }
    });

    // Execute startup pipeline
    startupManager.runDirectStartup();

    return () => {
      unsubscribe();
    };
  }, []);

  const handleRetry = () => {
    startupManager.manualRetryNow();
  };

  const handleProceedOffline = () => {
    startupManager.proceedOfflineNow();
    onBootComplete("OFFLINE");
  };

  return (
    <div
      id="jsj-v119-direct-startup-screen"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050816] text-zinc-100 p-6 selection:bg-cyan-500 selection:text-black font-sans"
    >
      {/* Background ambient accents */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md bg-zinc-900/95 border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-2xl relative z-10">
        
        {/* Emblem & Header */}
        <div className="flex items-center gap-3.5 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-blue-600/20 border border-cyan-400/40 flex items-center justify-center shadow-lg shadow-cyan-500/10">
            <Shield className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black tracking-tight text-white">JSJ AI</h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/20 border border-cyan-500/40 text-cyan-300">
                V119
              </span>
              <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-semibold">
                DIRECT APK
              </span>
            </div>
            <p className="text-[11px] font-bold tracking-widest text-zinc-400 uppercase font-mono">
              SOVEREIGN ANDROID STARTUP
            </p>
          </div>
        </div>

        {/* State Banner: STARTING & CONNECTING */}
        {(startupState === "STARTING" || startupState === "CONNECTING") && (
          <div className="mb-6 p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-200">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2 text-cyan-300 font-bold text-sm">
                <RefreshCw className="w-4 h-4 animate-spin text-cyan-400" />
                <span>Connecting to JSJ AI Sovereign Core...</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-bold">
                PROBE ACTIVE
              </span>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed mt-1">
              Establishing direct, zero-delay connection without requiring prior browser visit.
            </p>
          </div>
        )}

        {/* State Banner: RECOVERING (Cold Server Auto-Recovery) */}
        {startupState === "RECOVERING" && (
          <div className="mb-6 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                <AlertTriangle className="w-4 h-4 animate-bounce" />
                <span>Starting JSJ AI… Retrying connection</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">
                {diagnostics.recoveryAttempts} / {diagnostics.maxRecoveryAttempts}
              </span>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed mt-1">
              Backend warm-up detected. Automatic retry active every {Math.round(diagnostics.retryIntervalMs / 100) / 10}s (attempt {diagnostics.recoveryAttempts} of {diagnostics.maxRecoveryAttempts})...
            </p>

            {/* V119 Direct Flow Architecture */}
            <div className="mt-3 p-2.5 rounded-xl bg-black/40 border border-amber-500/20 text-[10px] font-mono text-zinc-400">
              <div className="text-cyan-400 font-bold uppercase tracking-wider text-[9px] mb-1">
                Direct Startup Architecture (Zero Browser Visit)
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto text-[9px] py-1 text-zinc-300">
                <span className="text-cyan-300 font-bold">TAP APK</span>
                <span>→</span>
                <span>NATIVE SPLASH</span>
                <span>→</span>
                <span className="text-amber-300 font-bold">PROBE</span>
                <span>→</span>
                <span className="text-amber-400 font-bold animate-pulse">AUTO-RETRY</span>
                <span>→</span>
                <span className="text-emerald-400 font-bold">⚡ READY</span>
              </div>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row gap-2">
              <button
                type="button"
                id="btn-v119-retry-now"
                onClick={handleRetry}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-semibold transition-all active:scale-[0.98]"
              >
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                Retry Now
              </button>
              <button
                type="button"
                id="btn-v119-continue-offline"
                onClick={handleProceedOffline}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold transition-all active:scale-[0.98] shadow-md shadow-cyan-500/20"
              >
                <span>Continue Offline</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* State Banner: OFFLINE */}
        {startupState === "OFFLINE" && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-200">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
                <WifiOff className="w-4 h-4" />
                <span>Offline Mode Available</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold">
                STANDALONE
              </span>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed mt-1">
              Remote server is currently unreachable. You can continue directly with local mathematical solvers, device tools, and cached session memory.
            </p>

            <div className="mt-4 flex flex-col sm:flex-row gap-2">
              <button
                type="button"
                id="btn-v119-offline-retry"
                onClick={handleRetry}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-750 border border-zinc-700 text-zinc-200 text-xs font-semibold transition-all active:scale-[0.98]"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Re-check Server
              </button>
              <button
                type="button"
                id="btn-v119-launch-offline"
                onClick={handleProceedOffline}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold transition-all active:scale-[0.98] shadow-md shadow-emerald-500/20"
              >
                <span>Open Offline AI</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* State Banner: READY */}
        {startupState === "READY" && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-200">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
              <CheckCircle2 className="w-4 h-4" />
              <span>JSJ AI Connected & Ready</span>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed mt-1">
              Direct Android bridge verified. Launching home workspace...
            </p>
          </div>
        )}

        {/* Diagnostic Toggle & Real-Time Log Viewer */}
        <div className="mb-4">
          <button
            type="button"
            id="btn-toggle-diagnostics"
            onClick={() => setShowDiagnostics(!showDiagnostics)}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-zinc-800/40 hover:bg-zinc-800/60 border border-zinc-750 text-xs text-zinc-400 font-mono transition"
          >
            <div className="flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              <span>Diagnostic Logs ({diagnostics.logs.length})</span>
            </div>
            <span className="text-[10px] text-cyan-400">{showDiagnostics ? "Hide ▲" : "Show ▼"}</span>
          </button>

          {showDiagnostics && (
            <div className="mt-2 p-3 rounded-xl bg-black/60 border border-zinc-800 text-[10px] font-mono max-h-44 overflow-y-auto space-y-1 scrollbar-thin">
              <div className="text-zinc-500 pb-1 border-b border-zinc-850">
                STATE: <span className="text-cyan-400 font-bold">{startupState}</span> | BRIDGE:{" "}
                <span className="text-emerald-400 font-bold">{diagnostics.bridgeReady ? "CONNECTED" : "WEB_STANDALONE"}</span> | STORAGE:{" "}
                <span className="text-emerald-400 font-bold">{diagnostics.domStorageEnabled ? "LOCAL_OK" : "MEMORY_SAFE"}</span>
              </div>
              {diagnostics.logs.map((log, idx) => (
                <div key={idx} className="flex items-start gap-1.5 py-0.5 leading-tight">
                  <span className="text-zinc-600 shrink-0">{log.timestamp.split("T")[1]?.slice(0, 8)}</span>
                  <span className="text-cyan-300 shrink-0 font-bold">[{log.code}]</span>
                  <span className="text-zinc-300">{log.details}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* V119 Sovereign Motto */}
        <div className="pt-3 border-t border-zinc-800/80 text-center">
          <p className="text-[11px] font-bold text-zinc-300 font-mono tracking-wide">
            “OPEN JSJ AI. CONNECT. RECOVER. READY.”
          </p>
          <div className="flex items-center justify-center gap-1.5 flex-wrap text-[9px] font-mono text-zinc-500 mt-1.5">
            <span className="text-cyan-400">Direct Launch</span>
            <span>•</span>
            <span className="text-blue-400">Zero Browser Dependency</span>
            <span>•</span>
            <span className="text-emerald-400">Bounded Recovery</span>
            <span>•</span>
            <span className="text-purple-400">Native Bridge</span>
          </div>
        </div>

      </div>
    </div>
  );
}
