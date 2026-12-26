import { V111EventType, V111Event } from "./types";

export class V111EventBus {
  private static instance: V111EventBus;
  private listeners: Map<string, Set<(event: V111Event) => void>> = new Map();
  private eventHistory: V111Event[] = [];
  private readonly MAX_HISTORY = 100;

  private constructor() {}

  public static getInstance(): V111EventBus {
    if (!V111EventBus.instance) {
      V111EventBus.instance = new V111EventBus();
    }
    return V111EventBus.instance;
  }

  public subscribe(type: V111EventType | "*", listener: (event: V111Event) => void): () => void {
    if (!this.listeners.has(type)) {
      this.listeners.set(type, new Set());
    }
    this.listeners.get(type)!.add(listener);

    return () => {
      this.listeners.get(type)?.delete(listener);
    };
  }

  public emit<T = any>(type: V111EventType, payload: T, source: string = "JSJ_V111_CORE"): V111Event<T> {
    const event: V111Event<T> = {
      id: `evt_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      type,
      payload,
      timestamp: Date.now(),
      source
    };

    // Buffer in history (bounded)
    this.eventHistory.push(event);
    if (this.eventHistory.length > this.MAX_HISTORY) {
      this.eventHistory.shift();
    }

    // Notify specific listeners
    const specific = this.listeners.get(type);
    if (specific) {
      for (const listener of specific) {
        try {
          listener(event);
        } catch (err) {
          console.warn(`[V111EventBus] Error in listener for ${type}:`, err);
        }
      }
    }

    // Notify wildcard listeners
    const wildcard = this.listeners.get("*");
    if (wildcard) {
      for (const listener of wildcard) {
        try {
          listener(event);
        } catch (err) {
          console.warn(`[V111EventBus] Error in wildcard listener for ${type}:`, err);
        }
      }
    }

    return event;
  }

  public getRecentEvents(limit: number = 20): V111Event[] {
    return this.eventHistory.slice(-limit);
  }

  public clearHistory(): void {
    this.eventHistory = [];
  }
}

export const eventBus = V111EventBus.getInstance();
