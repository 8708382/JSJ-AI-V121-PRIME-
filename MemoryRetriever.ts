import { Memory, RankedMemoryResult } from "../shared/types/jsj";
import { MemoryStore } from "./MemoryStore";
import { MemoryRanker } from "./MemoryRanker";

export class MemoryRetriever {
  private static instance: MemoryRetriever;

  private constructor() {}

  public static getInstance(): MemoryRetriever {
    if (!MemoryRetriever.instance) {
      MemoryRetriever.instance = new MemoryRetriever();
    }
    return MemoryRetriever.instance;
  }

  /**
   * Retrieves and ranks the most relevant memories for a prompt
   */
  public retrieveRelevant(query: string, topK: number = 3): RankedMemoryResult[] {
    const memoryStore = MemoryStore.getInstance();
    const memoryRanker = MemoryRanker.getInstance();

    const allMemories = memoryStore.getAll();
    const ranked = memoryRanker.rank(query, allMemories);

    return ranked.slice(0, topK);
  }

  /**
   * Formats top memories into structured prompt context
   */
  public buildContextString(query: string, topK: number = 3): string {
    const relevant = this.retrieveRelevant(query, topK);
    if (relevant.length === 0) return "";

    const lines = relevant.map((r, i) => {
      return `[Memory ${i + 1} (${r.memory.category.toUpperCase()}) | Score: ${(r.score * 100).toFixed(0)}%]: ${r.memory.content}`;
    });

    return `\n--- RELEVANT SOVEREIGN MEMORY CONTEXT ---\n${lines.join("\n")}\n----------------------------------------\n`;
  }
}
