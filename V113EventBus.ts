/**
 * JSJ AI V113 — V113EventBus
 * Resilient, typed, non-blocking asynchronous event bus.
 */

export type V113EventType =
  | "USER_MESSAGE"
  | "INTENT_DETECTED"
  | "CONTEXT_READY"
  | "MODEL_SELECTED"
  | "TOOL_STARTED"
  | "TOOL_COMPLETED"
  | "TOOL_FAILED"
  | "TASK_CREATED"
  | "TASK_UPDATED"
  | "TASK_COMPLETED"
  | "MEMORY_READ"
  | "MEMORY_WRITE"
  | "IMAGE_STARTED"
  | "IMAGE_COMPLETED"
  | "PROVIDER_FAILED"
  | "PROVIDER_FALLBACK"
  | "VERIFICATION_STARTED"
  | "VERIFICATION_COMPLETED"
  | "SYSTEM_HEALTH_CHANGED"
  | "STATUS_CHANGED";

export interface V113EventPayload<T = any> {
  type: V113EventType;
  timestamp: string;
  data: T;
}

type EventListener<T = any> = (payload: V113EventPayload<T>) => void;

export class V113EventBus {
  private static instance: V113EventBus;
  private listeners: Map<V113EventType | "*", Set<EventListener>> = new Map();
  private history: V113EventPayload[] = [];
  private readonly maxHistory = 100;

  private constructor() {}

  public static getInstance(): V113EventBus {
    if (!V113EventBus.instance) {
      V113EventBus.instance = new V113EventBus();
    }
    return V113EventBus.instance;
  }

  public emit<T = any>(type: V113EventType, data: T): void {
    const payload: V113EventPayload<T> = {
      type,
      timestamp: new Date().toISOString(),
      data
    };

    // Keep bounded history
    this.history.unshift(payload);
    if (this.history.length > this.maxHistory) {
      this.history.pop();
    }

    // Notify specific type listeners
    const specificSet = this.listeners.get(type);
    if (specificSet) {
      specificSet.forEach(cb => {
        try { cb(payload); } catch (err) { console.error(`[EventBus] Error in listener for ${type}:`, err); }
      });
    }

    // Notify wildcard listeners
    const wildcardSet = this.listeners.get("*");
    if (wildcardSet) {
      wildcardSet.forEach(cb => {
        try { cb(payload); } catch (err) { console.error(`[EventBus] Error in wildcard listener:`, err); }
      });
    }
  }

  public on<T = any>(type: V113EventType | "*", listener: EventListener<T>): () => void {
    if (!this.listeners.has(type)) {
      this.listeners.set(type, new Set());
    }
    this.listeners.get(type)!.add(listener);

    return () => {
      this.listeners.get(type)?.delete(listener);
    };
  }

  public getHistory(): V113EventPayload[] {
    return [...this.history];
  }
}

export const v113EventBus = V113EventBus.getInstance();
