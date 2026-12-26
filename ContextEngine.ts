import { MemoryRetriever } from "../memory/MemoryRetriever";
import { TaskStore } from "./TaskStore";
import { ActionExecutor } from "./ActionExecutor";

export interface ContextBundle {
  memoryContext: string;
  relevantMemories: any[];
  activeTasks: any[];
  hardwareState: any;
  timestamp: string;
  systemPrompt: string;
}

export class ContextEngine {
  private static instance: ContextEngine;

  private constructor() {}

  public static getInstance(): ContextEngine {
    if (!ContextEngine.instance) {
      ContextEngine.instance = new ContextEngine();
    }
    return ContextEngine.instance;
  }

  public async retrieve(message: string, userId?: string): Promise<any[]> {
    const memoryRetriever = MemoryRetriever.getInstance();
    return memoryRetriever.retrieveRelevant(message, 5);
  }

  public assembleContext(query: string): ContextBundle {
    const memoryRetriever = MemoryRetriever.getInstance();
    const taskStore = TaskStore.getInstance();
    const actionExecutor = ActionExecutor.getInstance();

    const relevantMemories = memoryRetriever.retrieveRelevant(query, 3);
    const memoryContext = memoryRetriever.buildContextString(query, 3);
    const activeTasks = taskStore.getActive();
    const hardwareState = actionExecutor.getHardwareState();

    const systemPrompt = `You are JSJ AI V110.1 Sovereign Intelligence Core, created by Sohil Sir.
Tagline: "Think. Remember. Act."
You operate as a sovereign autonomous intelligence engine capable of:
1. Intent routing (Chat, Memory, Universal Actions, Complex Multi-Agent Tasks)
2. Safe allowlisted device execution via PermissionEngine
3. Context-aware memory retrieval and ranking (Relevance × Importance × Confidence × Recency)
4. Multi-agent planning and checkpoint execution with 5 specialist agents (Coding, Research, Image, Device, Business).
Speak with elite technical precision, helpfulness, and conversational Hinglish warmth when appropriate.`;

    return {
      memoryContext,
      relevantMemories,
      activeTasks,
      hardwareState,
      timestamp: new Date().toISOString(),
      systemPrompt
    };
  }
}
