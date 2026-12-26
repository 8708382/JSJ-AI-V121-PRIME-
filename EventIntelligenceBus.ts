import { SystemEvent, EventTopic } from "../../shared/types/v110_5";
import { EventStream } from "../EventStream";

export class EventIntelligenceBus {
  private static instance: EventIntelligenceBus;

  private events: SystemEvent[] = [
    {
      id: "evt-001",
      topic: "task.created",
      timestamp: Date.now() - 1000 * 60 * 14,
      source: "CognitiveControlPlane",
      payload: { taskId: "task-0843", title: "Scan Local Sandbox Code" },
    },
    {
      id: "evt-002",
      topic: "agent.started",
      timestamp: Date.now() - 1000 * 60 * 13,
      source: "AgentOrchestrator",
      payload: { agent: "SecurityAuditor", taskId: "task-0843" },
    },
    {
      id: "evt-003",
      topic: "memory.conflict",
      timestamp: Date.now() - 1000 * 60 * 8,
      source: "ConflictDetector",
      payload: { conflictId: "cnf-881", status: "detected" },
    },
    {
      id: "evt-004",
      topic: "approval.requested",
      timestamp: Date.now() - 1000 * 60 * 5,
      source: "ExplainableActionEngine",
      payload: { actionId: "exp-act-101", risk: "LOW" },
    },
    {
      id: "evt-005",
      topic: "test.completed",
      timestamp: Date.now() - 1000 * 60 * 2,
      source: "AutonomousTestingLab",
      payload: { reportId: "test-rep-501", passed: true },
    },
    {
      id: "evt-006",
      topic: "copilot.suggested",
      timestamp: Date.now() - 1000 * 30,
      source: "SovereignCopilotEngine",
      payload: { goal: "JSJ AI ko faster banao", proposedPlans: 3 },
    },
  ];

  private listeners: Map<EventTopic | "*", Array<(event: SystemEvent) => void>> = new Map();

  private constructor() {}

  public static getInstance(): EventIntelligenceBus {
    if (!EventIntelligenceBus.instance) {
      EventIntelligenceBus.instance = new EventIntelligenceBus();
    }
    return EventIntelligenceBus.instance;
  }

  public getRecentEvents(limit: number = 50): SystemEvent[] {
    return this.events.slice(0, limit);
  }

  public publish(topic: EventTopic, source: string, payload: Record<string, any>, correlationId?: string): SystemEvent {
    const event: SystemEvent = {
      id: `evt-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      topic,
      timestamp: Date.now(),
      source,
      payload,
      correlationId,
    };

    this.events.unshift(event);
    if (this.events.length > 200) this.events.pop();

    // Notify listeners
    const topicListeners = this.listeners.get(topic) || [];
    const wildcardListeners = this.listeners.get("*") || [];
    [...topicListeners, ...wildcardListeners].forEach((cb) => {
      try {
        cb(event);
      } catch (err) {
        console.error("Error in EventBus listener:", err);
      }
    });

    // Broadcast across live SSE stream (/api/events)
    try {
      EventStream.getInstance().emit({
        type: topic as any,
        payload: { ...payload, source, id: event.id }
      });
    } catch {
      // ignore
    }

    return event;
  }

  public subscribe(topic: EventTopic | "*", callback: (event: SystemEvent) => void): () => void {
    if (!this.listeners.has(topic)) {
      this.listeners.set(topic, []);
    }
    this.listeners.get(topic)!.push(callback);

    return () => {
      const arr = this.listeners.get(topic);
      if (arr) {
        this.listeners.set(topic, arr.filter((cb) => cb !== callback));
      }
    };
  }
}
