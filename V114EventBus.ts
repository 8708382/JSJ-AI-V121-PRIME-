/**
 * JSJ AI V114 — Sovereign Agent Communication Bus
 * High-speed pub/sub message backbone with secret sanitization.
 */

import { V114EventMessage, V114EventType } from "./types";

type EventListener = (msg: V114EventMessage) => void;

class V114EventBusService {
  private listeners: Map<V114EventType | "*", Set<EventListener>> = new Map();
  private history: V114EventMessage[] = [];
  private readonly MAX_HISTORY = 200;

  // Secret stripper regex
  private secretRegex = /(AIza[0-9A-Za-z-_]{35}|sk-[0-9A-Za-z-_]{20,}|Bearer\s+[A-Za-z0-9-_.]+)/g;

  public publish(event: Omit<V114EventMessage, "id" | "timestamp">): V114EventMessage {
    const sanitizedAction = this.sanitize(event.action);
    const sanitizedMeta = event.metadata ? this.sanitizeObject(event.metadata) : undefined;

    const fullEvent: V114EventMessage = {
      id: "evt_" + Math.random().toString(36).substring(2, 9) + "_" + Date.now().toString(36),
      timestamp: new Date().toISOString(),
      ...event,
      action: sanitizedAction,
      metadata: sanitizedMeta,
    };

    this.history.unshift(fullEvent);
    if (this.history.length > this.MAX_HISTORY) {
      this.history.pop();
    }

    // Notify specific listeners
    const specific = this.listeners.get(event.type);
    if (specific) {
      specific.forEach(fn => {
        try {
          fn(fullEvent);
        } catch (e) {
          console.error("[V114EventBus] Listener error:", e);
        }
      });
    }

    // Notify wildcard listeners
    const wildcard = this.listeners.get("*");
    if (wildcard) {
      wildcard.forEach(fn => {
        try {
          fn(fullEvent);
        } catch (e) {
          console.error("[V114EventBus] Wildcard listener error:", e);
        }
      });
    }

    return fullEvent;
  }

  public subscribe(type: V114EventType | "*", listener: EventListener): () => void {
    if (!this.listeners.has(type)) {
      this.listeners.set(type, new Set());
    }
    this.listeners.get(type)!.add(listener);

    return () => {
      const set = this.listeners.get(type);
      if (set) {
        set.delete(listener);
      }
    };
  }

  public getRecentEvents(limit: number = 50): V114EventMessage[] {
    return this.history.slice(0, limit);
  }

  public clearHistory(): void {
    this.history = [];
  }

  private sanitize(str: string): string {
    if (!str || typeof str !== "string") return "";
    return str.replace(this.secretRegex, "[REDACTED_CREDENTIAL]");
  }

  private sanitizeObject(obj: any): any {
    try {
      const str = JSON.stringify(obj);
      return JSON.parse(this.sanitize(str));
    } catch {
      return {};
    }
  }
}

export const v114EventBus = new V114EventBusService();
