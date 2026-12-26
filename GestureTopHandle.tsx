/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V21.1 — Top Gesture Edge & Accessibility Handle
 * Captures swipe-down gestures seamlessly without interfering with scroll.
 */

import React, { useRef } from "react";
import { ChevronDown, Sparkles, AlertOctagon } from "lucide-react";

interface GestureTopHandleProps {
  isOpen: boolean;
  onToggle: () => void;
  onTouchStart: (e: React.TouchEvent) => void;
  onTouchMove: (e: React.TouchEvent) => void;
  onTouchEnd: (e: React.TouchEvent) => void;
  isEmergencyActive: boolean;
}

export const GestureTopHandle: React.FC<GestureTopHandleProps> = ({
  isOpen,
  onToggle,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
  isEmergencyActive
}) => {
  return (
    <div
      id="jsj-gesture-top-edge-zone"
      className="w-full flex flex-col items-center justify-center pt-1.5 pb-1 bg-gradient-to-b from-[#030712] to-transparent z-40 select-none touch-pan-x"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* Top Handle Pill Button (Accessible & Touchable) */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-label="Toggle JSJ Quick Command Panel"
        className={`group relative flex items-center gap-1.5 px-3 py-0.5 rounded-full border transition-all duration-200 active:scale-95 ${
          isEmergencyActive
            ? "bg-red-950/60 border-red-500/80 text-red-300 shadow-[0_0_15px_rgba(239,68,68,0.4)]"
            : "bg-[#060D24]/85 hover:bg-[#0A163B] border-blue-500/40 hover:border-cyan-400 text-cyan-300 shadow-[0_0_12px_rgba(0,229,255,0.2)]"
        }`}
        title="Swipe down or tap to open Quick Commands (Alt+Q)"
      >
        {/* Glowing drag bar indicator */}
        <div className={`w-8 h-1 rounded-full transition-colors ${
          isEmergencyActive ? "bg-red-400" : "bg-cyan-400/70 group-hover:bg-cyan-300"
        }`} />

        <div className="flex items-center gap-1 text-[9px] font-mono font-bold tracking-wider uppercase">
          {isEmergencyActive ? (
            <>
              <AlertOctagon className="w-2.5 h-2.5 text-red-400 animate-pulse" />
              <span className="text-red-300 font-black">EMERGENCY STOP ENGAGED</span>
            </>
          ) : (
            <>
              <span className="text-cyan-400">⚡</span>
              <span className="text-slate-300 group-hover:text-white">COMMANDS</span>
              <ChevronDown className={`w-2.5 h-2.5 text-cyan-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
            </>
          )}
        </div>
      </button>
    </div>
  );
};
