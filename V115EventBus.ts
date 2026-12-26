/**
 * JSJ AI V115 — Master Event Bus
 * Strongly-typed asynchronous pub/sub event backbone with automated credential scrubbing.
 */

import { V115Event, V115EventType } from "./types";

type V115EventListener = (event: V115Event) => void;

export class V115EventBus {
  private static instance: V115EventBus;
  private listeners: Map<string, Set<V115EventListener>> = new Map();
  private history: V115Event[] = [];
  private readonly MAX_HISTORY = 100;

  private constructor() {}

  public static getInstance(): V115EventBus {
    if (!V115EventBus.instance) {
      V115EventBus.instance = new V115EventBus();
    }
    return V115EventBus.instance;
  }

  /**
   * Redact sensitive credentials (API keys, passwords, Bearer tokens)
   */
  private sanitizeData(data: any): any {
    if (!data) return data;
    if (typeof data === "string") {
      return data
        .replace(/(AIza[0-9A-Za-z-_]{35})/g, "[REDACTED_GEMINI_KEY]")
        .replace(/(sk-[a-zA-Z0-9]{20,})/g, "[REDACTED_OPENAI_KEY]")
        .replace(/(Bearer\s+[a-zA-Z0-9_\-\.]+)/gi, "Bearer [REDACTED_TOKEN]")
        .replace(/(password\s*[:=]\s*)\S+/gi, "$1[REDACTED_PASSWORD]");
    }
    if (typeof data === "object") {
      const copy: any = Array.isArray(data) ? [] : {};
      for (const key of Object.keys(data)) {
        if (/token|secret|password|apikey|auth|key/i.test(key) && typeof data[key] === "string") {
          copy[key] = "[REDACTED]";
        } else {
          copy[key] = this.sanitizeData(data[key]);
        }
      }
      return copy;
    }
    return data;
  }

  public publish(event: Omit<V115Event, "id" | "timestamp">) {
    const fullEvent: V115Event = {
      id: "evt_115_" + Date.now().toString(36) + "_" + Math.random().toString(36).substring(2, 6),
      timestamp: new Date().toISOString(),
      type: event.type,
      action: this.sanitizeData(event.action),
      status: event.status,
      agentRole: event.agentRole,
      taskId: event.taskId,
      metadata: this.sanitizeData(event.metadata)
    };

    this.history.unshift(fullEvent);
    if (this.history.length > this.MAX_HISTORY) {
      this.history.pop();
    }

    // Specific listeners
    const specific = this.listeners.get(event.type);
    if (specific) {
      specific.forEach(fn => {
        try { fn(fullEvent); } catch (e) { console.error("[V115EventBus Error]", e); }
      });
    }

    // Wildcard listeners
    const allListeners = this.listeners.get("*");
    if (allListeners) {
      allListeners.forEach(fn => {
        try { fn(fullEvent); } catch (e) { console.error("[V115EventBus Wildcard Error]", e); }
      });
    }
  }

  public subscribe(eventType: V115EventType | "*", listener: V115EventListener): () => void {
    if (!this.listeners.has(eventType)) {
      this.listeners.set(eventType, new Set());
    }
    this.listeners.get(eventType)!.add(listener);

    return () => {
      const set = this.listeners.get(eventType);
      if (set) {
        set.delete(listener);
      }
    };
  }

  public getRecentEvents(limit: number = 30): V115Event[] {
    return this.history.slice(0, limit);
  }

  public clearHistory() {
    this.history = [];
  }
}

export const v115EventBus = V115EventBus.getInstance();
