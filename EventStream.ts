import { JSJEvent, JSJEventType } from "../shared/types/jsj";

type EventListener = (event: JSJEvent) => void;

export class EventStream {
  private static instance: EventStream;
  private listeners: Set<EventListener> = new Set();
  private history: JSJEvent[] = [];

  private constructor() {}

  public static getInstance(): EventStream {
    if (!EventStream.instance) {
      EventStream.instance = new EventStream();
    }
    return EventStream.instance;
  }

  public subscribe(listener: EventListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public emit(eventInput: { type: JSJEventType; payload: Record<string, any> }): JSJEvent {
    const event: JSJEvent = {
      id: "evt_" + Math.random().toString(36).substring(2, 9),
      type: eventInput.type,
      timestamp: new Date().toISOString(),
      payload: eventInput.payload
    };

    this.history.unshift(event);
    if (this.history.length > 200) {
      this.history.pop();
    }

    this.listeners.forEach((listener) => {
      try {
        listener(event);
      } catch (err) {
        console.error("EventStream listener error:", err);
      }
    });

    return event;
  }

  public getRecentEvents(limit: number = 50): JSJEvent[] {
    return this.history.slice(0, limit);
  }
}
