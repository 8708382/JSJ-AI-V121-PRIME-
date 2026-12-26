/**
 * JSJ AI V112 — Context Engine
 * Smart contextual retrieval, relevance ranking, and continuity state tracking.
 * Prevents prompt bloat by extracting only high-signal memories and compressed chat summaries.
 */

import { ContextBundle, MemoryRecordV112 } from "./types";
import { semanticMemoryIndex } from "./SemanticMemoryIndex";
import { eventBusV112 } from "./EventBusV112";

export interface ContinuityMediaItem {
  id: string;
  type: "image" | "code" | "document";
  url?: string;
  prompt?: string;
  timestamp: number;
}

export class ContextEngine {
  private static instance: ContextEngine;
  private activeMedia: ContinuityMediaItem | null = null;
  private activeProject: string = "JSJ AI V112 Sovereign OS";
  private activeTaskContext: any = null;

  private constructor() {}

  public static getInstance(): ContextEngine {
    if (!ContextEngine.instance) {
      ContextEngine.instance = new ContextEngine();
    }
    return ContextEngine.instance;
  }

  /**
   * Sets current active media (e.g., generated image or uploaded photo) for conversation continuity
   */
  public setActiveMedia(item: ContinuityMediaItem | null): void {
    this.activeMedia = item;
  }

  public getActiveMedia(): ContinuityMediaItem | null {
    return this.activeMedia;
  }

  public setActiveProject(project: string): void {
    this.activeProject = project;
  }

  public setActiveTask(task: any): void {
    this.activeTaskContext = task;
  }

  /**
   * Builds an optimized ContextBundle for model consumption
   */
  public assembleContext(params: {
    userPrompt: string;
    conversationHistory?: { role: "user" | "assistant" | "system"; content: string }[];
    attachedImages?: string[];
    maxRecentMessages?: number;
    categoryFilter?: any;
  }): ContextBundle {
    const { userPrompt, conversationHistory = [], attachedImages = [], maxRecentMessages = 6 } = params;

    // 1. Retrieve top relevant memories only (capped at 3 items to avoid prompt pollution)
    const relevantMemories = semanticMemoryIndex.retrieveRelevant(userPrompt, params.categoryFilter, 3);

    // 2. Select recent messages; compress older ones if long
    let recentMessages = conversationHistory.slice(-maxRecentMessages);
    let conversationSummary: string | undefined = undefined;

    if (conversationHistory.length > maxRecentMessages) {
      const olderCount = conversationHistory.length - maxRecentMessages;
      const keyTopics = conversationHistory
        .slice(0, olderCount)
        .map(m => m.content.slice(0, 50))
        .join("; ");
      conversationSummary = `Earlier context (${olderCount} messages summarized): ${keyTopics.slice(0, 200)}...`;
    }

    // 3. Continuity check: If prompt refers to "iska", "isko", "it", "this photo"
    let activeMediaContext: any = undefined;
    const lower = userPrompt.toLowerCase();
    const isContinuityRef = 
      lower.includes("iska") || lower.includes("isko") || lower.includes("it ") || 
      lower.includes("this image") || lower.includes("this photo") || lower.includes("background");

    if (isContinuityRef && this.activeMedia) {
      activeMediaContext = {
        type: this.activeMedia.type,
        id: this.activeMedia.id,
        url: this.activeMedia.url,
        description: this.activeMedia.prompt ? `Image based on prompt: "${this.activeMedia.prompt}"` : "Active session image"
      };
    }

    // 4. Token estimate
    const memoryTokens = relevantMemories.reduce((acc, m) => acc + Math.ceil(m.content.length / 4), 0);
    const historyTokens = recentMessages.reduce((acc, m) => acc + Math.ceil(m.content.length / 4), 0);
    const promptTokens = Math.ceil(userPrompt.length / 4);
    const totalEstimatedTokens = memoryTokens + historyTokens + promptTokens + 80;

    const bundle: ContextBundle = {
      conversationSummary,
      recentMessages,
      relevantMemories,
      activeProject: this.activeProject,
      activeTask: this.activeTaskContext,
      attachedImages: attachedImages.length > 0 ? attachedImages : (this.activeMedia?.url ? [this.activeMedia.url] : undefined),
      activeMediaContext,
      totalEstimatedTokens
    };

    eventBusV112.emit("CONTEXT_READY", {
      memoryCount: relevantMemories.length,
      historyLength: recentMessages.length,
      hasActiveMedia: Boolean(activeMediaContext),
      totalEstimatedTokens
    });

    return bundle;
  }
}

export const contextEngine = ContextEngine.getInstance();
