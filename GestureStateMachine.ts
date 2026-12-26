/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V21.1.1 — Gesture State Machine Hardening
 * Edge-Aware Swipe Down Gesture Detector & Quick Command Panel Controller
 */

import { GestureState, DiagnosticEventType, DiagnosticEvent, GestureConfigInfo } from "../types/gesture";

export interface GestureConfig {
  edgeThresholdPx: number; // Top edge zone (default 64px)
  minSwipeDistancePx: number; // Minimum distance to open (default 60px)
  minVelocityPxPerMs: number; // Minimum fling velocity to trigger (default 0.35 px/ms)
  diagonalRejectionRatio?: number; // Horizontal to vertical delta rejection ratio (default 0.8)
  watchdogTimeoutMs?: number; // Intermediate state watchdog timeout (default 500ms)
  maxGestureDurationMs?: number; // Maximum allowed in-flight gesture duration (default 2500ms)
  onStateChange?: (state: GestureState, progress: number) => void;
  onOpen?: () => void;
  onClose?: () => void;
  onDiagnosticEvent?: (event: DiagnosticEvent) => void;
}

export class GestureStateMachine {
  public static readonly DEFAULT_CONFIG: GestureConfigInfo = {
    edgeThresholdPx: 64,
    minSwipeDistancePx: 60,
    minVelocityPxPerMs: 0.35,
    diagonalRejectionRatio: 0.8,
    watchdogTimeoutMs: 2500,
    maxGestureDurationMs: 2500,
    transitionSettlingMs: 250
  };

  private state: GestureState = "IDLE";
  private startX: number = 0;
  private startY: number = 0;
  private startTime: number = 0;
  private currentY: number = 0;
  private progress: number = 0; // 0 to 1
  private isOpen: boolean = false;
  private isEdgeTouch: boolean = false;
  private isInteracting: boolean = false;
  private isDisabled: boolean = false;

  private config: GestureConfig;
  private transitionTimer: any = null;
  private watchdogTimer: any = null;

  constructor(config?: Partial<GestureConfig>) {
    this.config = {
      edgeThresholdPx: config?.edgeThresholdPx ?? GestureStateMachine.DEFAULT_CONFIG.edgeThresholdPx,
      minSwipeDistancePx: config?.minSwipeDistancePx ?? GestureStateMachine.DEFAULT_CONFIG.minSwipeDistancePx,
      minVelocityPxPerMs: config?.minVelocityPxPerMs ?? GestureStateMachine.DEFAULT_CONFIG.minVelocityPxPerMs,
      diagonalRejectionRatio: config?.diagonalRejectionRatio ?? GestureStateMachine.DEFAULT_CONFIG.diagonalRejectionRatio,
      watchdogTimeoutMs: config?.watchdogTimeoutMs ?? GestureStateMachine.DEFAULT_CONFIG.watchdogTimeoutMs,
      maxGestureDurationMs: config?.maxGestureDurationMs ?? GestureStateMachine.DEFAULT_CONFIG.maxGestureDurationMs,
      onStateChange: config?.onStateChange,
      onOpen: config?.onOpen,
      onClose: config?.onClose,
      onDiagnosticEvent: config?.onDiagnosticEvent
    };
  }

  public getConfigValues(): GestureConfigInfo {
    return {
      edgeThresholdPx: this.config.edgeThresholdPx,
      minSwipeDistancePx: this.config.minSwipeDistancePx,
      minVelocityPxPerMs: this.config.minVelocityPxPerMs,
      diagonalRejectionRatio: this.config.diagonalRejectionRatio ?? 0.8,
      watchdogTimeoutMs: this.config.watchdogTimeoutMs ?? 2500,
      maxGestureDurationMs: this.config.maxGestureDurationMs ?? 2500,
      transitionSettlingMs: 250
    };
  }

  public static getOfficialConfig(): GestureConfigInfo {
    return { ...GestureStateMachine.DEFAULT_CONFIG };
  }

  public getState(): GestureState {
    return this.state;
  }

  public getProgress(): number {
    return this.progress;
  }

  public getIsOpen(): boolean {
    return this.isOpen;
  }

  private clearTimers() {
    if (this.transitionTimer) {
      clearTimeout(this.transitionTimer);
      this.transitionTimer = null;
    }
    if (this.watchdogTimer) {
      clearTimeout(this.watchdogTimer);
      this.watchdogTimer = null;
    }
  }

  private armWatchdog() {
    this.clearTimers();
    // Safety watchdog: recover to stable state if stuck in intermediate state for > watchdogTimeoutMs (2500ms)
    const timeout = this.config.watchdogTimeoutMs ?? 2500;
    this.watchdogTimer = setTimeout(() => {
      if (this.state === "TRACKING" || this.state === "OPENING" || this.state === "CLOSING" || this.state === "SETTLING") {
        this.recoverToStableState("Watchdog safety timeout triggered");
      }
    }, timeout);
  }

  private setState(nextState: GestureState, progress: number = this.progress) {
    this.state = nextState;
    this.progress = Math.max(0, Math.min(1, progress));
    this.config.onStateChange?.(this.state, this.progress);

    if (nextState === "TRACKING" || nextState === "OPENING" || nextState === "CLOSING" || nextState === "SETTLING") {
      this.armWatchdog();
    } else {
      this.clearTimers();
    }
  }

  private emitEvent(type: DiagnosticEventType, details?: string) {
    const event: DiagnosticEvent = {
      id: `evt_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      type,
      timestamp: Date.now(),
      timeStr: new Date().toLocaleTimeString(),
      details
    };
    this.config.onDiagnosticEvent?.(event);
  }

  /**
   * Called on touch/pointer start.
   * Restricts initiation to top edge threshold when scroll container is at top.
   */
  public onTouchStart(clientX: number, clientY: number, isExplicitHandle: boolean = false, scrollTop: number = 0): boolean {
    if (this.isDisabled) {
      this.setState("DISABLED", 0);
      return false;
    }

    this.clearTimers();
    this.startX = clientX;
    this.startY = clientY;
    this.currentY = clientY;
    this.startTime = performance.now();
    this.isInteracting = true;

    // Check edge detection constraints
    const isAtTopEdge = clientY <= this.config.edgeThresholdPx;
    const isScrollAtTop = scrollTop <= 2;

    // Prevent gesture activation during active text selection
    if (typeof window !== "undefined" && window.getSelection) {
      const selected = window.getSelection()?.toString();
      if (selected && selected.trim().length > 0) {
        this.isEdgeTouch = false;
        this.isInteracting = false;
        this.setState("IDLE", 0);
        return false;
      }
    }

    if (this.isOpen) {
      // Panel is open: track upward gestures from anywhere or handle to close
      this.isEdgeTouch = true;
      this.setState("TRACKING", 1);
      return true;
    }

    if (isExplicitHandle || (isAtTopEdge && isScrollAtTop)) {
      this.isEdgeTouch = true;
      this.setState("TRACKING", 0);
      this.emitEvent("JSJ_SWIPE_START", `Y: ${Math.round(clientY)}px`);
      return true;
    }

    // Normal non-edge touch: do not intercept, preserve native scroll
    this.isEdgeTouch = false;
    this.isInteracting = false;
    this.setState("IDLE", 0);
    return false;
  }

  /**
   * Called on touch/pointer move.
   * Protects scroll by rejecting diagonal or horizontal swipes immediately.
   */
  public onTouchMove(clientX: number, clientY: number): { shouldIntercept: boolean; progress: number } {
    if (this.isDisabled || !this.isInteracting || !this.isEdgeTouch) {
      return { shouldIntercept: false, progress: this.progress };
    }

    this.currentY = clientY;
    const deltaY = clientY - this.startY;
    const deltaX = Math.abs(clientX - this.startX);

    // Maximum gesture duration protection: prevent stalled touches from hanging UI (>2500ms)
    if (performance.now() - this.startTime > (this.config.maxGestureDurationMs ?? 2500)) {
      this.cancelGesture("Maximum gesture duration exceeded (watchdog)");
      return { shouldIntercept: false, progress: 0 };
    }

    // Diagonal rejection: if angle is less than ~55 degrees from horizontal, cancel immediately
    const diagRatio = this.config.diagonalRejectionRatio ?? 0.8;
    if (deltaX > Math.abs(deltaY) * diagRatio && Math.abs(deltaY) < 30) {
      this.cancelGesture("Diagonal gesture rejected to preserve normal scroll");
      return { shouldIntercept: false, progress: 0 };
    }

    if (!this.isOpen) {
      // Swiping downward to open
      if (deltaY <= 0) {
        if (deltaY < -10) {
          // Immediately cancel swipe tracking on upward motion to preserve normal bottom-to-top scroll
          this.cancelGesture("Upward scroll detected while panel closed");
        }
        return { shouldIntercept: false, progress: 0 };
      }

      // Drag progress: 0 at 0px delta, 1 at 240px delta
      const progress = Math.min(1, Math.max(0, deltaY / 240));
      this.setState("TRACKING", progress);
      return { shouldIntercept: true, progress };
    } else {
      // Swiping upward to close
      const upwardDelta = -deltaY;
      const progress = Math.max(0, Math.min(1, 1 - (upwardDelta / 200)));
      this.setState("TRACKING", progress);
      return { shouldIntercept: true, progress };
    }
  }

  /**
   * Called on touch/pointer end.
   */
  public onTouchEnd(): { action: "OPEN" | "CLOSE" | "CANCEL" } {
    if (this.isDisabled || !this.isInteracting || !this.isEdgeTouch) {
      this.isInteracting = false;
      return { action: "CANCEL" };
    }

    this.isInteracting = false;
    const deltaY = this.currentY - this.startY;
    const elapsedMs = Math.max(1, performance.now() - this.startTime);
    const velocity = Math.abs(deltaY) / elapsedMs;

    if (!this.isOpen) {
      // Trying to open
      const isDistanceMet = deltaY >= this.config.minSwipeDistancePx;
      const isVelocityMet = velocity >= this.config.minVelocityPxPerMs && deltaY > 15;

      if (isDistanceMet || isVelocityMet) {
        this.openPanel();
        return { action: "OPEN" };
      } else {
        this.cancelGesture("Insufficient distance or velocity");
        return { action: "CANCEL" };
      }
    } else {
      // Trying to close
      const isUpwardDistanceMet = -deltaY >= this.config.minSwipeDistancePx;
      const isUpwardVelocityMet = velocity >= this.config.minVelocityPxPerMs && deltaY < -15;

      if (isUpwardDistanceMet || isUpwardVelocityMet) {
        this.closePanel();
        return { action: "CLOSE" };
      } else {
        // Incomplete close: settle back to open
        this.setState("SETTLING", 1);
        this.transitionTimer = setTimeout(() => {
          this.setState("OPEN", 1);
        }, 150);
        return { action: "CANCEL" };
      }
    }
  }

  /**
   * Defensive cancellation for pointercancel, touchcancel, window blur, resize, orientation.
   */
  public cancelGesture(reason: string = "Cancelled") {
    this.clearTimers();
    this.isInteracting = false;
    this.isEdgeTouch = false;
    this.emitEvent("JSJ_SWIPE_CANCEL", reason);

    if (this.isOpen) {
      this.setState("SETTLING", 1);
      this.transitionTimer = setTimeout(() => {
        this.setState("OPEN", 1);
      }, 100);
    } else {
      this.setState("SETTLING", 0);
      this.transitionTimer = setTimeout(() => {
        this.setState("IDLE", 0);
      }, 100);
    }
  }

  public openPanel() {
    this.clearTimers();
    this.isOpen = true;
    this.isInteracting = false;
    this.isEdgeTouch = false;
    this.setState("OPENING", 1);
    this.emitEvent("JSJ_SWIPE_OPEN", "Swipe threshold satisfied");
    this.emitEvent("JSJ_PANEL_OPEN");
    this.config.onOpen?.();

    this.transitionTimer = setTimeout(() => {
      if (this.isOpen) {
        this.setState("OPEN", 1);
      }
    }, 250);
  }

  public closePanel() {
    this.clearTimers();
    this.isOpen = false;
    this.isInteracting = false;
    this.isEdgeTouch = false;
    this.setState("CLOSING", 0);
    this.emitEvent("JSJ_PANEL_CLOSE");
    this.config.onClose?.();

    this.transitionTimer = setTimeout(() => {
      if (!this.isOpen) {
        this.setState("IDLE", 0);
      }
    }, 250);
  }

  public togglePanel() {
    if (this.isOpen) {
      this.closePanel();
    } else {
      this.openPanel();
    }
  }

  /**
   * Recovers from backgrounding, orientation change, resize, or invalid state.
   */
  public recoverToStableState(reason: string = "State recovery") {
    this.clearTimers();
    this.isInteracting = false;
    this.isEdgeTouch = false;
    if (this.isOpen) {
      this.setState("OPEN", 1);
    } else {
      this.setState("IDLE", 0);
    }
  }

  public handleOrientationChange() {
    this.recoverToStableState("Orientation change");
  }

  public handleResize() {
    this.recoverToStableState("Window resize");
  }

  public handlePointerBoundaryLeave(isIframe: boolean = false) {
    if (this.isInteracting) {
      this.cancelGesture(isIframe ? "IFrame boundary exit" : "Pointer left viewport boundary");
    }
  }

  public handleVisibilityChange(hidden: boolean) {
    if (hidden) {
      this.recoverToStableState("Application hidden");
    }
  }

  public handleEmergencyStop() {
    this.clearTimers();
    this.isInteracting = false;
    this.isEdgeTouch = false;
    this.emitEvent("JSJ_EMERGENCY_STOP", "Emergency stop triggered");
  }

  public handleEmergencyResume() {
    this.emitEvent("JSJ_EMERGENCY_RESUME", "Emergency stop disengaged");
  }

  public setDisabled(disabled: boolean) {
    this.isDisabled = disabled;
    if (disabled) {
      this.closePanel();
      this.setState("DISABLED", 0);
    } else {
      this.setState("IDLE", 0);
    }
  }

  public destroy() {
    this.clearTimers();
    this.isInteracting = false;
    this.isEdgeTouch = false;
    this.setState("IDLE", 0);
  }
}
