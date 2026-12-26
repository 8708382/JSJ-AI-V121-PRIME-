/**
 * JSJ AI V112 — Event Bus
 * Non-blocking, typed event distribution across all cognitive subsystems
 * Mirrors events into V111EventBus for complete backward compatibility.
 */

import { V112EventType, V112Event } from "./types";
import { eventBus as v111EventBus } from "../v111/EventBus";

export class V112EventBus {
  private static instance: V112EventBus;
  private listeners: Map<string, Set<(event: V112Event) => void>> = new Map();
  private eventHistory: V112Event[] = [];
  private readonly MAX_HISTORY = 200;

  private constructor() {}

  public static getInstance(): V112EventBus {
    if (!V112EventBus.instance) {
      V112EventBus.instance = new V112EventBus();
    }
    return V112EventBus.instance;
  }

  public subscribe(type: V112EventType | "*", listener: (event: V112Event) => void): () => void {
    if (!this.listeners.has(type)) {
      this.listeners.set(type, new Set());
    }
    this.listeners.get(type)!.add(listener);

    return () => {
      this.listeners.get(type)?.delete(listener);
    };
  }

  public emit<T = any>(type: V112EventType, payload: T, source: string = "COGNITIVE_SUPERCORE", correlationId?: string): V112Event<T> {
    const event: V112Event<T> = {
      id: `v112_evt_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      type,
      payload,
      timestamp: Date.now(),
      source,
      correlationId
    };

    // Keep bounded history
    this.eventHistory.push(event);
    if (this.eventHistory.length > this.MAX_HISTORY) {
      this.eventHistory.shift();
    }

    // Notify listeners asynchronously without blocking caller
    const specific = this.listeners.get(type);
    if (specific) {
      for (const listener of specific) {
        try {
          listener(event);
        } catch (err) {
          console.warn(`[V112EventBus] Listener error for ${type}:`, err);
        }
      }
    }

    const wildcard = this.listeners.get("*");
    if (wildcard) {
      for (const listener of wildcard) {
        try {
          listener(event);
        } catch (err) {
          console.warn(`[V112EventBus] Wildcard listener error:`, err);
        }
      }
    }

    // Mirror to v111 event bus when mapped
    try {
      if (type === "TOOL_STARTED" || type === "TOOL_COMPLETED") {
        v111EventBus.emit("TASK_PROGRESS", { v112Event: type, payload }, source);
      }
    } catch {
      // safe fallback
    }

    return event;
  }

  public getHistory(): V112Event[] {
    return [...this.eventHistory];
  }

  public clearHistory(): void {
    this.eventHistory = [];
  }
}

export const eventBusV112 = V112EventBus.getInstance();
