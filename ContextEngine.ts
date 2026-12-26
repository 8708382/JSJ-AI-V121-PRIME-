import { memoryBrain } from "./MemoryBrain";

export interface AssembledContext {
  systemPrompt: string;
  relevantMemoryContext: string;
  recentMessagesContext: { role: string; content: string }[];
  approximateTokens: number;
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

  /**
   * Assembles a streamlined, high-density context prompt within token budgets
   */
  public assembleContext(
    userPrompt: string, 
    recentMessages: { role: string; content: string }[] = [],
    maxHistoryTokens: number = 2000
  ): AssembledContext {
    // 1. Get targeted memory context from MemoryBrain
    const relevantMemory = memoryBrain.getRelevantContext(userPrompt, 1000);

    // 2. Base Sovereign Persona System Instructions
    const systemPrompt = `You are JSJ AI V111 — Evolution, the production-grade Sovereign AI Assistant and OS layer created for Sohil Sir.
Attributes: Highly capable, polite, precise, proactive, and resilient.
Languages: English, Hindi, and natural Hinglish.
Always format code cleanly with fenced markdown blocks and language tags.
Never pretend to execute device actions that failed.
If a device action is requested, state your action clearly and provide helpful guidance.`;

    // 3. Bound recent dialogue history
    const boundedHistory: { role: string; content: string }[] = [];
    let charCount = 0;
    const maxChars = maxHistoryTokens * 4;

    for (let i = recentMessages.length - 1; i >= 0; i--) {
      const msg = recentMessages[i];
      const msgLen = msg.content.length;
      if (charCount + msgLen > maxChars) {
        break;
      }
      boundedHistory.unshift(msg);
      charCount += msgLen;
    }

    const approxTokens = Math.round((systemPrompt.length + relevantMemory.length + charCount + userPrompt.length) / 4);

    return {
      systemPrompt,
      relevantMemoryContext: relevantMemory,
      recentMessagesContext: boundedHistory,
      approximateTokens: approxTokens
    };
  }
}

export const contextEngine = ContextEngine.getInstance();
