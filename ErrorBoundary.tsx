/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI — Sovereign Resilience Error Boundary
 * Prevents React white-screen crashes and catches all component-level exceptions.
 */

import React, { Component, ErrorInfo, ReactNode } from "react";
import { ShieldAlert, RefreshCw, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { pruneOldJSJSessions, cleanupNonCriticalCaches } from "../services/safeStorage";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
  showDetails: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null,
    showDetails: false
  };

  public static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("[JSJ ErrorBoundary] Caught component runtime exception:", error, errorInfo);
    // If a quota error somehow escaped into the component tree, trigger immediate storage rescue
    try {
      if (
        error?.name === "QuotaExceededError" ||
        error?.name === "NS_ERROR_DOM_QUOTA_REACHED" ||
        error?.message?.toLowerCase().includes("quota") ||
        error?.message?.toLowerCase().includes("setitem")
      ) {
        console.warn("[JSJ ErrorBoundary] QuotaExceededError detected in component tree, running emergency storage rescue...");
        pruneOldJSJSessions();
        cleanupNonCriticalCaches();
      }
    } catch {
      // Safe no-op
    }
    this.setState({ errorInfo });
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleSoftReset = () => {
    try {
      sessionStorage.clear();
      // Safely prune bloated cached sessions and non-critical caches while strictly preserving API keys, user accounts, and settings
      pruneOldJSJSessions();
      cleanupNonCriticalCaches();
      window.location.reload();
    } catch {
      window.location.reload();
    }
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div id="jsj-error-boundary-screen" className="min-h-screen w-full bg-[#050816] text-zinc-100 flex flex-col items-center justify-center p-4 selection:bg-cyan-500 selection:text-black">
          <div className="w-full max-w-lg bg-zinc-900/90 border border-cyan-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden">
            {/* Ambient glowing accent */}
            <div className="absolute -top-24 -left-24 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white tracking-wide">JSJ AI Sovereign Resilience Shield</h1>
                <p className="text-xs text-cyan-400/80 font-mono">Autonomous Fault Recovery Active</p>
              </div>
            </div>

            <p className="text-sm text-zinc-300 leading-relaxed mb-6">
              Application mein ek recoverable interface exception aayi hai. JSJ AI Sovereign Core ne screen ko blank hone se bacha liya hai aur aapka data safe hai.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <button
                id="btn-recover-reload"
                onClick={this.handleReload}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-semibold rounded-xl text-sm transition-all shadow-lg shadow-cyan-500/20 active:scale-[0.98]"
              >
                <RefreshCw className="w-4 h-4" />
                Reload Application
              </button>

              <button
                id="btn-recover-reset"
                onClick={this.handleSoftReset}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-medium rounded-xl text-sm border border-zinc-700 transition-all active:scale-[0.98]"
                title="Preserves API keys, cleans transient state"
              >
                <Trash2 className="w-4 h-4 text-zinc-400" />
                Quick Reset
              </button>
            </div>

            {/* Diagnostic Details Accordion */}
            <div className="border-t border-zinc-800/80 pt-4 mt-4">
              <button
                type="button"
                onClick={() => this.setState((prev) => ({ showDetails: !prev.showDetails }))}
                className="flex items-center justify-between w-full text-xs font-mono text-zinc-400 hover:text-zinc-200 transition-colors"
              >
                <span>Diagnostics & Error Stack</span>
                {this.state.showDetails ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>

              {this.state.showDetails && (
                <div className="mt-3 p-3 bg-black/60 rounded-lg border border-zinc-800 text-[11px] font-mono text-rose-300/90 overflow-x-auto max-h-48 scrollbar-thin">
                  <p className="font-semibold text-rose-400 mb-1">
                    {this.state.error?.toString() || "Unknown Component Exception"}
                  </p>
                  <pre className="text-zinc-500 whitespace-pre-wrap text-[10px]">
                    {this.state.errorInfo?.componentStack || this.state.error?.stack || "No stack trace available."}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
