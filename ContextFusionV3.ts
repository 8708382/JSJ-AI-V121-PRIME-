/**
 * JSJ AI V115 — Context Fusion V3 & Intent Understanding V2
 * Merges multi-turn conversational history, active images, memory snippets,
 * and device states into a unified, high-coherence cognitive context.
 */

import { memoryReasoningEngine } from "../Memory/MemoryReasoningEngine";
import { MemoryRecordV3 } from "../types";

export interface FusedContextV3 {
  rawInput: string;
  activeImage?: string;
  relevantMemories: MemoryRecordV3[];
  resolvedReferences: {
    referencedImage: boolean;
    referencedPreviousTask: boolean;
    detectedLanguage: "hindi" | "english" | "hinglish";
  };
  deviceContext: {
    isOnline: boolean;
    platform: string;
  };
}

export class ContextFusionV3 {
  public static fuse(
    rawInput: string,
    options?: {
      activeImage?: string;
      recentMessages?: Array<{ role: string; content: string }>;
    }
  ): FusedContextV3 {
    const text = rawInput.trim();
    const lower = text.toLowerCase();

    // Language detection
    const isHindi = /[\u0900-\u097F]/.test(text);
    const isHinglish = /karo|hatao|batao|kaise|kya|mujhe|chahiye|pehle|wali|wala|karna|de/i.test(lower);
    const detectedLanguage = isHindi ? "hindi" : isHinglish ? "hinglish" : "english";

    // Reference resolution ("isme", "pehle wali photo", "jo task kal chhoda tha")
    const referencedImage = Boolean(
      options?.activeImage &&
      /isme|is\s+photo|is\s+image|background\s+hata|edit\s+this|isko/i.test(lower)
    );

    const referencedPreviousTask = /kal\s+ka\s+task|previous\s+task|continue\s+task|pichhla\s+task/i.test(lower);

    // Query relevance memory
    const relevantMemories = memoryReasoningEngine.queryRelevant(text, 3);

    return {
      rawInput: text,
      activeImage: options?.activeImage,
      relevantMemories,
      resolvedReferences: {
        referencedImage,
        referencedPreviousTask,
        detectedLanguage
      },
      deviceContext: {
        isOnline: navigator.onLine,
        platform: navigator.userAgent.includes("Android") ? "Android" : "Web"
      }
    };
  }
}
