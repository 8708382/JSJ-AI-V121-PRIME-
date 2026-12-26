/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V119 — Direct Android Startup Manager & State Machine
 * Deterministic, zero-dependency startup engine that operates without
 * requiring prior browser visits, cached cookies, or manual redirects.
 */

import {
  StartupState,
  StartupEventCode,
  StartupLogEntry,
  DirectStartupDiagnostics,
  BoundedRetryConfig
} from "./types/startup";

export class V119AndroidStartupManager {
  private static instance: V119AndroidStartupManager;

  private currentState: StartupState = "STARTING";
  private logs: StartupLogEntry[] = [];
  private listeners: Set<(state: StartupState, diag: DirectStartupDiagnostics) => void> = new Set();

  private recoveryAttempts = 0;
  private startTime = Date.now();
  private isMounted = false;
  private isServerReady = false;

  public readonly config: BoundedRetryConfig = {
    maxRetries: 10,
    initialDelayMs: 2500,
    maxDelayMs: 6000,
    backoffMultiplier: 1.25,
    healthTimeoutMs: 3500
  };

  private diagnostics: DirectStartupDiagnostics = {
    version: "119.0",
    currentState: "STARTING",
    isWebView: false,
    bridgeReady: false,
    serverReachable: false,
    healthLatencyMs: 0,
    storageReady: true,
    domStorageEnabled: true,
    cookiesEnabled: true,
    databaseStorageEnabled: true,
    hardwareAccelerationEnabled: true,
    httpsEnforced: true,
    networkStatus: "ONLINE",
    recoveryAttempts: 0,
    maxRecoveryAttempts: 10,
    retryIntervalMs: 2500,
    activeEndpoint: "/api/health",
    configuredAppUrl: typeof window !== "undefined" ? window.location.origin : "https://jsj-ai.web.app",
    logs: []
  };

  private constructor() {
    this.log("JSJ_BOOT_START", "STARTING", "JSJ AI V119 Direct Android Startup Engine initialized");
    if (typeof window !== "undefined") {
      this.initEnvironment();
    }
  }

  public static getInstance(): V119AndroidStartupManager {
    if (!V119AndroidStartupManager.instance) {
      V119AndroidStartupManager.instance = new V119AndroidStartupManager();
    }
    return V119AndroidStartupManager.instance;
  }

  public subscribe(cb: (state: StartupState, diag: DirectStartupDiagnostics) => void): () => void {
    this.listeners.add(cb);
    cb(this.currentState, this.getDiagnostics());
    return () => this.listeners.delete(cb);
  }

  private setState(state: StartupState) {
    this.currentState = state;
    this.diagnostics.currentState = state;
    this.notify();
  }

  private notify() {
    const diag = this.getDiagnostics();
    this.listeners.forEach((cb) => {
      try {
        cb(this.currentState, diag);
      } catch (e) {
        console.warn("[V119 Startup] Listener error:", e);
      }
    });
  }

  public log(code: StartupEventCode, state: StartupState, details: string, latencyMs?: number, attempt?: number) {
    const entry: StartupLogEntry = {
      timestamp: new Date().toISOString(),
      code,
      state,
      details,
      latencyMs,
      attempt
    };
    this.logs.unshift(entry);
    if (this.logs.length > 80) this.logs.pop();
    this.diagnostics.logs = [...this.logs];

    // Mirror to standard Android Logcat via console
    console.log(`[JSJ_STARTUP][${code}] (${state}) ${details}${latencyMs ? ` in ${latencyMs}ms` : ""}`);
  }

  private initEnvironment(): void {
    this.log("ANDROID_INIT", "STARTING", "Probing client runtime environment and WebView attributes");

    const ua = navigator.userAgent || "";
    const isAndroid = /Android/i.test(ua);
    const win = window as any;
    const hasBridge = Boolean(win.JSJAndroidBridge || win.AndroidBridge);
    const isWv = isAndroid && (/wv/.test(ua) || /Version\/[0-9.]+/i.test(ua) || hasBridge);

    this.diagnostics.isWebView = isWv;
    this.diagnostics.bridgeReady = hasBridge;
    this.diagnostics.networkStatus = navigator.onLine ? "ONLINE" : "OFFLINE";

    // Storage verification: do not fail if private browsing or first install
    try {
      localStorage.setItem("__jsj_v119_test", "1");
      localStorage.removeItem("__jsj_v119_test");
      this.diagnostics.domStorageEnabled = true;
    } catch {
      this.diagnostics.domStorageEnabled = false;
    }

    try {
      this.diagnostics.cookiesEnabled = Boolean(navigator.cookieEnabled);
    } catch {
      this.diagnostics.cookiesEnabled = true;
    }

    try {
      this.diagnostics.databaseStorageEnabled = typeof window.indexedDB !== "undefined";
    } catch {
      this.diagnostics.databaseStorageEnabled = false;
    }

    this.diagnostics.storageReady = true;
    this.log("STORAGE_VERIFIED", "STARTING", `Storage & Cookie verification complete. DOM Storage: ${this.diagnostics.domStorageEnabled ? 'OK' : 'IN-MEMORY FALLBACK'}`);

    // Listen to network changes
    window.addEventListener("online", () => {
      this.diagnostics.networkStatus = "ONLINE";
      this.log("HEALTH_CHECK_INIT", "RECOVERING", "Network re-established. Triggering automated health probe.");
      if (this.currentState === "RECOVERING" || this.currentState === "OFFLINE") {
        this.runDirectStartup();
      }
    });

    window.addEventListener("offline", () => {
      this.diagnostics.networkStatus = "OFFLINE";
      this.log("OFFLINE_FALLBACK", "OFFLINE", "Network lost. Direct Android offline capabilities engaged.");
    });

    // Native Bridge Handshake Listener
    if (hasBridge) {
      this.log("NATIVE_BRIDGE_ATTACHED", "STARTING", "Native JSJAndroidBridge detected and attached");
    } else {
      let checks = 0;
      const bridgeInterval = setInterval(() => {
        checks++;
        const currentWin = window as any;
        if (currentWin.JSJAndroidBridge || currentWin.AndroidBridge) {
          this.diagnostics.bridgeReady = true;
          this.log("NATIVE_BRIDGE_ATTACHED", this.currentState, "Native JSJAndroidBridge dynamically injected");
          clearInterval(bridgeInterval);
        } else if (checks > 10) {
          clearInterval(bridgeInterval);
        }
      }, 300);
    }
  }

  /**
   * Deterministic startup execution pipeline:
   * STARTING -> CONNECTING -> (RECOVERING if cold) -> READY (or OFFLINE)
   */
  public async runDirectStartup(): Promise<StartupState> {
    this.setState("CONNECTING");
    this.log("HEALTH_CHECK_INIT", "CONNECTING", "Executing non-blocking /api/health probe");

    const healthy = await this.probeHealthWithTimeout(this.config.healthTimeoutMs);

    if (healthy) {
      this.isServerReady = true;
      this.setState("READY");
      this.log("STARTUP_SUCCESS", "READY", `Direct startup sequence succeeded on first attempt in ${Date.now() - this.startTime}ms`);
      this.notifyNativeAppReady();
      return "READY";
    }

    // Cold server or warm-up condition: enter bounded auto-recovery
    this.setState("RECOVERING");
    this.log("COLD_RECOVERY_ENGAGED", "RECOVERING", "Cold server detected. Commencing bounded auto-recovery backoff.");
    
    return this.executeBoundedRecovery();
  }

  private async probeHealthWithTimeout(timeoutMs: number): Promise<boolean> {
    const probeStart = Date.now();
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);

      // Fast probe to server /api/health or fallback /health
      const response = await fetch("/api/health", {
        method: "GET",
        signal: controller.signal,
        cache: "no-store",
        headers: { "Accept": "application/json" }
      });
      clearTimeout(timer);

      const latency = Date.now() - probeStart;
      this.diagnostics.healthLatencyMs = latency;
      const isOk = response.status >= 200 && response.status < 400;

      if (isOk) {
        this.diagnostics.serverReachable = true;
        this.log("HEALTH_CHECK_SUCCESS", this.currentState, `Health probe succeeded HTTP ${response.status}`, latency);
        return true;
      } else {
        this.log("HEALTH_CHECK_RETRY", this.currentState, `Health probe returned non-200 HTTP ${response.status}`, latency);
        return false;
      }
    } catch (e: any) {
      const latency = Date.now() - probeStart;
      this.diagnostics.healthLatencyMs = latency;
      this.log("HEALTH_CHECK_TIMEOUT", this.currentState, `Health probe error: ${e.name === 'AbortError' ? 'Probe timed out' : e.message}`, latency);
      return false;
    }
  }

  private async executeBoundedRecovery(): Promise<StartupState> {
    let delay = this.config.initialDelayMs;

    for (let attempt = 1; attempt <= this.config.maxRetries; attempt++) {
      this.recoveryAttempts = attempt;
      this.diagnostics.recoveryAttempts = attempt;
      this.diagnostics.retryIntervalMs = Math.round(delay);
      this.notify();

      this.log(
        "HEALTH_CHECK_RETRY",
        "RECOVERING",
        `Auto-recovery attempt ${attempt}/${this.config.maxRetries} (Waiting ${Math.round(delay)}ms)`,
        undefined,
        attempt
      );

      // Wait backoff interval
      await new Promise((resolve) => setTimeout(resolve, delay));

      const isReachable = await this.probeHealthWithTimeout(this.config.healthTimeoutMs);
      if (isReachable) {
        this.isServerReady = true;
        this.setState("READY");
        this.log("STARTUP_SUCCESS", "READY", `Recovered and connected successfully on attempt ${attempt}`);
        this.notifyNativeAppReady();
        return "READY";
      }

      // Exponential backoff with ceiling
      delay = Math.min(delay * this.config.backoffMultiplier, this.config.maxDelayMs);
    }

    // Exhausted retries: allow user to continue in offline/local mode
    this.setState("OFFLINE");
    this.log("OFFLINE_FALLBACK", "OFFLINE", `Max recovery attempts reached (${this.config.maxRetries}). Direct offline capabilities available.`);
    this.notifyNativeAppReady();
    return "OFFLINE";
  }

  public notifyNativeAppReady(): void {
    if (this.isMounted) return;
    this.isMounted = true;

    this.log("REACT_DOM_READY", this.currentState, "React DOM and Sovereign Core active");

    const win = window as any;
    const bridge = win.JSJAndroidBridge || win.AndroidBridge;
    if (bridge && typeof bridge.onAppReady === "function") {
      try {
        bridge.onAppReady();
        this.log("NATIVE_BRIDGE_ATTACHED", this.currentState, "Successfully notified native MainActivity via onAppReady()");
      } catch (e) {
        console.warn("[V119 Startup] Error calling bridge.onAppReady():", e);
      }
    }
  }

  public manualRetryNow(): void {
    this.recoveryAttempts = 0;
    this.diagnostics.recoveryAttempts = 0;
    this.log("HEALTH_CHECK_INIT", "CONNECTING", "User initiated immediate manual retry");
    this.runDirectStartup();
  }

  public proceedOfflineNow(): void {
    this.setState("OFFLINE");
    this.log("OFFLINE_FALLBACK", "OFFLINE", "User chose to proceed directly in offline mode");
    this.notifyNativeAppReady();
  }

  public getDiagnostics(): DirectStartupDiagnostics {
    return {
      ...this.diagnostics,
      currentState: this.currentState,
      recoveryAttempts: this.recoveryAttempts,
      logs: [...this.logs]
    };
  }
}
