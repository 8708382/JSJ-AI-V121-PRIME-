/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V118 — Sovereign Robust Boot System
 * 
 * Sequence:
 * BOOT → CONFIG → HEALTH CHECK → LOAD JSJ AI → CHAT READY
 * 
 * Zero blank screen, zero white flash, automated retry, and offline continuation.
 */

import React, { useState, useEffect, useRef } from "react";
import { Shield, Sparkles, CheckCircle2, AlertTriangle, RefreshCw, ArrowRight } from "lucide-react";
import { connectionHealth, ConnectionStatus } from "../services/connectionHealth";

export type BootStage = "BOOT" | "CONFIG" | "HEALTH_CHECK" | "LOAD_JSJ_AI" | "CHAT_READY";

interface V118BootScreenProps {
  onBootComplete: (status: ConnectionStatus) => void;
}

export default function V118BootScreen({ onBootComplete }: V118BootScreenProps) {
  const [currentStage, setCurrentStage] = useState<BootStage>("BOOT");
  const [isDegraded, setIsDegraded] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [stageProgress, setStageProgress] = useState(20);
  const retryTimerRef = useRef<any>(null);

  const STAGES: { key: BootStage; label: string; desc: string }[] = [
    { key: "BOOT", label: "BOOT", desc: "Environment, storage & sandboxing" },
    { key: "CONFIG", label: "CONFIG", desc: "User profile, providers & memory" },
    { key: "HEALTH_CHECK", label: "HEALTH CHECK", desc: "Backend heartbeat & routing matrix" },
    { key: "LOAD_JSJ_AI", label: "LOAD JSJ AI", desc: "V115-V118 Sovereign intelligence stack" },
    { key: "CHAT_READY", label: "CHAT READY", desc: "System online & fully operational" }
  ];

  const runBootSequence = async () => {
    try {
      // Step 1: BOOT
      setCurrentStage("BOOT");
      setStageProgress(20);
      await new Promise((r) => setTimeout(r, 120));

      // Step 2: CONFIG
      setCurrentStage("CONFIG");
      setStageProgress(45);
      await new Promise((r) => setTimeout(r, 120));

      // Step 3: HEALTH CHECK
      setCurrentStage("HEALTH_CHECK");
      setStageProgress(65);

      const healthPromise = connectionHealth.checkHealthNow();
      const timeoutPromise = new Promise<ConnectionStatus>((_, reject) =>
        setTimeout(() => reject(new Error("Health check timeout")), 3500)
      );

      let status: ConnectionStatus = "ONLINE";
      try {
        status = await Promise.race([healthPromise, timeoutPromise]);
      } catch {
        status = "DEGRADED";
      }

      if (status === "DEGRADED" || status === "OFFLINE") {
        setIsDegraded(true);
        if (retryCount < 10) {
          // Requirement: Automatic cold-server recovery every 2.5 seconds, up to 10 attempts
          retryTimerRef.current = setTimeout(() => {
            setRetryCount((prev) => prev + 1);
            runBootSequence();
          }, 2500);
        }
        return;
      }

      // Step 4: LOAD JSJ AI
      setIsDegraded(false);
      setCurrentStage("LOAD_JSJ_AI");
      setStageProgress(85);
      await new Promise((r) => setTimeout(r, 150));

      // Step 5: CHAT READY
      setCurrentStage("CHAT_READY");
      setStageProgress(100);
      await new Promise((r) => setTimeout(r, 150));

      onBootComplete(status);
    } catch {
      setIsDegraded(true);
      if (retryCount < 10) {
        retryTimerRef.current = setTimeout(() => {
          setRetryCount((prev) => prev + 1);
          runBootSequence();
        }, 2500);
      }
    }
  };

  useEffect(() => {
    runBootSequence();

    // Network auto-recovery: immediately attempt reconnection when internet restores
    const handleOnline = () => {
      if (isDegraded) {
        if (retryTimerRef.current) clearTimeout(retryTimerRef.current);
        setIsDegraded(false);
        runBootSequence();
      }
    };
    window.addEventListener("online", handleOnline);

    return () => {
      if (retryTimerRef.current) clearTimeout(retryTimerRef.current);
      window.removeEventListener("online", handleOnline);
    };
  }, [isDegraded]);

  const handleProceedOffline = () => {
    if (retryTimerRef.current) clearTimeout(retryTimerRef.current);
    setCurrentStage("CHAT_READY");
    setStageProgress(100);
    setTimeout(() => onBootComplete("DEGRADED"), 100);
  };

  const handleManualRetry = () => {
    if (retryTimerRef.current) clearTimeout(retryTimerRef.current);
    setIsDegraded(false);
    setRetryCount((prev) => prev + 1);
    runBootSequence();
  };

  return (
    <div id="jsj-v118-boot-screen" className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050816] text-zinc-100 p-6 selection:bg-cyan-500 selection:text-black">
      {/* Background ambient accents */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md bg-zinc-900/90 border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-2xl relative z-10">
        {/* Emblem */}
        <div className="flex items-center gap-3.5 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-blue-600/20 border border-cyan-400/40 flex items-center justify-center shadow-lg shadow-cyan-500/10">
            <Shield className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black tracking-tight text-white">JSJ AI</h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/20 border border-cyan-500/40 text-cyan-300">
                V118
              </span>
            </div>
            <p className="text-[11px] font-bold tracking-widest text-zinc-400 uppercase font-mono">
              SOVEREIGN PRODUCTION INTELLIGENCE
            </p>
          </div>
        </div>

        {/* Degraded State Alert */}
        {isDegraded ? (
          <div className="mb-6 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                <AlertTriangle className="w-4 h-4 animate-bounce" />
                <span>Starting JSJ AI… Retrying connection</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">
                {Math.min(retryCount + 1, 10)} / 10
              </span>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed mt-1">
              Cold server warm-up detected. Native health probe retrying automatically every 2.5 seconds (attempt #{Math.min(retryCount + 1, 10)} of 10)...
            </p>

            {/* V118 Direct Startup Flow Banner */}
            <div className="mt-3 p-2.5 rounded-xl bg-black/40 border border-amber-500/20 text-[10px] font-mono text-zinc-400">
              <div className="text-cyan-400 font-bold uppercase tracking-wider text-[9px] mb-1">
                V118 Sovereign Startup Flow
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto text-[9px] py-1 text-zinc-300">
                <span className="text-cyan-300 font-bold">TAP JSJ AI</span>
                <span>→</span>
                <span>NATIVE SPLASH</span>
                <span>→</span>
                <span className="text-amber-300 font-bold">HEALTH PROBE</span>
                <span>→</span>
                <span className="text-amber-400 font-bold animate-pulse">RETRY ENGINE</span>
                <span>→</span>
                <span className="text-emerald-400 font-bold">⚡ READY</span>
              </div>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row gap-2">
              <button
                type="button"
                onClick={handleManualRetry}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-semibold transition-all active:scale-[0.98]"
              >
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                Retry Now
              </button>
              <button
                type="button"
                onClick={handleProceedOffline}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold transition-all active:scale-[0.98] shadow-md shadow-cyan-500/20"
              >
                <span>Continue Offline</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : (
          /* Normal Sequence Steps */
          <div className="space-y-3 mb-6">
            {STAGES.map((s, idx) => {
              const isPassed = STAGES.findIndex((x) => x.key === currentStage) > idx;
              const isCurrent = currentStage === s.key;

              return (
                <div
                  key={s.key}
                  className={`flex items-center justify-between p-2.5 rounded-xl border text-xs transition-all ${
                    isCurrent
                      ? "bg-cyan-500/15 border-cyan-500/50 text-white shadow-sm shadow-cyan-500/10"
                      : isPassed
                      ? "bg-zinc-800/40 border-zinc-700/40 text-zinc-400"
                      : "bg-zinc-900/40 border-zinc-800/40 text-zinc-600"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {isPassed ? (
                      <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    ) : isCurrent ? (
                      <div className="w-4 h-4 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border border-zinc-700" />
                    )}
                    <span className="font-mono font-bold tracking-wider">{s.label}</span>
                  </div>
                  <span className="text-[11px] font-sans text-zinc-400 hidden sm:inline">
                    {s.desc}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {/* Progress bar */}
        <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden mb-3">
          <div
            className="bg-gradient-to-r from-cyan-400 to-blue-500 h-full rounded-full transition-all duration-300"
            style={{ width: `${stageProgress}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 mb-3">
          <span>STATUS: {isDegraded ? "DEGRADED (AUTO RETRY 2.5s)" : currentStage}</span>
          <span>{stageProgress}%</span>
        </div>

        {/* V118 Direct Android Motto */}
        <div className="pt-3 border-t border-zinc-800/80 text-center">
          <p className="text-[11px] font-bold text-zinc-300 font-mono tracking-wide">
            “OPEN JSJ AI. CONNECT. RECOVER. READY.”
          </p>
          <div className="flex items-center justify-center gap-1.5 flex-wrap text-[9px] font-mono text-zinc-500 mt-1.5">
            <span className="text-cyan-400">Direct Startup</span>
            <span>•</span>
            <span className="text-blue-400">Smart Recovery</span>
            <span>•</span>
            <span className="text-emerald-400">Native Android</span>
            <span>•</span>
            <span className="text-purple-400">Secure Comm</span>
          </div>
        </div>
      </div>
    </div>
  );
}
