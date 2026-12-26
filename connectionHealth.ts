/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JSJ AI V118 — Sovereign Connection Health & Network Observability
 * Manages live connection states: ONLINE | DEGRADED | OFFLINE.
 * Pings /api/health with adaptive timeouts, tracks offline queues, and notifies subscribers.
 */

export type ConnectionStatus = "ONLINE" | "DEGRADED" | "OFFLINE";

interface ConnectionState {
  status: ConnectionStatus;
  latencyMs: number;
  lastChecked: number;
  offlineQueueCount: number;
  retrying: boolean;
  message?: string;
}

type ConnectionListener = (state: ConnectionState) => void;

class ConnectionHealthManager {
  private static instance: ConnectionHealthManager;
  private status: ConnectionStatus = "ONLINE";
  private latencyMs: number = 45;
  private lastChecked: number = Date.now();
  private retrying: boolean = false;
  private listeners: Set<ConnectionListener> = new Set();
  private checkTimer: any = null;
  private offlineQueue: Array<{ id: string; action: () => Promise<any> }> = [];

  private constructor() {
    if (typeof window !== "undefined") {
      this.status = navigator.onLine ? "ONLINE" : "OFFLINE";

      window.addEventListener("online", () => {
        this.status = "ONLINE";
        this.notify();
        this.checkHealthNow();
        this.flushOfflineQueue();
      });

      window.addEventListener("offline", () => {
        this.status = "OFFLINE";
        this.notify();
      });

      // Adaptive periodic ping every 20s
      this.checkTimer = setInterval(() => {
        this.checkHealthNow();
      }, 20000);

      // Initial check
      setTimeout(() => this.checkHealthNow(), 800);
    }
  }

  public static getInstance(): ConnectionHealthManager {
    if (!ConnectionHealthManager.instance) {
      ConnectionHealthManager.instance = new ConnectionHealthManager();
    }
    return ConnectionHealthManager.instance;
  }

  public getState(): ConnectionState {
    return {
      status: this.status,
      latencyMs: this.latencyMs,
      lastChecked: this.lastChecked,
      offlineQueueCount: this.offlineQueue.length,
      retrying: this.retrying
    };
  }

  public subscribe(listener: ConnectionListener): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    const state = this.getState();
    this.listeners.forEach((l) => {
      try {
        l(state);
      } catch (e) {
        console.warn("[ConnectionHealth] Listener error:", e);
      }
    });
  }

  public async checkHealthNow(): Promise<ConnectionStatus> {
    if (typeof window === "undefined") return "ONLINE";

    if (!navigator.onLine) {
      this.status = "OFFLINE";
      this.notify();
      return "OFFLINE";
    }

    const start = Date.now();
    this.retrying = true;
    this.notify();

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000);

      const res = await fetch("/api/health", {
        method: "GET",
        signal: controller.signal,
        cache: "no-store"
      });
      clearTimeout(timeoutId);

      const elapsed = Date.now() - start;
      this.latencyMs = elapsed;
      this.lastChecked = Date.now();
      this.retrying = false;

      if (res.ok) {
        if (elapsed > 3500) {
          this.status = "DEGRADED";
        } else {
          this.status = "ONLINE";
        }
      } else {
        this.status = "DEGRADED";
      }
    } catch {
      this.retrying = false;
      this.lastChecked = Date.now();
      if (!navigator.onLine) {
        this.status = "OFFLINE";
      } else {
        this.status = "DEGRADED";
      }
    }

    this.notify();
    return this.status;
  }

  public setDegraded(reason?: string) {
    this.status = "DEGRADED";
    this.notify();
  }

  public enqueueOfflineAction(action: () => Promise<any>): string {
    const id = `act_offline_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
    this.offlineQueue.push({ id, action });
    this.notify();
    return id;
  }

  public async flushOfflineQueue() {
    if (this.offlineQueue.length === 0) return;
    const actionsToRun = [...this.offlineQueue];
    this.offlineQueue = [];
    this.notify();

    for (const item of actionsToRun) {
      try {
        await item.action();
      } catch (err) {
        console.warn("[ConnectionHealth] Failed to flush queued action:", err);
      }
    }
  }
}

export const connectionHealth = ConnectionHealthManager.getInstance();

export function useConnectionHealth() {
  const [state, setState] = (typeof window !== "undefined" && (window as any).React) 
    ? (window as any).React.useState(connectionHealth.getState()) 
    : [connectionHealth.getState(), () => {}];

  if (typeof window !== "undefined" && (window as any).React) {
    (window as any).React.useEffect(() => {
      return connectionHealth.subscribe(setState);
    }, []);
  }

  return state;
}
