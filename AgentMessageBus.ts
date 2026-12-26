import { AgentMessage, AgentMessageType } from "../shared/types/jsj";
import { EventStream } from "./EventStream";

type AgentMessageHandler = (message: AgentMessage) => Promise<void> | void;

export class AgentMessageBus {
  private static instance: AgentMessageBus;
  private messageLog: AgentMessage[] = [];
  private handlers: Map<string, Set<AgentMessageHandler>> = new Map();

  private constructor() {}

  public static getInstance(): AgentMessageBus {
    if (!AgentMessageBus.instance) {
      AgentMessageBus.instance = new AgentMessageBus();
    }
    return AgentMessageBus.instance;
  }

  /**
   * Subscribe agent or handler to incoming messages
   */
  public subscribe(agentId: string, handler: AgentMessageHandler): () => void {
    if (!this.handlers.has(agentId)) {
      this.handlers.set(agentId, new Set());
    }
    this.handlers.get(agentId)!.add(handler);

    return () => {
      this.handlers.get(agentId)?.delete(handler);
    };
  }

  /**
   * Dispatches a structured envelope message from one agent to another (or broadcast)
   */
  public async dispatch(params: {
    taskId: string;
    from: string;
    to: string;
    type: AgentMessageType;
    payload: unknown;
  }): Promise<AgentMessage> {
    const messageId = `msg_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const message: AgentMessage = {
      id: messageId,
      taskId: params.taskId,
      from: params.from,
      to: params.to,
      type: params.type,
      payload: params.payload,
      timestamp: Date.now(),
      signature: `env_v110_${Buffer.from(`${messageId}:${params.from}:${params.to}`).toString("base64").substring(0, 12)}`
    };

    this.messageLog.unshift(message);
    if (this.messageLog.length > 300) {
      this.messageLog.pop();
    }

    // Emit live event
    EventStream.getInstance().emit({
      type: "agent.message",
      payload: { message }
    });

    // Deliver to recipient
    if (params.to === "*" || params.to === "all") {
      // Broadcast to all registered agents
      this.handlers.forEach((handlerSet) => {
        handlerSet.forEach(h => {
          try { h(message); } catch (e) { console.error("Agent broadcast delivery error:", e); }
        });
      });
    } else {
      const recipientHandlers = this.handlers.get(params.to);
      if (recipientHandlers) {
        recipientHandlers.forEach(h => {
          try { h(message); } catch (e) { console.error(`Agent message delivery error to ${params.to}:`, e); }
        });
      }
    }

    return message;
  }

  /**
   * Returns message history for a specific task or agent
   */
  public getMessagesForTask(taskId: string): AgentMessage[] {
    return this.messageLog.filter(m => m.taskId === taskId);
  }

  /**
   * Returns recent messages
   */
  public getRecentMessages(limit: number = 50): AgentMessage[] {
    return this.messageLog.slice(0, limit);
  }
}
