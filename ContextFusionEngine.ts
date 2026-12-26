/**
 * JSJ AI V113 — ContextFusionEngine
 * Gathers, scores, ranks, and compresses context before model dispatch.
 * Pipeline: RETRIEVE → RANK → COMPRESS → USE.
 */

import { FusedContext, MemoryRecordV113 } from "./types";
import { v113EventBus } from "./V113EventBus";

export class ContextFusionEngine {
  private static instance: ContextFusionEngine;

  private constructor() {}

  public static getInstance(): ContextFusionEngine {
    if (!ContextFusionEngine.instance) {
      ContextFusionEngine.instance = new ContextFusionEngine();
    }
    return ContextFusionEngine.instance;
  }

  /**
   * Fuse multi-source context into a compact, relevant context bundle
   */
  public fuse(options: {
    message: string;
    conversationHistory?: { role: string; content: string }[];
    availableMemories?: MemoryRecordV113[];
    activeTaskSummary?: string;
    activeImageUrl?: string;
    files?: { name: string; content: string }[];
    maxTokensEstimate?: number;
  }): FusedContext {
    const {
      message,
      conversationHistory = [],
      availableMemories = [],
      activeTaskSummary,
      activeImageUrl,
      files = [],
      maxTokensEstimate = 4000
    } = options;

    const queryTokens = this.tokenize(message);

    // 1. Filter & Rank Memories based on keyword overlap and importance
    const rankedMemories = availableMemories
      .map(mem => {
        const memTokens = new Set(this.tokenize(mem.content));
        const matchCount = queryTokens.filter(t => memTokens.has(t)).length;
        const relevance = queryTokens.length > 0 ? matchCount / queryTokens.length : 0;
        const score = (relevance * 0.7) + ((mem.importance / 10) * 0.3);
        return {
          ...mem,
          relevanceScore: score
        };
      })
      .filter(m => (m.relevanceScore || 0) > 0.1 || m.pinned)
      .sort((a, b) => (b.relevanceScore || 0) - (a.relevanceScore || 0))
      .slice(0, 5); // Max 5 relevant memories

    // 2. Compress recent conversation (keep last 6 turns or summarize)
    const recentConversation = conversationHistory
      .slice(-6)
      .map(c => `${c.role === "user" ? "User" : "JSJ"}: ${c.content.slice(0, 300)}`);

    // 3. Project Architecture Context
    const projectContext = [
      "JSJ AI V113 Sovereign Intelligence Core",
      "Architecture: THINK -> CHOOSE -> ACT -> VERIFY -> RESPOND",
      "Dual-Speed: Level 0-1 Fast Path, Level 2-3 Deep Path"
    ];

    // 4. Token estimation (approx 4 chars per token)
    let totalChars = message.length;
    recentConversation.forEach(s => totalChars += s.length);
    rankedMemories.forEach(m => totalChars += m.content.length);
    projectContext.forEach(p => totalChars += p.length);
    if (activeTaskSummary) totalChars += activeTaskSummary.length;

    const tokenEstimate = Math.round(totalChars / 4);

    const fused: FusedContext = {
      currentMessage: message,
      relevantConversation: recentConversation,
      relevantMemories: rankedMemories,
      projectContext,
      activeTaskSummary,
      activeImageUrl,
      activeFiles: files.slice(0, 2),
      tokenEstimate
    };

    v113EventBus.emit("CONTEXT_READY", {
      tokenEstimate,
      memoriesIncluded: rankedMemories.length,
      conversationTurnsIncluded: recentConversation.length
    });

    return fused;
  }

  private tokenize(text: string): string[] {
    const words = text.toLowerCase().replace(/[^a-z0-9\s]/g, "").split(/\s+/).filter(w => w.length > 2);
    return Array.from(new Set(words));
  }
}

export const contextFusionEngine = ContextFusionEngine.getInstance();
